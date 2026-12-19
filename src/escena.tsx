// Gráficos del reel "Sucio" (limpiá la lente del celular).
// Cortes: 4.20, 10.78, 20.85, 26.69, 32.40, 34.23, 39.21, 43.94, 48.85.
// Lenguaje de movimiento único: todo entra desde abajo con curva FÁRA y asentamiento leve, sale hacia arriba más rápido;
// grupos escalonados a 70 ms; textos con máscara; trazos dibujados "a mano" (pulso irregular, cierre que se pasa).
// La imagen entera se ensucia (niebla, halo en la lámpara) y se limpia con una pasada en "lo limpiás".
import React from 'react';
import {Easing, Img, OffthreadVideo, Html5Video} from 'remotion';
import {useT, Anim, Marcador, Trazo, prog, lerp, clamp, EMOVE, Spec, scaleAt} from './kit';
import {ZOOM_OY} from './data';
import {TEMA} from './tema';
import {C, etiqueta} from '../sistemas/fara/tema';
import {LOGO_FARA} from '../sistemas/fara/logo';
import {asset, isPreview} from './assets';

// ---------- Base ----------
const EBACK = Easing.bezier(0.34, 1.45, 0.64, 1);
const L = 150, Wd = 780;
const Y = (h: number) => 1290 - h / 2;
const sp = (a: number, b: number, extra: Partial<Spec> = {}): Spec =>
  ({in: a, out: b, dy: 70, s0: 0.96, oy: -40, s1: 0.98, inDur: 0.6, outDur: 0.3, ...extra});
const card = (h: number, pad = '30px 38px'): React.CSSProperties =>
  ({...TEMA.tarjeta, position: 'absolute', inset: 0, height: h, padding: pad, boxSizing: 'border-box'});
