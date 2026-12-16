import type React from 'react';
// Sistema de diseño GENÉRICO (por defecto): neutro y limpio.
// Para otro sistema: copiar esta carpeta a sistemas/<nombre>/ y cambiar la línea de src/tema.ts.
export const TEMA = {
  nombre: 'generico',
  fuente: 'Archivo',
  // colores
  texto: '#FFFFFF',
  textoSuave: 'rgba(255,255,255,0.72)',
  fondo: '#111111',
  tinta: '#111111',            // texto sobre tarjetas claras
  acento: '#FFFFFF',           // marcador / resaltado
  acentoTexto: '#111111',      // texto encima del acento
  // superficies
  tarjeta: {
    background: 'rgba(17,17,17,0.80)',
    border: '1.5px solid rgba(255,255,255,0.16)',
    borderRadius: 28,
    boxShadow: '0 30px 70px rgba(0,0,0,0.40), inset 0 1px 0 rgba(255,255,255,0.08)',
  } as React.CSSProperties,
  pastilla: {
    background: 'rgba(255,255,255,0.92)',
    borderRadius: 999,
    boxShadow: '0 18px 40px rgba(0,0,0,0.28)',
  } as React.CSSProperties,
  // subtítulos (Archivo 500 blanca, palabra por palabra)
  subs: {peso: 500, tam: 58, top: 975, color: '#FFFFFF', sombra: '0 2px 14px rgba(0,0,0,0.35)', maxLetras: 20, maxPalabras: 4},
  // curvas: entrada firme, frenado largo
  curva: [0.65, 0, 0.15, 1] as [number, number, number, number],
  curvaMov: [0.77, 0, 0.175, 1] as [number, number, number, number],
};
