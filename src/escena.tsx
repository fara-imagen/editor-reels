// Gráficos del reel "Detalles" (la foto de cerca muestra la calidad; luz de lado; zoom o macro).
// Cortes: 6.51, 12.28, 15.12, 18.62, 22.26, 25.53, 30.86, 38.30.
// Mismo lenguaje que "sucio" y "primera foto": entra desde abajo con curva FÁRA y asentamiento leve, sale hacia arriba
// más rápido; una tarjeta por idea en el pecho; textos con máscara; un solo marcador ámbar por tarjeta.
import React from 'react';
import {Easing, Img} from 'remotion';
import {useT, Anim, Marcador, prog, lerp, clamp, Spec} from './kit';
import {TEMA} from './tema';
import {C, etiqueta} from '../sistemas/fara/tema';
import {LOGO_FARA} from '../sistemas/fara/logo';

// ---------- Base ----------
const EBACK = Easing.bezier(0.34, 1.45, 0.64, 1);
const L = 150, Wd = 780;
const Y = (h: number) => 1300 - h / 2;
const sp = (a: number, b: number, extra: Partial<Spec> = {}): Spec =>
  ({in: a, out: b, dy: 70, s0: 0.96, oy: -40, s1: 0.98, inDur: 0.6, outDur: 0.3, ...extra});
const card = (h: number, pad = '30px 38px'): React.CSSProperties =>
  ({...TEMA.tarjeta, position: 'absolute', inset: 0, height: h, padding: pad, boxSizing: 'border-box'});
const st = {fill: 'none', stroke: C.crema, strokeWidth: 3.2, strokeLinecap: 'round', strokeLinejoin: 'round'} as const;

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

// ---------- Íconos de línea ----------
const IcoMano: React.FC<{s?: number}> = ({s = 40}) => (
  <svg width={s} height={s} viewBox="0 0 40 40"><path {...st} d="M14 22 V9 a2.6 2.6 0 0 1 5.2 0 V19 M19.2 18 V7 a2.6 2.6 0 0 1 5.2 0 V19 M24.4 18 V9.5 a2.6 2.6 0 0 1 5.2 0 V24 c0 7-4.5 11-10.5 11 c-4.6 0-7-2.4-9.4-6.3 L6 22.6 a2.5 2.5 0 0 1 4.2-2.6 L14 24" /></svg>
);
const IcoLupa: React.FC<{s?: number}> = ({s = 40}) => (
  <svg width={s} height={s} viewBox="0 0 40 40"><circle {...st} cx="17" cy="17" r="10" /><path {...st} d="M24.5 24.5 L34 34 M12 17 h10" strokeDasharray="2.5 3" /></svg>
);
const IcoTiron: React.FC<{s?: number}> = ({s = 40}) => (
  <svg width={s} height={s} viewBox="0 0 40 40"><path {...st} d="M14 20 h12 M4 20 l6-5 M4 20 l6 5 M36 20 l-6-5 M36 20 l-6 5 M17 14 v12 M23 14 v12" /></svg>
);

