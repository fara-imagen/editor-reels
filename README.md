# editor-reels

Base de Remotion para editar reels 9:16 (1080×1920) hablados a cámara: corte de silencios y tomas, subtítulos palabra por palabra,
motion graphics a medida con ease in/out y motion blur, gráficos detrás de la persona, SFX, vista previa tipo editor y exportación en un comando.

Primera vez en una computadora: `bash setup.sh` (Node 20+, Python 3, ffmpeg).

| Paso | Comando |
|---|---|
| (opcional) Cortar silencios y tomas | `python3 scripts/cortes.py analizar crudo.mp4` → `python3 scripts/cortes.py aplicar crudo.mp4 trabajo/cortado.mp4 [--quitar 3,5-7]` |
| Preparar | `bash scripts/preparar.sh video.mp4` |
| Transcribir | `python3 scripts/transcribir.py` → corregir `trabajo/transcripcion.json` → `python3 scripts/palabras.py` |
| Recortar silueta (si hay gráficos detrás) | `python3 scripts/matte.py` |
| Gráficos | editar `src/data.ts` (zooms, SFX, ventanas, lista de animaciones) y `src/escena.tsx` |
| Vista previa | `bash scripts/preview.sh` → `preview/dist/` |
| Exportar | `bash scripts/exportar.sh "salida.mp4"` |

Sistemas de diseño en `sistemas/` (activar en `src/tema.ts`). Errores ya resueltos en `ERRORES.md`.
SFX en `public/sfx/` (ver `catalog.json`). Remotion es gratis para personas y empresas de hasta 3 personas.
