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
  {t: 0, s: 1.0, d: 0}, {t: 3.45, s: 1.12, d: 0}, {t: 7.25, s: 1.0, d: 0}, {t: 9.0, s: 1.12, d: 0.6},
  {t: 13.75, s: 1.0, d: 0}, {t: 18.85, s: 1.1, d: 0}, {t: 21.45, s: 1.0, d: 0}, {t: 26.55, s: 1.12, d: 0.5},
  {t: 28.35, s: 1.0, d: 0}, {t: 33.25, s: 1.1, d: 0}, {t: 36.35, s: 1.0, d: 0}, {t: 47.75, s: 1.12, d: 0},
  {t: 53.35, s: 1.0, d: 0}, {t: 57.25, s: 1.1, d: 0}, {t: 63.05, s: 1.0, d: 0}, {t: 65.2, s: 1.08, d: 1.6},
];
export const ZOOM_OY = 560;

// Ventanas sin subtítulos (porque lo dice un gráfico) y ventanas con gráficos DETRÁS de la persona.
export const NO_SUBS: [number, number][] = [[3.45, 5.7], [10.9, 12.7], [18.85, 21.0], [26.55, 28.35], [33.3, 35.6], [59.6, 62.9]];
export const BEHIND: [number, number][] = [[7.2, 12.8], [21.4, 28.4]];

// Efectos de sonido: t en segundos, f = nombre en public/sfx (sin extensión), v = volumen. Ver public/sfx/catalog.json.
export const SFX: {t: number; f: string; v: number}[] = [
  ...([[0.2, 'pop'], [3.45, 'whoosh_short'], [9.0, 'cam_push'], [10.9, 'whoosh_short_alt'], [13.75, 'cam_swoosh'],
    [17.4, 'pop'], [18.85, 'whoosh_long'], [20.5, 'hit_soft'], [26.55, 'cam_push'], [27.9, 'hit_soft'], [30.1, 'pop'],
    [31.8, 'pop_alt'], [33.4, 'bar_grow'], [36.35, 'whoosh_long'], [38.2, 'page_flip'], [42.7, 'chart_draw'],
    [44.7, 'swipe'], [46.4, 'tick'], [47.75, 'cam_push'], [51.0, 'hit_soft'], [53.35, 'cam_swoosh'], [55.1, 'swipe'],
    [56.6, 'tick_alt'], [57.25, 'cam_push'], [59.6, 'whoosh_short'], [61.3, 'pop'], [63.1, 'ui_tap'],
    [64.8, 'whoosh_short_alt']] as [number, string][]).map(([t, f]) => ({t, f, v: 1})),
];

// Lista de animaciones del modo editor de la vista previa (nombre, inicio, fin).
export const EVENTS: {n: string; a: number; b: number}[] = [
  {n: 'Etiqueta consejo', a: 0, b: 3.5}, {n: 'Presentación', a: 3.3, b: 6.8}, {n: 'Halo + foto fondo blanco', a: 7.2, b: 12.9},
  {n: 'Etiquetas truco', a: 15.7, b: 18.9}, {n: 'Pregunta fondo', a: 18.7, b: 21.2}, {n: 'Ondas de ruido', a: 21.4, b: 28.4},
  {n: 'Ruido = fondo', a: 26.4, b: 28.5}, {n: 'Objetos del fondo', a: 29.9, b: 33.6}, {n: 'Volumen fondo vs producto', a: 33.2, b: 35.9},
  {n: 'Esquema cartulina', a: 36.8, b: 47.8}, {n: 'Fondo continuo', a: 47.6, b: 53.4}, {n: 'Producto separado', a: 53.3, b: 57.3},
  {n: 'Mismo color de fondo', a: 59.4, b: 63.1}, {n: 'Cierre seguime', a: 62.9, b: 67.2},
];