// ---------- Texturas (lo que se ve de cerca) ----------
type Tex = 'tela' | 'madera' | 'cuero' | 'terminacion';
const Textura: React.FC<{tipo: Tex}> = ({tipo}) => (
  <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" style={{position: 'absolute', inset: 0}}>
    {tipo === 'tela' && (
      <g>
        <rect width="100" height="100" fill={C.ambar300} />
        {Array.from({length: 14}, (_, i) => (
          <g key={i}>
            <path d={`M0 ${i * 7.5} Q25 ${i * 7.5 + 2.2} 50 ${i * 7.5} T100 ${i * 7.5}`} stroke={C.ambar700} strokeWidth="2.6" fill="none" opacity="0.55" />
            <path d={`M${i * 7.5} 0 Q${i * 7.5 + 2.2} 25 ${i * 7.5} 50 T${i * 7.5} 100`} stroke={C.crema} strokeWidth="1.6" fill="none" opacity="0.35" />
          </g>
        ))}
      </g>
    )}
    {tipo === 'madera' && (
      <g>
        <rect width="100" height="100" fill={C.ambar300} />
        {Array.from({length: 11}, (_, i) => (
          <path key={i} d={`M-5 ${i * 10 + 2} C20 ${i * 10 - 6} 40 ${i * 10 + 10} 60 ${i * 10 + 1} S95 ${i * 10 - 4} 105 ${i * 10 + 4}`}
            stroke={C.ambar700} strokeWidth={i % 3 === 0 ? 2.4 : 1.2} fill="none" opacity="0.7" />
        ))}
        <ellipse cx="62" cy="48" rx="9" ry="5" stroke={C.ambar700} strokeWidth="2" fill="none" opacity="0.8" />
        <ellipse cx="62" cy="48" rx="4" ry="2" fill={C.ambar700} opacity="0.7" />
      </g>
    )}
    {tipo === 'cuero' && (
      <g>
        <rect width="100" height="100" fill={C.ambar700} />
        {Array.from({length: 90}, (_, i) => <circle key={i} cx={(i * 37) % 100} cy={(i * 53) % 100} r={0.7 + (i % 3) * 0.4} fill={C.espresso} opacity="0.35" />)}
        <path d="M0 64 H100" stroke={C.crema} strokeWidth="2.2" strokeDasharray="6 4" opacity="0.85" />
        <path d="M0 72 H100" stroke={C.espresso} strokeWidth="1.2" opacity="0.4" />
      </g>
    )}
    {tipo === 'terminacion' && (
      <g>
        <rect width="100" height="100" fill={C.ambar700} />
        <rect x="0" y="0" width="100" height="44" fill={C.espresso} />
        <path d="M0 44 H100" stroke={C.ambar300} strokeWidth="2" />
        <path d="M0 52 H100" stroke={C.crema} strokeWidth="2.2" strokeDasharray="6 4" />
        <circle cx="50" cy="74" r="11" fill={C.crema400} /><circle cx="50" cy="74" r="7" fill={C.crema150} /><circle cx="47" cy="71" r="2" fill="#fff" opacity="0.8" />
      </g>
    )}
  </svg>
);

// ---------- 1 · Gancho: en el negocio (0.2 – 6.15) ----------
const Fila: React.FC<{t: number; at: number; ico: React.ReactNode; texto: string; tachado?: number}> = ({t, at, ico, texto, tachado = 0}) => {
  const p = prog(t, at, 0.5);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 20, opacity: clamp(p * 1.6), transform: `translateX(${(1 - p) * -24}px)`}}>
      <div style={{width: 58, height: 58, borderRadius: 16, background: 'rgba(242,235,221,0.08)', border: '1.5px solid rgba(242,235,221,0.18)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{ico}</div>
      <div style={{position: 'relative', fontWeight: 700, fontSize: 40, color: C.crema, letterSpacing: '-0.01em', opacity: 1 - tachado * 0.5}}>
        {texto}
        <div style={{position: 'absolute', left: -6, right: -6, top: '54%', height: 4, borderRadius: 2, background: C.crema, transformOrigin: 'left',
          transform: `scaleX(${tachado})`}} />
      </div>
    </div>
  );
};
const Gancho: React.FC<{t: number}> = ({t}) => (
  <Anim sp={sp(0.3, 6.12)} style={{left: L, top: Y(330) + 20, width: Wd, height: 330}}>
    <div style={{...card(330, '28px 38px'), display: 'flex', flexDirection: 'column', gap: 16}}>
      <Eti t={t} at={0.5}>En el negocio</Eti>
      <Fila t={t} at={3.75} ico={<IcoMano />} texto="Tocás la tela" />
      <Fila t={t} at={4.56} ico={<IcoLupa />} texto="Mirás las costuras" />
      <Fila t={t} at={5.4} ico={<IcoTiron />} texto="Probás que no se rompa" />
    </div>
  </Anim>
);

