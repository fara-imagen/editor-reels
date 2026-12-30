// Despedida de año 2026: el caracol del logo recorre una línea de 2026 a 2027 y llega en la placa final.
import React from 'react';
import {useT, Anim, Palabras, MotionBlur, prog, lerp, clamp, EMOVE} from './kit';
import {TEMA} from './tema';
import {SNAIL} from '../sistemas/snail/tema';
import {CARACOL} from './caracol';

export const Detras: React.FC = () => null;

const PLACA = 28.62;   // termina "Saludos" y sube la placa
const LLEGA = 30.3;    // el caracol toca el 2027
const X0 = 100, X1 = 940;

const Caracol: React.FC<{ancho: number; t: number}> = ({ancho, t}) => {
  const paso = t < LLEGA ? Math.sin(t * 4.2) * 0.035 * (1 - prog(t, LLEGA - 0.5, 0.5)) : 0;
  return (
    <svg viewBox="20 36 126 82" style={{width: ancho, display: 'block', transform: `scaleX(${1 + paso})`, transformOrigin: '100% 100%',
      filter: 'drop-shadow(0 2px 8px rgba(2,31,45,0.6))'}}>
      <path d={CARACOL} fill={SNAIL.caracol} />
    </svg>
  );
};

const Fondo: React.FC = () => {
  const t = useT();
  const p = prog(t, PLACA, 0.6);
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 900, opacity: prog(t, 0.1, 0.5),
        background: 'linear-gradient(transparent, rgba(2,31,45,0.3) 60%)'}} />
      {p > 0 && <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - p) * 100}%)`,
        background: `radial-gradient(75% 55% at 15% 8%, rgba(86,148,170,0.55), transparent 70%), radial-gradient(90% 60% at 100% 100%, rgba(6,80,113,0.8), transparent 70%), ${SNAIL.abismo}`}} />}
    </>
  );
};

// Línea 2026 → 2027 con el caracol. En la placa sube y crece sin desaparecer nunca.
const Pista: React.FC = () => {
  const t = useT();
  const o = prog(t, 0.2, 0.6);
  const m = prog(t, PLACA + 0.25, 1.0, EMOVE);
  const av = t < PLACA ? 0.1 + 0.74 * clamp((t - 0.4) / (PLACA - 0.4)) : lerp(0.84, 1, prog(t, PLACA, LLEGA - PLACA, EMOVE));
  const x = lerp(X0, X1, av), y = lerp(1440, 1290, m), w = lerp(100, 220, m);
  const lab: React.CSSProperties = {position: 'absolute', top: y + 22, fontFamily: SNAIL.mono, fontWeight: 500, fontSize: 28,
    letterSpacing: '0.12em', color: SNAIL.caracol, textShadow: '0 1px 8px rgba(2,31,45,0.7)', opacity: 1 - prog(t, PLACA, 0.4)};
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: X0, top: y, width: X1 - X0, height: 4, borderRadius: 9, background: 'rgba(240,242,242,0.35)'}} />
      <div style={{position: 'absolute', left: X0, top: y, width: x - X0, height: 4, borderRadius: 9, background: SNAIL.caracol}} />
      <div style={{position: 'absolute', left: x - w * 0.97, top: y - w * 0.64}}><Caracol ancho={w} t={t} /></div>
      <div style={{...lab, left: X0}}>2026</div>
      <div style={{...lab, left: X1 - 78}}>2027</div>
    </div>
  );
};

// 1. "Se va el 2026 y arranca el 2027": el 6 se cae y entra el 7.
const Cambio: React.FC = () => {
  const t = useT();
  const at = 3.0;
  const ot = (a: number, b: number) => prog(t, a, 0.35) * (1 - prog(t, b, 0.25));
  const cae = clamp((t - at) / 0.75);
  const s7 = prog(t, at + 0.1, 0.45);
  return (
    <Anim sp={{in: 0.15, out: 4.1, dy: 40, oy: 30, outDur: 0.35}} style={{left: 100, width: 840, top: 1120, textAlign: 'center', color: SNAIL.caracol}}>
      <div style={{position: 'relative', height: 66, fontWeight: 700, fontSize: 54, textShadow: TEMA.subs.sombra}}>
        <div style={{position: 'absolute', inset: 0, opacity: ot(0.2, 2.25)}}>Se va el</div>
        <div style={{position: 'absolute', inset: 0, opacity: ot(2.45, 99)}}>Arranca el</div>
      </div>
      <div style={{fontWeight: 800, fontSize: 190, lineHeight: 1, letterSpacing: '-0.03em', textShadow: '0 4px 30px rgba(2,31,45,0.65)',
        opacity: prog(t, 0.75, 0.45), whiteSpace: 'nowrap'}}>
        202<span style={{position: 'relative', display: 'inline-block', width: '0.6em', height: '1em', verticalAlign: 'top'}}>
          <span style={{position: 'absolute', left: 0, top: 0, transformOrigin: '80% 90%', opacity: 1 - clamp((cae - 0.6) / 0.4),
            transform: `translate(${cae * 90}px, ${cae * cae * 330}px) rotate(${cae * 85}deg)`}}>6</span>
          <span style={{position: 'absolute', left: 0, top: 0, opacity: clamp(s7 * 2), transform: `translateY(${(1 - s7) * -70}px)`}}>7</span>
        </span>
      </div>
    </Anim>
  );
};

// 2. "hace exactamente 20 años": en el techo, zona libre arriba de la cabeza.
const Veinte: React.FC = () => {
  const t = useT();
  return (
    <Anim sp={{in: 7.8, out: 11.0, dy: -40, oy: -30}} style={{left: 100, top: 244, display: 'flex', alignItems: 'center', gap: 24, color: SNAIL.petroleo}}>
      <div style={{fontWeight: 800, fontSize: 170, lineHeight: 0.86, letterSpacing: '-0.04em'}}>20</div>
      <div style={{fontWeight: 700, fontSize: 54, lineHeight: 1.1}}>
        <div><Palabras t={t} at={8.45} texto="años a paso" /></div>
        <div><Palabras t={t} at={8.75} texto="de caracol" /></div>
      </div>
    </Anim>
  );
};

// 3. "obviamente muchos más": cartel, recién cuando la cámara vuelve a Nico.
const Cartel: React.FC = () => (
  <Anim sp={{in: 16.0, out: 19.1, dy: -36, s0: 0.95, oy: -30}} style={{left: 74, top: 250}}>
    <div style={{background: SNAIL.petroleo, color: SNAIL.caracol, borderRadius: 16, padding: '18px 26px', fontWeight: 700, fontSize: 38, lineHeight: 1.14,
      boxShadow: '0 14px 34px rgba(2,31,45,0.3)', whiteSpace: 'nowrap'}}>El resto no entró<br />en el estante</div>
  </Anim>
);

// Placa final
const Placa: React.FC = () => {
  const t = useT();
  if (t < PLACA) return null;
  return (
    <div style={{position: 'absolute', left: 100, top: 560, color: SNAIL.caracol}}>
      <div style={{fontWeight: 600, fontSize: 68, lineHeight: 1.15, color: SNAIL.bruma}}><Palabras t={t} at={29.05} texto="Snail les desea un" /></div>
      <div style={{marginTop: 18, marginLeft: -8, fontWeight: 800, fontSize: 236, lineHeight: 0.92, letterSpacing: '-0.04em'}}>
        <div><Palabras t={t} at={29.45} texto="feliz" /></div>
        <div><Palabras t={t} at={29.6} texto="2027" /></div>
      </div>
      <div style={{position: 'absolute', top: 764, left: 0, whiteSpace: 'nowrap', fontWeight: 600, fontSize: 46, color: SNAIL.bruma}}>
        <Palabras t={t} at={LLEGA + 0.05} texto="Lento, pero llegamos" /></div>
    </div>
  );
};

export const Delante: React.FC = () => (<><Fondo /><Cambio /><Veinte /><Cartel /><Pista /><Placa /></>);
