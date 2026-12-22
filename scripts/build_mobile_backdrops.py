#!/usr/bin/env python3
"""Build lightweight portrait-framed mobile variants for sanctuary backdrops."""
import os
from PIL import Image

BG_DIR = '/Users/shankarnarayanan/Sanskrit/assets/bg'
OUT_DIR = os.path.join(BG_DIR, 'mobile')

RIGHT_ANCHOR = {
    'bg-chola-darasuram.jpg',
    'bg-chola-plinth.jpg',
    'bg-chola-dipa.jpg',
    'bg-chola-chidambaram.jpg',
    'bg-diya-brass-vilakku.jpg',
    'bg-diya-marble-alcove.jpg',
    'bg-diya-sandhya-courtyard.jpg',
    'bg-hampi-boulders.jpg',
    'bg-hampi-lotus-mahal.jpg',
    'bg-hampi-vittala.jpg',
    'bg-manuscript-bhojapatra.jpg',
    'bg-manuscript-indigo-gold.jpg',
    'bg-manuscript-rudra-copper.jpg',
    'bg-manuscript-saffron-folio.jpg',
    'bg-manuscript-talapatra.jpg',
    'bg-marble-alabaster.jpg',
    'bg-marble-makrana.jpg',
    'bg-sandstone-jaali.jpg',
    'bg-sandstone-peepal.jpg',
}

LEFT_ANCHOR = {
    'bg-chola-gangaikonda.jpg',
    'bg-chola-kaveri.jpg',
    'bg-diya-chola-niche.jpg',
    'bg-hampi-terracotta.jpg',
    'bg-hampi-virupaksha.jpg',
    'bg-marble-kashi.jpg',
    'bg-marble-relief.jpg',
    'bg-marble-travertine.jpg',
}


def _blend_h(left_img, right_img, overlap):
    """Smoothstep horizontal blend of two same-height RGB images over `overlap` px."""
    w1, h = left_img.size
    w2, _ = right_img.size
    out = Image.new('RGB', (w1 + w2 - overlap, h))
    out.paste(left_img.crop((0, 0, w1 - overlap, h)), (0, 0))
    out.paste(right_img.crop((overlap, 0, w2, h)), (w1, 0))
    l_seam = left_img.crop((w1 - overlap, 0, w1, h)).convert('RGBA')
    r_seam = right_img.crop((0, 0, overlap, h)).convert('RGBA')
    mask = Image.new('L', (overlap, h))
    for x in range(overlap):
        t = x / float(max(1, overlap - 1))
        a = int(round(255 * (t * t * (3.0 - 2.0 * t))))
        for y in range(h):
            mask.putpixel((x, y), a)
    blended = Image.composite(r_seam, l_seam, mask).convert('RGB')
    out.paste(blended, (w1 - overlap, 0))
    return out


def _blend_v(top_img, bot_img, overlap):
    """Smoothstep vertical blend of two same-width RGB images over `overlap` px."""
    w, h1 = top_img.size
    _, h2 = bot_img.size
    out = Image.new('RGB', (w, h1 + h2 - overlap))
    out.paste(top_img.crop((0, 0, w, h1 - overlap)), (0, 0))
    out.paste(bot_img.crop((0, overlap, w, h2)), (0, h1))
    t_seam = top_img.crop((0, h1 - overlap, w, h1)).convert('RGBA')
    b_seam = bot_img.crop((0, 0, w, overlap)).convert('RGBA')
    mask = Image.new('L', (w, overlap))
    for y in range(overlap):
        t = y / float(max(1, overlap - 1))
        a = int(round(255 * (t * t * (3.0 - 2.0 * t))))
        for x in range(w):
            mask.putpixel((x, y), a)
    blended = Image.composite(b_seam, t_seam, mask).convert('RGB')
    out.paste(blended, (0, h1 - overlap))
    return out