const st = {fill: 'none', stroke: C.crema, strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round'} as const;
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, p: number) => {
  const A = hex(a), B = hex(b);
  return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], p))).join(',')})`;
};

const Revela: React.FC<{t: number; at: number; texto: string; size?: number; weight?: number; color?: string; cada?: number; style?: React.CSSProperties}> =
  ({t, at, texto, size = 52, weight = 700, color = C.crema, cada = 0.07, style}) => (
    <div style={{fontWeight: weight, fontSize: size, color, letterSpacing: '-0.02em', lineHeight: 1.08, ...style}}>
      {texto.split(' ').map((w, i) => {
        const p = prog(t, at + i * cada, 0.5);
        return (
          <span key={i} style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', paddingBottom: '0.08em', marginRight: '0.24em'}}>
            <span style={{display: 'inline-block', transform: `translateY(${(1 - p) * 110}%)`}}>{w}</span>
          </span>
        );
      })}
    </div>
  );
const Eti: React.FC<{t: number; at: number; children: React.ReactNode; size?: number; color?: string}> = ({t, at, children, size = 24, color}) => {
  const p = prog(t, at, 0.45);
  return <div style={{...etiqueta, fontSize: size, color: color ?? etiqueta.color, opacity: p, transform: `translateY(${(1 - p) * 10}px)`, whiteSpace: 'nowrap'}}>{children}</div>;
};
const Pop: React.FC<{t: number; at: number; children: React.ReactNode; style?: React.CSSProperties; from?: number}> = ({t, at, children, style, from = 0.55}) => {
  const p = clamp((t - at) / 0.5);
  return <div style={{opacity: clamp(p * 2.2), transform: `scale(${lerp(from, 1, EBACK(p))})`, ...style}}>{children}</div>;
};
const Check: React.FC<{t: number; at: number; size?: number}> = ({t, at, size = 52}) => {
  const c = prog(t, at, 0.35, EBACK);
  return (
    <div style={{width: size, height: size, borderRadius: 14, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
      border: `3px solid ${c > 0.1 ? C.ambar : 'rgba(242,235,221,0.4)'}`, background: c > 0.1 ? C.ambar : 'transparent'}}>
      <svg width={size * 0.58} height={size * 0.58} viewBox="0 0 20 20"><path d="M4 10 L8.5 14.5 L16 6" fill="none" stroke={C.crema} strokeWidth={3}
        strokeLinecap="round" strokeLinejoin="round" strokeDasharray="20" strokeDashoffset={20 * (1 - clamp(c))} /></svg>
    </div>
  );
};

// ---------- Trazos "a mano" ----------
// Ruido determinista para que nada sea perfecto (huellas, círculos de marcador).
const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// Huella digital: crestas concéntricas abiertas, cada una con su ondulación y su hueco.
type Cresta = {d: string; largo: number};
const huella = (seed: number, n = 9, paso = 9): Cresta[] => Array.from({length: n}, (_, i) => {
  const rx = 6 + i * paso, ry = rx * 1.3;
  const hueco = 0.5 + rnd(seed + i) * 0.9;
  const a0 = rnd(seed * 3 + i) * Math.PI * 2;
  const a1 = a0 + Math.PI * 2 - hueco;
  const pts: string[] = [];
  let largo = 0, px = 0, py = 0;
  for (let k = 0; k <= 40; k++) {
    const a = lerp(a0, a1, k / 40);
    const w = 1 + 0.05 * Math.sin(3 * a + i * 1.7 + seed) + 0.025 * Math.sin(7 * a + i);
    const x = Math.cos(a) * rx * w, y = Math.sin(a) * ry * w + (i > n * 0.6 ? Math.max(0, Math.sin(a)) * (i - n * 0.6) * 3 : 0);
    if (k) largo += Math.hypot(x - px, y - py);
    pts.push(`${k ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`); px = x; py = y;
  }
  return {d: pts.join(' '), largo: largo + 2};
});
const Huella: React.FC<{t: number; at: number; seed?: number; size: number; color?: string; dur?: number; ancho?: number; n?: number}> =
  ({t, at, seed = 1, size, color = C.crema, dur = 1.1, ancho = 3, n = 9}) => {
    const crestas = huella(seed, n);
    const R = 6 + (n - 1) * 9 + 14;
    return (
      <svg width={size} height={size * 1.3} viewBox={`${-R} ${-R * 1.3} ${R * 2} ${R * 2.6}`} style={{display: 'block', overflow: 'visible'}}>
        {crestas.map((c, i) => {
          const a = at + (i / crestas.length) * dur * 0.7;
          return <path key={i} d={c.d} fill="none" stroke={color} strokeWidth={ancho} strokeLinecap="round"
            strokeDasharray={c.largo} strokeDashoffset={c.largo * (1 - prog(t, a, dur * 0.45))} />;
        })}
      </svg>
    );
  };
// Huella "apoyada": aparece de golpe con presión (escala que asienta) y queda semitransparente.
const Apoyo: React.FC<{t: number; at: number; seed: number; size: number; x: number; y: number; r?: number; o?: number}> =
  ({t, at, seed, size, x, y, r = 0, o = 0.55}) => {
    const p = clamp((t - at) / 0.35);
    if (p <= 0) return null;
    return (
      <div style={{position: 'absolute', left: x - size / 2, top: y - size * 0.65, opacity: o * clamp(p * 3),
        transform: `rotate(${r}deg) scale(${lerp(1.25, 1, EBACK(p))})`}}>
        <Huella t={99} at={0} seed={seed} size={size} ancho={4} n={7} color="rgba(242,235,221,0.9)" />
      </div>
    );
  };
// Círculo de marcador hecho a mano: no cierra perfecto, se pasa y vuelve a subir.
const circuloMano = (cx: number, cy: number, rx: number, ry: number, seed = 2) => {
  const pts: string[] = [];
  let largo = 0, px = 0, py = 0;
  for (let k = 0; k <= 48; k++) {
    const a = -1.9 + (k / 48) * (Math.PI * 2 + 0.55);
    const w = 1 + 0.04 * Math.sin(2 * a + seed) + (k / 48) * 0.07;
    const x = cx + Math.cos(a) * rx * w, y = cy + Math.sin(a) * ry * w;
    if (k) largo += Math.hypot(x - px, y - py);
    pts.push(`${k ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`); px = x; py = y;
  }
  return {d: pts.join(' '), largo: largo + 4};
};

// ---------- Dibujos ----------
const Dorso: React.FC<{t: number; w?: number}> = ({t, w = 190}) => {
  const h = w * 1.85;
  return (
    <div style={{position: 'relative', width: w, height: h}}>
      <svg width={w} height={h} viewBox="0 0 190 352" style={{display: 'block'}}>
        <rect x="4" y="4" width="182" height="344" rx="34" fill={C.esp850} stroke="rgba(242,235,221,0.55)" strokeWidth="3" />
        <rect x="18" y="18" width="78" height="128" rx="22" fill={C.espresso} stroke="rgba(242,235,221,0.3)" strokeWidth="2" />
        {[52, 112].map((cy, i) => (
          <g key={i}>
            <circle cx="57" cy={cy} r="24" fill="#0d0a08" stroke="rgba(242,235,221,0.45)" strokeWidth="3" />
            <circle cx="57" cy={cy} r="11" fill="#1f2a2c" />
            <circle cx="51" cy={cy - 6} r="3.5" fill="rgba(255,255,255,0.6)" />
          </g>
        ))}
        <circle cx="118" cy="40" r="7" fill={C.crema300} opacity={0.7} />
      </svg>
      {/* círculo a mano sobre la lente de arriba en "cámara" */}
      <svg width={w} height={h} viewBox="0 0 190 352" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        {(() => { const c = circuloMano(57, 52, 40, 38, 3); return <Trazo t={t} at={8.52} dur={0.55} d={c.d} largo={c.largo} ancho={5} />; })()}
      </svg>
      <Apoyo t={t} at={9.8} seed={4} size={60} x={w * 0.3} y={w * 0.3} r={-18} />
      <Apoyo t={t} at={10.05} seed={7} size={52} x={w * 0.36} y={w * 0.62} r={22} />
      <Apoyo t={t} at={10.32} seed={11} size={70} x={w * 0.62} y={w * 0.48} r={-4} o={0.4} />
    </div>
  );
};
// Lente vista de cerca: se le van sumando huellas y después una capa lechosa que baja.
const Lente: React.FC<{t: number; r?: number; huellas: number[]; capa: number}> = ({t, r = 120, huellas, capa}) => {
  const D = r * 2 + 20;
  return (
    <div style={{position: 'relative', width: D, height: D}}>
      <svg width={D} height={D} viewBox={`0 0 ${D} ${D}`} style={{position: 'absolute', inset: 0}}>
        <defs>
          <radialGradient id="vid" cx="40%" cy="38%" r="70%"><stop offset="0" stopColor="#2c3a3d" /><stop offset="0.55" stopColor="#0e1314" /><stop offset="1" stopColor="#050606" /></radialGradient>
        </defs>
        <circle cx={D / 2} cy={D / 2} r={r + 6} fill={C.esp850} stroke="rgba(242,235,221,0.55)" strokeWidth="3" />
        <circle cx={D / 2} cy={D / 2} r={r - 12} fill="url(#vid)" />
        <circle cx={D / 2} cy={D / 2} r={r * 0.36} fill="none" stroke="rgba(120,170,175,0.25)" strokeWidth="6" />
        <path d={`M${D / 2 - r * 0.55} ${D / 2 - r * 0.35} A ${r * 0.7} ${r * 0.7} 0 0 1 ${D / 2 - r * 0.05} ${D / 2 - r * 0.66}`} stroke="rgba(255,255,255,0.55)" strokeWidth="7" strokeLinecap="round" fill="none" />
      </svg>
      <div style={{position: 'absolute', left: 10 + 12, top: 10 + 12, width: D - 44, height: D - 44, borderRadius: '50%', overflow: 'hidden'}}>
        {huellas.map((at, i) => (
          <Apoyo key={i} t={t} at={at} seed={20 + i * 5} size={r * 0.95} x={(D - 44) * [0.35, 0.68, 0.45, 0.6, 0.3][i]} y={(D - 44) * [0.32, 0.4, 0.66, 0.72, 0.58][i]}
            r={[-20, 15, 40, -35, 8][i]} o={0.42} />
        ))}
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(235,240,238,0.55), rgba(235,240,238,0.32))',
          clipPath: `inset(0 0 ${100 - capa * 100}% 0)`}} />
      </div>
    </div>
  );
};
const Icono: React.FC<{tipo: 'mano' | 'bolsillo' | 'comida' | 'crema' | 'pano' | 'papel' | 'anteojos' | 'canilla' | 'sarten'; s?: number}> = ({tipo, s = 64}) => (
  <svg width={s} height={s} viewBox="0 0 64 64" style={{display: 'block', overflow: 'visible'}}>
    {tipo === 'mano' && <path {...st} d="M22 58 C14 50 10 44 8 36 C7 32 12 30 15 34 L20 40 V14 C20 10 26 10 26 14 V30 V9 C26 5 32 5 32 9 V30 V11 C32 7 38 7 38 11 V31 V16 C38 12 44 12 44 16 V40 C44 50 40 56 36 58 Z" />}
    {tipo === 'bolsillo' && <><path {...st} d="M10 8 H54 V40 L32 57 L10 40 Z" /><path {...st} strokeDasharray="3 5" d="M16 14 H48 V37 L32 50 L16 37 Z" /><path {...st} d="M10 18 C24 22 40 22 54 18" /></>}
    {tipo === 'comida' && <><path {...st} d="M16 6 V22 C16 27 28 27 28 22 V6 M22 6 V58" /><path {...st} d="M44 6 C54 14 54 30 44 34 V58" /></>}
    {tipo === 'crema' && <><path {...st} d="M16 24 H48 L43 58 H21 Z" /><path {...st} d="M25 10 H39 V24 H25 Z" /><path {...st} d="M24 38 H40" /></>}
    {tipo === 'pano' && <><path {...st} d="M10 14 C24 10 40 18 54 12 L52 50 C38 56 22 48 10 52 Z" /><path {...st} strokeWidth={2.5} d="M18 20 L46 48 M28 16 L52 40 M12 30 L36 52" opacity={0.7} /></>}
    {tipo === 'papel' && <><ellipse {...st} cx="22" cy="32" rx="12" ry="22" /><ellipse {...st} cx="22" cy="32" rx="4" ry="8" /><path {...st} d="M22 10 H50 C56 10 56 54 50 54 H22" /><path {...st} d="M50 54 V62 H58" /></>}
    {tipo === 'anteojos' && <><circle {...st} cx="18" cy="34" r="11" /><circle {...st} cx="46" cy="34" r="11" /><path {...st} d="M29 33 C31 30 33 30 35 33 M7 32 L3 24 M57 32 L61 24" /></>}
    {tipo === 'canilla' && <><path {...st} d="M8 20 H34 C42 20 46 24 46 32 V36" /><path {...st} d="M20 12 H28 M24 12 V20" /><path {...st} d="M46 44 C42 50 42 54 46 56 C50 54 50 50 46 44 Z" /></>}
    {tipo === 'sarten' && <><ellipse {...st} cx="26" cy="38" rx="20" ry="12" /><path {...st} d="M46 36 L60 30" /><path {...st} d="M20 22 C18 18 22 16 20 12 M30 22 C28 18 32 16 30 12" opacity={0.7} /></>}
  </svg>
);

// ---------- Niebla a pantalla completa (debajo de subtítulos y gráficos) ----------
const LAMPARA = {x: 965, y: 365};
const WIPE = {a: 39.36, d: 1.05};
const nivelNiebla = (t: number) => {
  if (t < 20.85 || t >= WIPE.a + WIPE.d) return 0;
  if (t < 26.69) return prog(t, 20.88, 0.9);
  return 0.55;
};
export const Detras: React.FC = () => {
  const t = useT();
  const k = nivelNiebla(t);
  const montar = isPreview ? t > 20.3 && t < 41 : k > 0;
  if (!montar) return null;
  const s = scaleAt(t);
  const dist = t < 26.69 ? prog(t, 23.67, 0.7) : 0.35;
  const halo = t < 26.69 ? prog(t, 25.2, 1.1) : 0;
  const lx = 540 + (LAMPARA.x - 540) * s, ly = ZOOM_OY + (LAMPARA.y - ZOOM_OY) * s;
  const x = lerp(-120, 1200, prog(t, WIPE.a, WIPE.d, EMOVE));
  const limpiando = t >= WIPE.a;
  const mask = limpiando ? `linear-gradient(90deg, transparent ${x - 90}px, #000 ${x + 50}px)` : undefined;
  const v = {width: '100%', height: '100%'};
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k > 0 ? 1 : 0, WebkitMaskImage: mask, maskImage: mask}}>
      {/* velo: copia del video desenfocada en pantalla (luz que se desparrama por la grasa) */}
      <div style={{position: 'absolute', inset: 0, transform: `scale(${s})`, transformOrigin: `540px ${ZOOM_OY}px`,
        filter: 'blur(18px)', mixBlendMode: 'screen', opacity: 0.6 * k}}>
        {isPreview ? <Html5Video src={asset('video')} muted acceptableTimeShiftInSeconds={0.6} style={v} />
          : <OffthreadVideo src={asset('video')} muted toneMapped={false} style={v} />}
      </div>
      {/* lechoso: negros levantados, menos contraste */}
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(228,238,236,0.34), rgba(228,238,236,0.2))', opacity: k}} />
      {/* colores que se corren */}
      <div style={{position: 'absolute', inset: 0, background: '#FF7FA8', mixBlendMode: 'soft-light', opacity: 0.55 * dist * k}} />
      <div style={{position: 'absolute', inset: 0, background: '#E8D48A', mixBlendMode: 'color', opacity: 0.18 * dist * k}} />
      {/* huellas grandes sobre la "lente" */}
      {[[260, 760, 21, -25, 520], [820, 1360, 33, 30, 600], [430, 1650, 45, 10, 440]].map(([hx, hy, sd, r, size], i) => (
        <div key={i} style={{position: 'absolute', left: hx - size / 2, top: hy - size * 0.65, transform: `rotate(${r}deg)`,
          opacity: 0.11 * k, filter: 'blur(1.5px)', mixBlendMode: 'screen'}}>
          <Huella t={99} at={0} seed={sd} size={size} ancho={5} n={9} color="#FFFFFF" />
        </div>
      ))}
      {/* halo en la lámpara: brillo + anillo + estría de grasa */}
      {halo > 0 && (
        <div style={{position: 'absolute', inset: 0, mixBlendMode: 'screen', opacity: halo}}>
          <div style={{position: 'absolute', left: lx - 340, top: ly - 340, width: 680, height: 680, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,250,235,0.75) 0%, rgba(255,240,215,0.35) 22%, rgba(255,230,200,0.08) 48%, transparent 62%)'}} />
          <div style={{position: 'absolute', left: lx - 230, top: ly - 230, width: 460, height: 460, borderRadius: '50%',
            background: 'radial-gradient(circle, transparent 70%, rgba(255,200,230,0.28) 76%, rgba(220,255,240,0.3) 80%, transparent 86%)'}} />
          <div style={{position: 'absolute', left: lx - 520, top: ly - 40, width: 1040, height: 80, borderRadius: '50%', transform: 'rotate(-24deg)',
            background: 'radial-gradient(ellipse, rgba(255,245,225,0.5) 0%, transparent 70%)', filter: 'blur(6px)'}} />
        </div>
      )}
    </div>
  );
};

