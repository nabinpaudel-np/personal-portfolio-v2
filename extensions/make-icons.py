"""
Draws the toolbar and store icons for the extensions (needs Pillow: pip install pillow).

    python3 extensions/make-icons.py

Each icon is drawn large and scaled down, so the small sizes stay smooth. The 128px icon keeps
16px of clear space around the artwork, as the Chrome Web Store asks; the toolbar sizes use
almost the full square so they read at 16px.
"""

import colorsys
import math
from pathlib import Path

from PIL import Image, ImageDraw

HERE = Path(__file__).parent
CANVAS = 1024

INK = (11, 15, 23, 255)  # #0b0f17
AQUA = (120, 194, 196, 255)  # #78c2c4
PAPER = (241, 245, 249, 255)  # #f1f5f9
CORAL = (255, 107, 91, 255)  # #ff6b5b
SIZES = {16: 1 / 16, 32: 1 / 16, 48: 1 / 16, 128: 1 / 8}  # size: clear space on each side


def tile(draw, pad, fill):
    draw.rounded_rectangle((pad, pad, CANVAS - pad, CANVAS - pad), radius=(CANVAS - 2 * pad) * 0.22, fill=fill)


def hue_ring(image, center, outer, inner):
    """A ring through every hue, red at the top, drawn as thin pie slices and cut to a ring."""
    size = round(2 * outer)
    wheel = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(wheel)
    steps = 720
    for i in range(steps):
        r, g, b = colorsys.hsv_to_rgb(i / steps, 0.72, 1.0)
        start = i * 360 / steps - 90
        # Each slice overlaps the next a little, so no seams show.
        draw.pieslice((0, 0, size - 1, size - 1), start, start + 0.75, fill=(round(r * 255), round(g * 255), round(b * 255), 255))
    mask = Image.new("L", (size, size), 0)
    cut = ImageDraw.Draw(mask)
    cut.ellipse((0, 0, size - 1, size - 1), fill=255)
    width = outer - inner
    cut.ellipse((width, width, size - 1 - width, size - 1 - width), fill=0)
    image.paste(wheel, (round(center[0] - outer), round(center[1] - outer)), mask)


def color_picker(pad):
    """Dark tile with a ring of every hue and an eyedropper across it: aqua bulb, a glass tube tapering to
    the tip with coral liquid in it, and a coral drop. A dark outline cuts the dropper cleanly out of the ring."""
    image = Image.new("RGBA", (CANVAS, CANVAS), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)
    tile(draw, pad, INK)
    inner = CANVAS - 2 * pad
    u = inner / 100  # artwork units: the tile is 100 across

    def at(x, y):
        return pad + x * u, pad + y * u

    hue_ring(image, at(50, 50), 37 * u, 25 * u)

    # Draw the dropper upright on its own layer, then tilt it 45 degrees (bulb top right, tip bottom left).
    dropper = Image.new("RGBA", (CANVAS, CANVAS), (0, 0, 0, 0))
    d = ImageDraw.Draw(dropper)
    m = 4.5  # outline: a smooth shape around the bulb and collar, the tube and the drop
    d.rounded_rectangle((*at(35 - m, 6 - m), *at(65 + m, 39 + m)), radius=(11 + m) * u, fill=INK)
    d.polygon([at(43.5 - m, 39), at(56.5 + m, 39), at(55 + m, 89), at(45 - m, 89)], fill=INK)
    d.ellipse((*at(45 - m, 84 - m), *at(55 + m, 94 + m)), fill=INK)
    d.rounded_rectangle((*at(39, 6), *at(61, 33)), radius=11 * u, fill=AQUA)  # bulb
    d.rounded_rectangle((*at(35, 31), *at(65, 39)), radius=3 * u, fill=PAPER)  # collar
    d.polygon([at(43.5, 39), at(56.5, 39), at(52.6, 74), at(47.4, 74)], fill=PAPER)  # glass tube
    d.polygon([at(45.2, 54), at(54.8, 54), at(52.6, 74), at(47.4, 74)], fill=CORAL)  # liquid
    d.ellipse((*at(47.4, 71.4), *at(52.6, 76.6)), fill=CORAL)  # rounded tip
    d.polygon([at(50, 79), at(45, 88), at(55, 88)], fill=CORAL)  # the drop it just picked up
    d.ellipse((*at(45, 84), *at(55, 94)), fill=CORAL)
    image.alpha_composite(dropper.rotate(-45, resample=Image.BICUBIC, center=at(50, 50)))
    return image


