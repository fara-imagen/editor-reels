"""Mezcla el audio ORIGINAL (sin tocarlo) con los SFX de src/data.ts.

  python3 scripts/mix.py --audio salida.mp3          -> solo audio (vista previa)
  python3 scripts/mix.py video_mudo.mp4 salida.mp4   -> video final con audio
"""
import glob, os, re, subprocess, sys
from comun import RAIZ

meta = open(os.path.join(RAIZ, "src", "data.ts"), encoding="utf-8").read()
sfx = re.findall(r"\{\s*t:\s*([\d.]+),\s*f:\s*'([\w-]+)',\s*v:\s*([\d.]+)\s*\}", meta)
orig = os.path.join(RAIZ, "public", "video.mp4")
ins, fl = ["-i", orig], []
for i, (t, f, v) in enumerate(sfx):
    p = glob.glob(os.path.join(RAIZ, "public", "sfx", f + ".*"))
    if not p:
        sys.exit(f"No existe el SFX '{f}' en public/sfx")
    ms = int(float(t) * 1000)
    ins += ["-i", p[0]]
    fl.append(f"[{i + 1}:a]aresample=48000,aformat=channel_layouts=stereo,volume={v},adelay={ms}|{ms}[s{i}]")
m = "".join(f"[s{i}]" for i in range(len(sfx)))
n_in = len(sfx) + 1
# Música de fondo opcional: public/musica.mp3, volumen en dB con MUSICA_DB en src/data.ts (ej. -27), fundido al final.
mus = os.path.join(RAIZ, "public", "musica.mp3")
mdb = re.search(r"MUSICA_DB\s*=\s*(-?[\d.]+)", meta)
if os.path.exists(mus) and mdb:
    dur = float(re.search(r'"dur":\s*([\d.]+)', open(os.path.join(RAIZ, "src", "meta.json")).read()).group(1))
    ins += ["-i", mus]
    # MUSICA_SUBE = [t, dB] (opcional): desde t la música sube a ese volumen (tramo sin voz), con 1 s de rampa.
    sube = re.search(r"MUSICA_SUBE[^=\n]*=\s*\[([\d.]+),\s*(-?[\d.]+)\]", meta)
    vol = f"{mdb.group(1)}dB"
    if sube:
        t0, v0, v1 = float(sube.group(1)), 10 ** (float(mdb.group(1)) / 20), 10 ** (float(sube.group(2)) / 20)
        vol = f"'{v0:.5f}+({v1:.5f}-{v0:.5f})*clip(t-{t0},0,1)':eval=frame"
    fl.append(f"[{n_in}:a]aresample=48000,aformat=channel_layouts=stereo,volume={vol},"
              f"afade=t=in:d=0.6,afade=t=out:st={max(0, dur - 1.8):.2f}:d=1.8[mus]")
    m += "[mus]"
    n_in += 1
fl.append(f"[0:a]aresample=48000,aformat=channel_layouts=stereo[v];[v]{m}amix=inputs={n_in}:normalize=0:duration=first[a]")
if sys.argv[1] == "--audio":
    cmd = ins + ["-filter_complex", ";".join(fl), "-map", "[a]", "-c:a", "libmp3lame", "-b:a", "160k", sys.argv[2]]
else:
    n = n_in
    cmd = ins + ["-i", sys.argv[1], "-filter_complex", ";".join(fl), "-map", f"{n}:v", "-map", "[a]", "-c:v", "copy",
                 "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", sys.argv[2]]
subprocess.run(["ffmpeg", "-v", "error", "-y"] + cmd, check=True)
