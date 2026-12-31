# Errores resueltos (leer antes de editar; sumar cada error nuevo en una línea)

- Audio tartamudo en la vista previa: usar UNA sola pista ya mezclada (mix.mp3) y el video mudo. Nunca varios Html5Audio.
- Parpadeo con motion blur: el filtro SVG va como hermano del elemento, nunca anidado; el vidrio sin backdrop-filter.
- CSS 3D (preserve-3d) parpadea bajo opacidad o filtro: dibujar el 3D como SVG proyectado (ver sistemas/fara/ejemplo-dic1.tsx.txt, Caja).
- public/ no acepta symlinks: copiar el video (lo hace scripts/preparar.sh).
- Persona recortada: decodificar el WebM con -c:v libvpx-vp9 para conservar la transparencia.
- Render: OffthreadVideo con toneMapped={false} para no cambiar el color del original.
- Whisper cortaba el final de frases rápidas (límite de tokens por segundo): transcribir() suma 1 s de silencio al final.
- Whisper de este modelo no da tiempos por palabra: palabras.py los reparte según la energía de la voz y las sílabas.
- Cabeza tapa el centro superior: detrás de la cabeza solo cosas que no hay que leer; textos en la zona pecho (y 1100–1480).
- Entorno en la nube: huggingface.co bloqueado; los modelos bajan de GitHub (setup.sh). Chrome en /usr/bin/google-chrome (exportar.sh lo detecta).
- Export se quedaba sin memoria (OOM) en la nube: CONC=1 bash scripts/exportar.sh (concurrencia 1 y caché de video de 512 MB).
- Logo roto en la vista previa publicada: staticFile() no resuelve dentro del Artifact. Los logos van incrustados en base64 (sistemas/<nombre>/logo.ts).
- Desfase audio/labios que crece en cada corte: con ffmpeg -ss/-to el video de cada tramo dura más que el audio y el concat los desalinea. Cortar a 30 fps con duración exacta en cuadros y el audio con apad+atrim a esa duración (ver reels/fondo-blanco/cortes.py).
- Video HDR de iPhone (color_transfer arib-std-b67): sin convertir queda lavado y con tonemap queda naranja y saturado. Va bien convertir solo los primarios bt2020 a bt709, dejando la curva como está (ver reels/snl-mate-rutero/preparar_video.sh.txt).
- Voz "como con los oídos tapados": afftdn fuerte (nr=18) + compresor apagan la voz. Matías pide mejoras de audio mínimas: audio original, solo volumen y tope de picos (ver reels/snl-brindis/armar.sh).
