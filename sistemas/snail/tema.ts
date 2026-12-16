import type React from 'react';
// Sistema de diseño SNAIL (Snail Productora de Diseño). Paleta sacada del logo.
// Archivo para todo; IBM Plex Mono 500 solo en etiquetas (mayúsculas, tracking). Un bloque de énfasis (marino) por pantalla.
export const SNAIL = {
  caracol: '#F0F2F2', bruma: '#CCD8D8', brillo: '#5694AA', oleaje: '#307890',
  azul: '#0C5478', marino: '#065071', petroleo: '#043044', abismo: '#021F2D',
  mono: "'IBM Plex Mono', monospace",
};
export const TEMA = {
  nombre: 'snail',
  fuente: 'Archivo',
  extras: [{familia: 'IBM Plex Mono', archivo: 'plexmono-500.woff2', peso: '500'}],
  texto: SNAIL.caracol,
  textoSuave: SNAIL.bruma,
  fondo: SNAIL.abismo,
  tinta: SNAIL.petroleo,
  acento: SNAIL.marino,        // bloque de énfasis
  acentoTexto: SNAIL.caracol,
  tarjeta: {
    background: 'rgba(2,31,45,0.92)',
    border: '1px solid rgba(204,216,216,0.18)',
    borderRadius: 22,
    boxShadow: '0 30px 70px rgba(0,0,0,0.40)',
  } as React.CSSProperties,
  pastilla: {
    background: SNAIL.caracol,
    borderRadius: 999,
    boxShadow: '0 18px 40px rgba(0,0,0,0.28)',
  } as React.CSSProperties,
  subs: {peso: 600, tam: 58, top: 975, color: SNAIL.caracol, sombra: '0 2px 14px rgba(2,31,45,0.55)', maxLetras: 20, maxPalabras: 4},
  curva: [0.65, 0, 0.15, 1] as [number, number, number, number],
  curvaMov: [0.77, 0, 0.175, 1] as [number, number, number, number],
};
