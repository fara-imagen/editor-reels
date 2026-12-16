#!/bin/bash
# Uso: bash scripts/preparar.sh video.mp4
# Copia el video a public/video.mp4 (1080x1920; si viene en otra medida lo escala y recorta al centro, sin tocar color)
# y escribe src/meta.json con fps y duración.
set -e; cd "$(dirname "$0")/.."
PY=$(command -v python3 || command -v python)
WH=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 "$1")
if [ "$WH" = "1080,1920" ]; then cp "$1" public/video.mp4
else
  echo "El video es $WH: lo llevo a 1080x1920"
  ffmpeg -v error -y -i "$1" -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920" -c:v libx264 -crf 14 -pix_fmt yuv420p -c:a copy public/video.mp4
fi
"$PY" - <<'PY'
import json, subprocess
o = subprocess.run(["ffprobe","-v","error","-select_streams","v:0","-show_entries","stream=r_frame_rate:format=duration","-of","json","public/video.mp4"],capture_output=True,text=True).stdout
j = json.loads(o); n, d = map(int, j["streams"][0]["r_frame_rate"].split("/"))
m = {"fps": n / d, "dur": round(float(j["format"]["duration"]), 3), "video": "video.mp4"}
json.dump(m, open("src/meta.json", "w")); print("meta:", m)
PY
