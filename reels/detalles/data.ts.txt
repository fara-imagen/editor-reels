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
  // Cortes: 6.51, 12.28, 15.12, 18.62, 22.26, 25.53, 30.86, 38.30. Solo escala, anclado a la cara; alterna 1.0 / 1.1 en cada corte.
  {t: 0, s: 1.0, d: 0}, {t: 3.3, s: 1.08, d: 0.7},
  {t: 6.51, s: 1.0, d: 0},
  {t: 12.28, s: 1.1, d: 0},
  {t: 15.12, s: 1.0, d: 0},
  {t: 18.62, s: 1.1, d: 0},
  {t: 22.26, s: 1.0, d: 0},
  {t: 25.53, s: 1.1, d: 0},
  {t: 30.86, s: 1.0, d: 0},
  {t: 38.3, s: 1.1, d: 0},
];
export const ZOOM_OY = 420;

// Ventanas sin subtítulos (porque lo dice un gráfico) y ventanas con gráficos DETRÁS de la persona.
export const NO_SUBS: [number, number][] = [];
export const BEHIND: [number, number][] = [];
// Desenfoque de toda la imagen (campana entre a y b, máximo px).
export const DESENFOQUE: {a: number; b: number; px: number}[] = [{a: 37.2, b: 37.95, px: 16}];

// Efectos de sonido: t en segundos, f = nombre en public/sfx (sin extensión), v = volumen. Ver public/sfx/catalog.json.
export const SFX: {t: number; f: string; v: number}[] = [
  {t: 0.3, f: 'whoosh_short', v: 0.7}, {t: 3.75, f: 'pop', v: 0.55}, {t: 4.56, f: 'pop_alt', v: 0.55}, {t: 5.4, f: 'pop', v: 0.55},
  {t: 6.62, f: 'whoosh_short_alt', v: 0.8}, {t: 8.1, f: 'glitch_short', v: 0.35}, {t: 9.2, f: 'cam_push', v: 0.6}, {t: 9.9, f: 'enfoque', v: 0.7},
  {t: 10.89, f: 'tick', v: 0.6},
  {t: 12.4, f: 'whoosh_short', v: 0.8}, {t: 13.77, f: 'pop_alt', v: 0.5}, {t: 15.0, f: 'scan_blip', v: 0.6},
  {t: 17.0, f: 'tick_alt', v: 0.5}, {t: 17.85, f: 'tick_alt', v: 0.5}, {t: 19.5, f: 'tick_alt', v: 0.5}, {t: 21.0, f: 'correct', v: 0.55},
  {t: 22.4, f: 'whoosh_short_alt', v: 0.8}, {t: 23.3, f: 'riser_short', v: 0.35}, {t: 24.96, f: 'sparkle', v: 0.45},
  {t: 26.3, f: 'riser_short', v: 0.45}, {t: 28.3, f: 'pop', v: 0.5}, {t: 29.28, f: 'sparkle', v: 0.45},
  {t: 31.0, f: 'whoosh_short', v: 0.8}, {t: 32.3, f: 'ui_tap', v: 0.7}, {t: 35.15, f: 'ui_tap', v: 0.7}, {t: 37.2, f: 'enfoque', v: 0.6},
  {t: 38.45, f: 'whoosh_short_alt', v: 0.8}, {t: 40.3, f: 'typing_burst', v: 0.5}, {t: 43.7, f: 'notif', v: 0.7},
];

export const MUSICA_DB = -27;

// Lista de animaciones del modo editor de la vista previa (nombre, inicio, fin).
export const EVENTS: {n: string; a: number; b: number}[] = [
  {n: 'Gancho · en el negocio (tocar, mirar, probar)', a: 0.3, b: 6.45},
  {n: 'Celular · no puede · la foto de cerca', a: 6.62, b: 12.28},
  {n: 'Entero → qué es · de cerca → qué calidad', a: 12.4, b: 22.26},
  {n: 'Consejo · luz de lado (cuero que se revela)', a: 22.4, b: 26.3},
  {n: 'La pared · luz rasante + relieves', a: 25.6, b: 30.86},
  {n: 'Zoom o macro · desenfoque', a: 31.0, b: 38.3},
  {n: 'Cierre · comentame', a: 38.45, b: 44.645},
];
