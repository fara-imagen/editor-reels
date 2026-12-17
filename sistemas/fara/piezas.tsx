// Piezas GUARDADAS de FÁRA (se repiten entre videos). Todo lo demás se diseña a medida de cada reel.
// Uso en src/escena.tsx:  import {Presentacion, Cierre, Halo, Etiqueta} from '../sistemas/fara/piezas';
import React from 'react';
import {Img, staticFile} from 'remotion';
import {MotionBlur, poseOf, prog, lerp, useT, Spec} from '../../src/kit';
import {C, TEMA, etiqueta} from './tema';

import {LOGO_FARA} from './logo';
const LOGO = () => LOGO_FARA;

// "Matías · Fotógrafo de productos para pymes" con logo. Dura de `at` a `fin` (≈2,7 s).
export const Presentacion: React.FC<{at: number; fin: number; nombre?: string; rol?: React.ReactNode}> =
  ({at, fin, nombre = 'Matías', rol = <>Fotógrafo de productos<br />para pymes</>}) => {
    const t = useT();
    const sp: Spec = {in: at, out: fin, dy: 80, s0: 0.98, oy: 30, inDur: 0.65};
    const st = (k: number) => {
      const p = prog(t, at + 0.15 + k * 0.07, 0.55);
      return {opacity: p, transform: `translateY(${(1 - p) * 16}px)`};
    };
    const linea = prog(t, at + 0.3, 0.6);
    return (
      <MotionBlur pose={(x) => poseOf(sp, x)} style={{left: 140, top: 1210, width: 800, height: 230}}>
        <div style={{...TEMA.tarjeta, position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', padding: '0 52px', gap: 40}}>
          <div style={st(0)}><Img src={LOGO()} style={{height: 74}} /></div>
          <div style={{width: 2, height: 120, background: 'rgba(242,235,221,0.22)', transform: `scaleY(${linea})`}} />
          <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
            <div style={{...st(1), fontWeight: 600, fontSize: 58, fontStretch: '112%', letterSpacing: '-0.025em', color: C.crema, lineHeight: 1.05}}>{nombre}</div>
            <div style={{...st(2), fontWeight: 400, fontSize: 34, color: TEMA.textoSuave, lineHeight: 1.3}}>{rol}</div>
          </div>
        </div>
      </MotionBlur>
    );
  };

// Cierre "guardá este video": ícono de guardar que se llena en ámbar, y después el logo que queda hasta el final.
export const Cierre: React.FC<{at: number; logoAt: number}> = ({at, logoAt}) => {
  const t = useT();
  const sp: Spec = {in: at, out: logoAt - 0.1, dy: 60, s0: 0.9, oy: 20};
  const fill = prog(t, at + 0.25, 0.45);
  const logo: Spec = {in: logoAt, out: 9999, dy: 40, s0: 0.96, inDur: 0.7};
  return (
    <>
      <MotionBlur pose={(x) => poseOf(sp, x)} style={{left: 540 - 110, top: 1180, width: 220, height: 220}}>
        <div style={{...TEMA.pastilla, position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <svg width="96" height="96" viewBox="0 0 24 24" style={{transform: `scale(${1 + 0.12 * Math.sin(Math.PI * fill)})`}}>
            <path d="M6 3.5h12v17l-6-4.2-6 4.2Z" fill={`rgba(200,135,58,${fill})`} stroke={C.espresso} strokeWidth="1.8" strokeLinejoin="round" />
          </svg>
        </div>
      </MotionBlur>
      <MotionBlur pose={(x) => poseOf(logo, x)} style={{left: 540 - 230, top: 1230, width: 460}}>
        <Img src={LOGO()} style={{width: 460}} />
      </MotionBlur>
    </>
  );
};

// Halo ámbar DETRÁS de la persona (va en <Detras/> y su ventana en BEHIND).
export const Halo: React.FC<{win: [number, number]; y?: number}> = ({win, y = 470}) => {
  const t = useT();
  const p = prog(t, win[0], 0.8) * (1 - prog(t, win[1] - 0.5, 0.5));
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 540 - 650, top: y - 650, width: 1300, height: 1300, borderRadius: '50%',
      opacity: p, transform: `scale(${lerp(0.85, 1, p)})`,
      background: 'radial-gradient(circle, rgba(200,135,58,0.42) 0%, rgba(200,135,58,0.22) 35%, rgba(200,135,58,0) 68%)'}} />
  );
};

// Pastilla clara con punto ámbar (ej. "Consejo de foto" en el gancho).
export const Etiqueta: React.FC<{at: number; fin: number; texto: string; ancho?: number}> = ({at, fin, texto, ancho = 480}) => (
  <MotionBlur pose={(x) => poseOf({in: at, out: fin, dy: 30, s0: 0.96, oy: -10, inDur: 0.55, outDur: 0.3}, x)}
    style={{left: 540 - ancho / 2, top: 1190, width: ancho, height: 92}}>
    <div style={{...TEMA.pastilla, position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16}}>
      <div style={{width: 14, height: 14, borderRadius: 7, background: C.ambar}} />
      <div style={{...etiqueta, color: C.espresso, fontSize: 32, whiteSpace: 'nowrap'}}>{texto}</div>
    </div>
  </MotionBlur>
);
