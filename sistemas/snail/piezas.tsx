// Piezas guardadas del sistema SNAIL (se repiten entre videos). Tiempos como parámetros (at, fin).
import React from 'react';
import {Img} from 'remotion';
import {asset} from '../../src/assets';
import {Anim, Palabras, prog} from '../../src/kit';
import {TEMA} from '../../src/tema';
import {SNAIL} from './tema';

export const Etiqueta: React.FC<{t: number; at: number; texto: string; color: string}> = ({t, at, texto, color}) => {
  const p = prog(t, at, 0.6);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 18, fontFamily: SNAIL.mono, fontWeight: 500, fontSize: 26,
      letterSpacing: '0.12em', textTransform: 'uppercase', color, opacity: p}}>
      <span>{texto}</span>
      <span style={{height: 2, width: 90 * p, background: color, opacity: 0.6}} />
    </div>
  );
};

// Bloque de énfasis del sistema: caracol sobre marino, se pinta de izquierda a derecha.
export const Enfasis: React.FC<{t: number; at: number; children: React.ReactNode; tinta: string}> = ({t, at, children, tinta}) => {
  const p = prog(t, at, 0.55);
  return (
    <span style={{position: 'relative', display: 'inline-block', padding: '0 0.14em', color: p > 0.45 ? SNAIL.caracol : tinta}}>
      <span style={{position: 'absolute', inset: '0.04em 0', borderRadius: 8, background: SNAIL.marino,
        clipPath: `inset(0 ${100 - p * 100}% 0 0 round 8px)`}} />
      <span style={{position: 'relative'}}>{children}</span>
    </span>
  );
};

// Pregunta: el comentario tal cual llegó, en una tarjeta clara (8,68 – 18,05 s).
export const Pregunta: React.FC<{t: number; at: number; fin: number; n: string; usuario: string; enfAt: number;
  antes: string; enfasis: string; despues?: string}> = ({t, at, fin, n, usuario, enfAt, antes, enfasis, despues = ''}) => (
  <Anim sp={{in: at, out: fin, inDur: 0.65, dy: 80, s0: 0.94, oy: -30, outDur: 0.4}} style={{left: 110, top: 1110, width: 860}}>
    <div style={{display: 'inline-block', ...TEMA.pastilla, background: SNAIL.marino, padding: '12px 24px', marginBottom: 18,
      fontFamily: SNAIL.mono, fontWeight: 500, fontSize: 26, letterSpacing: '0.12em', color: SNAIL.caracol}}>
      PREGUNTA {n}
    </div>
    <div style={{background: SNAIL.caracol, borderRadius: 22, padding: '34px 42px 40px', boxShadow: '0 30px 70px rgba(2,31,45,0.45)'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 20, opacity: prog(t, at + 0.25, 0.5)}}>
        <div style={{width: 72, height: 72, borderRadius: 999, background: `linear-gradient(135deg, ${SNAIL.brillo}, ${SNAIL.marino})`,
          color: SNAIL.caracol, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 36}}>
          {usuario[0].toUpperCase()}
        </div>
        <div style={{fontWeight: 700, fontSize: 36, color: SNAIL.petroleo}}>{usuario}</div>
      </div>
      <div style={{marginTop: 22, fontWeight: 600, fontSize: 52, lineHeight: 1.18, color: SNAIL.petroleo}}>
        <Palabras t={t} at={at + 0.4} texto={antes} cada={0.05} />
        <span style={{display: 'inline-block', marginRight: '0.25em', opacity: prog(t, at + 0.4 + antes.split(' ').length * 0.05, 0.35)}}>
          <Enfasis t={t} at={enfAt} tinta={SNAIL.petroleo}>{enfasis}</Enfasis>
        </span>
        {despues && <Palabras t={t} at={at + 0.6 + antes.split(' ').length * 0.05} texto={despues} />}
      </div>
    </div>
  </Anim>
);


// Cierre: logo de Snail (ícono SVG en public/logos/snail.svg) + nombre + descriptor, en la zona pecho.
// Entra en `at`; si se pasa `fin`, sale ahí (si no, queda hasta el final del clip).
export const Cierre: React.FC<{t: number; at: number; fin?: number}> = ({t, at, fin}) => {
  const pl = prog(t, at + 0.15, 0.6);
  return (
    <Anim sp={{in: at, out: fin ?? 9999, dy: 70, s0: 0.96, oy: -30}} style={{left: 110, top: 1150, width: 860}}>
      <div style={{...TEMA.tarjeta, padding: '40px 48px', display: 'flex', alignItems: 'center', gap: 40,
        background: `radial-gradient(70% 90% at 0% 0%, rgba(86,148,170,0.35), transparent 70%), ${SNAIL.abismo}`}}>
        <Img src={asset('logos/snail.svg')} style={{width: 170, height: 170, flex: 'none',
          transform: `scale(${0.7 + 0.3 * pl}) rotate(${(1 - pl) * -8}deg)`, opacity: pl}} />
        <div>
          <div style={{fontWeight: 800, fontSize: 96, lineHeight: 1, letterSpacing: '-0.02em', color: SNAIL.caracol}}>
            <Palabras t={t} at={at + 0.35} texto="Snail" />
          </div>
          <div style={{marginTop: 16}}><Etiqueta t={t} at={at + 0.6} texto="Diseño e ingeniería" color={SNAIL.bruma} /></div>
        </div>
      </div>
    </Anim>
  );
};
