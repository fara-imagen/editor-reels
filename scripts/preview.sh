#!/bin/bash
# Arma la vista previa tipo editor en preview/dist (para publicar como Artifact o abrir con un servidor local).
# Uso: bash scripts/preview.sh [--solo-codigo]   (--solo-codigo: no rehace los videos livianos, solo el código y el audio)
set -e; cd "$(dirname "$0")/.."
PY=$(command -v python3 || command -v python)
D=preview/dist; mkdir -p $D
if [ "$1" != "--solo-codigo" ] || [ ! -f $D/proxy.mp4 ]; then
  ffmpeg -v error -y -i public/video.mp4 -vf scale=720:1280 -an -c:v libx264 -crf 24 -preset veryfast -g 15 -pix_fmt yuv420p -movflags +faststart $D/proxy.mp4
  if [ -f public/persona.webm ]; then
    ffmpeg -v error -y -c:v libvpx-vp9 -i public/persona.webm -vf scale=540:960 -an -c:v libvpx-vp9 -pix_fmt yuva420p -b:v 0 -crf 34 -row-mt 1 -deadline realtime -cpu-used 8 -auto-alt-ref 0 -g 15 $D/persona_proxy.webm
  fi
fi
"$PY" scripts/mix.py --audio $D/mix.mp3
cp preview/index.html $D/index.html
cp public/archivo.woff2 $D/archivo.woff2
cp public/plexmono-500.woff2 $D/plexmono-500.woff2 2>/dev/null || true
mkdir -p $D/mate; cp public/mate/* $D/mate/ 2>/dev/null || true; mkdir -p $D/logos && cp public/logos/* $D/logos/
npx esbuild preview/main.tsx --bundle --minify --format=iife --outfile=$D/app.js --log-level=error --define:process.env.NODE_ENV='"production"'
du -sh $D/* | tr '\n' ' '; echo; echo LISTO
