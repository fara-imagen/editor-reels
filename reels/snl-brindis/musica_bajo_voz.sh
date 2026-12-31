#!/bin/bash
# Deja public/musica.mp3 lista: presente en los huecos, baja sola cuando hablan y sube entera desde las fotos (48 s). uso: musica_bajo_voz.sh opcion.mp3
set -e; cd "$(dirname "$0")/../.."
ffmpeg -v error -y -i "$1" -i public/video.mp4 -filter_complex "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,volume='if(lt(t,47.3),0.26,0.26+0.66*min(1,(t-47.3)/0.9))':eval=frame[m];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,highpass=f=200,lowpass=f=4000[k];[m][k]sidechaincompress=threshold=0.045:ratio=5:attack=60:release=500[o]" -map "[o]" -t 69 -b:a 256k public/musica.mp3