// ---------- 2 · Desde el celular no puede (6.6 – 12.0) ----------
const Celular: React.FC<{t: number}> = ({t}) => {
  const tach = (at: number) => prog(t, at, 0.35);
  const cerca = prog(t, 9.2, 0.8);
  const enfoque = prog(t, 9.9, 0.5, EBACK);
  return (
    <Anim sp={sp(6.62, 11.98)} style={{left: L, top: Y(400), width: Wd, height: 400}}>
      <div style={{...card(400, '32px 38px'), display: 'flex', alignItems: 'center', gap: 34}}>
        {/* el celular */}
        <div style={{position: 'relative', width: 196, height: 336, borderRadius: 34, border: `5px solid ${C.crema}`, background: C.esp850, overflow: 'hidden', flexShrink: 0}}>
          <div style={{position: 'absolute', top: 10, left: 70, width: 46, height: 10, borderRadius: 5, background: C.crema, opacity: 0.7, zIndex: 3}} />
          {/* lo que no puede hacer: tres íconos tachados */}
          <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22,
            opacity: 1 - cerca, transform: `scale(${lerp(1, 1.6, cerca)})`}}>
            {[<IcoMano key="a" s={50} />, <IcoLupa key="b" s={50} />, <IcoTiron key="c" s={50} />].map((ico, i) => (
              <div key={i} style={{position: 'relative', opacity: prog(t, 6.9 + i * 0.12, 0.4)}}>
                {ico}
                <div style={{position: 'absolute', left: -10, right: -10, top: 23, height: 4, borderRadius: 2, background: C.ambar, transform: `rotate(-28deg) scaleX(${tach(8.1 + i * 0.12)})`}} />
              </div>
            ))}
          </div>
          {/* la foto de cerca: la trama de la tela llena la pantalla */}
          <div style={{position: 'absolute', inset: 0, opacity: cerca, transform: `scale(${lerp(0.55, 1, cerca)})`}}>
            <Textura tipo="tela" />
            {/* marco de enfoque */}
            <svg width="196" height="336" viewBox="0 0 196 336" style={{position: 'absolute', inset: 0, opacity: enfoque, transform: `scale(${lerp(1.25, 1, enfoque)})`}}>
              {[[48, 118, 1, 1], [148, 118, -1, 1], [48, 218, 1, -1], [148, 218, -1, -1]].map(([x, y, a, b], i) => (
                <path key={i} d={`M${x} ${y + 22 * b} V${y} H${x + 22 * a}`} stroke={C.crema} strokeWidth="5" fill="none" strokeLinecap="round" />
              ))}
            </svg>
          </div>
        </div>
        <div style={{flex: 1, position: 'relative', height: 300}}>
          <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 14, opacity: 1 - cerca}}>
            <Eti t={t} at={6.75}>Tu cliente</Eti>
            <Revela t={t} at={7.2} texto="Desde el celular" size={50} weight={800} />
            <Eti t={t} at={8.1} color={C.ambar300}>no lo puede hacer</Eti>
          </div>
          <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16, opacity: cerca}}>
            <Revela t={t} at={9.3} texto="La foto de cerca" size={50} weight={800} />
            <div style={{opacity: prog(t, 10.7, 0.4)}}><Marcador t={t} at={10.89} size={38}>hace ese trabajo</Marcador></div>
          </div>
        </div>
      </div>
    </Anim>
  );
};

