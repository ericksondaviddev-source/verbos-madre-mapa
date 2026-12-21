"""Genera los iconos PWA de Verbos Madre (arena + mar + estrella coral)."""
from pathlib import Path
from PIL import Image, ImageDraw
import math

OUT = Path(__file__).resolve().parent.parent / "public"
OUT.mkdir(parents=True, exist_ok=True)


def star(cx, cy, outer, inner, points=5):
    verts = []
    for i in range(points * 2):
        angle = math.pi / 2 + i * math.pi / points
        radius = outer if i % 2 == 0 else inner
        verts.append((cx + radius * math.cos(angle), cy - radius * math.sin(angle)))
    return verts


for size in (192, 512):
    img = Image.new("RGBA", (size, size), "#FFF8EC")
    d = ImageDraw.Draw(img)
    pad = int(size * 0.08)
    d.rounded_rectangle((0, 0, size - 1, size - 1), radius=int(size * 0.22), fill="#0E7C86")
    cx = cy = size / 2
    d.ellipse((cx - size * 0.30, cy - size * 0.30, cx + size * 0.30, cy + size * 0.30), fill="#FFF8EC")
    d.polygon(star(cx, cy, size * 0.24, size * 0.10), fill="#FF7A59")
    img.save(OUT / f"icon-{size}.png", optimize=True)
    print(f"icon-{size}.png")