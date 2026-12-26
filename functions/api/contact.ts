import { isLocale } from '../../src/config/locales';
import {
  CONTACT_HONEYPOT,
  parseContact,
  type ContactMessage,
  type ContactStatus,
} from '../../src/lib/contact';
import { sameOrigin } from '../_lib/http';

/**
 * Relays the contact form on /<locale>/contact/ to the support inbox through
 * Resend, which already sends Tipza's product-update emails, so the form adds
 * no new processor to the privacy policy. Nothing is stored here.
 *
 * Set up (once, on the Pages project):
 *
 *   RESEND_API_KEY = <Resend API key with sending access>   (secret)
 *   CONTACT_FROM   = Tipza Website <website@tipza.app>      (optional)
 *   CONTACT_TO     = support@tipza.app                      (optional)
 *
 * `CONTACT_FROM` must be on a domain verified in Resend. Until the key exists the
 * endpoint answers `failed`, and the page tells the visitor to email support
 * directly instead of pretending the message went somewhere.
 *
 * Works with and without JavaScript: a plain form post is answered with a 303
 * back to the page carrying `?status=`, a `fetch` that accepts JSON gets JSON.
 */
interface Env {
  RESEND_API_KEY?: string;
  CONTACT_FROM?: string;
  CONTACT_TO?: string;
}

const DEFAULT_FROM = 'Tipza Website <website@tipza.app>';
const DEFAULT_TO = 'support@tipza.app';

/** Comfortably above the field limits once URL-encoded, far below abuse. */
const MAX_BODY = 32 * 1024;

const HTTP_STATUS: Record<ContactStatus, number> = { sent: 200, invalid: 400, failed: 503 };

async function readForm(request: Request): Promise<URLSearchParams | undefined> {
  const type = request.headers.get('content-type') ?? '';
  if (!type.startsWith('application/x-www-form-urlencoded')) return undefined;

  const declared = Number(request.headers.get('content-length') ?? '0');
  if (declared > MAX_BODY) return undefined;

  const raw = await request.text();
  return raw.length > MAX_BODY ? undefined : new URLSearchParams(raw);
}

async function deliver(message: ContactMessage, lang: string, env: Env): Promise<boolean> {
  if (!env.RESEND_API_KEY) return false;

  const text = [
    `Name: ${message.name}`,
    `Email: ${message.email}`,
    `Language: ${lang}`,
    '',
    message.message,
  ].join('\n');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: env.CONTACT_FROM || DEFAULT_FROM,
        to: [env.CONTACT_TO || DEFAULT_TO],
        reply_to: `${message.name.replace(/[<>"]/g, '')} <${message.email}>`,
        subject: `[tipza.app] ${message.subject}`,
        text,
      }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

function respond(request: Request, lang: string, status: ContactStatus): Response {
  if ((request.headers.get('accept') ?? '').includes('application/json')) {
    return Response.json({ status }, { status: HTTP_STATUS[status] });
  }

  const back = new URL(`/${lang}/contact/`, request.url);
  back.searchParams.set('status', status);
  return Response.redirect(back.href, 303);
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!sameOrigin(request)) return new Response(null, { status: 403 });

  const form = await readForm(request);
  const requestedLang = form?.get('lang') ?? '';
  const lang = isLocale(requestedLang) ? requestedLang : 'en';

  if (!form) return respond(request, lang, 'invalid');

  /* Answer a bot exactly as a person, so it learns nothing from the reply. */
  if (form.get(CONTACT_HONEYPOT)) return respond(request, lang, 'sent');

  const message = parseContact({
    name: form.get('name'),
    email: form.get('email'),
    subject: form.get('subject'),
    message: form.get('message'),
  });
  if (!message) return respond(request, lang, 'invalid');

  return respond(request, lang, (await deliver(message, lang, env)) ? 'sent' : 'failed');
};