def character_counter(pad):
    """Aqua tile with three lines of text and a dark pointer hovering over them."""
    image = Image.new("RGBA", (CANVAS, CANVAS), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)
    tile(draw, pad, AQUA)
    inner = CANVAS - 2 * pad
    u = inner / 100

    def at(x, y):
        return pad + x * u, pad + y * u

    bar = 9 * u
    for y, length in ((22, 58), (40, 44), (58, 24)):
        x0, y0 = at(20, y)
        draw.rounded_rectangle((x0, y0, x0 + length * u, y0 + bar), radius=bar / 2, fill=INK)

    # Pointer: a dark arrow with an aqua halo around it, so it stands apart from the bar it overlaps.
    arrow = [(0, 0), (0, 36), (8.5, 28.5), (14.5, 42), (20, 39.5), (14, 26.5), (25.5, 26.5)]
    points = [at(54 + x, 40 + y) for x, y in arrow]
    halo = round(9 * u)
    draw.polygon(points, fill=AQUA)
    draw.line(points + points[:1], fill=AQUA, width=halo, joint="curve")
    draw.polygon(points, fill=INK)
    return image


def sparkle(draw, center, radius, fill, k=3.2, steps=360):
    """A four-pointed sparkle: a curve that pinches in between its points (k=2 would be a plain diamond)."""
    cx, cy = center
    points = []
    for i in range(steps):
        t = 2 * math.pi * i / steps
        c, s = math.cos(t), math.sin(t)
        points.append((cx + radius * math.copysign(abs(c) ** k, c), cy + radius * math.copysign(abs(s) ** k, s)))
    draw.polygon(points, fill=fill)


def prompt_polish(pad):
    """Dark tile with a prompt bubble (two lines of text) and a sparkle on its corner: polish this prompt.
    The sparkles get a dark outline so they stand apart from the bubble they overlap."""
    image = Image.new("RGBA", (CANVAS, CANVAS), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)
    tile(draw, pad, INK)
    inner = CANVAS - 2 * pad
    u = inner / 100

    def at(x, y):
        return pad + x * u, pad + y * u

    draw.rounded_rectangle((*at(13, 27), *at(73, 71)), radius=13 * u, fill=PAPER)  # bubble
    draw.polygon([at(22, 66), at(20, 85), at(38, 69)], fill=PAPER)  # its tail
    bar = 7.5 * u
    for y, length in ((40, 38), (53, 24)):
        x0, y0 = at(24, y)
        draw.rounded_rectangle((x0, y0, x0 + length * u, y0 + bar), radius=bar / 2, fill=INK)

    sparkle(draw, at(70, 30), 29 * u, INK, k=2.6)  # outline
    sparkle(draw, at(70, 30), 23 * u, AQUA)
    sparkle(draw, at(85, 60), 14 * u, INK, k=2.6)
    sparkle(draw, at(85, 60), 10 * u, CORAL)
    return image


# Where each extension keeps its icons. Prompt Polish is a WXT project: WXT reads public/icon/<size>.png.
ICONS = (
    ("color-picker", color_picker, "icons", "icon-{size}.png"),
    ("character-counter", character_counter, "icons", "icon-{size}.png"),
    ("prompt-polish", prompt_polish, "public/icon", "{size}.png"),
)


def main():
    for name, draw_icon, folder, filename in ICONS:
        out = HERE / name / folder
        out.mkdir(parents=True, exist_ok=True)
        for size, clear in SIZES.items():
            art = draw_icon(round(CANVAS * clear))
            art.resize((size, size), Image.LANCZOS).save(out / filename.format(size=size), optimize=True)
        print(f"{name}: {', '.join(str(s) for s in SIZES)}")


if __name__ == "__main__":
    main()
