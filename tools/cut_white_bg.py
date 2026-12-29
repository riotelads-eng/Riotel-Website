"""Removes the plain white background around a product photo (JPG on white) so it sits on the site's dark pages.
Only the background connected to the image border is removed (flood fill), so white parts INSIDE the product
(e.g. the white Riotel logo text) stay untouched. The product itself is not changed, only trimmed and scaled.
Usage: python tools/cut_white_bg.py <in.jpg> <out.webp> [width]"""
import sys
from PIL import Image, ImageDraw, ImageFilter, ImageChops

src, out = sys.argv[1], sys.argv[2]
width = int(sys.argv[3]) if len(sys.argv) > 3 else 1400

im = Image.open(src).convert("RGB")
# near-white pixels
lum = im.convert("L")
white = Image.eval(ImageChops.darker(ImageChops.darker(*im.split()[:2]), im.split()[2]), lambda v: 255 if v > 232 else 0)
# keep only the white that touches the border: flood-fill a marker from the corners and edges
mark = white.copy()
W, H = mark.size
for x in range(0, W, max(1, W // 60)):
    for y in (0, H - 1):
        if mark.getpixel((x, y)) == 255:
            ImageDraw.floodfill(mark, (x, y), 128)
for y in range(0, H, max(1, H // 30)):
    for x in (0, W - 1):
        if mark.getpixel((x, y)) == 255:
            ImageDraw.floodfill(mark, (x, y), 128)
bg = mark.point(lambda v: 255 if v == 128 else 0)
# soft 1-2 px edge so the outline is smooth on dark backgrounds
alpha = ImageChops.invert(bg).filter(ImageFilter.GaussianBlur(1.2))
rgba = im.copy()
rgba.putalpha(alpha)
rgba = rgba.crop(alpha.point(lambda a: 255 if a > 10 else 0).getbbox())
k = width / rgba.width
rgba = rgba.resize((width, round(rgba.height * k)), Image.LANCZOS)
rgba.save(out, "WEBP", quality=90, method=6)
print("saved", out, rgba.size)
