// Datos de ESTE reel. Es el único archivo de datos que se edita por video (además de src/escena.tsx).
import words from './words.json';
import meta from './meta.json';
export const FPS = meta.fps;
export const DUR = meta.dur;
export const W = 1080, H = 1920;
export type Word = {w: string; s: number; e: number};
export const WORDS = words as Word[];

// Sin zooms: el encuadre ya viene armado en video.mp4 (reels/snl-molde/montar.py).
export const ZOOMS: {t: number; s: number; d: number}[] = [
  {t: 0, s: 1.0, d: 0},
];
export const ZOOM_OY = 560;

export const NO_SUBS: [number, number][] = [];
export const BEHIND: [number, number][] = [];

// Cortes del montaje: 10.2 · 14.8 · 25.1 · 30.6 · 34.1 · 49.8 · 54.2 · 57.0 · 65.0 · 67.9
export const SFX: {t: number; f: string; v: number}[] = [
  {t: 0.4, f: 'glitch_short', v: 0.9},
  {t: 2.3, f: 'riser_short', v: 0.7},
  {t: 6.2, f: 'pop', v: 0.9},
  {t: 10.3, f: 'swipe', v: 0.9},
  {t: 12.2, f: 'pop_alt', v: 0.8},
  {t: 14.8, f: 'whoosh_long', v: 0.7},
  {t: 16.0, f: 'hit_soft', v: 0.8},
  {t: 17.5, f: 'tick', v: 0.9},
  {t: 19.0, f: 'tick_alt', v: 0.9},
  {t: 20.8, f: 'bar_grow', v: 0.7},
  {t: 23.7, f: 'stamp', v: 0.8},
  {t: 25.2, f: 'whoosh_short', v: 0.8},
  {t: 28.2, f: 'pop', v: 0.8},
  {t: 29.1, f: 'sparkle', v: 0.7},
  {t: 31.8, f: 'check_tick', v: 0.9},
  {t: 33.0, f: 'check_tick', v: 0.9},
  {t: 34.5, f: 'whoosh_short_alt', v: 0.8},
  {t: 38.2, f: 'pop', v: 0.8},
  {t: 39.6, f: 'pop_alt', v: 0.8},
  {t: 41.0, f: 'pop', v: 0.8},
  {t: 43.5, f: 'lock', v: 0.9},
  {t: 45.3, f: 'typing_burst', v: 0.7},
  {t: 48.5, f: 'ui_tap', v: 0.9},
  {t: 49.8, f: 'whoosh_long', v: 0.8},
  {t: 53.6, f: 'hit_deep', v: 0.8},
  {t: 57.3, f: 'swipe', v: 0.9},
  {t: 60.0, f: 'whoosh_long', v: 0.8},
  {t: 63.8, f: 'pop', v: 1},
  {t: 65.0, f: 'whoosh_rev', v: 0.8},
  {t: 67.9, f: 'boom', v: 0.6},
  {t: 69.5, f: 'lock', v: 1},
  {t: 71.9, f: 'ding', v: 1},
  {t: 73.7, f: 'brand_hit', v: 0.7},
];

// Música de fondo (public/musica.mp3). MUSICA_SUBE: desde ese segundo ya no hay voz y la música toma el frente.
export const MUSICA_DB = -27;
export const MUSICA_SUBE = [49.6, -13];

export const EVENTS: {n: string; a: number; b: number}[] = [
  {n: 'Grito inentendible', a: 0, b: 5.9},
  {n: '¿Qué sale de este molde?', a: 5.9, b: 10.2},
  {n: '2 movimientos, 2 manos', a: 10.2, b: 14.8},
  {n: 'Un hidráulico, 2 movimientos', a: 14.8, b: 20.2},
  {n: 'Más complejo, menos mantenimiento', a: 20.1, b: 23},
  {n: 'Falta la corredera', a: 23, b: 25.1},
  {n: 'Buje de bronce', a: 25.1, b: 34.1},
  {n: 'La pieza aparece al final', a: 34.1, b: 38},
  {n: 'Respuestas valientes', a: 38, b: 42.6},
  {n: 'No hagan trampa', a: 42.5, b: 44.7},
  {n: 'Comentario', a: 44.6, b: 49.8},
  {n: 'Inyección paso a paso', a: 49.8, b: 65},
  {n: 'Repetición', a: 65, b: 67.9},
  {n: 'Es un codo para caños de luz', a: 67.9, b: 73.6},
  {n: 'Cierre Snail', a: 73.4, b: 76},
];
