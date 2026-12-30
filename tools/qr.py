#!/usr/bin/env python3
"""Erzeugt den QR-Code eines Restaurants als SVG (Druckerei) und PNG.

  pip install "qrcode[pil]"
  python tools/qr.py jovanotti
"""
import re, sys
from pathlib import Path
import qrcode
from qrcode.constants import ERROR_CORRECT_Q
from qrcode.image.svg import SvgPathImage

if len(sys.argv) != 2 or not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", sys.argv[1]):
    sys.exit("Kullanım: python tools/qr.py restoran-adi   (küçük harf, rakam ve tire)")
slug = sys.argv[1]
# Trailing slash: skips the server's redirect, so the menu opens one step faster.
url = f"https://speiseklick.com/{slug}/"
out = Path(__file__).resolve().parent.parent / "qr"
out.mkdir(exist_ok=True)
qr = qrcode.QRCode(error_correction=ERROR_CORRECT_Q, border=4, box_size=40)
qr.add_data(url)
qr.make(fit=True)
qr.make_image(image_factory=SvgPathImage).save(str(out / f"{slug}.svg"))
qr.make_image().save(out / f"{slug}.png")
print(url, "->", out / f"{slug}.svg", "+ .png")