// ---------- 1 · Gancho (0.22 – 3.9) ----------
const Gancho: React.FC<{t: number}> = ({t}) => (
  <Anim sp={sp(0.22, 3.86)} style={{left: L, top: Y(330), width: Wd, height: 330}}>
    <div style={{...card(330, '34px 44px'), display: 'flex', alignItems: 'center', gap: 40}}>
      <div style={{width: 190, display: 'flex', justifyContent: 'center', transform: `rotate(${lerp(-4, 6, prog(t, 2.46, 0.8, EMOVE))}deg)`}}>
        <Huella t={t} at={0.4} seed={5} size={170} dur={1.4} ancho={3.4} color={t > 2.46 ? mix('#F2EBDD', '#C8873A', prog(t, 2.46, 0.4)) : C.crema} />
      </div>
      <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 16}}>
        <Eti t={t} at={0.45}>Casi nadie lo ve</Eti>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 6}}>
          <Revela t={t} at={1.32} texto="Este" size={64} weight={800} style={{marginRight: -6}} />
          <div style={{opacity: prog(t, 1.45, 0.3)}}>{t > 1.4 && <Marcador t={t} at={1.62} size={64} weight={800}>error</Marcador>}</div>
        </div>
        <Revela t={t} at={2.46} texto="arruina tus fotos" size={48} weight={500} color={TEMA.textoSuave} />
      </div>
    </div>
  </Anim>
);

