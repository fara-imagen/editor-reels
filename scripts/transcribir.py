"""Transcribe el video (public/video.mp4 por defecto) en frases cortas con tiempos.

  python3 scripts/transcribir.py [video]
  -> trabajo/transcripcion.json  [{ini, fin, texto}]  e imprime el texto con tiempos.
Revisar el texto contra el guion (nombres propios, marcas) y corregirlo en ese JSON antes de palabras.py.
"""
import os, sys
from comun import RAIZ, audio16k, frases, partir_largas, transcribir, guardar, mmss

v = sys.argv[1] if len(sys.argv) > 1 else os.path.join(RAIZ, "public", "video.mp4")
a = audio16k(v)
tr = transcribir(a, partir_largas(frases(a, 0.18), 6.0, a))
guardar("transcripcion.json", tr)
for f in tr:
    print(f"{mmss(f['ini'])} {f['texto']}")
