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
  {t: 0, s: 1.0, d: 0}, {t: 0.2, s: 1.06, d: 2.6}, {t: 8.84, s: 1.12, d: 0}, {t: 15.15, s: 1.2, d: 0},
  {t: 16.98, s: 1.0, d: 0}, {t: 20.72, s: 1.1, d: 0}, {t: 24.79, s: 1.0, d: 0}, {t: 28.26, s: 1.08, d: 0},
  {t: 35.5, s: 1.0, d: 0}, {t: 43.98, s: 1.1, d: 0}, {t: 48.45, s: 1.0, d: 0}, {t: 48.6, s: 1.1, d: 2.0},
  {t: 52.59, s: 1.0, d: 0}, {t: 57.56, s: 1.1, d: 0},
];
export const ZOOM_OY = 560;

// Ventanas sin subtítulos (porque lo dice un gráfico) y ventanas con gráficos DETRÁS de la persona.
export const NO_SUBS: [number, number][] = [[21.0, 24.78], [36.4, 43.97]];
export const BEHIND: [number, number][] = [[17.0, 20.71]];

// Efectos de sonido: t en segundos, f = nombre en public/sfx (sin extensión), v = volumen. Ver public/sfx/catalog.json.
export const SFX: {t: number; f: string; v: number}[] = [
  {t: 0.4, f: 'whoosh_short', v: 0.8},
  {t: 2.75, f: 'stamp', v: 0.8},
  {t: 3.45, f: 'whoosh_short_alt', v: 0.8},
  {t: 6.35, f: 'pop', v: 0.8},
  {t: 8.84, f: 'cam_push', v: 0.8},
  {t: 10.6, f: 'pop', v: 0.8},
  {t: 11.8, f: 'pop_alt', v: 0.8},
  {t: 15.15, f: 'cam_push', v: 0.8},
  {t: 17.05, f: 'whoosh_long', v: 0.8},
  {t: 18.5, f: 'riser_short', v: 0.8},
  {t: 21.1, f: 'tick', v: 0.8},
  {t: 22.2, f: 'tick_alt', v: 0.8},
  {t: 23.5, f: 'tick', v: 0.8},
  {t: 25.6, f: 'counter_roll', v: 0.8},
  {t: 28.4, f: 'whoosh_short', v: 0.8},
  {t: 31.4, f: 'swipe', v: 0.8},
  {t: 34.4, f: 'sparkle', v: 0.8},
  {t: 36.6, f: 'check_tick', v: 0.8},
  {t: 38.3, f: 'check_tick', v: 0.8},
  {t: 39.8, f: 'check_tick', v: 0.8},
  {t: 42.4, f: 'pop', v: 0.8},
  {t: 44.2, f: 'whoosh_short_alt', v: 0.8},
  {t: 46.0, f: 'card_flip', v: 0.8},
  {t: 47.5, f: 'sparkle', v: 0.8},
  {t: 48.6, f: 'pop_alt', v: 0.8},
  {t: 52.8, f: 'whoosh_short', v: 0.8},
  {t: 53.6, f: 'pop', v: 0.8},
  {t: 56.7, f: 'sparkle', v: 0.8},
  {t: 59.5, f: 'notif', v: 0.8},
];

// Música de fondo (public/musica.mp3, suave bajo la voz): volumen en dB. Borrar la línea para no usar música.
export const MUSICA_DB = -27;

// Lista de animaciones del modo editor de la vista previa (nombre, inicio, fin).
export const EVENTS: {n: string; a: number; b: number}[] = [
  {n: 'Gancho: luz del techo tachada', a: 0.4, b: 3.3},
  {n: 'Presentación', a: 3.4, b: 6.3},
  {n: 'Etiqueta consejo', a: 6.35, b: 8.7},
  {n: 'Techo vs ventana', a: 9.3, b: 15.1},
  {n: 'Sol del mediodía (detrás)', a: 17.0, b: 20.7},
  {n: 'Lista: lo malo del techo', a: 21.0, b: 24.75},
  {n: 'Temperatura de color', a: 25.0, b: 28.2},
  {n: 'Luz de lado = volumen', a: 28.4, b: 35.45},
  {n: 'Pasos', a: 35.7, b: 43.9},
  {n: 'Difusor', a: 44.1, b: 48.35},
  {n: 'Etiqueta tip profesional', a: 48.6, b: 52.4},
  {n: 'Rebote con hoja blanca', a: 52.8, b: 57.45},
  {n: 'Cierre: mandame tu foto', a: 59.4, b: 61.76},
];
