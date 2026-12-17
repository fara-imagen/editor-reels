// Datos de ESTE reel. Es el único archivo de datos que se edita por video (además de src/escena.tsx).
import words from './words.json';
import meta from './meta.json';
export const FPS = meta.fps;
export const DUR = meta.dur;
export const W = 1080, H = 1920;
export type Word = {w: string; s: number; e: number};
export const WORDS = words as Word[];

// Zooms de cámara (énfasis): en t pasa a escala s en d segundos (d=0: corte seco). ZOOM_OY = anclaje vertical (ojos).
// Cortes del video: 5.0, 10.28, 14.01, 22.72, 32.27, 34.80, 36.50, 39.81, 44.08, 47.21.
export const ZOOMS: {t: number; s: number; d: number}[] = [
  {t: 0, s: 1.0, d: 0}, {t: 0.2, s: 1.06, d: 4.5}, {t: 5.0, s: 1.0, d: 0}, {t: 10.28, s: 1.1, d: 0},
  {t: 14.01, s: 1.0, d: 0}, {t: 21.54, s: 1.12, d: 0}, {t: 22.72, s: 1.0, d: 0}, {t: 25.17, s: 1.1, d: 0},
  {t: 32.27, s: 1.0, d: 0}, {t: 34.8, s: 1.1, d: 0}, {t: 36.5, s: 1.0, d: 0}, {t: 39.81, s: 1.1, d: 0},
  {t: 44.08, s: 1.0, d: 0}, {t: 47.21, s: 1.08, d: 0}, {t: 47.3, s: 1.14, d: 4.2},
];
export const ZOOM_OY = 560;

// Ventanas sin subtítulos (porque lo dice un gráfico) y ventanas con gráficos DETRÁS de la persona.
export const NO_SUBS: [number, number][] = [[34.7, 44.0], [50.7, 52]];
export const BEHIND: [number, number][] = [];

// Efectos de sonido: t en segundos, f = nombre en public/sfx (sin extensión), v = volumen. Ver public/sfx/catalog.json.
export const SFX: {t: number; f: string; v: number}[] = [
  {t: 0.8, f: 'hit_matias', v: 0.8},
  {t: 5.1, f: 'whoosh_short', v: 0.8},
  {t: 10.5, f: 'whoosh_short_alt', v: 0.8},
  {t: 12.0, f: 'pop', v: 0.8},
  {t: 13.4, f: 'correct', v: 0.7},
  {t: 15.3, f: 'tick', v: 0.8},
  {t: 16.8, f: 'click', v: 0.8},
  {t: 18.8, f: 'swipe', v: 0.8},
  {t: 21.6, f: 'glitch_short', v: 0.9},
  {t: 22.72, f: 'hit_matias', v: 0.8},
  {t: 25.2, f: 'stamp', v: 0.8},
  {t: 27.2, f: 'swipe', v: 0.8},
  {t: 28.9, f: 'card_flip', v: 0.8},
  {t: 31.15, f: 'notif', v: 0.8},
  {t: 32.7, f: 'notif', v: 0.6},
  {t: 34.9, f: 'check_tick', v: 0.8},
  {t: 36.6, f: 'check_tick', v: 0.8},
  {t: 38.4, f: 'pop', v: 0.8},
  {t: 39.9, f: 'check_tick', v: 0.8},
  {t: 42.2, f: 'click', v: 0.8},
  {t: 44.2, f: 'whoosh_short_alt', v: 0.8},
  {t: 46.0, f: 'tick', v: 0.8},
  {t: 47.4, f: 'whoosh_short', v: 0.8},
  {t: 50.6, f: 'pop_alt', v: 0.8},
];

// Música de fondo (public/musica.mp3, suave bajo la voz): volumen en dB. Borrar la línea para no usar música.
export const MUSICA_DB = -27;

// Lista de animaciones del modo editor de la vista previa (nombre, inicio, fin).
export const EVENTS: {n: string; a: number; b: number}[] = [
  {n: 'Gancho: el peor error', a: 0.3, b: 4.8},
  {n: 'Presentación', a: 5.1, b: 10.2},
  {n: 'Lo esencial: el color', a: 10.5, b: 13.95},
  {n: 'Horas buscando el color', a: 14.1, b: 18.6},
  {n: 'Ponerle un filtro + imagen filtrada', a: 18.75, b: 22.72},
  {n: 'Mejor vs distinto', a: 22.8, b: 27.0},
  {n: 'Lo que viste vs lo que llegó', a: 27.1, b: 30.9},
  {n: 'Reclamos', a: 31.0, b: 33.4},
  {n: 'Tres reglas', a: 33.7, b: 44.0},
  {n: 'Miniatura video pasado', a: 38.3, b: 41.2},
  {n: 'Ajustar colores', a: 44.15, b: 47.15},
  {n: 'Cierre: mandale este video', a: 50.6, b: 51.75},
];
