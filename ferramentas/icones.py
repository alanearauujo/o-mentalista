#!/usr/bin/env python3
"""Gera os ícones do app (o sorriso vermelho na parede escura). Rode uma vez: python ferramentas/icones.py"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

RAIZ = Path(__file__).resolve().parent.parent
FUNDO, PAREDE, TINTA = (18, 15, 13), (34, 28, 24), (200, 22, 29)


def desenhar(lado: int, margem: float) -> Image.Image:
    k = 4  # desenha grande e reduz, para as bordas ficarem lisas
    L = lado * k
    im = Image.new("RGB", (L, L), FUNDO)
    d = ImageDraw.Draw(im)
    d.ellipse([L * .05, L * .05, L * .95, L * .95], fill=PAREDE)
    im = im.filter(ImageFilter.GaussianBlur(L * .06))
    d = ImageDraw.Draw(im)
    m = L * margem
    s = (L - 2 * m) / 200  # coordenadas do sorriso do jogo (viewBox 200)
    P = lambda x, y: (m + x * s, m + y * s)
    w = lambda v: max(1, int(v * s))
    d.arc([*P(22, 22), *P(178, 178)], 0, 360, fill=TINTA, width=w(9))
    for x, y1, y2 in ((73, 70, 92), (128, 68, 90)):
        d.line([P(x, y1), P(x, y2)], fill=TINTA, width=w(11))
        for y in (y1, y2):
            cx, cy = P(x, y); r = w(11) / 2; d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=TINTA)
    d.arc([*P(56, 70), *P(146, 150)], 25, 160, fill=TINTA, width=w(9))
    for x, y1, y2 in ((72, 136, 158), (128, 132, 162), (100, 146, 160), (171, 120, 154)):
        d.line([P(x, y1), P(x, y2)], fill=TINTA, width=w(5))
        cx, cy = P(x, y2); r = w(5) * .9; d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=TINTA)
    return im.resize((lado, lado), Image.LANCZOS)


if __name__ == "__main__":
    pasta = RAIZ / "icones"; pasta.mkdir(exist_ok=True)
    desenhar(192, .12).save(pasta / "icone-192.png")
    desenhar(512, .12).save(pasta / "icone-512.png")
    desenhar(512, .22).save(pasta / "icone-mascara-512.png")  # área segura para ícones recortados (Android)
    desenhar(180, .14).save(pasta / "icone-apple-180.png")
    desenhar(64, .08).save(pasta / "favicon.png")
    print("Ícones gerados em icones/")
