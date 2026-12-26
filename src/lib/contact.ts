/**
 * The contact form's fields, shared by the page that renders them and the
 * function that delivers them, so the browser's `maxlength` and the server's
 * check cannot drift.
 *
 * The form is the second electronic contact channel next to the support address
 * that § 5 Abs. 1 Nr. 2 DDG asks for, so it has to reach a person quickly. The
 * function relays it to the support inbox and stores nothing itself.
 */
export const CONTACT_ENDPOINT = '/api/contact';

export const CONTACT_LIMITS = {
  name: 100,
  email: 254,
  subject: 150,
  message: 5000,
} as const;

export type ContactField = keyof typeof CONTACT_LIMITS;

/**
 * Bots fill every field they find; people never see this one. Named like a real
 * field so autofill-happy scripts take the bait.
 */
export const CONTACT_HONEYPOT = 'company';

/** `failed` also covers a host with no function behind the endpoint at all. */
export type ContactStatus = 'sent' | 'invalid' | 'failed';

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/** Deliberately loose: the reply is the real test of an address. */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Trims and checks a submission. Returns `undefined` for anything a person
 * filling in the form honestly could not have produced.
 */
export function parseContact(input: Record<ContactField, unknown>): ContactMessage | undefined {
  const fields = {} as ContactMessage;

  for (const key of Object.keys(CONTACT_LIMITS) as ContactField[]) {
    const value = input[key];
    if (typeof value !== 'string') return undefined;
    const trimmed = value.trim();
    if (!trimmed || trimmed.length > CONTACT_LIMITS[key]) return undefined;
    fields[key] = trimmed;
  }

  if (!EMAIL.test(fields.email)) return undefined;
  /* These two end up in mail headers, where a line break would start a new one. */
  if (/[\r\n]/.test(fields.name) || /[\r\n]/.test(fields.email)) return undefined;

  return { ...fields, subject: fields.subject.replace(/\s+/g, ' ') };
}
