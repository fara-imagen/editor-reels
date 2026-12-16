"""Tiempos palabra por palabra para los subtítulos.

  python3 scripts/palabras.py [video]
Lee trabajo/transcripcion.json (ya corregido) y reparte cada palabra dentro de su frase según dónde hay voz
(energía del audio) y el largo de la palabra (sílabas). Escribe src/words.json.
"""
import json, os, re, sys
import numpy as np
from comun import RAIZ, audio16k, energia_db, umbral, leer

v = sys.argv[1] if len(sys.argv) > 1 else os.path.join(RAIZ, "public", "video.mp4")
db = energia_db(audio16k(v))
voz = (db > umbral(db, 8)).astype(float)
for i in range(1, len(voz) - 4):  # cerrar huecos de < 40 ms dentro de una palabra
    if voz[i] == 0 and voz[i - 1] == 1 and voz[i + 1:i + 5].max() == 1:
        voz[i] = 1


def peso(w):
    return max(1, len(re.findall(r"[aeiouáéíóúü]+", w.lower()))) + 0.35 * len(w) / 4


out = []
for f in leer("transcripcion.json"):
    toks = f["texto"].split()
    if not toks:
        continue
    i0, i1 = int(f["ini"] * 100), max(int(f["fin"] * 100), int(f["ini"] * 100) + 2)
    seg = voz[i0:i1]
    cum = np.cumsum(seg)
    tot = cum[-1] if cum[-1] > 0 else 1
    if cum[-1] == 0:
        cum = np.arange(1, len(seg) + 1, dtype=float); tot = cum[-1]
    w = np.array([peso(t) for t in toks])
    cw = np.concatenate([[0], np.cumsum(w)]) / w.sum()
    at = lambda fr: (i0 + min(int(np.searchsorted(cum, fr * tot)), len(seg) - 1)) / 100
    for j, t in enumerate(toks):
        s, e = at(cw[j] + 1e-6), at(cw[j + 1])
        out.append({"w": t, "s": round(s, 3), "e": round(max(e, s + 0.08), 3)})

with open(os.path.join(RAIZ, "src", "words.json"), "w", encoding="utf-8") as fh:
    json.dump(out, fh, ensure_ascii=False, separators=(",", ":"))
print(f"{len(out)} palabras -> src/words.json")
