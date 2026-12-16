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
fl.append(f"[0:a]aresample=48000,aformat=channel_layouts=stereo[v];[v]{m}amix=inputs={len(sfx) + 1}:normalize=0:duration=first[a]")
if sys.argv[1] == "--audio":
    cmd = ins + ["-filter_complex", ";".join(fl), "-map", "[a]", "-c:a", "libmp3lame", "-b:a", "160k", sys.argv[2]]
else:
    n = len(sfx) + 1
    cmd = ins + ["-i", sys.argv[1], "-filter_complex", ";".join(fl), "-map", f"{n}:v", "-map", "[a]", "-c:v", "copy",
                 "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", sys.argv[2]]
subprocess.run(["ffmpeg", "-v", "error", "-y"] + cmd, check=True)
