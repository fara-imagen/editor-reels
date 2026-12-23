"""Arma public/video.mp4 (1080x1920, 30 fps) de este reel: los 3 videos del molde montados sobre la voz.

  python3 reels/snl-molde/montar.py CARPETA_CRUDOS
CARPETA_CRUDOS: audio.mp4, v0477.mov (vertical), v0496.mov (horizontal), inyeccion.mp4
Cada tramo se corta por separado con cantidad exacta de cuadros y se une con concat.
"""
import json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor

RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
C, TMP = sys.argv[1], os.path.join(RAIZ, "trabajo", "tramos")
os.makedirs(TMP, exist_ok=True)
V, H, I = (os.path.join(C, f) for f in ("v0477.mov", "v0496.mov", "inyeccion.mp4"))
ENC = ["-an", "-c:v", "libx264", "-crf", "14", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-r", "30",
       "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709"]
LLENO = "scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920"
MEJORA = LLENO + ",unsharp=7:7:0.55,eq=contrast=1.09:saturation=1.05"  # el de WhatsApp: un poquito de nitidez y contraste
GIRO = "transpose=2"  # el horizontal girado queda en la misma posición que el vertical


def lineal(p, eje):
    """Expresión de ffmpeg que interpola la posición del eje del brazo entre puntos (t, x, y)."""
    e = str(p[-1][eje])
    for a, b in reversed(list(zip(p, p[1:]))):
        e = f"if(lt(t,{b[0]}),{a[eje]}+({b[eje]}-{a[eje]})*(t-{a[0]})/{b[0] - a[0]:.3f},{e})"
    return e


def eje(p, w=800, h=711):
    x, y = lineal(p, 1), lineal(p, 2)
    return f"crop={w}:{h}:'clip({x}-{w // 2},0,iw-{w})':'clip({y}-{h // 2},0,ih-{h})',scale=1080:960:flags=lanczos,pad=1080:1920:0:0"


EJE_A = [(0, 1100, 300), (.4, 960, 360), (1.2, 705, 405), (2, 495, 450), (2.8, 405, 585), (3.6, 375, 765), (4.4, 411, 780), (5.2, 615, 735), (6, 900, 690)]
EJE_B = [(0, 890, 440), (.9, 915, 405), (1.7, 930, 375), (2.5, 975, 330), (3.3, 1035, 330), (4.1, 1095, 330)]

# (cuadros, entradas [(archivo, inicio, velocidad)], filtro)
T = [
    (306, [(H, 26.4, 1)], f"{GIRO},{LLENO}"),
    (138, [(V, 9.7, 1.45)], "crop=1080:1670:0:250,pad=1080:1920:0:0"),
    (309, [(V, .2, 1), (H, 2.6, 1)], None),
    (165, [(H, 28.8, 1)], eje(EJE_A)),
    (105, [(H, 4.5, 1)], eje(EJE_B)),
    (471, [(H, 10.0, 1)], f"{GIRO},{LLENO}"),
    (132, [(I, 1.2, 1)], MEJORA),
    (84, [(I, 5.6, 9.86)], MEJORA),
    (240, [(I, 33.2, 1)], MEJORA),
    (87, [(I, 39.35, .35)], MEJORA),
    (243, [(I, 40.9, 1)], None),
]


def tramo(k):
    n, ent, f = T[k]
    out = os.path.join(TMP, f"{k:02d}.mp4")
    cmd = ["ffmpeg", "-v", "error", "-y"]
    vel = ent[0][2]
    for a, ini, v in ent:
        cmd += ["-ss", str(ini), "-t", str(n / 30 * v + .3), "-i", a]
    if len(ent) == 2:
        f = (f"[0:v]fps=30,scale=538:960:flags=lanczos,setsar=1[a];[1:v]fps=30,{GIRO},scale=538:960:flags=lanczos,setsar=1[b];"
             "color=0x021F2D:s=1080x1920:r=30[c];[c][a]overlay=0:0[d];[d][b]overlay=542:0,setsar=1")
    elif k == len(T) - 1:  # cuadro congelado, desenfocado y oscuro: fondo del gráfico final
        f = f"select=eq(n\\,0),{MEJORA},gblur=sigma=34,eq=brightness=-0.16:contrast=0.85,loop=-1:1,setpts=N/30/TB"
    else:
        f = f"setpts=(PTS-STARTPTS)/{vel},{'minterpolate=fps=30:mi_mode=blend' if vel < 1 else 'fps=30'},{f}"
    subprocess.run(cmd + ["-filter_complex", f + ",tpad=stop=-1:stop_mode=clone,setsar=1,format=yuv420p", "-frames:v", str(n)] + ENC + [out], check=True)
    r = subprocess.run(["ffprobe", "-v", "error", "-count_packets", "-select_streams", "v", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", out], capture_output=True, text=True).stdout.strip()
    assert int(r.strip(",")) == n, (k, r, n)


with ThreadPoolExecutor(2) as ex:
    list(ex.map(tramo, range(len(T))))
total = sum(x[0] for x in T) / 30
lista = os.path.join(TMP, "lista.txt")
open(lista, "w").write("".join(f"file '{k:02d}.mp4'\n" for k in range(len(T))))
# voz de corrido + sonido real de la máquina, bajito, desde que empieza la inyección
af = (f"[1:a]aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:{total}[v];"
      "[2:a]aresample=48000,aformat=channel_layouts=stereo,asplit=2[i1][i2];"
      "[i1]atrim=1.2:5.6,asetpts=PTS-STARTPTS,volume=-13dB,afade=t=in:d=0.3,afade=t=out:st=4:d=0.4,adelay=49800|49800[m1];"
      "[i2]atrim=33.2:41.1,asetpts=PTS-STARTPTS,volume=-11dB,afade=t=in:d=0.3,afade=t=out:st=7.4:d=0.5,adelay=57000|57000[m2];"
      "[v][m1][m2]amix=inputs=3:normalize=0:duration=first[a]")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-i", lista, "-i", os.path.join(C, "audio.mp4"), "-i", I, "-filter_complex", af,
                "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart",
                os.path.join(RAIZ, "public", "video.mp4")], check=True)
json.dump({"fps": 30, "dur": round(total, 3), "video": "video.mp4"}, open(os.path.join(RAIZ, "src", "meta.json"), "w"))
print("LISTO", total)