// ---------- 2 · Mirá tu celular (4.4 – 10.5) ----------
const Celular: React.FC<{t: number}> = ({t}) => {
  const flip = prog(t, 6.57, 0.6, EMOVE);
  return (
    <Anim sp={sp(4.4, 10.5)} style={{left: L, top: Y(420), width: Wd, height: 420}}>
      <div style={{...card(420, '34px 44px'), display: 'flex', alignItems: 'center', gap: 44}}>
        <div style={{width: 190, perspective: 900}}>
          <div style={{transform: `rotateY(${lerp(-70, 0, flip)}deg) rotate(${lerp(-10, -3, flip)}deg)`, opacity: clamp(flip * 3)}}>
            <Dorso t={t} />
          </div>
        </div>
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 18}}>
          <Eti t={t} at={4.55}>Antes de la próxima foto</Eti>
          <Revela t={t} at={6.57} texto="Mirá tu celular" size={60} weight={800} />
          <div style={{height: 2, background: 'rgba(242,235,221,0.16)', transform: `scaleX(${prog(t, 8.3, 0.6)})`, transformOrigin: 'left'}} />
          <div style={{display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap'}}>
            <Revela t={t} at={8.52} texto="La cámara está" size={44} weight={500} color={TEMA.textoSuave} />
            <div style={{opacity: prog(t, 9.0, 0.3)}}>{t > 9.0 && <Marcador t={t} at={9.12} size={44} weight={800}>sucia</Marcador>}</div>
          </div>
          <Eti t={t} at={9.78} color={C.crema}>y llena de huellas</Eti>
        </div>
      </div>
    </Anim>
  );
};

