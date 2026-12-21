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
  {t: 3.0, s: 1.1, d: 0},       // "sí"
  {t: 4.6, s: 1.0, d: 0},
  {t: 34.2, s: 1.1, d: 0},      // "no queríamos un producto de élite"
  {t: 37.3, s: 1.0, d: 0},
  {t: 55.42, s: 1.1, d: 0},     // "nos dio tanta bronca"
  {t: 58.0, s: 1.0, d: 0},
  {t: 70.0, s: 1.1, d: 0},      // "nunca lo comercializamos"
  {t: 71.9, s: 1.0, d: 0},
  {t: 81.6, s: 1.08, d: 0.6},   // "no es un hecho menor"
  {t: 85.8, s: 1.0, d: 0.6},
  {t: 112.1, s: 1.12, d: 0.4},  // "inviables"
];
export const ZOOM_OY = 560;

// Ventanas sin subtítulos (porque lo dice un gráfico) y ventanas con gráficos DETRÁS de la persona.
export const NO_SUBS: [number, number][] = [[0, 2.3], [112.2, 116]];
export const BEHIND: [number, number][] = [[47.5, 55.4]];

// Efectos de sonido: t en segundos, f = nombre en public/sfx (sin extensión), v = volumen. Ver public/sfx/catalog.json.
export const SFX: {t: number; f: string; v: number}[] = [
  {t: 0.1, f: 'pop', v: 0.8},
  {t: 3.1, f: 'stamp', v: 0.9},
  {t: 4.75, f: 'counter_roll', v: 0.5},
  {t: 6.9, f: 'pop_alt', v: 0.8},
  {t: 10.4, f: 'card_flip', v: 0.6},
  {t: 13.0, f: 'swipe', v: 0.6},
  {t: 15.7, f: 'whoosh_short', v: 0.6},
  {t: 16.5, f: 'lock', v: 0.7},
  {t: 18.65, f: 'check_tick', v: 0.7},
  {t: 19.55, f: 'check_tick', v: 0.7},
  {t: 20.8, f: 'check_tick', v: 0.7},
  {t: 22.1, f: 'pop', v: 0.7},
  {t: 24.1, f: 'pop_alt', v: 0.7},
  {t: 25.5, f: 'pop', v: 0.7},
  {t: 39.95, f: 'whoosh_short_alt', v: 0.6},
  {t: 42.3, f: 'scan_blip', v: 0.9},
  {t: 47.6, f: 'whoosh_long', v: 0.6},
  {t: 48.8, f: 'price_blip', v: 0.6},
  {t: 50.4, f: 'price_blip', v: 0.6},
  {t: 51.9, f: 'price_blip', v: 0.6},
  {t: 53.7, f: 'riser_short', v: 0.7},
  {t: 60.4, f: 'swipe', v: 0.6},
  {t: 62.5, f: 'tick', v: 0.8},
  {t: 62.85, f: 'tick_alt', v: 0.8},
  {t: 63.2, f: 'tick', v: 0.8},
  {t: 63.65, f: 'hit_soft', v: 0.7},
  {t: 74.1, f: 'pop', v: 0.6},
  {t: 76.3, f: 'chart_draw', v: 0.6},
  {t: 83.38, f: 'tick', v: 0.8},
  {t: 84.34, f: 'tick_alt', v: 0.8},
  {t: 88.6, f: 'success_chime', v: 0.7},
  {t: 90.7, f: 'page_flip', v: 0.7},
  {t: 93.7, f: 'stamp', v: 0.8},
  {t: 105.4, f: 'pop', v: 0.6},
  {t: 108.46, f: 'whoosh_short', v: 0.5},
  {t: 109.95, f: 'coin', v: 0.8},
  {t: 112.3, f: 'stamp', v: 1},
  {t: 113.7, f: 'brand_hit', v: 0.7},
];

// Música de fondo (public/musica.mp3, suave bajo la voz): volumen en dB. Borrar la línea para no usar música.
export const MUSICA_DB = -27;

// Lista de animaciones del modo editor de la vista previa (nombre, inicio, fin).
export const EVENTS: {n: string; a: number; b: number}[] = [
  {n: 'Intro', a: 0, b: 4.6},
  {n: '2006 · ficha', a: 4.6, b: 11.6},
  {n: 'Para qué sirve', a: 12.9, b: 21.7},
  {n: 'Dónde va', a: 21.6, b: 28.4},
  {n: 'Línea de caja', a: 39.8, b: 45},
  {n: 'Impuestos (detrás)', a: 47.5, b: 55.4},
  {n: '3 cepillos', a: 60.2, b: 65},
  {n: 'Visión integral', a: 74, b: 90.4},
  {n: 'El curso más caro', a: 90.5, b: 95.6},
  {n: 'El pajarito', a: 105.2, b: 111.4},
  {n: 'Inviable + cierre', a: 111.3, b: 115.83},
];
