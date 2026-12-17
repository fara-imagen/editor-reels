// Datos de ESTE reel. Es el único archivo de datos que se edita por video (además de src/escena.tsx).
import words from './words.json';
import meta from './meta.json';
export const FPS = meta.fps;
export const DUR = meta.dur;
export const W = 1080, H = 1920;
export type Word = {w: string; s: number; e: number};
export const WORDS = words as Word[];

// Zooms de cámara (énfasis): en t pasa a escala s en d segundos (d=0: corte seco). ZOOM_OY = anclaje vertical (ojos).
export const ZOOMS: {t: number; s: number; d: number}[] = [
  {t: 0, s: 1.0, d: 0},
  {t: 18.72, s: 1.1, d: 0},     // "No tiene mucho sentido"
  {t: 21.78, s: 1.0, d: 0},
  {t: 26.1, s: 1.08, d: 0.6},   // "modelar bien en 3D"
  {t: 31.4, s: 1.0, d: 0},
  {t: 44.4, s: 1.1, d: 0},      // "no versiones"
  {t: 45.5, s: 1.0, d: 0},
  {t: 62.15, s: 1.08, d: 0.6},  // "punto de entrada"
  {t: 65.4, s: 1.0, d: 0},
  {t: 72.4, s: 1.12, d: 0},     // "nada."
  {t: 73.2, s: 1.0, d: 0},
];
export const ZOOM_OY = 560;

// Ventanas sin subtítulos (porque lo dice un gráfico) y ventanas con gráficos DETRÁS de la persona.
export const NO_SUBS: [number, number][] = [[26.25, 28.5]];
export const BEHIND: [number, number][] = [[15.1, 21.9]];

// Efectos de sonido: t en segundos, f = nombre en public/sfx (sin extensión), v = volumen. Ver public/sfx/catalog.json.
export const SFX: {t: number; f: string; v: number}[] = [
  {t: 0.15, f: 'pop', v: 0.8},
  {t: 3.55, f: 'whoosh_short', v: 0.6},
  {t: 7.7, f: 'swipe', v: 0.7},
  {t: 9.3, f: 'pop_alt', v: 0.6},
  {t: 13.1, f: 'page_flip', v: 0.6},
  {t: 15.2, f: 'chart_draw', v: 0.6},
  {t: 16.8, f: 'typing_burst', v: 0.45},
  {t: 19.64, f: 'hit_soft', v: 0.8},
  {t: 22.0, f: 'whoosh_short_alt', v: 0.6},
  {t: 26.32, f: 'pop', v: 0.7},
  {t: 31.45, f: 'swipe', v: 0.7},
  {t: 33.9, f: 'scan_blip', v: 0.6},
  {t: 35.6, f: 'counter_roll', v: 0.5},
  {t: 44.56, f: 'stamp', v: 0.9},
  {t: 56.1, f: 'whoosh_short', v: 0.6},
  {t: 58.4, f: 'tick', v: 0.7},
  {t: 60.2, f: 'tick_alt', v: 0.7},
  {t: 61.5, f: 'check_tick', v: 0.7},
  {t: 63.1, f: 'whoosh_long', v: 0.6},
  {t: 66.0, f: 'swipe', v: 0.6},
  {t: 70.55, f: 'hit_deep', v: 0.9},
  {t: 72.48, f: 'lock', v: 0.7},
  {t: 80.0, f: 'brand_hit', v: 0.7},
  {t: 81.56, f: 'pop', v: 0.7},
];

// Música de fondo (public/musica.mp3, suave bajo la voz): volumen en dB. Borrar la línea para no usar música.
export const MUSICA_DB = -27;

// Lista de animaciones del modo editor de la vista previa (nombre, inicio, fin).
export const EVENTS: {n: string; a: number; b: number}[] = [
  {n: 'Intro', a: 0, b: 7.9},
  {n: 'CVs', a: 7.5, b: 15.1},
  {n: 'Lemniscata', a: 15, b: 22},
  {n: 'Modelar en 3D', a: 21.8, b: 31.5},
  {n: 'Ejercicio', a: 31.3, b: 45.8},
  {n: 'Camino', a: 55.9, b: 63.4},
  {n: 'Puerta', a: 62.9, b: 73.4},
  {n: 'Outro', a: 79.8, b: 82.76},
];