// ---------- 3 · Por qué se ensucia + capa fina (10.95 – 20.55) ----------
const Causas: React.FC<{t: number}> = ({t}) => {
  const items: [Parameters<typeof Icono>[0]['tipo'], string, number][] = [
    ['mano', 'Tu mano', 11.97], ['bolsillo', 'El bolsillo', 12.51], ['comida', 'Después de comer', 14.04], ['crema', 'La crema', 14.94],
  ];
  const fase2 = prog(t, 16.62, 0.5);
  const capa = prog(t, 17.49, 0.7, EMOVE);
  return (
    <Anim sp={sp(10.95, 20.5)} style={{left: L, top: Y(400), width: Wd, height: 400}}>
      <div style={{...card(400, '30px 36px'), display: 'flex', alignItems: 'center', gap: 30}}>
        <Pop t={t} at={11.1} from={0.8}><Lente t={t} r={120} huellas={[11.97, 12.51, 14.04, 14.94, 15.75]} capa={capa} /></Pop>
        <div style={{flex: 1, position: 'relative', height: 330}}>
          <div style={{position: 'absolute', inset: 0, opacity: 1 - fase2, transform: `translateY(${-30 * fase2}px)`,
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, alignContent: 'center'}}>
            {items.map(([tipo, txt, at], i) => (
              <Pop key={i} t={t} at={at - 0.05} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
                padding: '18px 8px', borderRadius: 20, background: 'rgba(242,235,221,0.06)', border: '1.5px solid rgba(242,235,221,0.12)'}}>
                <Icono tipo={tipo} s={58} />
                <div style={{fontWeight: 600, fontSize: 25, color: C.crema, textAlign: 'center', whiteSpace: 'nowrap'}}>{txt}</div>
              </Pop>
            ))}
          </div>
          {t > 16.5 && (
            <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16}}>
              <Eti t={t} at={16.75}>Se forma</Eti>
              <Revela t={t} at={17.37} texto="una capa muy fina" size={50} weight={800} />
              <Revela t={t} at={18.48} texto="que no se nota…" size={40} weight={500} color={TEMA.textoSuave} />
              <div style={{opacity: prog(t, 19.3, 0.3)}}>{t > 19.3 && <Marcador t={t} at={19.44} size={44} weight={800}>pero sí se nota</Marcador>}</div>
            </div>
          )}
        </div>
      </div>
    </Anim>
  );
};

// ---------- 4 · Síntomas, con la niebla en pantalla (21.0 – 26.36) ----------
const Sintomas: React.FC<{t: number}> = ({t}) => {
  const rows: [string, number][] = [['Fotos lechosas', 21.18], ['Colores corridos', 23.67], ['Halo en las luces', 25.2]];
  const s = scaleAt(t);
  const lx = 540 + (LAMPARA.x - 540) * s, ly = ZOOM_OY + (LAMPARA.y - ZOOM_OY) * s;
  const c = circuloMano(lx, ly, 150, 165, 5);
  return (
    <>
      {t > 25.1 && t < 26.69 && (
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: 1 - prog(t, 26.36, 0.3)}}>
          <Trazo t={t} at={25.2} dur={0.6} d={c.d} largo={c.largo} ancho={7} />
        </svg>
      )}
      <Anim sp={sp(21.0, 26.36)} style={{left: L + 60, top: Y(330), width: Wd - 120, height: 330}}>
        <div style={{...card(330, '30px 40px'), display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 20}}>
          <Eti t={t} at={21.0}>Lente sucia =</Eti>
          {rows.map(([txt, at], i) => {
            const p = prog(t, at - 0.1, 0.5);
            return (
              <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, opacity: clamp(p * 1.6), transform: `translateY(${(1 - p) * 24}px)`}}>
                <div style={{width: 14, height: 14, borderRadius: 7, background: i === 2 ? C.ambar : 'rgba(242,235,221,0.5)', flexShrink: 0}} />
                <div style={{fontWeight: i === 2 ? 800 : 600, fontSize: 46, color: C.crema}}>{txt}</div>
              </div>
            );
          })}
        </div>
      </Anim>
    </>
  );
};

