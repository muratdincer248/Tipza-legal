"""Re-renders the production PNGs from the sources in this folder.

    python3 emails/product-update/assets/render_assets.py

Writes straight into public/email-assets/v1.2/, which is served at
https://tipza.app/email-assets/v1.2/. Sent emails keep pointing at those URLs,
so render a new version into a new folder rather than overwriting this one.
"""
from pathlib import Path

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
OUT = HERE.parents[2] / "public" / "email-assets" / "v1.2"

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1200, "height": 520}, device_scale_factor=2)
    pg.goto((HERE / "hero-v1.2-voice.artboard.html").as_uri(), wait_until="networkidle")
    pg.evaluate("document.fonts.ready")
    pg.screenshot(path=OUT / "hero-v1.2-voice.png", clip={"x": 0, "y": 0, "width": 1200, "height": 520})
    for n in ["icon-voice", "icon-haptics", "icon-signin"]:
        pg2 = b.new_page(viewport={"width": 96, "height": 96}, device_scale_factor=2)
        svg = (HERE / f"{n}.svg").read_text()
        pg2.set_content(f'<html><body style="margin:0;background:transparent">{svg}</body></html>')
        pg2.screenshot(path=OUT / f"{n}.png", omit_background=True, clip={"x": 0, "y": 0, "width": 96, "height": 96})
    b.close()
