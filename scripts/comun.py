"""Funciones compartidas: leer audio, medir energía, cortar en frases y transcribir con Whisper (sherpa-onnx)."""
import json, os, subprocess, sys
import numpy as np

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TRABAJO = os.path.join(RAIZ, "trabajo")
MODELOS = os.environ.get("MODELOS_REELS", os.path.join(os.path.expanduser("~"), ".cache", "editor-reels"))
SR = 16000


def audio16k(video):
    """Audio mono a 16 kHz como float32."""
    out = subprocess.run(["ffmpeg", "-v", "error", "-i", video, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(out, dtype=np.float32)


def energia_db(a, paso=0.01):
    """Energía en dB cada 10 ms."""
    h = int(SR * paso)
    n = len(a) // h
    e = np.sqrt(np.mean(a[: n * h].reshape(n, h) ** 2, axis=1))
    return 20 * np.log10(e + 1e-9)


def umbral(db, extra=8):
    """Umbral voz/silencio: el piso de ruido (percentil 15) + extra dB."""
    return np.percentile(db, 15) + extra


def frases(a, min_silencio=0.30, extra=8):
    """Tramos con voz separados por silencios de al menos min_silencio s. Devuelve [(ini, fin), ...] en segundos."""
    db = energia_db(a)
    voz = db > umbral(db, extra)
    # rellenar huecos cortos dentro de palabras (<60 ms)
    tramos, i, n = [], 0, len(voz)
    while i < n:
        if voz[i]:
            j = i
            while j < n and voz[j]:
                j += 1
            tramos.append([i, j])
            i = j
        else:
            i += 1
    unidos = []
    for t in tramos:
        if unidos and (t[0] - unidos[-1][1]) * 0.01 < min_silencio:
            unidos[-1][1] = t[1]
        else:
            unidos.append(t)
    # descartar ruidos sueltos de menos de 120 ms
    return [(round(s * 0.01, 2), round(e * 0.01, 2)) for s, e in unidos if (e - s) >= 12]


def partir_largas(tr, maximo=8.0, a=None):
    """Whisper trabaja mejor con tramos de menos de ~8 s: parte los largos en su pausa más profunda."""
    out = []
    db = energia_db(a) if a is not None else None
    for s, e in tr:
        pila = [(s, e)]
        while pila:
            s2, e2 = pila.pop(0)
            if e2 - s2 <= maximo or db is None:
                out.append((s2, e2))
                continue
            i0, i1 = int((s2 + 1.5) * 100), int((e2 - 1.5) * 100)
            k = i0 + int(np.argmin(db[i0:i1]))
            pila[:0] = [(s2, round(k * 0.01, 2)), (round(k * 0.01, 2), e2)]
    return out


_rec = None


def whisper():
    global _rec
    if _rec is None:
        import sherpa_onnx
        m = os.path.join(MODELOS, "sherpa-onnx-whisper-small")
        if not os.path.isdir(m):
            sys.exit(f"Falta el modelo de Whisper en {m}. Corré: bash setup.sh")
        _rec = sherpa_onnx.OfflineRecognizer.from_whisper(
            encoder=os.path.join(m, "small-encoder.int8.onnx"), decoder=os.path.join(m, "small-decoder.int8.onnx"),
            tokens=os.path.join(m, "small-tokens.txt"), language=os.environ.get("IDIOMA", "es"), task="transcribe",
            num_threads=len(os.sched_getaffinity(0)) if hasattr(os, "sched_getaffinity") else (os.cpu_count() or 4))
    return _rec


class _silencio:
    """Calla los avisos de C++ de sherpa-onnx (ahorra tokens al leer la salida)."""
    def __enter__(self):
        sys.stderr.flush(); self.fd = os.dup(2); n = os.open(os.devnull, os.O_WRONLY); os.dup2(n, 2); os.close(n)
    def __exit__(self, *x):
        os.dup2(self.fd, 2); os.close(self.fd)


def transcribir(a, tramos, margen=0.15):
    """Texto de cada tramo. Se suma 1 s de silencio al final: Whisper limita los tokens según la duración
    y en frases rápidas cortaba el final."""
    with _silencio():
        rec = whisper()
        out = []
        cola = np.zeros(SR, dtype=np.float32)
        for s, e in tramos:
            i0, i1 = max(0, int((s - margen) * SR)), min(len(a), int((e + margen) * SR))
            st = rec.create_stream()
            st.accept_waveform(SR, np.concatenate([a[i0:i1], cola]))
            rec.decode_stream(st)
            out.append({"ini": s, "fin": e, "texto": st.result.text.strip()})
    return out


def guardar(nombre, data):
    os.makedirs(TRABAJO, exist_ok=True)
    p = os.path.join(TRABAJO, nombre)
    with open(p, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
    return p


def leer(nombre):
    with open(os.path.join(TRABAJO, nombre), encoding="utf-8") as f:
        return json.load(f)


def mmss(t):
    return f"{int(t // 60)}:{t % 60:05.2f}"
