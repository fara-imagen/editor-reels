# Reel "Fondo blanco con una cartulina" (FÁRA)
- Crudo: Google Drive, archivo VID_20261108_191345982.mp4 (id 1J0xT0jjIRWj-N-11k79fiXRskeqVWKS1).
- Cortes: `bash reels/fondo-blanco/cortes.sh crudo.mp4 cortado.mp4` (tramos elegidos a mano: última toma, sin gestos ni silencios).
- Después: `bash scripts/preparar.sh cortado.mp4`, `python3 scripts/matte.py`, `bash scripts/preview.sh`.
- En este branch `src/` ya tiene este reel cargado (escena, data, words, tema FÁRA).
