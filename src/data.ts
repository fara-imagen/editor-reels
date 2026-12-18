// Datos de ESTE reel. Es el único archivo de datos que se edita por video (además de src/escena.tsx).
import words from './words.json';
import meta from './meta.json';
export const FPS = meta.fps;
export const DUR = meta.dur;
export const W = 1080, H = 1920;
export type Word = {w: string; s: number; e: number};
export const WORDS = words as Word[];

// Zooms de cámara (énfasis): en t pasa a escala s en d segundos (d=0: corte seco). ZOOM_OY = anclaje vertical (ojos).
// Cortes del video: 4.10, 6.67, 14.85, 18.45, 29.26, 34.27, 39.47, 47.05.
// Solo escala desde un punto fijo (la cara): sin desplazamientos. Punch-ins suaves de 0,8 s.
export const ZOOMS: {t: number; s: number; d: number}[] = [
  {t: 0, s: 1.0, d: 0}, {t: 2.45, s: 1.1, d: 0.8},
  {t: 4.10, s: 1.0, d: 0}, {t: 6.67, s: 1.1, d: 0},
  {t: 14.85, s: 1.0, d: 0}, {t: 16.85, s: 1.12, d: 0.8},
  {t: 18.45, s: 1.0, d: 0}, {t: 29.26, s: 1.08, d: 0},
  {t: 34.27, s: 1.0, d: 0}, {t: 35.15, s: 1.1, d: 0.8},
  {t: 39.47, s: 1.0, d: 0}, {t: 47.05, s: 1.08, d: 0},
];
export const ZOOM_OY = 380;

// Ventanas sin subtítulos (porque lo dice un gráfico) y ventanas con gráficos DETRÁS de la persona.
export const NO_SUBS: [number, number][] = [[19.5, 20.8], [47.0, 53]];
export const BEHIND: [number, number][] = [];

// Efectos de sonido: t en segundos, f = nombre en public/sfx (sin extensión), v = volumen. Ver public/sfx/catalog.json.
export const SFX: {t: number; f: string; v: number}[] = [
  {t: 0.55, f: 'whoosh_short', v: 0.8}, {t: 3.54, f: 'hit_soft', v: 0.9},
  {t: 4.3, f: 'whoosh_short_alt', v: 0.8}, {t: 5.6, f: 'pop', v: 0.8},
  {t: 6.96, f: 'pop', v: 0.7}, {t: 8.22, f: 'pop_alt', v: 0.7}, {t: 10.44, f: 'counter_roll', v: 0.7},
  {t: 13.35, f: 'swipe', v: 0.7},
  {t: 15.48, f: 'notif', v: 0.8}, {t: 17.7, f: 'notif', v: 0.7},
  {t: 19.77, f: 'stamp', v: 0.8},
  {t: 21.0, f: 'card_flip', v: 0.8}, {t: 28.4, f: 'chart_draw', v: 0.7},
  {t: 29.5, f: 'card_flip', v: 0.8}, {t: 31.4, f: 'pop', v: 0.7}, {t: 33.06, f: 'pop_alt', v: 0.6},
  {t: 34.45, f: 'card_flip', v: 0.8}, {t: 36.42, f: 'pop', v: 0.7}, {t: 38.07, f: 'pop_alt', v: 0.7},
  {t: 39.7, f: 'whoosh_short', v: 0.8}, {t: 41.67, f: 'chart_draw', v: 0.7},
  {t: 43.41, f: 'tick', v: 0.8}, {t: 45.39, f: 'check_tick', v: 0.8},
  {t: 47.2, f: 'whoosh_short_alt', v: 0.8}, {t: 47.5, f: 'save_ping', v: 0.8},
];

// Música de fondo (public/musica.mp3, suave bajo la voz): volumen en dB. Borrar la línea para no usar música.
export const MUSICA_DB = -27;

// Lista de animaciones del modo editor de la vista previa (nombre, inicio, fin).
export const EVENTS: {n: string; a: number; b: number}[] = [
  {n: 'Compra que llega como llavero', a: 0.4, b: 4.1},
  {n: 'Foto sin referencia', a: 4.2, b: 6.67},
  {n: 'Cubo, vela, mochila · 5 o 50 cm', a: 6.75, b: 14.85},
  {n: 'Reclamos', a: 14.95, b: 18.45},
  {n: 'REFERENCIAS', a: 18.55, b: 20.85},
  {n: '1 · Una mano', a: 20.85, b: 29.26},
  {n: '2 · Al lado de algo conocido', a: 29.35, b: 34.27},
  {n: '3 · Donde se usa', a: 34.35, b: 39.47},
  {n: 'Poné cuánto mide', a: 39.55, b: 47.05},
  {n: 'Cierre: guardá este video', a: 47.1, b: 52.28},
];
