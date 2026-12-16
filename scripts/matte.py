"""Recorte de silueta (Robust Video Matting) para poner gráficos DETRÁS de la persona.

  python3 scripts/matte.py [video] [salida]   (por defecto public/video.mp4 -> public/persona.webm)
Saca la máscara cuadro a cuadro (~5 cuadros/s en CPU) y arma un WebM VP9 con transparencia.
"""
import os, subprocess, sys, time
import numpy as np, onnxruntime as ort
from comun import RAIZ, MODELOS

src = sys.argv[1] if len(sys.argv) > 1 else os.path.join(RAIZ, "public", "video.mp4")
out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(RAIZ, "public", "persona.webm")
mascara = os.path.join(RAIZ, "trabajo", "mascara.mp4")
os.makedirs(os.path.dirname(mascara), exist_ok=True)
info = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height,r_frame_rate",
                       "-of", "csv=p=0", src], capture_output=True, text=True).stdout.strip().split(",")
W, H, FR = int(info[0]), int(info[1]), info[2]
so = ort.SessionOptions(); so.intra_op_num_threads = os.cpu_count() or 4
sess = ort.InferenceSession(os.path.join(MODELOS, "rvm_resnet50_fp32.onnx"), so, providers=["CPUExecutionProvider"])
dsr = np.array([0.25], np.float32)
dec = subprocess.Popen(["ffmpeg", "-v", "error", "-i", src, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "gray", "-s", f"{W}x{H}", "-r", FR, "-i", "-",
                        "-c:v", "libx264", "-crf", "10", "-pix_fmt", "yuv420p", mascara], stdin=subprocess.PIPE)
rec = [np.zeros((1, 1, 1, 1), np.float32)] * 4
n, t0 = 0, time.time()
while True:
    buf = dec.stdout.read(W * H * 3)
    if len(buf) < W * H * 3:
        break
    x = np.frombuffer(buf, np.uint8).reshape(H, W, 3).transpose(2, 0, 1)[None].astype(np.float32) / 255
    _, pha, *rec = sess.run(None, {"src": x, "r1i": rec[0], "r2i": rec[1], "r3i": rec[2], "r4i": rec[3], "downsample_ratio": dsr})
    enc.stdin.write((np.clip(pha[0, 0], 0, 1) * 255 + .5).astype(np.uint8).tobytes())
    n += 1
    if n % 300 == 0:
        print(f"{n} cuadros, {n / (time.time() - t0):.1f}/s", flush=True)
enc.stdin.close(); enc.wait()
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-i", mascara, "-filter_complex",
                "[1:v]format=gray[m];[0:v][m]alphamerge,format=yuva420p[o]", "-map", "[o]", "-an",
                "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p", "-b:v", "0", "-crf", "28", "-row-mt", "1",
                "-deadline", "good", "-cpu-used", "4", "-auto-alt-ref", "0", out], check=True)
print(f"LISTO {out} ({n} cuadros)")
