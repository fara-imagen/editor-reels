# Sistemas de diseño

Cada carpeta es un sistema: `tema.ts` (fuente, colores, tarjetas, subtítulos, curvas) y, si tiene, `piezas.tsx`
(piezas que se repiten entre videos: presentación, cierre, CTA de "guardá / seguime / comentá").

- Activar un sistema: cambiar la única línea de `src/tema.ts`.
- `generico/`: por defecto, neutro y limpio, subtítulos Archivo blanca.
- `fara/`: FÁRA. `ejemplo-dic1.tsx.txt` es el reel dic1 completo como referencia de nivel y estilo (no se compila).
- Pieza nueva que se va a repetir: agregarla a `piezas.tsx` de su sistema, con tiempos como parámetros (`at`, `fin`).
- Lo que es de un solo video NO va acá: va en `src/escena.tsx`.
