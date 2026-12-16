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
];
export const ZOOM_OY = 560;

// Ventanas sin subtítulos (porque lo dice un gráfico) y ventanas con gráficos DETRÁS de la persona.
export const NO_SUBS: [number, number][] = [];
export const BEHIND: [number, number][] = [];

// Efectos de sonido: t en segundos, f = nombre en public/sfx (sin extensión), v = volumen. Ver public/sfx/catalog.json.
export const SFX: {t: number; f: string; v: number}[] = [
  {t: 0.2, f: 'whoosh_long', v: 0.8},
  {t: 2.0, f: 'swipe', v: 0.7},
  {t: 6.85, f: 'whoosh_short', v: 0.6},
  {t: 8.62, f: 'pop', v: 0.9},
  {t: 16.85, f: 'swipe', v: 0.7},
  {t: 18.0, f: 'whoosh_short_alt', v: 0.6},
];

// Lista de animaciones del modo editor de la vista previa (nombre, inicio, fin).
export const EVENTS: {n: string; a: number; b: number}[] = [
  {n: 'Intro', a: 0, b: 7.5},
  {n: 'Pregunta 01', a: 8.4, b: 18.6},
];
