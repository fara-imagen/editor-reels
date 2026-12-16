"""Paso opcional: cortar silencios y elegir tomas.

  python3 scripts/cortes.py analizar crudo.mp4
      Divide el crudo en frases (por silencios), las transcribe y marca las tomas repetidas.
      Escribe trabajo/frases.json e imprime una lista corta:  #n  inicio-fin  texto   [REPITE -> #m]

  python3 scripts/cortes.py aplicar crudo.mp4 salida.mp4 [--quitar 3,5,8-10] [--pausa 0.12]
      Une las frases que quedan, sin silencios. Por defecto quita las marcadas como repetidas
      (se queda la ÚLTIMA toma). --quitar reemplaza esa elección. --pausa = aire que se deja en cada unión.
"""
import argparse, difflib, re, subprocess, unicodedata
from comun import audio16k, frases, partir_largas, transcribir, guardar, leer, mmss


def norm(s):
    s = unicodedata.normalize("NFD", s.lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9ñ ]", " ", s).split()


def repetidas(fr):
    """Una frase es retoma si una frase posterior (dentro de las 6 siguientes) arranca igual o se parece mucho."""
    toks = [norm(f["texto"]) for f in fr]
    for i, a in enumerate(toks):
        fr[i]["repite"] = None
        if not a:
            continue
        for j in range(i + 1, min(len(fr), i + 7)):
            b = toks[j]
            if not b:
                continue
            k = min(len(a), len(b), 4)
            mismo_inicio = k >= 2 and a[:k] == b[:k]
            parecido = difflib.SequenceMatcher(None, a, b).ratio() >= 0.6
            corta = len(a) <= 3 and b[: len(a)] == a  # arranque abortado ("No siempre... No siempre la mejor")
            if mismo_inicio or parecido or corta:
                fr[i]["repite"] = j
                break
    return fr


def rangos(txt):
    out = set()
    for p in txt.split(","):
        p = p.strip()
        if "-" in p:
            a, b = p.split("-")
            out.update(range(int(a), int(b) + 1))
        elif p:
            out.add(int(p))
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("modo", choices=["analizar", "aplicar"])
    ap.add_argument("crudo")
    ap.add_argument("salida", nargs="?")
    ap.add_argument("--quitar")
    ap.add_argument("--pausa", type=float, default=0.12)
    ap.add_argument("--silencio", type=float, default=0.35, help="silencio mínimo que separa frases (s)")
    o = ap.parse_args()

    if o.modo == "analizar":
        a = audio16k(o.crudo)
        tr = partir_largas(frases(a, o.silencio), 12.0, a)
        fr = repetidas(transcribir(a, tr))
        guardar("frases.json", fr)
        total = len(a) / 16000
        quedan = sum(f["fin"] - f["ini"] for i, f in enumerate(fr) if f["repite"] is None)
        for i, f in enumerate(fr):
            marca = f"   [REPITE -> #{f['repite']}]" if f["repite"] is not None else ""
            print(f"#{i} {mmss(f['ini'])}-{mmss(f['fin'])} {f['texto']}{marca}")
        print(f"Crudo {total:.1f} s -> sin silencios ni retomas ~{quedan + 0.12 * len(fr):.1f} s")
        return

    fr = leer("frases.json")
    quitar = rangos(o.quitar) if o.quitar else {i for i, f in enumerate(fr) if f.get("repite") is not None}
    keep = [f for i, f in enumerate(fr) if i not in quitar]
    m = o.pausa / 2
    segs = []
    for f in keep:
        s, e = max(0, f["ini"] - m - 0.04), f["fin"] + m
        if segs and s <= segs[-1][1]:
            segs[-1][1] = e
        else:
            segs.append([s, e])
    fl, cat = [], ""
    for i, (s, e) in enumerate(segs):
        fl.append(f"[0:v]trim={s:.3f}:{e:.3f},setpts=PTS-STARTPTS[v{i}]")
        fl.append(f"[0:a]atrim={s:.3f}:{e:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,"
                  f"afade=t=out:st={max(0, e - s - 0.012):.3f}:d=0.012[a{i}]")
        cat += f"[v{i}][a{i}]"
    fl.append(f"{cat}concat=n={len(segs)}:v=1:a=1[v][a]")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", o.crudo, "-filter_complex", ";".join(fl), "-map", "[v]", "-map", "[a]",
                    "-c:v", "libx264", "-crf", "14", "-preset", "medium", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "256k",
                    "-movflags", "+faststart", o.salida], check=True)
    print(f"LISTO {o.salida}: {len(keep)} frases, {sum(e - s for s, e in segs):.1f} s")


if __name__ == "__main__":
    main()
