#!/usr/bin/env python3
"""
Generate warm sandstone & burnt-copper ॐ app icons for PWA, iOS, and Android wrappers.
Outputs:
  - assets/icons/icon-1024.png
  - assets/icons/icon-512.png
  - assets/icons/icon-512-maskable.png
  - assets/icons/icon-192.png
  - assets/icons/apple-touch-icon.png
"""
import os
from PIL import Image, ImageDraw, ImageFont

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT_DIR, "assets", "icons")

FONT_CANDIDATES = [
    "/System/Library/Fonts/Kohinoor.ttc",
    "/System/Library/Fonts/Supplemental/ITFDevanagari.ttc",
    "/System/Library/Fonts/Supplemental/Devanagari Sangam MN.ttc",
]

TOP_COLOR = (245, 239, 228)     # #F5EFE4
BOT_COLOR = (231, 220, 199)     # #E7DCC7
RING_COLOR = (201, 82, 43, 56)  # Subtle copper hairline ring
RING_INNER = (255, 252, 247, 140)
OM_COLOR = (201, 82, 43, 255)   # #C9522B


def pick_font_path():
    for path in FONT_CANDIDATES:
        if os.path.exists(path):
            return path
    raise FileNotFoundError("No Devanagari system font found")


def make_gradient_bg(size):
    img = Image.new("RGBA", (size, size))
    draw = ImageDraw.Draw(img)
    for y in range(size):
        t = y / max(1, size - 1)
        r = round(TOP_COLOR[0] * (1 - t) + BOT_COLOR[0] * t)
        g = round(TOP_COLOR[1] * (1 - t) + BOT_COLOR[1] * t)
        b = round(TOP_COLOR[2] * (1 - t) + BOT_COLOR[2] * t)
        draw.line([(0, y), (size, y)], fill=(r, g, b, 255))
    return img


def render_icon(size, out_path, maskable=False):
    font_path = pick_font_path()
    img = make_gradient_bg(size)
    overlay = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)

    # Subtle sacred circle/ring inside the safe area (or margin)
    ring_inset = round(size * (0.20 if maskable else 0.115))
    stroke_w = max(2, round(size * 0.012))
    draw.ellipse(
        [ring_inset, ring_inset, size - ring_inset, size - ring_inset],
        outline=RING_COLOR,
        width=stroke_w,
    )
    inner_inset = ring_inset + stroke_w + max(2, round(size * 0.008))
    draw.ellipse(
        [inner_inset, inner_inset, size - inner_inset, size - inner_inset],
        outline=RING_INNER,
        width=max(1, stroke_w // 2),
    )

    # Render centered ॐ glyph sized cleanly inside the ring
    glyph = "ॐ"
    glyph_ratio = 0.37 if maskable else 0.46
    font_size = round(size * glyph_ratio)
    # Try index=2 (Kohinoor Semibold/Medium) if available, fallback to 0
    font = None
    for idx in (2, 1, 0):
        try:
            font = ImageFont.truetype(font_path, font_size, index=idx)
            break
        except Exception:
            continue
    if font is None:
        font = ImageFont.truetype(font_path, font_size)

    bbox = draw.textbbox((0, 0), glyph, font=font)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    tx = (size - tw) / 2 - bbox[0]
    ty = (size - th) / 2 - bbox[1] - round(size * 0.015)

    # Soft copper glow shadow + crisp foreground glyph
    shadow_offset = max(1, round(size * 0.006))
    draw.text((tx, ty + shadow_offset), glyph, font=font, fill=(140, 52, 24, 34))
    draw.text((tx, ty), glyph, font=font, fill=OM_COLOR)

    composed = Image.alpha_composite(img, overlay).convert("RGB")
    composed.save(out_path, "PNG", optimize=True)


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    specs = [
        (1024, "icon-1024.png", False),
        (512, "icon-512.png", False),
        (512, "icon-512-maskable.png", True),
        (192, "icon-192.png", False),
        (180, "apple-touch-icon.png", False),
    ]
    for size, filename, maskable in specs:
        target = os.path.join(OUT_DIR, filename)
        render_icon(size, target, maskable=maskable)
        print(f"Generated {target} ({size}x{size}, maskable={maskable})")


if __name__ == "__main__":
    main()
