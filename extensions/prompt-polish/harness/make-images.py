"""
Renders Prompt Polish's images from the real pill and popup with headless Chrome (needs Google Chrome, Pillow
and the extension's npm install).

    python3 extensions/prompt-polish/harness/make-images.py         (or: npm run images, in extensions/prompt-polish)
    python3 extensions/prompt-polish/harness/make-images.py store   (or: npm run store-images)

Builds the harness to harness/dist/, serves it from a throwaway local server, and writes the images for the
extension's page on the site (/apps/prompt-polish) to public/extensions/prompt-polish/:
  site-polish.png   the pill's mode menu over a rough prompt on a made-up chat page (showcase.html, 740×503 at 2x)
  site-popup.png    the toolbar popup with sample stats, dark (popup.html, 320px wide at 2x, cut to its height)
  icon-128.png      the extension icon (96px artwork, 16px clear space)

With `store`, it writes the Chrome Web Store images to store/ instead (store.html, see STORE below): five
1280×800 screenshots, the 440×280 small promo tile, the 1400×560 marquee, and the 128px store icon. Each is
rendered at 2x and scaled down to the store's exact size, as a 24-bit PNG.
"""

import functools
import http.server
import importlib.util
import shutil
import subprocess
import sys
import tempfile
import threading
from pathlib import Path

from PIL import Image

EXTENSION = Path(__file__).resolve().parent.parent
DIST = EXTENSION / "harness" / "dist"
SITE = EXTENSION.parent.parent / "public" / "extensions" / "prompt-polish"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
STORE_DIR = EXTENSION / "store"
# store.html?shot=<name> → file, at the store's size. The listing shows the screenshots in this order.
STORE = (
    ("polish", "screenshot-1-polish.png", (1280, 800)),
    ("structured", "screenshot-2-structured.png", (1280, 800)),
    ("students", "screenshot-3-students.png", (1280, 800)),
    ("compress", "screenshot-4-compress.png", (1280, 800)),
    ("private", "screenshot-5-private.png", (1280, 800)),
    ("tile", "promo-small-440x280.png", (440, 280)),
    ("marquee", "promo-marquee-1400x560.png", (1400, 560)),
)


class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def shoot(base, page, out, size, scale=2):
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
                "--force-dark-mode",  # prefers-color-scheme: dark, for the popup
                f"--user-data-dir={profile}",
                f"--force-device-scale-factor={scale}",
                f"--window-size={size[0]},{size[1]}",
                # A virtual clock lets fonts load and the pill settle. Under 5 s, so a scene's Undo badge is still up.
                "--virtual-time-budget=3000",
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
    Image.open(out).convert("RGB").save(out, optimize=True)  # 24-bit, no alpha


def trim_to_content(png, padding):
    """Cut a render down to its last row that isn't plain background, plus `padding` pixels."""
    image = Image.open(png)
    background = image.getpixel((image.width - 1, image.height - 1))
    bottom = image.height
    while bottom > 0 and all(image.getpixel((x, bottom - 1)) == background for x in range(0, image.width, 2)):
        bottom -= 1
    image.crop((0, 0, image.width, min(image.height, bottom + padding))).save(png, optimize=True)


def store_icon():
    """The icon drawn large, for the promo tiles (the shipped one is 128px)."""
    spec = importlib.util.spec_from_file_location("make_icons", EXTENSION.parent / "make-icons.py")
    icons = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(icons)
    icons.prompt_polish(0).resize((512, 512), Image.LANCZOS).save(DIST / "store-icon.png", optimize=True)


def main():
    store = sys.argv[1:] == ["store"]
    subprocess.run(["npx", "vite", "build", "--config", "harness/vite.config.ts", "--logLevel", "warn"], cwd=EXTENSION, check=True)
    out = STORE_DIR if store else SITE
    out.mkdir(parents=True, exist_ok=True)
    if store:
        store_icon()
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Handler, directory=DIST))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{server.server_address[1]}"
    try:
        if store:
            for shot, filename, size in STORE:
                shoot(base, f"/store.html?shot={shot}", out / filename, size)
                Image.open(out / filename).resize(size, Image.LANCZOS).save(out / filename, optimize=True)
        else:
            shoot(base, "/showcase.html?scene=menu", out / "site-polish.png", (740, 503))
            # The popup at its real width; trimmed to its height, which depends on its content.
            shoot(base, "/popup.html", out / "site-popup.png", (320, 900))
    finally:
        server.shutdown()
    if not store:
        trim_to_content(out / "site-popup.png", padding=16 * 2)  # the popup's own 16px bottom padding, at 2x
    shutil.copyfile(EXTENSION / "public" / "icon" / "128.png", out / "icon-128.png")
    for png in sorted(out.glob("*.png")):
        print(f"{png.relative_to(EXTENSION.parent.parent)}  {Image.open(png).size[0]}×{Image.open(png).size[1]}")


if __name__ == "__main__":
    main()
