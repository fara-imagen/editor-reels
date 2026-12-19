// Herramientas de animación reutilizables. Todo movimiento pasa por acá: ease in/out + motion blur.
import React, {useId} from 'react';
import {Easing, useCurrentFrame} from 'remotion';
import {FPS, ZOOMS} from './data';
import {TEMA} from './tema';
import {isPreview} from './assets';

export const FONT = TEMA.fuente;
export const EIO = Easing.bezier(...TEMA.curva);      // entra/sale: firme y frena largo
export const EMOVE = Easing.bezier(...TEMA.curvaMov); // algo que ya está en pantalla y cambia de lugar

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const prog = (t: number, at: number, dur: number, e = EIO) => e(clamp((t - at) / dur));
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
export const useT = () => useCurrentFrame() / FPS;
export const inWin = (t: number, w: [number, number][]) => w.some(([a, b]) => t >= a && t < b);

// Márgenes seguros de reel (IG/TikTok): fuera de esto la interfaz tapa.
export const SEGURO = {top: 250, bottom: 1920 - 420, left: 80, right: 1080 - 120};
// Zona pecho para módulos (la cabeza tapa el centro de arriba).
export const ZONA_PECHO: React.CSSProperties = {left: 180, top: 1120, width: 720};

export type Pose = {x: number; y: number; s: number; o: number; r?: number};
export type Spec = {
  in: number; out: number; inDur?: number; outDur?: number;
  dx?: number; dy?: number; s0?: number; // desde dónde entra
  ox?: number; oy?: number; s1?: number; // hacia dónde sale
};
export const poseOf = (sp: Spec, t: number): Pose => {
  const pi = prog(t, sp.in, sp.inDur ?? 0.6);
  const po = prog(t, sp.out, sp.outDur ?? 0.35);
  return {
    x: (sp.dx ?? 0) * (1 - pi) + (sp.ox ?? 0) * po,
    y: (sp.dy ?? 40) * (1 - pi) + (sp.oy ?? 20) * po,
    s: lerp(sp.s0 ?? 1, 1, pi) * lerp(1, sp.s1 ?? 1, po),
    o: clamp(pi * 1.8) * (1 - clamp(po * 1.4)),
  };
};

// Motion blur direccional proporcional a la velocidad (obturador 180°). El filtro SVG va como HERMANO del
// elemento (anidado + backdrop-filter parpadea). En la vista previa se apaga salvo con la casilla.
export const MotionBlur: React.FC<{pose: (t: number) => Pose; style?: React.CSSProperties; children: React.ReactNode; off?: boolean}> =
  ({pose, style, children, off}) => {
    const t = useT();
    const id = 'mb' + useId().replace(/[^a-zA-Z0-9]/g, '');
    const a = pose(t), b = pose(t - 0.5 / FPS);
    if (a.o <= 0.001) return null;
    const k = 0.55;
    const sx = Math.abs(a.x - b.x) * k + Math.abs(a.s - b.s) * 260 * k;
    const sy = Math.abs(a.y - b.y) * k + Math.abs(a.s - b.s) * 260 * k;
    const blur = !off && !isPreview && (sx > 0.25 || sy > 0.25);
    return (
      <>
        {blur && (
          <svg width="1" height="1" style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}} aria-hidden>
            <defs>
              <filter id={id} x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
                <feGaussianBlur stdDeviation={`${sx.toFixed(2)} ${sy.toFixed(2)}`} />
              </filter>
            </defs>
          </svg>
        )}
        <div style={{position: 'absolute', ...style, opacity: a.o,
          transform: `translate(${a.x}px, ${a.y}px) scale(${a.s})${a.r ? ` rotate(${a.r}deg)` : ''}`,
          filter: blur ? `url(#${id})` : undefined}}>
          {children}
        </div>
      </>
    );
  };

// Atajo: elemento que entra y sale según un Spec, con motion blur.
export const Anim: React.FC<{sp: Spec; style?: React.CSSProperties; children: React.ReactNode}> = ({sp, style, children}) => (
  <MotionBlur pose={(t) => poseOf(sp, t)} style={style}>{children}</MotionBlur>
);

// Marcador que se pinta de izquierda a derecha (0,7 s) detrás de una palabra.
export const Marcador: React.FC<{t: number; at: number; children: React.ReactNode; size: number; weight?: number}> =
  ({t, at, children, size, weight = 700}) => {
    const p = prog(t, at, 0.7);
    return (
      <span style={{position: 'relative', display: 'inline-block', padding: '0 14px', borderRadius: 10, fontWeight: weight, fontSize: size,
        color: p > 0.5 ? TEMA.acentoTexto : TEMA.texto}}>
        <span style={{position: 'absolute', inset: 0, borderRadius: 10, background: TEMA.acento, clipPath: `inset(0 ${100 - p * 100}% 0 0 round 10px)`}} />
        <span style={{position: 'relative'}}>{children}</span>
      </span>
    );
  };

// Texto que aparece palabra por palabra desde un instante (para títulos animados).
export const Palabras: React.FC<{t: number; at: number; texto: string; cada?: number; style?: React.CSSProperties}> =
  ({t, at, texto, cada = 0.08, style}) => (
    <span style={style}>
      {texto.split(' ').map((w, i) => {
        const p = prog(t, at + i * cada, 0.35);
        return <span key={i} style={{display: 'inline-block', opacity: p, transform: `translateY(${(1 - p) * 18}px)`, marginRight: '0.25em'}}>{w}</span>;
      })}
    </span>
  );

// Número que cuenta hasta un valor.
export const Contador: React.FC<{t: number; at: number; dur?: number; hasta: number; dec?: number; pre?: string; suf?: string}> =
  ({t, at, dur = 1, hasta, dec = 0, pre = '', suf = ''}) => (
    <span style={{fontVariantNumeric: 'tabular-nums'}}>{pre}{(hasta * prog(t, at, dur)).toFixed(dec)}{suf}</span>
  );

// Trazo SVG que se dibuja (líneas, flechas, círculos de énfasis): pasar el largo aproximado del path.
export const Trazo: React.FC<{t: number; at: number; dur?: number; d: string; largo: number; color?: string; ancho?: number}> =
  ({t, at, dur = 0.6, d, largo, color = TEMA.acento, ancho = 8}) => (
    <path d={d} fill="none" stroke={color} strokeWidth={ancho} strokeLinecap="round" strokeLinejoin="round"
      strokeDasharray={largo} strokeDashoffset={largo * (1 - prog(t, at, dur))} />
  );

// Escala de cámara en el instante t (la usa Reel.tsx y cualquier capa que tenga que seguir al zoom).
export const scaleAt = (t: number) => {
  let s = ZOOMS[0]?.s ?? 1;
  for (const z of ZOOMS) {
    if (t < z.t) break;
    s = z.d === 0 ? z.s : lerp(s, z.s, EIO(Math.min(1, (t - z.t) / z.d)));
  }
  return s;
};
