import type React from 'react';
// Sistema de diseño FÁRA: una sola fuente (Archivo, sin cursiva), crema / espresso / ámbar, un único marcador ámbar
// por pantalla, vidrio oscuro. Gráficos en zona pecho; detrás de la cabeza solo cosas que no hay que leer.
export const C = {
  crema: '#F2EBDD', crema150: '#E9DFCB', crema300: '#D9D2C5', crema400: '#CFC6B6',
  espresso: '#1A1410', esp500: '#5C5047', esp700: '#3A332D', esp850: '#2A2420',
  ambar: '#C8873A', ambar300: '#D99B52', ambar700: '#8A5A22',
};
export const TEMA = {
  nombre: 'fara',
  fuente: 'Archivo',
  texto: C.crema,
  textoSuave: 'rgba(242,235,221,0.74)',
  fondo: C.espresso,
  tinta: C.espresso,
  acento: C.ambar,
  acentoTexto: C.crema,
  tarjeta: {
    background: 'rgba(26,20,16,0.84)',
    border: '1.5px solid rgba(242,235,221,0.18)',
    borderRadius: 28,
    boxShadow: '0 30px 70px rgba(26,20,16,0.45), inset 0 1px 0 rgba(255,255,255,0.08)',
  } as React.CSSProperties,
  pastilla: {
    background: 'rgba(242,235,221,0.88)',
    border: '1.5px solid rgba(255,255,255,0.55)',
    borderRadius: 999,
    boxShadow: '0 18px 40px rgba(26,20,16,0.30), inset 0 1px 0 rgba(255,255,255,0.7)',
  } as React.CSSProperties,
  subs: {peso: 500, tam: 58, top: 975, color: '#FFFFFF', sombra: '0 2px 14px rgba(0,0,0,0.35)', maxLetras: 20, maxPalabras: 4},
  curva: [0.65, 0, 0.15, 1] as [number, number, number, number],
  curvaMov: [0.77, 0, 0.175, 1] as [number, number, number, number],
};
export const etiqueta: React.CSSProperties = {
  fontFamily: 'Archivo', fontWeight: 600, fontSize: 30, letterSpacing: '0.16em',
  textTransform: 'uppercase', color: 'rgba(242,235,221,0.74)', lineHeight: 1.3,
};
