#!/bin/bash
# Une brindis (3 partes ya con color) + fotos + 5,57 s de fondo para la placa, con el audio original, solo +5 dB y tope de picos (la limpieza de ruido lo dejaba apagado). uso: armar.sh carpeta_w brindis.bin
set -e; W=$1
ffmpeg -v error -y -i $W/p0.mp4 -i $W/p1.mp4 -i $W/p2.mp4 -i $W/m.mp4 -ss 4.8 -t 48 -i $2 -filter_complex "[0:v][1:v][2:v][3:v]concat=n=4,tpad=stop_mode=clone:stop_duration=8,format=yuv420p[v];[4:a]volume=5dB,alimiter=limit=0.89:attack=2:release=60:level=0,afade=t=in:d=0.1,afade=t=out:st=47.7:d=0.3,aformat=sample_rates=48000:channel_layouts=stereo,apad[a]" -map "[v]" -map "[a]" -frames:v 2070 -t 69 -c:v libx264 -crf 15 -preset veryfast -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k $W/base.mp4
