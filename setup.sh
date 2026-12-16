#!/bin/bash
# Instala todo una sola vez por computadora: dependencias de Node y Python, modelos de Whisper y de recorte, fuente Archivo.
set -e; cd "$(dirname "$0")"
PY=$(command -v python3 || command -v python)
M="${MODELOS_REELS:-$HOME/.cache/editor-reels}"; mkdir -p "$M"
command -v ffmpeg >/dev/null || { echo "Falta ffmpeg (Windows: winget install ffmpeg / Mac: brew install ffmpeg)"; exit 1; }
[ -d node_modules ] || npm install --no-fund --no-audit --loglevel=error
cp node_modules/@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2 public/archivo.woff2
"$PY" -m pip install -q sherpa-onnx onnxruntime soundfile numpy 2>/dev/null || "$PY" -m pip install -q --user sherpa-onnx onnxruntime soundfile numpy
if [ ! -d "$M/sherpa-onnx-whisper-small" ]; then
  curl -sL -o "$M/w.tar.bz2" https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-small.tar.bz2
  tar -xjf "$M/w.tar.bz2" -C "$M" && rm "$M/w.tar.bz2"
fi
[ -f "$M/rvm_resnet50_fp32.onnx" ] || curl -sL -o "$M/rvm_resnet50_fp32.onnx" https://github.com/PeterL1n/RobustVideoMatting/releases/download/v1.0.0/rvm_resnet50_fp32.onnx
echo "LISTO (modelos en $M)"
