// Motor del reel: cámara con zooms + motion blur, silueta recortada, subtítulos palabra por palabra y la escena.
// No hace falta tocarlo por video: lo propio de cada reel va en data.ts y escena.tsx.
import React from 'react';
import {AbsoluteFill, OffthreadVideo, Html5Video, Html5Audio, useCurrentFrame} from 'remotion';
import {FPS, ZOOMS, ZOOM_OY, NO_SUBS, BEHIND, WORDS, DESENFOQUE} from './data';
import {FONT, prog, inWin, scaleAt} from './kit';
import {TEMA} from './tema';
import {asset} from './assets';
import {Detras, Delante} from './escena';

export type ReelProps = {preview: boolean};


const Plano: React.FC<{src: string; scale: number; preview: boolean; transparent?: boolean; opacity?: number}> =
  ({src, scale, preview, transparent, opacity = 1}) => (
    <AbsoluteFill style={{transform: `scale(${scale})`, transformOrigin: `540px ${ZOOM_OY}px`, opacity}}>
      {preview
        ? <Html5Video src={src} muted acceptableTimeShiftInSeconds={0.6} style={{width: '100%', height: '100%'}} />
        : <OffthreadVideo src={src} muted transparent={transparent} toneMapped={false} style={{width: '100%', height: '100%'}} />}
    </AbsoluteFill>
  );

// Zooms con motion blur: 6 muestras dentro del obturador de 180°.
const Camara: React.FC<{preview: boolean}> = ({preview}) => {
  const t = useCurrentFrame() / FPS;
  const s = scaleAt(t);
  const ds = Math.abs(s - scaleAt(t - 0.5 / FPS));
  if (preview || ds < 0.0015) return <Plano src={asset('video')} scale={s} preview={preview} />;
  const N = 6;
  return <>{Array.from({length: N}, (_, k) => (
    <Plano key={k} src={asset('video')} preview={false} scale={scaleAt(t - (k / (N - 1)) * 0.5 / FPS)} opacity={1 / (k + 1)} />
  ))}</>;
};

const Persona: React.FC<{preview: boolean}> = ({preview}) => {
  const t = useCurrentFrame() / FPS;
  if (!BEHIND.length) return null;
  const on = inWin(t, BEHIND);
  if (!on && !preview) return null;
  // en la vista previa queda montada (oculta) para que no se trabe al aparecer
  return <Plano src={asset('persona')} scale={scaleAt(t)} preview={preview} transparent opacity={on ? 1 : 0} />;
};

type Chunk = {words: typeof WORDS; s: number; e: number};
const CHUNKS: Chunk[] = (() => {
  const out: Chunk[] = [];
  let cur: typeof WORDS = [];
  const push = () => { if (cur.length) out.push({words: cur, s: cur[0].s, e: cur[cur.length - 1].e}); cur = []; };
  for (const w of WORDS) {
    const txt = [...cur, w].map((x) => x.w).join(' ');
    if (cur.length && (txt.length > TEMA.subs.maxLetras || cur.length >= TEMA.subs.maxPalabras)) push();
    cur.push(w);
    if (/[.,:;?!]$/.test(w.w)) push();
  }
  push();
  out.forEach((c, i) => { const n = out[i + 1]; c.e = n ? Math.min(n.s, c.e + 0.7) : c.e + 0.7; });
  return out;
})();
const limpiar = (w: string) => w.replace(/[.,:;]$/, '');

const Subtitulos: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const c = CHUNKS.find((x) => t >= x.s - 0.02 && t < x.e);
  if (!c || inWin(t, NO_SUBS) || inWin(c.s + 0.01, NO_SUBS)) return null;
  const S = TEMA.subs;
  return (
    <div style={{position: 'absolute', left: 120, right: 120, top: S.top, textAlign: 'center', fontFamily: FONT,
      fontWeight: S.peso, fontSize: S.tam, lineHeight: 1.2, color: S.color, textShadow: S.sombra}}>
      {c.words.map((w, i) => {
        const p = prog(t, w.s - 0.04, 0.16);
        return <span key={i} style={{display: 'inline-block', opacity: p, transform: `translateY(${(1 - p) * 10}px)`,
          marginRight: i < c.words.length - 1 ? '0.26em' : 0}}>{limpiar(w.w)}</span>;
      })}
    </div>
  );
};

// Desenfoque de toda la imagen (ej. "no podés enfocar"): sube y baja en forma de campana en [a, b], hasta px.
const Desenfocar: React.FC<{children: React.ReactNode}> = ({children}) => {
  const t = useCurrentFrame() / FPS;
  const d = DESENFOQUE.find((x) => t >= x.a && t < x.b);
  const px = d ? Math.sin(Math.PI * (t - d.a) / (d.b - d.a)) * d.px : 0;
  return <AbsoluteFill style={{filter: px > 0.05 ? `blur(${px.toFixed(2)}px)` : undefined, transform: px > 0.05 && d ? `scale(${1 + 0.04 * px / d.px})` : undefined}}>{children}</AbsoluteFill>;
};

export const Reel: React.FC<ReelProps> = ({preview}) => (
  <AbsoluteFill style={{backgroundColor: TEMA.fondo, fontFamily: FONT}}>
    <Desenfocar><Camara preview={preview} /></Desenfocar>
    <Detras />
    <Persona preview={preview} />
    <Subtitulos />
    <Delante />
    {preview && <Html5Audio src={asset('mix.mp3')} acceptableTimeShiftInSeconds={0.6} />}
  </AbsoluteFill>
);
