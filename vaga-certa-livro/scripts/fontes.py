"""Gera as fontes do livro em pesos fixos e só com as letras do português.

Peso fixo (e não fonte variável) deixa o texto do PDF nítido e selecionável.
Uso: python3 scripts/fontes.py <pasta com shantell-sans-latin-full-normal.woff2 e gabarito-latin-wght-normal.woff2>
"""
import sys
from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

LETRAS = (
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
    "áàâãéêíóôõúüçÁÀÂÃÉÊÍÓÔÕÚÜÇñ .,;:!?¿¡()[]{}<>/\\|@#$%&*+-=_~^'\"“”‘’–—•·ºª°§…«»×½"
)
CORTES = [
    ("shantell-sans-latin-full-normal.woff2", "caneta-500", 500, dict(wght=440, INFM=0, BNCE=4, SPAC=0)),
    ("shantell-sans-latin-full-normal.woff2", "caneta-700", 700, dict(wght=680, INFM=0, BNCE=5, SPAC=0)),
    ("shantell-sans-latin-full-normal.woff2", "caneta-800", 800, dict(wght=800, INFM=25, BNCE=10, SPAC=0)),
    ("gabarito-latin-wght-normal.woff2", "impresso-400", 400, dict(wght=400)),
    ("gabarito-latin-wght-normal.woff2", "impresso-700", 700, dict(wght=700)),
]

def estreita(fonte, k):
    """Aperta a letra na horizontal: cabe mais texto por linha sem diminuir a altura."""
    glyf, hmtx = fonte["glyf"], fonte["hmtx"]
    for nome in fonte.getGlyphOrder():
        g = glyf[nome]
        if g.isComposite():
            for c in g.components:
                c.x = round(c.x * k)
        elif g.numberOfContours > 0:
            g.coordinates.scale((k, 1))
            g.coordinates.toInt()
        avanco, lado = hmtx[nome]
        hmtx[nome] = (round(avanco * k), round(lado * k))
    for nome in fonte.getGlyphOrder():
        glyf[nome].recalcBounds(glyf)


pasta = sys.argv[1].rstrip("/")
for arquivo, nome, peso, eixos in CORTES:
    fonte = instantiateVariableFont(TTFont(f"{pasta}/{arquivo}"), eixos)
    if nome.startswith("caneta"):
        estreita(fonte, 0.95)
    familia = nome.split("-")[0].capitalize()
    for reg in fonte["name"].names:
        if reg.nameID in (1, 16):
            reg.string = f"VC {familia} {peso}"
        elif reg.nameID in (4,):
            reg.string = f"VC {familia} {peso}"
        elif reg.nameID == 6:
            reg.string = f"VC{familia}-{peso}"
    fonte["OS/2"].usWeightClass = peso
    opcoes = Options()
    opcoes.layout_features = ["kern", "mark", "mkmk", "ccmp", "locl", "calt", "liga"]
    opcoes.flavor = "woff2"
    corte = Subsetter(opcoes)
    corte.populate(text=LETRAS)
    corte.subset(fonte)
    fonte.flavor = "woff2"
    fonte.save(f"src/fontes/{nome}.woff2")
    print(nome, len(fonte.getGlyphOrder()), "desenhos")
