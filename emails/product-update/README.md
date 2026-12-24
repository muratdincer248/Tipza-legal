# Tipza product-update email (Resend-ready)

Reusable HTML email for product updates, plus the filled-in Tipza 1.2
(Voice-to-Split) issue. Table-based, 600px container, inline CSS, adaptive
light and dark mode, no tracking pixels and no scripts.

| File | What it is |
| --- | --- |
| `product-update.template.html` | The reusable template, with `{{placeholders}}`. |
| `highlight-row.snippet.html` | One highlight row; repeat it and concatenate into `{{highlights_html}}`. |
| `preview-v1.2-voice-to-split.html` | The filled-in 1.2 email, pointing at the production asset URLs. |
| `render.py` | Renders the preview to `previews/` (light/dark, desktop/mobile; git-ignored). |
| `assets/` | Sources for the PNGs: hero artboard, icon SVGs, and `render_assets.py`. |

The production PNGs live in `public/email-assets/v1.2/` and are served at
`https://tipza.app/email-assets/v1.2/<file>.png` once the site is deployed:

- `hero-v1.2-voice.png` (2400x1040, shown at 600px wide)
- `icon-voice.png`, `icon-haptics.png`, `icon-signin.png` (192x192, shown at 52x52)

Emails already sent keep pointing at those URLs, so never overwrite a published
version: render the next issue's images into a new folder such as `v1.3/`.

## Placeholders

Template: `{{preheader}}`, `{{headline}}`, `{{hero_image_url}}`, `{{hero_alt}}`,
`{{intro}}`, `{{highlights_html}}`, `{{outro}}`, `{{cta_label}}`, `{{cta_url}}`,
`{{footer_reason}}`, `{{unsubscribe_url}}`, `{{year}}`.

Highlight row: `{{icon_url}}`, `{{icon_alt}}`, `{{highlight_title}}`, `{{highlight_text}}`.

The headline is baked into the hero image, so `{{hero_alt}}` must carry it for
readers with images blocked.

Example (Supabase Edge Function):

```ts
let html = template;
for (const [k, v] of Object.entries(vars)) html = html.replaceAll(`{{${k}}}`, v);
await resend.emails.send({
  from, to, subject, html,
  headers: { "List-Unsubscribe": `<${unsubscribeUrl}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
});
```

HTML-escape user-provided values before inserting them.

## Compliance notes (per Tipza Legal)

- No tracking pixels, no scripts, and no third-party resources: every image is on tipza.app.
- Disable open and click tracking in Resend for the sending domain. The privacy
  policy (section 6.1) promises zero open/click tracking.
- The Impressum (§ 5 DDG) is fixed in the footer of both HTML files: Tipza ·
  Murat Dinçer (Sole Proprietorship) · Chausseestrasse 104, 10115 Berlin,
  Germany · support@tipza.app, with links to https://tipza.app/en/impressum/ and
  https://tipza.app/en/privacy/. Change it there if those details ever change.
- Existing Pro subscribers must not be emailed product updates without a prior
  opt-in; use the in-app What's New and opt-in instead. Adjust `{{footer_reason}}`
  to match the basis the recipient actually signed up on.

## Rendering

Both scripts use Playwright's Chromium (`pip install playwright && playwright install chromium`).

```sh
python3 emails/product-update/assets/render_assets.py   # PNGs -> public/email-assets/v1.2/
python3 emails/product-update/render.py                 # previews -> emails/product-update/previews/
```

## Design history

- v2: full-width dark/amber banner; stronger dark-mode rules (`:root` color-scheme,
  `prefers-color-scheme`, `[data-ogsc]`/`[data-ogsb]` for Outlook).
- v3: HTML banner replaced by a PNG hero illustration; numbered circles replaced by
  PNG icons; copy cut to one-liners. Voice-to-Split: tap the voice button, tap the
  square to stop, then swipe to approve.
- v4: full Tipza palette from tipza.app: orange `#ff5b29` / `#ff7b52`, green
  `#06bc78`, yellow `#ffc832` / `#ff9500`, black `#0a0705`. Sound-wave rings step
  through yellow, orange and green; orange-to-yellow-to-green accent stripe under
  the hero (fallback `#ff9500` for Outlook).
- v5: real Impressum in the footer; assets hosted on tipza.app.
