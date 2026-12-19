#!/usr/bin/env python3
"""
Generate warm sandstone, burnt-copper ॐ, and temple-gold Bānsurī flute app icons
for PWA, iOS, and Android wrappers (with 2x supersampling for crisp edges).
"""
import math
import os
from PIL import Image, ImageDraw, ImageFont

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT_DIR, "assets", "icons")

FONT_CANDIDATES = [
    "/System/Library/Fonts/Kohinoor.ttc",
    "/System/Library/Fonts/Supplemental/ITFDevanagari.ttc",
    "/System/Library/Fonts/Supplemental/Devanagari Sangam MN.ttc",
]

TOP_COLOR = (245, 239, 228)       # #F5EFE4
BOT_COLOR = (231, 220, 199)       # #E7DCC7
RING_COLOR = (201, 82, 43, 56)    # Subtle copper hairline ring
RING_INNER = (255, 252, 247, 140)
OM_COLOR = (201, 82, 43, 255)     # #C9522B
GOLD_DARK = (184, 134, 27, 255)   # #B8861B
GOLD_LIGHT = (218, 168, 66, 255)  # #DAA842
SHEEN_COLOR = (255, 252, 244, 128)
HOLE_FILL = (241, 233, 219, 255)  # Warm parchment cutout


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


def draw_flute_layer(size, maskable=False):
    layer = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)

    flute_w = size * (0.48 if maskable else 0.58)
    flute_h = size * (0.044 if maskable else 0.052)
    cx = size / 2
    cy = size * (0.645 if maskable else 0.675)

    x0 = cx - flute_w / 2
    y0 = cy - flute_h / 2
    x1 = cx + flute_w / 2
    y1 = cy + flute_h / 2
    rad = flute_h / 2

    # Soft shadow under bamboo tube
    sh_off = max(2, round(size * 0.005))
    draw.rounded_rectangle(
        [x0, y0 + sh_off, x1, y1 + sh_off],
        radius=rad,
        fill=(120, 74, 24, 34),
    )

    # Horizontal warm gold -> copper bamboo body gradient
    flute_box = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    fd = ImageDraw.Draw(flute_box)
    xi0, xi1 = int(math.floor(x0)), int(math.ceil(x1))
    yi0, yi1 = int(math.floor(y0)), int(math.ceil(y1))
    span = max(1, xi1 - xi0)
    for x in range(xi0, xi1 + 1):
        t = (x - xi0) / span
        if t < 0.55:
            u = t / 0.55
            col = tuple(round(GOLD_DARK[i] * (1 - u) + GOLD_LIGHT[i] * u) for i in range(4))
        else:
            u = (t - 0.55) / 0.45
            col = tuple(round(GOLD_LIGHT[i] * (1 - u) + OM_COLOR[i] * u) for i in range(4))
        fd.line([(x, yi0), (x, yi1)], fill=col)

    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).rounded_rectangle([x0, y0, x1, y1], radius=rad, fill=255)
    layer.paste(flute_box, (0, 0), mask)
    draw = ImageDraw.Draw(layer)

    # Top bamboo sheen
    draw.line(
        [(x0 + flute_h * 0.7, y0 + flute_h * 0.28), (x1 - flute_h * 0.7, y0 + flute_h * 0.28)],
        fill=SHEEN_COLOR,
        width=max(2, round(flute_h * 0.14)),
    )

    # Decorative burnt-copper thread bands
    band_pad = flute_h * 0.06
    for frac, bw_ratio in ((0.115, 0.036), (0.285, 0.030), (0.87, 0.036)):
        bx0 = x0 + flute_w * frac
        bx1 = bx0 + flute_w * bw_ratio
        draw.rounded_rectangle(
            [bx0, y0 - band_pad, bx1, y1 + band_pad],
            radius=max(2, round(flute_w * 0.012)),
            fill=OM_COLOR,
        )

    # Mouthpiece + 5 finger holes (svara-randhra)
    hole_specs = [
        (0.205, 0.23),
        (0.415, 0.195),
        (0.505, 0.195),
        (0.595, 0.195),
        (0.685, 0.195),
        (0.775, 0.195),
    ]
    for frac, r_ratio in hole_specs:
        hx = x0 + flute_w * frac
        hr = flute_h * r_ratio
        draw.ellipse([hx - hr, cy - hr, hx + hr, cy + hr], fill=HOLE_FILL)

    return layer.rotate(8, resample=Image.Resampling.BICUBIC, center=(cx, cy))


def render_icon(size, out_path, maskable=False):
    s2 = size * 2
    font_path = pick_font_path()
    img = make_gradient_bg(s2)
    overlay = Image.new("RGBA", (s2, s2), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)

    # Subtle sacred ring
    ring_inset = round(s2 * (0.195 if maskable else 0.11))
    stroke_w = max(4, round(s2 * 0.012))
    draw.ellipse(
        [ring_inset, ring_inset, s2 - ring_inset, s2 - ring_inset],
        outline=RING_COLOR,
        width=stroke_w,
    )
    inner_inset = ring_inset + stroke_w + max(3, round(s2 * 0.008))
    draw.ellipse(
        [inner_inset, inner_inset, s2 - inner_inset, s2 - inner_inset],
        outline=RING_INNER,
        width=max(2, stroke_w // 2),
    )

    # Render centered ॐ glyph slightly lifted above the flute
    glyph = "ॐ"
    glyph_ratio = 0.31 if maskable else 0.375
    font_size = round(s2 * glyph_ratio)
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
    tx = (s2 - tw) / 2 - bbox[0]
    ty = (s2 - th) / 2 - bbox[1] - round(s2 * (0.055 if maskable else 0.068))

    shadow_offset = max(2, round(s2 * 0.006))
    draw.text((tx, ty + shadow_offset), glyph, font=font, fill=(140, 52, 24, 34))
    draw.text((tx, ty), glyph, font=font, fill=OM_COLOR)

    flute_layer = draw_flute_layer(s2, maskable=maskable)
    composed = Image.alpha_composite(img, overlay)
    composed = Image.alpha_composite(composed, flute_layer)
    final_img = composed.resize((size, size), Image.Resampling.LANCZOS).convert("RGB")
    final_img.save(out_path, "PNG", optimize=True)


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