// ---------- 5 · Culpable / más caro (26.85 – 32.1) ----------
const Culpa: React.FC<{t: number}> = ({t}) => {
  const sello = clamp((t - 27.39) / 0.32);
  return (
    <Anim sp={sp(26.85, 32.08)} style={{left: L, top: Y(400), width: Wd, height: 400}}>
      <div style={{...card(400, '34px 44px'), display: 'flex', alignItems: 'center', gap: 40}}>
        <div style={{position: 'relative', width: 170}}>
          <Pop t={t} at={26.95} from={0.85}>
            <svg width="170" height="315" viewBox="0 0 190 352" style={{display: 'block'}}>
              <rect x="4" y="4" width="182" height="344" rx="34" fill={C.esp850} stroke="rgba(242,235,221,0.55)" strokeWidth="3" />
              <rect x="16" y="16" width="158" height="320" rx="24" fill="#0f1415" />
              <rect x="70" y="26" width="50" height="14" rx="7" fill={C.espresso} />
            </svg>
          </Pop>
          {sello > 0 && (
            <div style={{position: 'absolute', left: -8, top: 128, padding: '6px 12px', border: `4px solid ${C.ambar}`, borderRadius: 10, color: C.ambar,
              fontWeight: 900, fontSize: 31, letterSpacing: '0.06em', background: 'rgba(26,20,16,0.6)',
              opacity: clamp(sello * 2.5), transform: `rotate(-14deg) scale(${lerp(1.7, 1, Easing.bezier(0.2, 0, 0.1, 1)(sello))})`}}>CULPABLE</div>
          )}
        </div>
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 18}}>
          <Eti t={t} at={27.0}>Le echás la culpa al</Eti>
          <Revela t={t} at={28.23} texto="modelo de tu celular" size={46} weight={800} />
          <div style={{height: 2, background: 'rgba(242,235,221,0.16)', transform: `scaleX(${prog(t, 29.4, 0.6)})`, transformOrigin: 'left'}} />
          <Revela t={t} at={29.76} texto="“Necesito uno más caro”" size={38} weight={500} color={TEMA.textoSuave} />
          <Pop t={t} at={30.5} from={0.8} style={{alignSelf: 'flex-start'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '10px 22px 10px 16px', borderRadius: 14, background: 'rgba(242,235,221,0.1)',
              border: '1.5px solid rgba(242,235,221,0.25)', fontWeight: 800, fontSize: 46, color: C.crema, fontVariantNumeric: 'tabular-nums'}}>
              <svg width="30" height="30" viewBox="0 0 24 24"><path {...st} strokeWidth={2.4} d="M3 12 L12 3 H21 V12 L12 21 Z" /><circle cx="16.5" cy="7.5" r="1.6" fill={C.crema} /></svg>
              US$ {Math.round(lerp(299, 1499, prog(t, 30.63, 0.9))).toLocaleString('es-AR')}
            </div>
          </Pop>
        </div>
      </div>
    </Anim>
  );
};

// ---------- 6 · Se arregla gratis (32.5 – 33.92) ----------
const Gratis: React.FC<{t: number}> = ({t}) => {
  const baja = prog(t, 33.0, 0.55, EMOVE);
  return (
    <Anim sp={sp(32.5, 33.92, {inDur: 0.45})} style={{left: L + 60, top: Y(250), width: Wd - 120, height: 250}}>
      <div style={{...card(250, '28px 40px'), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14}}>
        <div style={{position: 'relative', fontWeight: 800, fontSize: 70, color: C.crema, fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.02em'}}>
          US$ {Math.round(lerp(1499, 0, baja)).toLocaleString('es-AR')}
          <svg width="100%" height="40" viewBox="0 0 400 40" preserveAspectRatio="none" style={{position: 'absolute', left: 0, top: '38%', opacity: 1 - baja}}>
            <Trazo t={t} at={32.85} dur={0.3} d="M-6 26 C120 18 260 22 406 12" largo={420} ancho={7} color={C.crema} />
          </svg>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 4}}>
          <Revela t={t} at={32.94} texto="Se arregla muy" size={42} weight={500} color={TEMA.textoSuave} />
          <div style={{opacity: prog(t, 33.15, 0.25)}}>{t > 33.1 && <Marcador t={t} at={33.2} size={42} weight={800}>fácil</Marcador>}</div>
        </div>
      </div>
    </Anim>
  );
};

