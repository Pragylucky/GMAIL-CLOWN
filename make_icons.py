# Builds all PNG icons from icons/ICON.jpeg. Run: python3 make_icons.py
from PIL import Image, ImageFilter, ImageChops
src = Image.open('icons/ICON.jpeg').convert('RGB')
r, g, b_ = src.split()
mn = ImageChops.darker(ImageChops.darker(r, g), b_)
bbox = mn.point(lambda v: 255 if v < 235 else 0).getbbox()
src = src.crop(bbox)

def logo_rgba(width):
    """Crisp transparent logo: upscale, then turn the white background into alpha."""
    h = round(src.height * width / src.width)
    im = src.resize((width * 2, h * 2), Image.LANCZOS).filter(ImageFilter.UnsharpMask(2, 80, 2))
    px = im.load(); W, H = im.size
    out = Image.new('RGBA', im.size)
    po = out.load()
    for y in range(H):
        for x in range(W):
            rr, gg, bb = px[x, y]
            al = min(255, int((255 - min(rr, gg, bb)) * 2.4))
            k = max(al / 255.0, 0.05)
            po[x, y] = tuple(max(0, min(255, int((c - 255 * (1 - k)) / k))) for c in (rr, gg, bb)) + (al,)
    return out.resize((width, h), Image.LANCZOS)

def icon(size, frac):
    canvas = Image.new('RGB', (size, size), (255, 255, 255))
    w = int(size * frac)
    lg = logo_rgba(w)
    canvas.paste(lg, ((size - lg.width) // 2, (size - lg.height) // 2), lg)
    return canvas

icon(192, .62).save('icons/icon-192.png')
icon(512, .62).save('icons/icon-512.png')
icon(512, .46).save('icons/maskable-512.png')
icon(180, .62).save('icons/apple-touch-icon.png')
icon(48, .72).save('icons/favicon.png')
lg = logo_rgba(120); lg.save('icons/logo.png')
