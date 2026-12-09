"""
Renders the Handoff Color Picker's Chrome Web Store images with headless Chrome (needs Google Chrome and Pillow).

    python3 extensions/store/make-images.py

Writes to extensions/store/color-picker/:
  store-icon-128.png      128×128   store icon (icons/icon-128.png: 96px artwork, 16px clear space)
  screenshot-1-pick.png   1280×800  the real loupe (picker.js) running on a demo page
  screenshot-2-copy.png   1280×800  the real popup (popup.html) with sample colors
  promo-small.png         440×280   small promo tile
  promo-marquee.png       1400×560  marquee promo tile

and, for the extension's page on the site (/apps/handoff-color-picker), to public/extensions/color-picker/:
  site-pick.png           the browser with the loupe, edge to edge (2x)
  site-popup.png          the popup on its own (2x)
  icon-128.png            the store icon

The pages live in store/src/. They're served from a throwaway local server, so the popup and picker
load exactly as they ship; stub.js stands in for the chrome.* APIs.
"""

import functools
import http.server
import shutil
import subprocess
import tempfile
import threading
from pathlib import Path

from PIL import Image

EXTENSIONS = Path(__file__).resolve().parent.parent
STORE = EXTENSIONS / "store"
WORK = STORE / ".work"
OUT = STORE / "color-picker"
SITE = EXTENSIONS.parent / "public" / "extensions" / "color-picker"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

# Where the loupe goes on the demo page (CSS px, in a 1000×625 viewport): a point on the teal hill.
# The script then moves it up to just under the hill's edge, so the loupe shows sky and hill.
LOUPE_AT = (575, 349)
PAGE_SIZE = (1000, 625)
PAGE_SCALE = 2  # render the page at 2x so it stays sharp when shown smaller


class Handler(http.server.SimpleHTTPRequestHandler):
    # Headless Chrome screenshots a page once it has loaded, but the picker sets itself up after that
    # (it decodes the screenshot off the main thread). stage.html holds its load event with an <iframe
    # src="/wait">, which this server answers only after the page calls /ready.
    ready = threading.Event()

    def log_message(self, *args):
        pass

    def send_html(self, html):
        body = html.encode()
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path == "/ready":
            Handler.ready.set()
            return self.send_html("")
        if self.path == "/wait":
            Handler.ready.wait(timeout=20)
            Handler.ready.clear()
            return self.send_html("")
        # The popup, with the chrome.* stand-in loaded before its own scripts.
        if self.path.startswith("/color-picker/popup.html?stub"):
            html = (EXTENSIONS / "color-picker" / "popup.html").read_text()
            link = '<link rel="stylesheet" href="popup.css" />'
            return self.send_html(html.replace(link, f'{link}\n    <script src="/store/src/stub.js"></script>'))
        super().do_GET()


def shoot(base, page, out, size, scale=1, budget=True):
    out.unlink(missing_ok=True)  # so a failed render can't pass the size check below with an old file
    with tempfile.TemporaryDirectory() as profile:
        result = subprocess.run(
            [
                CHROME,
                "--headless=new",
                "--disable-gpu",
                "--hide-scrollbars",
                "--no-first-run",
                "--no-default-browser-check",
                f"--user-data-dir={profile}",
                f"--force-device-scale-factor={scale}",
                f"--window-size={size[0]},{size[1]}",
                # A virtual clock lets fonts and images settle. The stage page skips it: the clock can run out
                # before the picker's off-thread decode, so that page holds its load event instead.
                *(["--virtual-time-budget=5000"] if budget else []),
                f"--screenshot={out}",
                f"{base}{page}",
            ],
            check=True,
            capture_output=True,
            timeout=120,
        )
    if not out.exists():
        raise SystemExit(f"{out.name}: Chrome wrote no screenshot\n{result.stderr.decode(errors='replace')[-2000:]}")
    got = Image.open(out).size
    want = (size[0] * scale, size[1] * scale)
    if got != want:
        raise SystemExit(f"{out.name}: expected {want}, got {got}")


def main():
    WORK.mkdir(exist_ok=True)
    OUT.mkdir(exist_ok=True)
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Handler, directory=EXTENSIONS))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{server.server_address[1]}"
    try:
        shoot(base, "/store/src/demo-page.html", WORK / "page.png", PAGE_SIZE, PAGE_SCALE)

        # Walk up from LOUPE_AT (in screenshot pixels) to the hill's edge, then sit 2 pixels below it:
        # the loupe's top rows show the sky, the rest the hill, and the center pixel is the hill.
        page = Image.open(WORK / "page.png").convert("RGB")
        px, py = LOUPE_AT[0] * PAGE_SCALE, LOUPE_AT[1] * PAGE_SCALE
        hill = page.getpixel((px, py))
        while py > 0 and page.getpixel((px, py - 1)) == hill:
            py -= 1
        py += 2
        r, g, b = page.getpixel((px, py))
        picked = f"{r:02X}{g:02X}{b:02X}"  # so the popup screenshot shows the same pick

        x, y = px / PAGE_SCALE, py / PAGE_SCALE
        stage = f"/store/src/stage.html?x={x}&y={y}&w={PAGE_SIZE[0]}&h={PAGE_SIZE[1]}"
        shoot(base, stage, WORK / "loupe.png", PAGE_SIZE, PAGE_SCALE, budget=False)

        shoot(base, "/store/src/frame-picker.html", OUT / "screenshot-1-pick.png", (1280, 800))
        shoot(base, f"/store/src/frame-popup.html?last={picked}", OUT / "screenshot-2-copy.png", (1280, 800))
        shoot(base, "/store/src/promo.html", OUT / "promo-small.png", (440, 280))
        shoot(base, "/store/src/marquee.html", OUT / "promo-marquee.png", (1400, 560))

        SITE.mkdir(parents=True, exist_ok=True)
        shoot(base, "/store/src/site-pick.html", SITE / "site-pick.png", (740, 503), 2)
        # The popup at its real width; trimmed below to its height, which depends on its content.
        shoot(base, f"/color-picker/popup.html?stub&last={picked}", SITE / "site-popup.png", (320, 700), 2)
    finally:
        server.shutdown()
        shutil.rmtree(WORK, ignore_errors=True)

    # Screenshots and promo tiles must be 24-bit PNGs (no alpha). The store icon keeps its transparent corners.
    for png in [*OUT.glob("*.png"), *SITE.glob("site-*.png")]:
        Image.open(png).convert("RGB").save(png, optimize=True)

    # Cut the popup render down to the popup: up to its last row of content, plus its 16px bottom padding.
    popup = Image.open(SITE / "site-popup.png")
    background = popup.getpixel((popup.width - 1, popup.height - 1))
    bottom = popup.height
    while bottom > 0 and all(popup.getpixel((x, bottom - 1)) == background for x in range(0, popup.width, 2)):
        bottom -= 1
    popup.crop((0, 0, popup.width, min(popup.height, bottom + 16 * 2))).save(SITE / "site-popup.png", optimize=True)
    shutil.copyfile(EXTENSIONS / "color-picker" / "icons" / "icon-128.png", OUT / "store-icon-128.png")
    shutil.copyfile(EXTENSIONS / "color-picker" / "icons" / "icon-128.png", SITE / "icon-128.png")
    print(f"Picked #{picked}. Wrote: {', '.join(sorted(p.name for p in OUT.glob('*.png')))}")


if __name__ == "__main__":
    main()