// ---------- 7 · Paño o papel (34.38 – 38.95) ----------
const Soluciones: React.FC<{t: number}> = ({t}) => {
  const rows: {ic: 'pano' | 'papel'; txt: string; sub: string; ic2?: 'anteojos'; at: number; chk: number; subAt: number}[] = [
    {ic: 'pano', txt: 'Paño de microfibra', sub: 'como el de los anteojos', ic2: 'anteojos', at: 34.38, chk: 35.0, subAt: 35.6},
    {ic: 'papel', txt: 'Papel higiénico', sub: 'si no tenés, también sirve', at: 37.3, chk: 38.52, subAt: 37.75},
  ];
  return (
    <Anim sp={sp(34.38, 38.9)} style={{left: L, top: Y(380), width: Wd, height: 380}}>
      <div style={{...card(380, '34px 40px'), display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 30}}>
        {rows.map((r, i) => {
          const p = prog(t, r.at - 0.1, 0.55);
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 26, opacity: clamp(p * 1.6), transform: `translateY(${(1 - p) * 30}px)`}}>
              <div style={{width: 104, height: 104, borderRadius: 24, background: 'rgba(242,235,221,0.07)', border: '1.5px solid rgba(242,235,221,0.14)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
                <Pop t={t} at={r.at} from={0.6}><Icono tipo={r.ic} s={64} /></Pop>
              </div>
              <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 8}}>
                <div style={{fontWeight: 800, fontSize: 46, color: C.crema, letterSpacing: '-0.02em'}}>{r.txt}</div>
                <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                  <Eti t={t} at={r.subAt} size={22}>{r.sub}</Eti>
                  {r.ic2 && <Pop t={t} at={35.79} from={0.5}><Icono tipo={r.ic2} s={38} /></Pop>}
                </div>
              </div>
              <Check t={t} at={r.chk} />
            </div>
          );
        })}
      </div>
    </Anim>
  );
};

// ---------- 8 · Limpieza antes / después (39.21 – 43.9) ----------
const Limpieza: React.FC<{t: number}> = ({t}) => {
  const x = lerp(-120, 1200, prog(t, WIPE.a, WIPE.d, EMOVE));
  const vis = t >= 39.21 && t < WIPE.a + WIPE.d + 0.5;
  const fin = prog(t, WIPE.a + WIPE.d, 0.45);
  const pill = (txt: string, o: number, left: number) => (
    <div style={{position: 'absolute', left, top: 1150, padding: '12px 26px', borderRadius: 999, ...etiqueta, fontSize: 26, color: C.espresso,
      background: 'rgba(242,235,221,0.92)', opacity: o, boxShadow: '0 10px 30px rgba(0,0,0,0.25)'}}>{txt}</div>
  );
  return (
    <>
      {vis && (
        <>
          <div style={{position: 'absolute', left: x - 2, top: 0, width: 4, height: 1920, background: 'rgba(242,235,221,0.9)', opacity: 1 - fin,
            boxShadow: '0 0 24px rgba(255,255,255,0.6)'}} />
          <div style={{position: 'absolute', left: x - 38, top: 1252, width: 76, height: 76, borderRadius: 38, background: C.crema, opacity: 1 - fin,
            display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 12px 30px rgba(0,0,0,0.3)'}}>
            <svg width="40" height="40" viewBox="0 0 24 24"><path d="M9 6 L3 12 L9 18 M15 6 L21 12 L15 18" fill="none" stroke={C.espresso} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
          {pill('Antes', clamp((x - 200) / 200) * (1 - fin) * prog(t, 39.25, 0.3) + (x < 200 ? prog(t, 39.25, 0.3) : 0) * (1 - fin), Math.min(820, Math.max(x + 40, 640)))}
          {pill('Después', clamp((x - 360) / 150) * (1 - fin), Math.max(90, Math.min(x - 260, 300)))}
        </>
      )}
      <Anim sp={sp(40.86, 43.6)} style={{left: L, top: Y(230), width: Wd, height: 230}}>
        <div style={{...card(230, '30px 40px'), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14}}>
          <Eti t={t} at={40.95}>En seco, y listo</Eti>
          <div style={{display: 'flex', alignItems: 'center', gap: 6}}>
            <Revela t={t} at={42.3} texto="Fotos" size={52} weight={800} />
            <div style={{opacity: prog(t, 42.8, 0.3)}}>{t > 42.75 && <Marcador t={t} at={42.95} size={52} weight={800}><span style={{whiteSpace: 'nowrap'}}>mucho mejores</span></Marcador>}</div>
          </div>
        </div>
      </Anim>
    </>
  );
};

// ---------- 9 · Siempre, antes de cada foto (44.1 – 48.55) ----------
const Siempre: React.FC<{t: number}> = ({t}) => {
  const paso = (n: string, txt: string, at: number, on: boolean) => (
    <Pop t={t} at={at} from={0.7}>
      <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '12px 22px 12px 12px', borderRadius: 999,
        background: on ? C.ambar : 'rgba(242,235,221,0.1)', border: `1.5px solid ${on ? C.ambar : 'rgba(242,235,221,0.25)'}`}}>
        <div style={{width: 44, height: 44, borderRadius: 22, background: C.crema, color: C.espresso, fontWeight: 800, fontSize: 26,
          display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
        <div style={{fontWeight: 700, fontSize: 36, color: C.crema}}>{txt}</div>
      </div>
    </Pop>
  );
  return (
    <Anim sp={sp(44.1, 48.52)} style={{left: L, top: Y(410), width: Wd, height: 410}}>
      <div style={{...card(410, '34px 44px'), display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 24}}>
        <div>
          <Revela t={t} at={44.31} texto="Siempre," size={58} weight={800} />
          <Revela t={t} at={44.73} texto="antes de cada foto" size={46} weight={500} color={TEMA.textoSuave} />
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          {paso('1', 'Limpiar', 45.12, t > 45.39)}
          <svg width="56" height="24" viewBox="0 0 56 24" style={{overflow: 'visible'}}>
            <Trazo t={t} at={45.3} dur={0.3} d="M2 12 C18 9 34 14 50 12 M42 5 L51 12 L42 19" largo={70} ancho={4} color={C.crema} />
          </svg>
          {paso('2', 'Foto', 45.6, false)}
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, opacity: prog(t, 46.5, 0.4), transform: `translateY(${(1 - prog(t, 46.5, 0.4)) * 16}px)`}}>
          <Pop t={t} at={46.89} from={0.6}><Icono tipo="canilla" s={46} /></Pop>
          <Eti t={t} at={46.6} size={22}>como lavarte las manos antes de cocinar</Eti>
          <Pop t={t} at={47.94} from={0.6}><Icono tipo="sarten" s={46} /></Pop>
        </div>
      </div>
    </Anim>
  );
};