// ---------- 3 · Entero → qué es · De cerca → qué calidad (12.4 – 22.0) ----------
const Bolso: React.FC = () => (
  <svg width="100%" height="100%" viewBox="0 0 100 100">
    <rect width="100" height="100" fill={C.crema} />
    <ellipse cx="50" cy="88" rx="32" ry="4" fill="rgba(26,20,16,0.18)" />
    <path d="M36 40 C36 20 64 20 64 40" stroke={C.esp700} strokeWidth="4.5" fill="none" strokeLinecap="round" />
    <path d="M22 40 H78 L82 84 C82 86 80 87 78 87 H22 C20 87 18 86 18 84 Z" fill={C.ambar700} />
    <path d="M24 46 H76" stroke={C.crema} strokeWidth="1.4" strokeDasharray="3 2.2" opacity="0.8" />
    <rect x="45" y="50" width="10" height="7" rx="1.5" fill={C.ambar300} />
  </svg>
);
const TEX: {t: number; tipo: Tex; n: string}[] = [
  {t: 15.2, tipo: 'tela', n: 'Tela'}, {t: 17.0, tipo: 'madera', n: 'Madera'}, {t: 17.85, tipo: 'cuero', n: 'Cuero'}, {t: 19.5, tipo: 'terminacion', n: 'Terminación'},
];
const Comparar: React.FC<{t: number}> = ({t}) => {
  const der = prog(t, 14.55, 0.6);
  const H = 440;
  return (
    <Anim sp={sp(12.4, 21.95)} style={{left: L - 30, top: Y(H), width: Wd + 60, height: H}}>
      <div style={{...card(H, '30px 34px'), display: 'flex', gap: 30}}>
        {/* producto entero */}
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, opacity: lerp(1, 0.42, der)}}>
          <Eti t={t} at={12.5}>Producto entero</Eti>
          <Pop t={t} at={12.6} style={{width: 230, height: 230, borderRadius: 18, overflow: 'hidden'}}><Bolso /></Pop>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, opacity: prog(t, 13.75, 0.4)}}>
            <span style={{fontSize: 34, color: C.crema, opacity: 0.7}}>→</span>
            <Revela t={t} at={13.77} texto="qué es" size={44} weight={800} />
          </div>
        </div>
        <div style={{width: 1.5, background: 'rgba(242,235,221,0.18)', opacity: der}} />
        {/* de cerca */}
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, opacity: der}}>
          <Eti t={t} at={14.7}>Bien de cerca</Eti>
          <Pop t={t} at={15.0} from={0.4} style={{position: 'relative', width: 230, height: 230}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: '50%', overflow: 'hidden', border: `6px solid ${C.crema}`, boxSizing: 'border-box'}}>
              {TEX.map((x, i) => {
                const p = prog(t, x.t, 0.45);
                const next = TEX[i + 1] ? prog(t, TEX[i + 1].t, 0.45) : 0;
                if (p <= 0 || next >= 1) return null;
                return <div key={x.tipo} style={{position: 'absolute', inset: 0, clipPath: `circle(${p * 75}% at 50% 50%)`}}><Textura tipo={x.tipo} /></div>;
              })}
            </div>
            <div style={{position: 'absolute', right: -14, bottom: -14, width: 34, height: 70, borderRadius: 17, background: C.crema, transform: 'rotate(-45deg)', transformOrigin: 'top'}} />
            {/* nombre de la textura */}
            <div style={{position: 'absolute', left: -30, top: 12, ...TEMA.pastilla, padding: '6px 16px', color: C.espresso, fontWeight: 700, fontSize: 24}}>
              {TEX.filter((x) => t >= x.t).slice(-1)[0]?.n ?? 'Tela'}
            </div>
          </Pop>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, opacity: prog(t, 20.6, 0.4)}}>
            <span style={{fontSize: 34, color: C.crema, opacity: 0.7}}>→</span>
            <span style={{fontWeight: 800, fontSize: 40, color: C.crema}}>qué</span>
            <Marcador t={t} at={21.0} size={40} weight={800}>calidad</Marcador>
          </div>
        </div>
      </div>
    </Anim>
  );
};

