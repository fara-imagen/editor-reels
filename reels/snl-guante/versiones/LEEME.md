# Tres versiones del reel del guante
Para volver a renderizar: copiar `versiones.tsx.txt` a `src/versiones.tsx`, `words3.json` y `pista.json` a `src/`, y los datos de `reels/snl-guante/` a `src/`; registrar `<Versiones />` en `src/Root.tsx`.
Cuadros 3D: `seq.cjs A 0 480` y `seq.cjs B 582 858`, a `public/guante/secA` y `secB`. Video de la 3: `corte3.py` genera `public/video3.mp4`.
Sonido y MP4 final: `python3 scripts/mix_versiones.py <1|2|3> mudo.mp4 salida.mp4`.
