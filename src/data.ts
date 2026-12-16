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
  {t: 0, s: 1.0, d: 0}, {t: 3.0, s: 1.12, d: 0}, {t: 5.57, s: 1.0, d: 0}, {t: 6.77, s: 1.08, d: 0},
  {t: 8.93, s: 1.0, d: 0}, {t: 9.0, s: 1.1, d: 2.0}, {t: 11.8, s: 1.0, d: 0}, {t: 14.97, s: 1.1, d: 0},
  {t: 16.5, s: 1.0, d: 0}, {t: 18.5, s: 1.1, d: 0}, {t: 19.43, s: 1.0, d: 0}, {t: 23.39, s: 1.12, d: 0.5},
  {t: 24.93, s: 1.0, d: 0}, {t: 27.57, s: 1.08, d: 0}, {t: 30.17, s: 1.15, d: 0}, {t: 32.27, s: 1.0, d: 0},
  {t: 34.5, s: 1.08, d: 0}, {t: 37.73, s: 1.0, d: 0}, {t: 42.4, s: 1.12, d: 0}, {t: 46.73, s: 1.0, d: 0},
  {t: 50.57, s: 1.1, d: 0}, {t: 51.93, s: 1.0, d: 0}, {t: 52.2, s: 1.1, d: 0}, {t: 55.7, s: 1.0, d: 0},
  {t: 57.79, s: 1.08, d: 1.5},
];
export const ZOOM_OY = 560;

// Ventanas sin subtítulos (porque lo dice un gráfico) y ventanas con gráficos DETRÁS de la persona.
export const NO_SUBS: [number, number][] = [[3.12, 5.37], [10.23, 11.8], [16.51, 18.5], [23.39, 24.98], [29.84, 32.14], [52.62, 55.7]];
export const BEHIND: [number, number][] = [[9.95, 11.85], [18.5, 25.03]];

// Efectos de sonido: t en segundos, f = nombre en public/sfx (sin extensión), v = volumen. Ver public/sfx/catalog.json.
export const SFX: {t: number; f: string; v: number}[] = [
  ...([[0.2, 'pop'], [3.12, 'whoosh_short'], [8.47, 'cam_push'], [10.23, 'whoosh_short_alt'], [11.81, 'cam_swoosh'],
    [15.4, 'pop'], [16.51, 'whoosh_long'], [18.16, 'hit_soft'], [23.39, 'cam_push'], [24.74, 'hit_soft'], [26.73, 'pop'],
    [28.34, 'pop_alt'], [29.94, 'bar_grow'], [32.27, 'whoosh_long'], [34.1, 'page_flip'], [38.19, 'chart_draw'],
    [40.19, 'swipe'], [41.89, 'tick'], [42.4, 'cam_push'], [45.64, 'hit_soft'], [46.95, 'cam_swoosh'], [48.7, 'swipe'],
    [50.2, 'tick_alt'], [50.69, 'cam_push'], [52.62, 'whoosh_short'], [54.32, 'pop'], [55.7, 'ui_tap'],
    [57.39, 'whoosh_short_alt']] as [number, string][]).map(([t, f]) => ({t, f, v: 1})),
];

// Música de fondo (public/musica.mp3): volumen en dB. Borrar la línea para no usar música.
export const MUSICA_DB = -27;

// Lista de animaciones del modo editor de la vista previa (nombre, inicio, fin).
export const EVENTS: {n: string; a: number; b: number}[] = [
  {n: 'Etiqueta consejo', a: 0, b: 3.17}, {n: 'Presentación', a: 3.0, b: 6.43}, {n: 'Halo + foto fondo blanco', a: 6.77, b: 11.8},
  {n: 'Etiquetas truco', a: 13.76, b: 16.56}, {n: 'Pregunta fondo', a: 16.5, b: 18.5}, {n: 'Ondas de ruido', a: 18.5, b: 25.03},
  {n: 'Ruido = fondo', a: 23.24, b: 25.13}, {n: 'Objetos del fondo', a: 26.53, b: 30.14}, {n: 'Volumen fondo vs producto', a: 29.74, b: 32.27},
  {n: 'Esquema cartulina', a: 32.7, b: 42.44}, {n: 'Fondo continuo', a: 42.4, b: 47.0}, {n: 'Producto separado', a: 46.9, b: 50.74},
  {n: 'Mismo color de fondo', a: 52.42, b: 55.7}, {n: 'Cierre seguime', a: 55.7, b: 59.0},
];