// ---------- 4 · Consejo: luz de lado (22.4 – 25.95) ----------
// Un pedazo de cuero de cerca: con luz de frente se ve plano; la luz baja hasta quedar rasante desde la izquierda y
// aparecen el grano, la costura y el logo grabado (iluminación SVG real: feDiffuseLighting sobre un mapa de alturas).
const SW = 708, SH = 230;
const Cuero: React.FC<{k: number}> = ({k}) => {
  const el = lerp(78, 15, k), ss = lerp(0.2, 4.2, k);
  return (
    <svg width={SW} height={SH} viewBox={`0 0 ${SW} ${SH}`} style={{position: 'absolute', inset: 0}}>
      <defs>
        <filter id="relieve" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.085" numOctaves="3" seed="7" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.38 0" result="grano" />
          <feGaussianBlur in="SourceAlpha" stdDeviation="2.4" result="grabado" />
          <feComposite in="grabado" in2="grano" operator="arithmetic" k2="1" k3="1" result="alto" />
          <feDiffuseLighting in="alto" surfaceScale={ss} diffuseConstant="1" lightingColor="#fff" result="luz">
            <feDistantLight azimuth="180" elevation={el} />
          </feDiffuseLighting>
          <feComponentTransfer in="luz" result="luz2"><feFuncR type="linear" slope="1.3" intercept="0.2" /><feFuncG type="linear" slope="1.3" intercept="0.2" /><feFuncB type="linear" slope="1.3" intercept="0.2" /></feComponentTransfer>
          <feFlood floodColor={C.ambar300} result="color" />
          <feComposite in="color" in2="luz2" operator="arithmetic" k1="1" />
        </filter>
      </defs>
      <g filter="url(#relieve)">
        <rect width={SW} height={SH} fill="#fff" fillOpacity="0.004" />
        <rect x="20" y="20" width={SW - 40} height={SH - 40} rx="18" fill="none" stroke="#fff" strokeWidth="5" strokeDasharray="14 10" strokeLinecap="round" />
        <text x={SW / 2} y={SH / 2 + 36} textAnchor="middle" fontFamily="Archivo" fontWeight="900" fontSize="104" letterSpacing="10" fill="#fff">FÁRA</text>
      </g>
    </svg>
  );
};
const LuzLado: React.FC<{t: number}> = ({t}) => {
  const k = prog(t, 23.3, 1.75);           // la luz baja hasta quedar de costado
  const cerca = prog(t, 23.3, 2.4);        // y nos acercamos al cuero
  const H = 400;
  return (
    <Anim sp={sp(22.4, 25.95)} style={{left: L, top: Y(H), width: Wd, height: H}}>
      <div style={{...card(H, '26px 36px'), display: 'flex', flexDirection: 'column', gap: 12}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, height: 62}}>
          <div style={{position: 'absolute', opacity: 1 - prog(t, 24.2, 0.3)}}><Eti t={t} at={22.45}>Un consejo</Eti></div>
          <Revela t={t} at={24.39} texto="Poné la luz" size={48} weight={800} />
          <div style={{opacity: prog(t, 24.85, 0.3)}}><Marcador t={t} at={24.96} size={44} weight={800}>de lado</Marcador></div>
        </div>
        <Pop t={t} at={22.5} from={0.85} style={{position: 'relative', width: SW, height: SH, borderRadius: 18, overflow: 'hidden'}}>
          <div style={{position: 'absolute', inset: 0, transform: `scale(${lerp(1, 1.14, cerca)})`, transformOrigin: '50% 50%'}}><Cuero k={k} /></div>
          {/* resplandor de la lámpara: arriba (de frente) y baja hasta el borde izquierdo */}
          <div style={{position: 'absolute', inset: 0, mixBlendMode: 'screen', pointerEvents: 'none',
            background: `radial-gradient(ellipse ${lerp(120, 60, k)}% ${lerp(60, 110, k)}% at ${lerp(50, -6, k)}% ${lerp(-30, 50, k)}%, rgba(255,236,205,${0.22 + 0.3 * k}) 0%, rgba(255,236,205,0) 70%)`}} />
          {/* la lámpara */}
          <div style={{position: 'absolute', left: lerp(SW / 2 - 30, -8, k), top: lerp(-40, SH / 2 - 30, k), width: 60, height: 60,
            transform: `rotate(${lerp(90, 0, k)}deg)`, opacity: prog(t, 22.8, 0.4)}}>
            <svg width="60" height="60" viewBox="0 0 60 60"><path d="M4 14 L34 22 L34 38 L4 46 Z" fill={C.crema} /><circle cx="40" cy="30" r="7" fill="#FFF3DA" /></svg>
          </div>
          <div style={{position: 'absolute', right: 16, bottom: 14, ...TEMA.pastilla, padding: '6px 16px', color: C.espresso, fontWeight: 700, fontSize: 22,
            opacity: 1 - prog(t, 23.6, 0.3)}}>Luz de frente: plano</div>
        </Pop>
      </div>
    </Anim>
  );
};

