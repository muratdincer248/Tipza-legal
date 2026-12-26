"""Re-renders the preview screenshots into previews/ (git-ignored).

    python3 emails/product-update/render.py

The preview references the production asset URLs. Requests for them are served
from public/email-assets/ instead, so a render reflects the PNGs in this
checkout even before they are deployed.
"""
from pathlib import Path

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PUBLIC = HERE.parents[1] / "public"
OUT = HERE / "previews"
SITE = "https://tipza.app/"


def serve_from_public(route):
    route.fulfill(path=PUBLIC / route.request.url.removeprefix(SITE).split("?")[0])


OUT.mkdir(exist_ok=True)
src = (HERE / "preview-v1.2-voice-to-split.html").as_uri()
with sync_playwright() as p:
    b = p.chromium.launch()
    for name, w, scheme in [("preview-desktop-light", 720, "light"), ("preview-desktop-dark", 720, "dark"),
                            ("preview-mobile", 390, "light"), ("preview-mobile-dark", 390, "dark")]:
        pg = b.new_page(viewport={"width": w, "height": 900}, device_scale_factor=2, color_scheme=scheme)
        pg.route(f"{SITE}email-assets/**", serve_from_public)
        pg.goto(src, wait_until="networkidle")
        pg.screenshot(path=OUT / f"{name}.png", full_page=True)
        print(name, pg.evaluate("document.documentElement.scrollWidth"), pg.evaluate("document.documentElement.scrollHeight"))
        pg.close()
    b.close()