// ---------- 10 · Cierre: mandáselo (48.95 – fin) ----------
const Cierre: React.FC<{t: number}> = ({t}) => {
  const env = prog(t, 52.17, 0.6, EMOVE);
  const fill = clamp((t - 52.17) / 0.3);
  const ok = t > 52.8;
  // el avioncito sale del botón y llega al avatar en un arco
  const ax = lerp(560, 120, env), ay = lerp(250, 95, env) - Math.sin(env * Math.PI) * 70;
  return (
    <Anim sp={sp(48.95, 999)} style={{left: L, top: Y(400), width: Wd, height: 400}}>
      <div style={{...card(400, '32px 40px'), display: 'flex', flexDirection: 'column', gap: 22}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <Revela t={t} at={49.0} texto="Mandáselo a esa persona" size={44} weight={800} />
          <Pop t={t} at={49.3} from={0.8}><Img src={LOGO_FARA} style={{height: 34, opacity: 0.85}} /></Pop>
        </div>
        <Pop t={t} at={50.04} from={0.85} style={{transformOrigin: 'left center'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '16px 20px', borderRadius: 22, background: 'rgba(242,235,221,0.07)',
            border: '1.5px solid rgba(242,235,221,0.14)'}}>
            <div style={{position: 'relative', width: 84, height: 84, borderRadius: 42, background: C.esp700, overflow: 'hidden', flexShrink: 0}}>
              <svg width="84" height="84" viewBox="0 0 84 84"><circle cx="42" cy="34" r="15" fill={C.crema400} /><path d="M14 84 C16 60 68 60 70 84 Z" fill={C.crema400} /></svg>
              <div style={{position: 'absolute', left: 30, top: 8, opacity: 0.6, transform: 'rotate(18deg)'}}><Huella t={99} at={0} seed={9} size={40} n={6} ancho={5} color={C.espresso} /></div>
            </div>
            <div style={{flex: 1}}>
              <div style={{fontWeight: 700, fontSize: 36, color: C.crema}}>Ese amigo</div>
              <Eti t={t} at={51.48} size={21}>que tiene que limpiar el lente</Eti>
            </div>
            <div style={{fontWeight: 700, fontSize: 26, color: ok ? C.ambar : 'transparent'}}>{ok ? 'Enviado ✓' : ''}</div>
          </div>
        </Pop>
        <Pop t={t} at={51.3} from={0.7} style={{alignSelf: 'flex-end'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '16px 40px', borderRadius: 999, border: `3px solid ${C.ambar}`,
            background: mix('#1A1410', '#C8873A', fill), color: C.crema, fontWeight: 800, fontSize: 40,
            transform: `scale(${1 - Math.sin(Math.PI * clamp((t - 52.17) / 0.25)) * 0.06})`}}>
            Enviar
            <svg width="34" height="34" viewBox="0 0 24 24" style={{opacity: env > 0.02 ? 0.25 : 1}}><path d="M3 11 L21 3 L14 21 L11 13 Z" fill="none" stroke={C.crema} strokeWidth={2.2} strokeLinejoin="round" /></svg>
          </div>
        </Pop>
      </div>
      {env > 0.02 && env < 0.99 && (
        <div style={{position: 'absolute', left: ax, top: ay, transform: `rotate(${lerp(-150, -170, env)}deg) scale(${lerp(1, 0.7, env)})`, opacity: 1 - prog(t, 52.65, 0.15)}}>
          <svg width="44" height="44" viewBox="0 0 24 24"><path d="M3 11 L21 3 L14 21 L11 13 Z" fill={C.crema} /></svg>
        </div>
      )}
    </Anim>
  );
};

export const Delante: React.FC = () => {
  const t = useT();
  return (
    <>
      <Gancho t={t} />
      <Celular t={t} />
      <Causas t={t} />
      <Sintomas t={t} />
      <Culpa t={t} />
      <Gratis t={t} />
      <Soluciones t={t} />
      <Limpieza t={t} />
      <Siempre t={t} />
      <Cierre t={t} />
    </>
  );
};
