#!/usr/bin/env python3
"""Generate neutral placeholder images for the portfolio site.

These are NOT real screenshots — replace them with actual photos/screenshots
once Aiden provides them.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path("/workspace/portfolio-site/public")
FONT_BOLD = "/usr/local/lib/python3.12/site-packages/matplotlib/mpl-data/fonts/ttf/DejaVuSans-Bold.ttf"
FONT_REG = "/usr/local/lib/python3.12/site-packages/matplotlib/mpl-data/fonts/ttf/DejaVuSans.ttf"

TEAL = (31, 141, 147)
TEAL_DARK = (38, 160, 166)
INK = (24, 24, 27)


def font(path, size):
    return ImageFont.truetype(path, size)


def wrap(draw, text, fnt, max_width):
    words = text.split()
    lines, cur = [], ""
    for w in words:
        trial = (cur + " " + w).strip()
        if draw.textlength(trial, font=fnt) <= max_width:
            cur = trial
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def vertical_gradient(size, top, bottom):
    w, h = size
    img = Image.new("RGB", size)
    px = img.load()
    for y in range(h):
        t = y / max(1, h - 1)
        c = tuple(int(top[i] + (bottom[i] - top[i]) * t) for i in range(3))
        for x in range(w):
            px[x, y] = c
    return img


def make_project_card(path, title, subtitle, light=True):
    w, h = 1260, 600
    if light:
        bg = vertical_gradient((w, h), (232, 246, 246), (248, 250, 250))
        title_c, sub_c, accent, deco = TEAL, (63, 63, 70), TEAL, (200, 230, 232)
    else:
        bg = vertical_gradient((w, h), (24, 24, 27), (39, 39, 42))
        title_c, sub_c, accent, deco = TEAL_DARK, (212, 212, 216), TEAL_DARK, (45, 75, 78)

    d = ImageDraw.Draw(bg)
    # decorative circles / grid on the right
    d.ellipse((880, -120, 1480, 480), outline=deco, width=6)
    d.ellipse((980, 260, 1320, 600), outline=deco, width=3)
    for i in range(1, 6):
        x = 860 + i * 70
        d.line((x, 0, x - 200, h), fill=deco, width=1)

    # accent bar
    d.rounded_rectangle((60, 96, 132, 110), radius=7, fill=accent)

    t_font = font(FONT_BOLD, 62)
    s_font = font(FONT_REG, 28)
    small = font(FONT_REG, 22)

    y = 140
    lines = wrap(d, title, t_font, 760)
    for line in lines[:3]:
        d.text((60, y), line, font=t_font, fill=title_c)
        y += 76

    y += 14
    for line in wrap(d, subtitle, s_font, 720)[:2]:
        d.text((60, y), line, font=s_font, fill=sub_c)
        y += 38

    d.text(
        (60, h - 70),
        "Placeholder image — replace with a real screenshot",
        font=small,
        fill=sub_c,
    )

    path.parent.mkdir(parents=True, exist_ok=True)
    bg.save(path, "WEBP", quality=88)
    print("wrote", path)


def make_hero_placeholder(path):
    size = 425
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    # dark rounded square (will be mapped to the duotone dark color)
    d.rounded_rectangle((12, 12, size - 12, size - 12), radius=96, fill=(12, 46, 49, 255))
    # ring
    d.ellipse((56, 56, size - 56, size - 56), outline=(240, 255, 255, 255), width=10)
    f = font(FONT_BOLD, 150)
    text = "JP"
    bbox = d.textbbox((0, 0), text, font=f)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    d.text(((size - tw) / 2 - bbox[0], (size - th) / 2 - bbox[1] - 6), text, font=f, fill=(245, 255, 255, 255))
    img.save(path)
    print("wrote", path)


def make_favicon(path):
    img = Image.new("RGB", (64, 64), TEAL)
    d = ImageDraw.Draw(img)
    f = font(FONT_BOLD, 34)
    text = "JP"
    bbox = d.textbbox((0, 0), text, font=f)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    d.text(((64 - tw) / 2 - bbox[0], (64 - th) / 2 - bbox[1] - 1), text, font=f, fill=(255, 255, 255))
    img.save(path, format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])
    print("wrote", path)


def make_og(path):
    w, h = 1208, 630
    bg = vertical_gradient((w, h), (18, 80, 84), (24, 24, 27))
    d = ImageDraw.Draw(bg)
    d.ellipse((820, -200, 1500, 480), outline=(45, 120, 125), width=8)
    d.ellipse((960, 300, 1360, 700), outline=(45, 120, 125), width=4)

    d.rounded_rectangle((64, 110, 136, 124), radius=7, fill=(110, 220, 224))
    d.text((64, 150), "Junhyun Park", font=font(FONT_BOLD, 88), fill=(255, 255, 255))
    d.text(
        (64, 270),
        "Computer Science Student @ University of Michigan ('28)",
        font=font(FONT_BOLD, 34),
        fill=(160, 236, 238),
    )
    d.text(
        (64, 320),
        "Software & Gameplay Engineering",
        font=font(FONT_REG, 34),
        fill=(212, 212, 216),
    )
    d.text(
        (64, 520),
        "2junhyunpark@gmail.com  ·  github.com/AidenPark406  ·  linkedin.com/in/junhyun-park-7164532b3",
        font=font(FONT_REG, 22),
        fill=(212, 212, 216),
    )
    bg.save(path)
    print("wrote", path)


def main():
    proj = ROOT / "images" / "projects"
    cards = [
        ("mahjongCnn", "Riichi Mahjong CNN", "CNN models across 1,222,206 game states · Pioneer Research Program"),
        ("rhythmHardware", "Rhythm Game Hardware", "Mini Sound Voltex controllers · full-size maimai arcade cabinet"),
        ("tutorMatch", "TutorMatch", "Web platform matching students with tutors"),
        ("playtesting", "Game Playtesting", "Skyline Dreams: City Builder · Antimatter Dimensions: Endgame"),
        ("websites", "Reboot Youth / King Academy", "Online STEM tutoring · Responsive websites"),
        ("designPatent", "U.S. Design Patents", "Ergonomic game controller · multi-purpose eraser"),
    ]
    for slug, title, subtitle in cards:
        make_project_card(proj / f"{slug}Light.webp", title, subtitle, light=True)
        make_project_card(proj / f"{slug}Dark.webp", title, subtitle, light=False)

    make_hero_placeholder(ROOT / "images" / "heroProfile.png")
    make_favicon(ROOT / "favicon.ico")
    make_og(ROOT / "static" / "homepage.png")


if __name__ == "__main__":
    main()
