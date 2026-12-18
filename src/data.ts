// Datos de ESTE reel. Es el único archivo de datos que se edita por video (además de src/escena.tsx).
import words from './words.json';
import meta from './meta.json';
export const FPS = meta.fps;
export const DUR = meta.dur;
export const W = 1080, H = 1920;
export type Word = {w: string; s: number; e: number};
export const WORDS = words as Word[];

// Zooms de cámara (énfasis): en t pasa a escala s en d segundos (d=0: corte seco). ZOOM_OY = anclaje vertical (cara).
// Cortes del video: 3.24, 8.81, 12.51, 16.08, 22.69, 25.13, 27.46, 35.54, 38.71, 40.74, 43.94, 48.78.
export const ZOOMS: {t: number; s: number; d: number}[] = [
  {t: 0, s: 1.0, d: 0}, {t: 2.1, s: 1.1, d: 0.7},
  {t: 3.24, s: 1.0, d: 0}, {t: 4.05, s: 1.08, d: 0.8},
  {t: 8.81, s: 1.0, d: 0}, {t: 12.51, s: 1.08, d: 0}, {t: 13.75, s: 1.16, d: 0.7},
  {t: 16.08, s: 1.0, d: 0}, {t: 21.35, s: 1.1, d: 0.6},
  {t: 22.69, s: 1.0, d: 0}, {t: 25.13, s: 1.08, d: 0}, {t: 27.46, s: 1.0, d: 0}, {t: 33.55, s: 1.1, d: 0.8},
  {t: 35.54, s: 1.0, d: 0}, {t: 38.71, s: 1.1, d: 0}, {t: 40.74, s: 1.0, d: 0}, {t: 43.94, s: 1.08, d: 0},
  {t: 48.78, s: 1.0, d: 0}, {t: 51.9, s: 1.08, d: 0.8},
];
export const ZOOM_OY = 430;

// Ventanas sin subtítulos (porque lo dice un gráfico) y ventanas con gráficos DETRÁS de la persona.
export const NO_SUBS: [number, number][] = [[14.9, 16.08], [24.3, 25.13], [43.94, 48.7]];
export const BEHIND: [number, number][] = [];

// Efectos de sonido: t en segundos, f = nombre en public/sfx (sin extensión), v = volumen.
export const SFX: {t: number; f: string; v: number}[] = [
  {t: 0.25, f: 'whoosh_short', v: 0.8}, {t: 1.62, f: 'pop', v: 0.7}, {t: 2.37, f: 'glitch_short', v: 0.5},
  {t: 3.5, f: 'whoosh_short_alt', v: 0.8}, {t: 5.91, f: 'merge_whoosh', v: 0.8}, {t: 6.6, f: 'check_tick', v: 0.7},
  {t: 9.0, f: 'whoosh_short', v: 0.7}, {t: 9.3, f: 'pop', v: 0.6}, {t: 11.4, f: 'pop_alt', v: 0.6},
  {t: 13.68, f: 'card_flip', v: 0.9}, {t: 15.0, f: 'hit_soft', v: 0.9},
  {t: 18.03, f: 'swipe', v: 0.8}, {t: 19.2, f: 'swipe', v: 0.7}, {t: 20.52, f: 'file_drop', v: 0.8}, {t: 21.99, f: 'stamp', v: 0.9},
  {t: 22.85, f: 'whoosh_short_alt', v: 0.8}, {t: 24.33, f: 'brand_hit', v: 0.6},
  {t: 25.25, f: 'whoosh_short', v: 0.8}, {t: 26.0, f: 'pop', v: 0.6},
  {t: 27.6, f: 'whoosh_short_alt', v: 0.8}, {t: 28.6, f: 'pop', v: 0.7}, {t: 30.9, f: 'pop_alt', v: 0.7}, {t: 33.6, f: 'chart_draw', v: 0.7},
  {t: 35.7, f: 'whoosh_short', v: 0.8}, {t: 37.11, f: 'sparkle', v: 0.6}, {t: 38.2, f: 'tick', v: 0.8},
  {t: 39.0, f: 'whoosh_short_alt', v: 0.7}, {t: 39.87, f: 'click', v: 0.7}, {t: 40.03, f: 'click', v: 0.6}, {t: 40.19, f: 'click', v: 0.6}, {t: 41.79, f: 'check_tick', v: 0.8},
  {t: 44.1, f: 'whoosh_short', v: 0.8}, {t: 44.6, f: 'tick', v: 0.8}, {t: 45.95, f: 'tick_alt', v: 0.8},
  {t: 46.9, f: 'tick', v: 0.8}, {t: 47.85, f: 'tick_alt', v: 0.8},
  {t: 48.95, f: 'whoosh_long', v: 0.7}, {t: 52.95, f: 'ui_tap', v: 0.9},
];

// Música de fondo (public/musica.mp3, suave bajo la voz): volumen en dB.
export const MUSICA_DB = -27;

// Lista de animaciones del modo editor de la vista previa (nombre, inicio, fin).
export const EVENTS: {n: string; a: number; b: number}[] = [
  {n: 'Gancho · marca vs improvisado', a: 0.2, b: 3.24},
  {n: 'Fotos que se parecen', a: 3.4, b: 8.81},
  {n: 'Camisetas · picado vs equipo', a: 8.85, b: 16.08},
  {n: 'Rejunte', a: 17.8, b: 22.69},
  {n: '4 pasos', a: 22.75, b: 25.13},
  {n: 'Paso 1 · iluminá el fondo', a: 25.15, b: 27.46},
  {n: 'Paso 2 · marcá el lugar', a: 27.5, b: 35.54},
  {n: 'Paso 3 · misma luz, misma hora', a: 35.6, b: 38.71},
  {n: 'Paso 4 · sacá muchas, elegí la mejor', a: 38.8, b: 43.94},
  {n: 'Copiá todo · checklist', a: 43.98, b: 48.78},
  {n: 'Cierre · seguime', a: 48.85, b: 53.5},
];
