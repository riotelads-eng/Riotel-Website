"""Social preview images (WhatsApp / Facebook / X): one 1200x630 JPG per page in src/assets/og/.
WhatsApp does not reliably show WebP previews, so pages point their og:image at these JPGs.
The product photo is used exactly as it is (only scaled), on the site's dark background with a soft glow.
Run after adding products:  python tools/make_og.py   (then node build.js)"""
import json, os, subprocess
from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.normpath(os.path.join(HERE, "..", "src"))
OUT = os.path.join(SRC, "assets", "og")
FONTS = os.path.join(os.environ["LOCALAPPDATA"], r"Microsoft\Windows\Fonts")
W, H = 1200, 630
BG = (7, 8, 12)

f_tag = ImageFont.truetype(os.path.join(FONTS, "Metropolis-SemiBold.otf"), 24)
f_line = ImageFont.truetype(os.path.join(FONTS, "Metropolis-SemiBold.otf"), 34)
NAME_FONT = os.path.join(FONTS, "Metropolis-Black.otf")
LOGO = Image.open(os.path.join(SRC, "assets", "logo.png")).convert("RGBA")


def hexrgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def fit_name(text, max_w):
    for size in range(130, 50, -4):
        f = ImageFont.truetype(NAME_FONT, size)
        if f.getlength(text) <= max_w:
            return f
    return ImageFont.truetype(NAME_FONT, 50)


def card(item):
    glow = hexrgb(item["glow"])
    im = Image.new("RGB", (W, H), BG)
    # soft coloured glow behind the product
    g = Image.new("L", (W, H), 0)
    ImageDraw.Draw(g).ellipse((640, 40, 1180, 590), fill=150)
    g = g.filter(ImageFilter.GaussianBlur(110))
    im = Image.composite(Image.new("RGB", (W, H), glow), im, g)
    # product, untouched, fitted into the right half
    prod = Image.open(os.path.join(SRC, item["img"].lstrip("/"))).convert("RGBA")
    prod = prod.crop(prod.getchannel("A").point(lambda a: 255 if a > 8 else 0).getbbox())
    k = min(470 / prod.width, 540 / prod.height)
    prod = prod.resize((max(1, round(prod.width * k)), max(1, round(prod.height * k))), Image.LANCZOS)
    im.paste(prod, (910 - prod.width // 2, 315 - prod.height // 2), prod)
    d = ImageDraw.Draw(im)
    # text on the left
    # Metropolis has no middle dot, so the separator is drawn as a bar
    d.text((70, 150), item["tag"].replace(" · ", "  |  "), font=f_tag, fill=glow)
    fn = fit_name(item["name"], 600)
    d.text((66, 190), item["name"], font=fn, fill=(245, 246, 250))
    if item["line"]:
        y = 190 + fn.size + 18
        line = item["line"]
        while f_line.getlength(line) > 600 and " " in line:
            line = line.rsplit(" ", 1)[0]
        d.text((70, y), line, font=f_line, fill=(168, 174, 190))
    # logo bottom-left
    lg = LOGO.copy()
    lg.thumbnail((200, 60))
    im.paste(lg, (70, H - 70 - lg.height), lg)
    return im


def main():
    items = json.loads(subprocess.check_output(["node", os.path.join(HERE, "og_list.js")]))
    os.makedirs(OUT, exist_ok=True)
    for it in items:
        card(it).save(os.path.join(OUT, it["file"] + ".jpg"), quality=86, optimize=True, progressive=True)
    print(f"{len(items)} preview images -> {OUT}")


if __name__ == "__main__":
    main()
