// Datos de ESTE reel ("Sucio": limpiá la lente del celular).
import words from './words.json';
import meta from './meta.json';
export const FPS = meta.fps;
export const DUR = meta.dur;
export const W = 1080, H = 1920;
export type Word = {w: string; s: number; e: number};
export const WORDS = words as Word[];

// Cortes del video: 4.20, 10.78, 20.85, 26.69, 32.40, 34.23, 39.21, 43.94, 48.85.
// Zooms solo escala, anclados a la cara; alternan 1.0 / 1.1 en cada corte.
export const ZOOMS: {t: number; s: number; d: number}[] = [
  {t: 0, s: 1.0, d: 0}, {t: 2.4, s: 1.1, d: 0.7},
  {t: 4.2, s: 1.0, d: 0}, {t: 6.5, s: 1.08, d: 0.7},
  {t: 10.78, s: 1.1, d: 0},
  {t: 20.85, s: 1.0, d: 0},
  {t: 26.69, s: 1.1, d: 0},
  {t: 32.4, s: 1.0, d: 0},
  {t: 34.23, s: 1.1, d: 0},
  {t: 39.21, s: 1.0, d: 0},
  {t: 43.94, s: 1.1, d: 0},
  {t: 48.85, s: 1.0, d: 0}, {t: 51.9, s: 1.08, d: 0.8},
];
export const ZOOM_OY = 420;

export const NO_SUBS: [number, number][] = [];
export const BEHIND: [number, number][] = [];

export const SFX: {t: number; f: string; v: number}[] = [
  {t: 0.22, f: 'whoosh_short', v: 0.8}, {t: 1.62, f: 'hit_soft', v: 0.8}, {t: 2.46, f: 'glitch_short', v: 0.4},
  {t: 4.4, f: 'whoosh_short_alt', v: 0.8}, {t: 6.57, f: 'card_flip', v: 0.8}, {t: 8.52, f: 'chart_draw', v: 0.35},
  {t: 9.8, f: 'tick', v: 0.7}, {t: 10.05, f: 'tick_alt', v: 0.7}, {t: 10.32, f: 'tick', v: 0.7},
  {t: 10.95, f: 'whoosh_short', v: 0.8}, {t: 11.97, f: 'pop', v: 0.6}, {t: 12.51, f: 'pop_alt', v: 0.6},
  {t: 14.04, f: 'pop', v: 0.6}, {t: 14.94, f: 'pop_alt', v: 0.6}, {t: 17.49, f: 'cam_push', v: 0.5}, {t: 19.44, f: 'hit_soft', v: 0.6},
  {t: 20.88, f: 'freeze', v: 0.45}, {t: 23.67, f: 'glitch_short', v: 0.4}, {t: 25.2, f: 'chart_draw', v: 0.3}, {t: 26.28, f: 'sparkle', v: 0.5},
  {t: 26.85, f: 'whoosh_short_alt', v: 0.8}, {t: 27.39, f: 'stamp', v: 0.9}, {t: 30.4, f: 'counter_roll', v: 0.7},
  {t: 32.5, f: 'whoosh_short', v: 0.7}, {t: 32.94, f: 'whoosh_rev', v: 0.5},
  {t: 34.38, f: 'whoosh_short_alt', v: 0.8}, {t: 35.0, f: 'check_tick', v: 0.8}, {t: 38.52, f: 'check_tick', v: 0.8},
  {t: 39.38, f: 'swipe', v: 0.8}, {t: 40.14, f: 'enfoque', v: 0.9}, {t: 43.11, f: 'ding', v: 0.5},
  {t: 44.1, f: 'whoosh_short', v: 0.8}, {t: 45.39, f: 'tick', v: 0.8}, {t: 45.6, f: 'check_tick', v: 0.8}, {t: 46.89, f: 'pop', v: 0.6},
  {t: 48.95, f: 'whoosh_long', v: 0.7}, {t: 50.04, f: 'pop', v: 0.6}, {t: 52.17, f: 'whoosh_short_alt', v: 0.8}, {t: 52.8, f: 'notif', v: 0.8},
];

export const MUSICA_DB = -27;

export const EVENTS: {n: string; a: number; b: number}[] = [
  {n: 'Gancho · huella + error', a: 0.2, b: 4.2},
  {n: 'Mirá tu celular · lente con huellas', a: 4.35, b: 10.78},
  {n: 'Mano, bolsillo, comida, crema · capa fina', a: 10.9, b: 20.85},
  {n: 'Niebla a pantalla completa + halo', a: 20.85, b: 26.69},
  {n: 'Culpable · más caro', a: 26.8, b: 32.4},
  {n: 'Se arregla gratis', a: 32.45, b: 34.23},
  {n: 'Paño / papel higiénico', a: 34.3, b: 39.21},
  {n: 'Limpieza antes / después', a: 39.21, b: 43.94},
  {n: 'Siempre antes de cada foto', a: 44.0, b: 48.85},
  {n: 'Cierre · mandáselo', a: 48.9, b: 53.787},
];
