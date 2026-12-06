#!/usr/bin/env python3
"""Generates share image, blog covers, favicon. Fonts from /tmp/fonts (npm @fontsource)."""
import sys, pathlib
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from posts import POSTS

ROOT = pathlib.Path(__file__).resolve().parent.parent
F = "/tmp/fonts/"
SDG = ["#E5243B","#DDA63A","#4C9F38","#C5192D","#FF3A21","#26BDE2","#FCC30B","#A21942","#FD6925","#DD1367","#FD9D24","#BF8B2E","#3F7E44","#0A97D9","#56C02B","#00689D","#19486A"]
BRAND, INK, GOLD, SOFT = "#D91B5C", "#1B1420", "#F7A81B", "#FCE8EF"
f = lambda n, s: ImageFont.truetype(F + n, s)

def stripe(d, y, w, h):
    seg = w / 17
    for i, c in enumerate(SDG):
        d.rectangle([int(i * seg), y, int((i + 1) * seg) + 1, y + h], fill=c)

def wrap(d, text, font, maxw):
    words, lines, cur = text.split(), [], ""
    for wd in words:
        t = (cur + " " + wd).strip()
        if d.textlength(t, font=font) <= maxw: cur = t
        else: lines.append(cur); cur = wd
    lines.append(cur); return lines

def dots(d, W, H, color):
    for x in range(620, W, 28):
        for y in range(40, H - 40, 28):
            d.ellipse([x, y, x + 3, y + 3], fill=color)

def cover(title, cat, path_webp_big, path_webp_small, path_og):
    W, H = 1200, 630
    im = Image.new("RGB", (W, H), BRAND)
    d = ImageDraw.Draw(im)
    for r in range(380, 0, -6):  # gold glow
        a = int(255 * (1 - r / 380) * .35)
        d.ellipse([W - 260 - r, H - 120 - r, W - 260 + r, H - 120 + r], fill=tuple(int(BRAND.lstrip('#')[i:i+2],16)*(255-a)//255 + int(GOLD.lstrip('#')[i:i+2],16)*a//255 for i in (0,2,4)))
    dots(d, W, H, "#E4447A")
    stripe(d, 0, W, 10)
    d.text((70, 70), cat.upper(), font=f("bg600.ttf", 26), fill=GOLD)
    font = f("is.ttf", 70)
    lines = wrap(d, title, font, 980)
    if len(lines) > 4: font = f("is.ttf", 58); lines = wrap(d, title, font, 1000)
    y = 130
    for ln in lines:
        d.text((70, y), ln, font=font, fill="white"); y += int(font.size * 1.08)
    d.text((70, H - 90), "Mobin ", font=f("bg600.ttf", 32), fill="white")
    d.text((70 + d.textlength("Mobin ", font=f("bg600.ttf", 32)), H - 96), "Shuvro", font=f("is-it.ttf", 40), fill=GOLD)
    im.save(path_og, "JPEG", quality=85, optimize=True)
    im.save(path_webp_big, "WEBP", quality=80, method=6)
    im.resize((600, 315), Image.LANCZOS).save(path_webp_small, "WEBP", quality=80, method=6)

def og_main():
    W, H = 1200, 630
    im = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(im)
    dots(d, W, H, "#F3C6D6")
    stripe(d, 0, W, 12)
    d.text((80, 120), "ROTARACT DISTRICT 3281 · DHAKA", font=f("bg600.ttf", 26), fill=BRAND)
    d.text((80, 170), "Mobin", font=f("bg600.ttf", 130), fill=INK)
    d.text((80, 300), "Shuvro", font=f("is-it.ttf", 150), fill=BRAND)
    d.text((80, 480), "Rotaractor · Marketer · Entrepreneur", font=f("bg400.ttf", 38), fill="#4A4150")
    im.save(ROOT / "img/og.jpg", "JPEG", quality=86, optimize=True)

if __name__ == "__main__":
    (ROOT / "img").mkdir(exist_ok=True); (ROOT / "blogs/opt").mkdir(parents=True, exist_ok=True); (ROOT / "blogs/og").mkdir(parents=True, exist_ok=True)
    og_main()
    for p in POSTS:
        cover(p["title"], p["cat"], ROOT / f"blogs/opt/blog-{p['n']}-1200.webp", ROOT / f"blogs/opt/blog-{p['n']}-600.webp", ROOT / f"blogs/og/blog-{p['n']}.jpg")
    (ROOT / "img/favicon.svg").write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#D91B5C"/><text x="32" y="45" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="40" fill="#fff">S</text><rect y="58" width="64" height="6" fill="#F7A81B"/></svg>')
    print("images done")
