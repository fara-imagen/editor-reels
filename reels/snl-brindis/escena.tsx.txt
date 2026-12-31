// Brindis de fin de año 2026: los números son copas. El 26 se vacía, el 27 se llena, y en la placa se llena el 2027.
import React, {useId} from 'react';
import {useT, Anim, Palabras, prog, lerp, clamp} from './kit';
import {TEMA} from './tema';
import {SNAIL} from '../sistemas/snail/tema';
import {CARACOL} from './caracol';

export const Detras: React.FC = () => null;
export const VARIANTE: 'A' | 'B' = 'A';

const FOTOS_FIN = 63.43; // termina la última foto y sube la placa

// Número como copa: contorno fijo y líquido adentro con superficie ondulada y burbujas. nivel: 0 vacío, 1 lleno.
const Copa: React.FC<{texto: string; tam: number; ancho: number; nivel: number; t: number; liquido?: string}> =
  ({texto, tam, ancho, nivel, t, liquido = SNAIL.caracol}) => {
    const id = 'c' + useId().replace(/[^a-zA-Z0-9]/g, '');
    const alto = tam * 0.86, base = tam * 0.78, tope = base - tam * 0.72;
    const y = lerp(base + 14, tope - 14, nivel);
    const mov = 10 * Math.sin(Math.PI * clamp(nivel)) + 1;
    let d = `M-60 ${alto + 20}`;
    for (let x = -60; x <= ancho + 60; x += 20) d += ` L${x} ${(y + Math.sin(x / 55 + t * 5) * mov).toFixed(1)}`;
    d += ` L${ancho + 60} ${alto + 20} Z`;
    const letra = {fontFamily: TEMA.fuente, fontWeight: 800, fontSize: tam, letterSpacing: '-0.03em'} as React.CSSProperties;
    return (
      <svg width={ancho} height={alto} viewBox={`0 0 ${ancho} ${alto}`} style={{display: 'block', overflow: 'visible'}}>
        <defs><clipPath id={id}><text x={ancho / 2} y={base} textAnchor="middle" style={letra}>{texto}</text></clipPath></defs>
        <g clipPath={`url(#${id})`}>
          <rect x={-60} width={ancho + 120} height={alto} fill="rgba(2,31,45,0.78)" />
          <path d={d} fill={liquido} />
          {Array.from({length: 26}, (_, i) => {
            const v = 60 + (i * 37) % 70, cx = ((i * 0.618) % 1) * ancho, rec = Math.max(1, base - y);
            const cy = base - ((t * v + i * 53) % rec);
            return <circle key={i} cx={cx + Math.sin(t * 3 + i) * 4} cy={cy} r={3 + (i % 4) * 1.6} fill={SNAIL.brillo} opacity={0.55 * clamp((cy - y) / 20)} />;
          })}
        </g>
        <text x={ancho / 2} y={base} textAnchor="middle" style={letra} fill="none" stroke={SNAIL.caracol} strokeWidth={5} strokeLinejoin="round">{texto}</text>
      </svg>
    );
  };

// "Se nos va el 26. Viene el 27."
const Cambio: React.FC = () => {
  const t = useT();
  const pasa = prog(t, 10.45, 0.45);
  const cap = (o: number): React.CSSProperties => ({position: 'absolute', inset: 0, opacity: o});
  return (
    <Anim sp={{in: 8.35, out: 12.55, dy: 40, oy: 30, inDur: 0.45, outDur: 0.4}} style={{left: 190, width: 700, top: 1070, textAlign: 'center', color: SNAIL.caracol,
      filter: 'drop-shadow(0 4px 22px rgba(2,31,45,0.6))'}}>
      <div style={{position: 'relative', height: 74, fontWeight: 700, fontSize: 58, textShadow: TEMA.subs.sombra}}>
        <div style={cap(1 - prog(t, 10.3, 0.3))}>Se nos va el</div>
        <div style={cap(prog(t, 10.65, 0.3))}>Viene el</div>
      </div>
      <div style={{position: 'relative', height: 300}}>
        <div style={{...cap(1 - pasa), transform: `translateX(${-90 * pasa}px)`}}><Copa texto="26" tam={340} ancho={700} t={t} nivel={1 - prog(t, 8.95, 1.35)} /></div>
        <div style={{...cap(pasa), transform: `translateX(${90 * (1 - pasa)}px)`}}><Copa texto="27" tam={340} ancho={700} t={t} nivel={prog(t, 10.75, 1.2)} /></div>
      </div>
    </Anim>
  );
};

const Placa: React.FC = () => {
  const t = useT();
  const p = prog(t, FOTOS_FIN - 0.4, 0.55);
  if (p <= 0) return null;
  const a = FOTOS_FIN;
  const B = (VARIANTE as string) === 'B';
  return (
    <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - p) * 100}%)`, color: SNAIL.caracol, overflow: 'hidden',
      background: `radial-gradient(75% 55% at 15% 8%, rgba(86,148,170,0.55), transparent 70%), radial-gradient(90% 60% at 100% 100%, rgba(6,80,113,0.8), transparent 70%), ${SNAIL.abismo}`}}>
      {Array.from({length: 34}, (_, i) => {
        const v = 90 + (i * 47) % 130, r = 4 + (i % 5) * 3;
        const y = 1980 - ((t * v + i * 211) % 2060);
        return <div key={i} style={{position: 'absolute', left: ((i * 0.618) % 1) * 1080 + Math.sin(t * 1.6 + i) * 12, top: y, width: r * 2, height: r * 2,
          borderRadius: 99, border: `2px solid ${SNAIL.bruma}`, opacity: 0.28}} />;
      })}
      <div style={{position: 'absolute', left: 80, width: 880, top: 560, textAlign: 'center'}}>
        <div style={{fontWeight: 700, fontSize: 96, lineHeight: 1.1}}><Palabras t={t} at={a + 0.2} texto={B ? 'Feliz' : 'Un buen'} /></div>
        <div style={{marginTop: 6, opacity: prog(t, a + 0.3, 0.4)}}><Copa texto="2027" tam={366} ancho={880} t={t} nivel={prog(t, a + 0.5, 1.8)} /></div>
        <div style={{fontWeight: 700, fontSize: B ? 66 : 96, lineHeight: 1.1, marginTop: B ? 26 : 6}}><Palabras t={t} at={a + 0.9} texto={B ? 'La industria es soberanía' : 'para todos'} /></div>
        <div style={{marginTop: 130, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26, opacity: prog(t, a + 1.7, 0.6)}}>
          <svg viewBox="20 36 126 82" style={{width: 150}}><path d={CARACOL} fill={SNAIL.caracol} /></svg>
          <span style={{fontWeight: 800, fontSize: 76, letterSpacing: '-0.02em'}}>Snail</span>
        </div>
      </div>
    </div>
  );
};

// Sombra suave abajo para que se lean los subtítulos sobre la camisa; se va antes de las fotos.
const Sombra: React.FC = () => {
  const t = useT();
  return <div style={{position: 'absolute', left: 0, right: 0, top: 980, bottom: 0, opacity: prog(t, 4.6, 0.6) * (1 - prog(t, 47.4, 0.5)),
    background: 'linear-gradient(transparent, rgba(2,31,45,0.5) 30%, rgba(2,31,45,0.42) 60%, rgba(2,31,45,0.25))'}} />;
};

export const Delante: React.FC = () => (<><Sombra /><Cambio /><Placa /></>);
