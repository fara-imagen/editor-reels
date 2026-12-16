#!/bin/bash
# Uso: bash scripts/exportar.sh "salida.mp4"
# Render 1080x1920 sin audio (Remotion) + audio original con SFX (ffmpeg). Un solo comando, sin pasos extra.
set -e; cd "$(dirname "$0")/.."
PY=$(command -v python3 || command -v python)
CH=""; [ -x /usr/bin/google-chrome ] && CH="--browser-executable=/usr/bin/google-chrome"
[ -n "$CHROME" ] && CH="--browser-executable=$CHROME"
mkdir -p out
npx remotion render src/index.ts Reel out/mudo.mp4 $CH --codec=h264 --crf=14 --muted --color-space=bt709 --log=error ${CONC:+--concurrency=$CONC} ${CONC:+--offthreadvideo-cache-size-in-bytes=536870912}
"$PY" scripts/mix.py out/mudo.mp4 "$1"
echo "LISTO $1"
