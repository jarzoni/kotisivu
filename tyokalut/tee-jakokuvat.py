r"""Luo sivuston jakokuvat (og-kuva.jpg ja og-kuva-en.jpg, 1200x630) sekä kotinäyttökuvakkeen.

Käyttö:  python tee-jakokuvat.py            (kuvat kansioon sivusto\)
Tarvitsee Pillow-kirjaston ja Windowsin Segoe UI -fontit.
"""
import os
from PIL import Image, ImageDraw, ImageFont

SITE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "sivusto")
F = r"C:\Windows\Fonts"
bold = lambda s: ImageFont.truetype(os.path.join(F, "segoeuib.ttf"), s)
reg = lambda s: ImageFont.truetype(os.path.join(F, "segoeui.ttf"), s)
semi = lambda s: ImageFont.truetype(os.path.join(F, "seguisb.ttf"), s) if os.path.exists(os.path.join(F, "seguisb.ttf")) else bold(s)

BG, TEXT, MUTED, ACCENT, OK = "#f6f6f3", "#16191f", "#5a616e", "#1f5f8b", "#1f8a5b"

TEKSTIT = {
    "og-kuva.jpg": ("IT-tradenomiopiskelija",
                    "Ohjelmistokehitys · IT-tuki · Linux-palvelimet",
                    "Avoinna työ- ja harjoittelutarjouksille",
                    "annatöitä.fi"),
    "og-kuva-en.jpg": ("Business IT student",
                       "Software development · IT support · Linux servers",
                       "Open to job and internship offers",
                       "annatöitä.fi/en"),
}


def jakokuva(tiedosto, rooli, alue, merkki, osoite):
    W, H = 1200, 630
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)

    # Valokuva oikealle koko korkeudelle
    photo = Image.open(os.path.join(SITE, "kuva.webp")).convert("RGB")
    pw = 440
    scaled = photo.resize((round(photo.width * H / photo.height), H), Image.LANCZOS)
    left = (scaled.width - pw) // 2
    img.paste(scaled.crop((left, 0, left + pw, H)), (W - pw, 0))

    d.rectangle((0, 0, 12, H), fill=ACCENT)
    x = 76
    d.rounded_rectangle((x, 70, x + 64, 134), radius=14, fill=ACCENT)
    d.text((x + 32, 102), "KP", font=bold(28), fill="white", anchor="mm")

    d.text((x, 200), "Kari-Matti Pelto", font=bold(68), fill=TEXT)
    d.text((x, 292), rooli, font=semi(40), fill=ACCENT)
    d.text((x, 352), alue, font=reg(28), fill=MUTED)

    f = reg(24)
    tw = d.textlength(merkki, font=f)
    by = 430
    d.rounded_rectangle((x, by, x + tw + 64, by + 48), radius=24, fill="white", outline="#e3e3de", width=2)
    d.ellipse((x + 20, by + 18, x + 32, by + 30), fill=OK)
    d.text((x + 44, by + 24), merkki, font=f, fill=MUTED, anchor="lm")

    d.text((x, 540), osoite, font=bold(32), fill=ACCENT)
    img.save(os.path.join(SITE, tiedosto), quality=88, optimize=True, progressive=True)


def kuvake():
    S = 180
    icon = Image.new("RGB", (S, S), ACCENT)
    ImageDraw.Draw(icon).text((S / 2, S / 2 + 2), "KP", font=bold(78), fill="white", anchor="mm")
    icon.save(os.path.join(SITE, "apple-touch-icon.png"), optimize=True)


if __name__ == "__main__":
    for nimi, tekstit in TEKSTIT.items():
        jakokuva(nimi, *tekstit)
    kuvake()
    print("Jakokuvat ja kuvake tehty kansioon", SITE)