def build_manuscript_portrait(src_path, dst_path):
    """Compose a 540x1080 (1:2) portrait manuscript with seamless parchment and crisp gilded borders."""
    im = Image.open(src_path).convert('RGB')

    # Authentic quiet parchment base from the center interior (smooth warm radial glow, zero seams)
    canvas = im.crop((540, 110, 1380, 970)).resize((540, 1080), Image.Resampling.LANCZOS).convert('RGBA')
    # Add a soft outer vignette so edges darken naturally like the desktop manuscript
    cw, ch = canvas.size
    vign = Image.new('L', (cw, ch), 0)
    for y in range(ch):
        ny = (y / float(ch - 1)) * 2.0 - 1.0
        for x in range(0, cw, 2):
            nx = (x / float(cw - 1)) * 2.0 - 1.0
            d = (nx * nx * 0.72 + ny * ny * 0.55)
            v = max(0, min(145, int(round(max(0.0, d - 0.12) * 145.0))))
            vign.putpixel((x, y), v)
            if x + 1 < cw:
                vign.putpixel((x + 1, y), v)
    dark_layer = Image.new('RGBA', (cw, ch), (18, 12, 7, 255))
    canvas = Image.composite(dark_layer, canvas, vign)

    scaled = im.resize((960, 540), Image.Resampling.LANCZOS)
    left = scaled.crop((0, 0, 240, 540))
    mid = scaled.crop((290, 0, 390, 540))
    right = scaled.crop((720, 0, 960, 540))
    sq = _blend_h(_blend_h(left, mid, 20), right, 20)

    def gold_overlay(rgb_img, fade_top=0, fade_bot=0, keep_sides=False):
        """Extract warm gilded artwork cleanly onto transparent alpha (zero rectangular patch seams)."""
        ow, oh = rgb_img.size
        src = rgb_img.convert('RGB')
        # Compute local soft mask using luminance above dark parchment baseline
        alpha = Image.new('L', (ow, oh), 0)
        spx = src.load()
        apx = alpha.load()
        for y in range(oh):
            vf = 1.0
            if fade_top > 0 and y < fade_top:
                t = y / float(max(1, fade_top - 1))
                vf = t * t * (3.0 - 2.0 * t)
            elif fade_bot > 0 and y >= oh - fade_bot:
                t = (oh - 1 - y) / float(max(1, fade_bot - 1))
                vf = t * t * (3.0 - 2.0 * t)
            for x in range(ow):
                r, g, b = spx[x, y]
                lum = 0.299 * r + 0.587 * g + 0.114 * b
                # Dark parchment in corners sits around lum 36-50; gold lines/lotus sit at 85-200+
                base_a = max(0.0, min(1.0, (lum - 54.0) / 36.0))
                if keep_sides and (x < 34 or x >= ow - 34):
                    a = base_a
                else:
                    a = base_a * vf
                apx[x, y] = int(round(a * 255))
        rgba = src.convert('RGBA')
        rgba.putalpha(alpha)
        return rgba

    # Clean left & right vertical gilded side borders across y=108..860 (tiled, zero stretching, zero seam)
    l_tile = gold_overlay(sq.crop((0, 180, 34, 280)))
    r_tile = gold_overlay(sq.crop((506, 180, 540, 280)))
    for y0 in range(108, 860, 100):
        seg_h = min(100, 860 - y0)
        lt = l_tile.crop((0, 0, 34, seg_h))
        rt = r_tile.crop((0, 0, 34, seg_h))
        canvas.alpha_composite(lt, (0, y0))
        canvas.alpha_composite(rt, (506, y0))

    # Top gilded double border & corner filigree (y=0..150)
    top_art = gold_overlay(sq.crop((0, 0, 540, 150)), fade_bot=36, keep_sides=False)
    canvas.alpha_composite(top_art, (0, 0))

    # Bottom gilded double border & twin golden lotuses (y=290..540 -> canvas y=830..1080)
    bot_art = gold_overlay(sq.crop((0, 290, 540, 540)), fade_top=44, keep_sides=False)
    canvas.alpha_composite(bot_art, (0, 830))

    canvas.convert('RGB').save(dst_path, 'JPEG', quality=82, optimize=True, progressive=True)