// ---------- 4b · La pared: luz rasante en toda la imagen (26.3 – 30.75) ----------
const Rasante: React.FC<{t: number}> = ({t}) => {
  const k = prog(t, 26.3, 0.9) * (1 - prog(t, 30.35, 0.4));
  if (k <= 0.001) return null;
  const x = lerp(-30, 0, prog(t, 26.3, 1.6));
  return (
    <>
      <div style={{position: 'absolute', inset: 0, mixBlendMode: 'multiply', opacity: k,
        background: `linear-gradient(90deg, rgba(255,255,255,1) ${x + 30}%, rgba(70,40,90,0.85) 100%)`}} />
      <div style={{position: 'absolute', inset: 0, mixBlendMode: 'screen', opacity: k,
        background: `linear-gradient(90deg, rgba(255,232,200,0.7) ${x}%, rgba(255,225,190,0.25) ${x + 28}%, rgba(255,225,190,0) ${x + 52}%)`}} />
    </>
  );
};
const Relieves: React.FC<{t: number}> = ({t}) => (
  <Anim sp={sp(28.3, 30.5)} style={{left: L + 60, top: Y(130), width: Wd - 120, height: 130}}>
    <div style={{...card(130, '0 34px'), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}>
      <Revela t={t} at={28.38} texto="Aparecen los" size={44} weight={800} />
      <div style={{opacity: prog(t, 29.1, 0.3)}}><Marcador t={t} at={29.28} size={44} weight={800}>relieves</Marcador></div>
    </div>
  </Anim>
);

// ---------- 5 · Zoom o macro (31.0 – 38.0) ----------
const Opcion: React.FC<{activa: number; children: React.ReactNode}> = ({activa, children}) => (
  <div style={{position: 'relative', width: 96, height: 96, borderRadius: 48, display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontWeight: 800, fontSize: 32, color: activa > 0.5 ? C.espresso : C.crema}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 48, background: C.ambar, opacity: activa, transform: `scale(${lerp(0.6, 1, activa)})`}} />
    <span style={{position: 'relative'}}>{children}</span>
  </div>
);
const Flor: React.FC<{c: string}> = ({c}) => (
  <svg width="44" height="44" viewBox="0 0 40 40">
    {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx="20" cy="11" rx="5.5" ry="8" fill="none" stroke={c} strokeWidth="3" transform={`rotate(${r} 20 20)`} />)}
    <circle cx="20" cy="20" r="3.5" fill={c} />
  </svg>
);
const Acercar: React.FC<{t: number}> = ({t}) => {
  const z = prog(t, 32.3, 0.4) * (1 - prog(t, 35.15, 0.35));
  const m = prog(t, 35.15, 0.4);
  const uno = 1 - prog(t, 32.3, 0.4);
  const borro = Math.sin(Math.PI * clamp((t - 37.2) / 0.75));
  const H = 380;
  return (
    <Anim sp={sp(31.0, 37.98)} style={{left: L, top: Y(H), width: Wd, height: H}}>
      <div style={{...card(H, '30px 38px'), display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
        <Revela t={t} at={31.05} texto="Para acercarte" size={50} weight={800} style={{alignSelf: 'flex-start'}} />
        {/* selector de la cámara del celu */}
        <Pop t={t} at={31.5} from={0.7} style={{display: 'flex', gap: 14, padding: 10, borderRadius: 60, background: 'rgba(242,235,221,0.08)', border: '1.5px solid rgba(242,235,221,0.18)'}}>
          <Opcion activa={uno}>1×</Opcion>
          <Opcion activa={z}>2×</Opcion>
          <Opcion activa={m}><Flor c={m > 0.5 ? C.espresso : C.crema} /></Opcion>
        </Pop>
        <div style={{display: 'flex', gap: 120, minHeight: 40}}>
          <Eti t={t} at={32.34} color={z > 0.5 ? C.ambar300 : undefined}>Zoom</Eti>
          <Eti t={t} at={35.19} color={m > 0.5 ? C.ambar300 : undefined}>o macro</Eti>
        </div>
        <div style={{opacity: prog(t, 36.8, 0.35), filter: `blur(${borro * 3}px)`}}>
          <Eti t={t} at={36.8} size={22}>si no, no enfoca</Eti>
        </div>
      </div>
    </Anim>
  );
};
// ---------- 6 · Cierre: comentá (38.4 – fin) ----------
const Cierre: React.FC<{t: number}> = ({t}) => {
  const frase = '¿Qué es lo que más te cuesta?';
  const n = Math.floor(frase.length * clamp((t - 40.3) / 1.6));
  const cursor = Math.floor(t * 2.2) % 2 === 0 && t > 40.1 && t < 42.4;
  const resp = clamp((t - 43.7) / 0.5);
  const flecha = Math.sin(t * 6) * 6 * prog(t, 40.6, 0.3);
  const H = 400;
  return (
    <Anim sp={sp(38.45, 999)} style={{left: L, top: Y(H), width: Wd, height: H}}>
      <div style={{...card(H, '30px 36px'), display: 'flex', flexDirection: 'column', gap: 20}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <Revela t={t} at={38.5} texto="Comentame acá abajo" size={46} weight={800} />
          <svg width="44" height="56" viewBox="0 0 44 56" style={{opacity: prog(t, 40.6, 0.3), transform: `translateY(${flecha}px)`}}>
            <path d="M22 4 V48 M6 33 L22 50 L38 33" stroke={C.ambar} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        {/* caja de comentario que se escribe sola */}
        <div style={{display: 'flex', alignItems: 'center', gap: 16, opacity: prog(t, 39.3, 0.4)}}>
          <div style={{width: 58, height: 58, borderRadius: 29, background: C.esp500, border: '2px solid rgba(242,235,221,0.3)', flexShrink: 0}} />
          <div style={{flex: 1, height: 68, borderRadius: 34, border: '2px solid rgba(242,235,221,0.3)', display: 'flex', alignItems: 'center', padding: '0 24px',
            fontSize: 30, fontWeight: 600, color: C.crema}}>
            {frase.slice(0, n)}<span style={{opacity: cursor ? 1 : 0, marginLeft: 2}}>|</span>
          </div>
        </div>
        {/* respuesta de FÁRA */}
        <div style={{display: 'flex', alignItems: 'center', gap: 16, alignSelf: 'flex-end', opacity: clamp(resp * 2),
          transform: `translateY(${(1 - EBACK(resp)) * 30}px) scale(${lerp(0.85, 1, EBACK(resp))})`, transformOrigin: 'right center'}}>
          <div style={{padding: '14px 24px', borderRadius: '26px 26px 6px 26px', background: C.ambar, color: C.crema, fontWeight: 800, fontSize: 30}}>
            Te doy un consejo
          </div>
          <div style={{width: 58, height: 58, borderRadius: 29, background: C.espresso, border: '2px solid rgba(242,235,221,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
            <Img src={LOGO_FARA} style={{width: 46}} />
          </div>
        </div>
      </div>
    </Anim>
  );
};

export const Detras: React.FC = () => {
  const t = useT();
  return (
    <>
      <Rasante t={t} />
    </>
  );
};

export const Delante: React.FC = () => {
  const t = useT();
  return (
    <>
      <Gancho t={t} />
      <Celular t={t} />
      <Comparar t={t} />
      <LuzLado t={t} />
      <Relieves t={t} />
      <Acercar t={t} />
      <Cierre t={t} />
    </>
  );
};
