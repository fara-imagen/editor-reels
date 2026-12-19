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
  // Cortes: 5.61, 14.98, 22.32, 28.29, 33.30, 36.57. Solo escala, anclado a la cara; alterna 1.0 / 1.1 en cada corte.
  {t: 0, s: 1.0, d: 0}, {t: 2.1, s: 1.08, d: 0.7},
  {t: 5.61, s: 1.1, d: 0},
  {t: 14.98, s: 1.0, d: 0}, {t: 16.65, s: 1.08, d: 0.7},
  {t: 22.32, s: 1.1, d: 0},
  {t: 28.29, s: 1.0, d: 0}, {t: 29.05, s: 1.08, d: 0.6},
  {t: 33.3, s: 1.1, d: 0},
  {t: 36.57, s: 1.0, d: 0},
];
export const ZOOM_OY = 420;

// Ventanas sin subtítulos (porque lo dice un gráfico) y ventanas con gráficos DETRÁS de la persona.
export const NO_SUBS: [number, number][] = [];
export const BEHIND: [number, number][] = [];

// Efectos de sonido: t en segundos, f = nombre en public/sfx (sin extensión), v = volumen. Ver public/sfx/catalog.json.
export const SFX: {t: number; f: string; v: number}[] = [
  {t: 0.2, f: 'whoosh_short', v: 0.8}, {t: 2.13, f: 'hit_soft', v: 0.7}, {t: 2.75, f: 'pop', v: 0.5}, {t: 4.2, f: 'pop_alt', v: 0.6},
  {t: 5.75, f: 'whoosh_short_alt', v: 0.8}, {t: 6.9, f: 'page_flip', v: 0.7}, {t: 8.4, f: 'glitch_short', v: 0.35}, {t: 9.6, f: 'lock', v: 0.8},
  {t: 10.85, f: 'swipe', v: 0.7}, {t: 12.5, f: 'tick', v: 0.7}, {t: 14.13, f: 'swipe', v: 0.8},
  {t: 15.1, f: 'whoosh_short', v: 0.8}, {t: 16.71, f: 'cam_push', v: 0.5}, {t: 17.04, f: 'check_tick', v: 0.8},
  {t: 19.65, f: 'check_tick', v: 0.8}, {t: 20.91, f: 'check_tick', v: 0.8}, {t: 21.37, f: 'card_flip', v: 0.6},
  {t: 22.42, f: 'whoosh_short_alt', v: 0.8}, {t: 23.25, f: 'pop', v: 0.6}, {t: 24.39, f: 'price_blip', v: 0.7}, {t: 26.94, f: 'sparkle', v: 0.5},
  {t: 28.42, f: 'whoosh_short', v: 0.8}, {t: 29.1, f: 'stamp', v: 0.7}, {t: 31.77, f: 'pop', v: 0.6}, {t: 33.4, f: 'swipe', v: 0.6},
  {t: 34.45, f: 'notif', v: 0.6}, {t: 36.85, f: 'glitch_short', v: 0.4}, {t: 37.44, f: 'card_flip', v: 0.7}, {t: 37.85, f: 'correct', v: 0.6},
  {t: 38.3, f: 'whoosh_short_alt', v: 0.8}, {t: 38.6, f: 'save_ping', v: 0.8},
];

// Música de fondo (public/musica.mp3, suave bajo la voz): volumen en dB. Borrar la línea para no usar música.
export const MUSICA_DB = -27;

// Lista de animaciones del modo editor de la vista previa (nombre, inicio, fin).
export const EVENTS: {n: string; a: number; b: number}[] = [
  {n: 'Gancho · carrusel, la primera foto', a: 0.2, b: 5.45},
  {n: 'Tapa de libro → teléfono, 1 segundo', a: 5.75, b: 14.85},
  {n: 'La regla · 3 tildes + reel anterior', a: 15.1, b: 22.3},
  {n: 'Lo demás va en las que siguen', a: 22.42, b: 28.15},
  {n: 'La prueba · si duda, cambiala', a: 28.42, b: 38.15},
  {n: 'Cierre · guardá este video', a: 38.3, b: 42.276},
];