def build_standard_portrait(src_path, dst_path, anchor):
    im = Image.open(src_path).convert('RGB')
    w, h = im.size
    target_w, target_h = 540, 756  # 5:7 portrait
    crop_w = int(round(h * (target_w / target_h)))
    crop_w = min(w, crop_w)

    if anchor == 'right':
        margin = int(round(w * 0.02))
        x0 = max(0, min(w - crop_w, w - crop_w - margin))
    elif anchor == 'left':
        margin = int(round(w * 0.02))
        x0 = max(0, min(w - crop_w, margin))
    else:
        x0 = max(0, (w - crop_w) // 2)

    cropped = im.crop((x0, 0, x0 + crop_w, h))
    if cropped.size != (target_w, target_h):
        cropped = cropped.resize((target_w, target_h), Image.Resampling.LANCZOS)

    cropped.save(dst_path, 'JPEG', quality=80, optimize=True, progressive=True)


FRAMED_MANUSCRIPTS = set()


def build_framed_manuscript_portrait(src_path, dst_path):
    """Compose a seamless 540x1080 (1:2) portrait manuscript by keying only borders & corner filigree onto continuous texture."""
    fn = os.path.basename(src_path)
    is_dark = fn in {'bg-manuscript-indigo-gold.jpg', 'bg-manuscript-rudra-copper.jpg'}
    im = Image.open(src_path).convert('RGB')
    w, h = im.size  # 1344 x 756

    # Continuous authentic interior texture resized cleanly to 540x1080 (zero seams!)
    canvas = im.crop((180, 110, w - 180, h - 110)).resize((540, 1080), Image.Resampling.LANCZOS).convert('RGBA')
    scaled = im.resize((960, 540), Image.Resampling.LANCZOS)

    # Sample reference background luminance from the clean interior margin of the scaled source
    ref_crop = scaled.crop((180, 120, 780, 420)).convert('L')
    ref_hist = ref_crop.histogram()
    # Compute median luminance as stable baseline
    total_px = sum(ref_hist)
    acc = 0
    bg_lum = 128.0
    for val, cnt in enumerate(ref_hist):
        acc += cnt
        if acc >= total_px * 0.5:
            bg_lum = float(val)
            break

    def extract_art(src_rgb, fade_top=0, fade_bot=0, fade_left=0, fade_right=0, lo=10.0, hi=38.0):
        """Extract only border rulings / corner filigree onto transparent alpha using color distance from baseline."""
        bw, bh = src_rgb.size
        src = src_rgb.convert('RGB')
        # Compute per-pixel background luminance relative to baseline
        spx = src.load()
        alpha = Image.new('L', (bw, bh), 0)
        apx = alpha.load()
        for yy in range(bh):
            vf = 1.0
            if fade_top > 0 and yy < fade_top:
                t = yy / float(max(1, fade_top - 1))
                vf = t * t * (3.0 - 2.0 * t)
            elif fade_bot > 0 and yy >= bh - fade_bot:
                t = (bh - 1 - yy) / float(max(1, fade_bot - 1))
                vf = t * t * (3.0 - 2.0 * t)
            for xx in range(bw):
                hf = 1.0
                if fade_left > 0 and xx < fade_left:
                    t = xx / float(max(1, fade_left - 1))
                    hf = t * t * (3.0 - 2.0 * t)
                elif fade_right > 0 and xx >= bw - fade_right:
                    t = (bw - 1 - xx) / float(max(1, fade_right - 1))
                    hf = t * t * (3.0 - 2.0 * t)
                r, g, b = spx[xx, yy]
                lum = 0.299 * r + 0.587 * g + 0.114 * b
                # Dark manuscripts: gold filigree/lines are brighter than dark base
                # Light manuscripts: sepia/vermilion/gold rulings are darker than ivory base
                diff = (lum - bg_lum) if is_dark else (bg_lum - lum)
                # Also catch saturated vermilion/saffron strokes whose luminance is close to cream
                sat = max(r, g, b) - min(r, g, b)
                if not is_dark:
                    diff = max(diff, (sat - 28.0) * 0.9)
                a = max(0.0, min(1.0, (diff - lo) / max(1.0, hi - lo)))
                apx[xx, yy] = int(round(a * vf * hf * 255))
        rgba = src.convert('RGBA')
        rgba.putalpha(alpha)
        return rgba

    # Assemble 540x540 square with left/right edges & corners bridged by dark-safe outer ruling band
    left = scaled.crop((0, 0, 220, 540))
    mid = scaled.crop((410, 0, 550, 540))
    right = scaled.crop((740, 0, 960, 540))
    sq = _blend_h(_blend_h(left, mid, 20), right, 20)

    # Clean vertical side rulings tiled (y=120..960) — alpha-keyed so ZERO seam or brightness step
    l_side_art = extract_art(sq.crop((0, 190, 42, 350)), fade_right=10, lo=12.0, hi=36.0)
    r_side_art = extract_art(sq.crop((498, 190, 540, 350)), fade_left=10, lo=12.0, hi=36.0)
    for y0 in range(118, 962, 160):
        seg_h = min(160, 962 - y0)
        canvas.alpha_composite(l_side_art.crop((0, 0, 42, seg_h)), (0, y0))
        canvas.alpha_composite(r_side_art.crop((0, 0, 42, seg_h)), (498, y0))

    # Top border + corners (y=0..140) and bottom border + corners (y=940..1080)
    top_art = extract_art(sq.crop((0, 0, 540, 140)), fade_bot=28, lo=12.0, hi=36.0)
    bot_art = extract_art(sq.crop((0, 400, 540, 540)), fade_top=28, lo=12.0, hi=36.0)
    canvas.alpha_composite(top_art, (0, 0))
    canvas.alpha_composite(bot_art, (0, 940))

    # Preserve twin palm-leaf lotus binding rosettes cleanly at vertical midpoint for talapatra
    if fn == 'bg-manuscript-talapatra.jpg':
        l_med = extract_art(scaled.crop((32, 215, 118, 325)), fade_top=14, fade_bot=14, fade_left=6, fade_right=18, lo=14.0, hi=40.0)
        r_med = extract_art(scaled.crop((842, 215, 928, 325)), fade_top=14, fade_bot=14, fade_left=18, fade_right=6, lo=14.0, hi=40.0)
        canvas.alpha_composite(l_med, (32, 485))
        canvas.alpha_composite(r_med, (540 - 118, 485))

    canvas.convert('RGB').save(dst_path, 'JPEG', quality=82, optimize=True, progressive=True)


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    files = sorted(f for f in os.listdir(BG_DIR) if f.lower().endswith('.jpg'))
    total_src = 0
    total_dst = 0
    for fn in files:
        src = os.path.join(BG_DIR, fn)
        dst = os.path.join(OUT_DIR, fn)
        if fn == 'bg-manuscript-dark.jpg':
            build_manuscript_portrait(src, dst)
            mode = 'manuscript-9:16'
        elif fn in FRAMED_MANUSCRIPTS:
            build_framed_manuscript_portrait(src, dst)
            mode = 'manuscript-frame'
        else:
            anchor = 'right' if fn in RIGHT_ANCHOR else ('left' if fn in LEFT_ANCHOR else 'center')
            build_standard_portrait(src, dst, anchor)
            mode = f'5:7-{anchor}'
        s_kb = os.path.getsize(src) / 1024.0
        d_kb = os.path.getsize(dst) / 1024.0
        total_src += s_kb
        total_dst += d_kb
        print(f'{fn:32s} {mode:16s} {s_kb:6.1f} KB -> {d_kb:5.1f} KB')
    print(f'Total: {len(files)} images, {total_src/1024:.2f} MB -> {total_dst/1024:.2f} MB ({total_dst/total_src*100:.1f}%)')


if __name__ == '__main__':
    main()
