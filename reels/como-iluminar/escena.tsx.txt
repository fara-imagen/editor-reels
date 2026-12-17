// Reel "cómo iluminar": gráficos a medida (sistema FÁRA). Ninguna animación cruza un corte
// (cortes en 8.84, 15.15, 16.98, 20.72, 24.79, 28.26, 35.50, 43.98, 48.45, 52.59, 57.56).
import React from 'react';
import {useT, Anim, MotionBlur, poseOf, Marcador, Trazo, prog, lerp, clamp, Spec} from './kit';
import {TEMA} from './tema';
import {C, etiqueta} from '../sistemas/fara/tema';
import {Presentacion, Etiqueta} from '../sistemas/fara/piezas';

const L = 180, TOP = 1110, AN = 720;
const caja = (h: number): React.CSSProperties => ({...TEMA.tarjeta, position: 'absolute', inset: 0, height: h});
const Card: React.FC<{sp: Spec; h: number; top?: number; children: React.ReactNode}> = ({sp, h, top = TOP, children}) => (
  <Anim sp={{dy: 60, s0: 0.96, outDur: 0.3, ...sp}} style={{left: L, top, width: AN, height: h}}>
    <div style={caja(h)} />
    {children}
  </Anim>
);
const ap = (t: number, at: number, d = 0.45) => {
  const p = prog(t, at, d);
  return {opacity: p, transform: `translateY(${(1 - p) * 18}px)`};
};
const txt = (sz: number, w = 600): React.CSSProperties => ({fontFamily: 'Archivo', fontWeight: w, fontSize: sz, color: C.crema, letterSpacing: '-0.01em', lineHeight: 1.1});

// Lámpara colgante (ícono de luz de techo)
const Lampara: React.FC<{x: number; y: number; s?: number; on?: number}> = ({x, y, s = 1, on = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <line x1="0" y1="-60" x2="0" y2="-18" stroke={C.crema} strokeWidth="4" />
    <path d="M-38 18 Q-36 -18 0 -18 Q36 -18 38 18 Z" fill={C.crema} />
    <circle cx="0" cy="24" r="10" fill={C.crema} opacity={0.5 + 0.5 * on} />
  </g>
);
// Ventana de 4 paños
const Ventana: React.FC<{x: number; y: number; w?: number; h?: number}> = ({x, y, w = 70, h = 120}) => (
  <g transform={`translate(${x} ${y})`} stroke={C.crema} strokeWidth="5" fill="rgba(242,235,221,0.14)">
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="6" />
    <line x1="0" y1={-h / 2} x2="0" y2={h / 2} /><line x1={-w / 2} y1="0" x2={w / 2} y2="0" />
  </g>
);

// 1) Gancho: "luz del techo" tachada
const Gancho: React.FC<{t: number}> = ({t}) => (
  <Card sp={{in: 0.4, out: 2.95}} h={220}>
    <svg width={AN} height={220} style={{position: 'absolute'}}>
      <Lampara x={130} y={115} s={1.25} />
      <Trazo t={t} at={2.7} dur={0.35} d="M70 180 L190 50" largo={180} ancho={10} />
    </svg>
    <div style={{position: 'absolute', left: 250, top: 62, ...txt(64, 700)}}>Luz del techo</div>
    <div style={{position: 'absolute', left: 252, top: 140, ...etiqueta, ...ap(t, 1.0)}}>Dejá de usarla</div>
  </Card>
);

// 2) Techo vs ventana: mismo producto, dos luces
const Botella: React.FC<{id: string; luz: 'techo' | 'lado'; p: number}> = ({id, luz, p}) => (
  <g>
    <defs>
      {luz === 'techo' ? (
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E9C98E" /><stop offset="0.25" stopColor="#B58A4E" /><stop offset="1" stopColor="#3A2A1C" />
        </linearGradient>
      ) : (
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={C.crema} /><stop offset="0.45" stopColor={C.crema300} /><stop offset="1" stopColor={C.esp700} />
        </linearGradient>
      )}
    </defs>
    {luz === 'techo'
      ? <ellipse cx="0" cy="118" rx="46" ry="9" fill="rgba(0,0,0,0.75)" />
      : <ellipse cx="34" cy="118" rx="70" ry="12" fill="rgba(0,0,0,0.35)" />}
    <path d="M-14 -70 h28 v22 q26 14 26 40 v122 q0 8 -8 8 h-64 q-8 0 -8 -8 v-122 q0 -26 26 -40 Z" fill={`url(#${id})`} opacity={p} />
  </g>
);
const Comparacion: React.FC<{t: number}> = ({t}) => {
  const a = prog(t, 10.6, 0.5), b = prog(t, 11.8, 0.5);
  return (
    <Card sp={{in: 9.3, out: 14.7}} h={360}>
      <svg width={AN} height={360} style={{position: 'absolute'}}>
        <line x1="360" y1="40" x2="360" y2="320" stroke="rgba(242,235,221,0.18)" strokeWidth="2" />
        <g opacity={a} transform={`translate(180 ${190 + (1 - a) * 20})`}>
          <Lampara x={0} y={-110} s={0.7} />
          <Botella id="bt" luz="techo" p={1} />
        </g>
        <g opacity={b} transform={`translate(540 ${190 + (1 - b) * 20})`}>
          <Ventana x={-130} y={10} w={50} h={90} />
          <Botella id="bv" luz="lado" p={1} />
        </g>
      </svg>
      <div style={{position: 'absolute', left: 0, width: 360, top: 318, textAlign: 'center', ...etiqueta, opacity: a}}>Techo</div>
      <div style={{position: 'absolute', left: 360, width: 360, top: 318, textAlign: 'center', ...etiqueta, opacity: b}}>Ventana</div>
    </Card>
  );
};

// 3) Sol del mediodía: entra desde arriba a la derecha y la imagen se quema y se calienta un poco
const Sol: React.FC = () => {
  const t = useT();
  const pose = (x: number) => {
    const p = prog(x, 18.4, 0.9), o = prog(x, 20.25, 0.4);
    return {x: lerp(260, 0, p), y: lerp(-300, 0, p), s: 1, o: clamp(p * 2) * (1 - o)};
  };
  const r = (t - 18.4) * 14;
  return (
    <MotionBlur pose={pose} style={{left: 960 - 240, top: 250, width: 240, height: 240}}>
      <svg width="240" height="240" viewBox="-120 -120 240 240">
        <g transform={`rotate(${r})`} stroke={C.ambar300} strokeWidth="8" strokeLinecap="round">
          {Array.from({length: 12}, (_, i) => {
            const a = (i * Math.PI) / 6;
            return <line key={i} x1={Math.cos(a) * 80} y1={Math.sin(a) * 80} x2={Math.cos(a) * 112} y2={Math.sin(a) * 112} />;
          })}
        </g>
        <circle r="62" fill={C.ambar} />
      </svg>
    </MotionBlur>
  );
};
// Ajuste de imagen: calor (k) y exposición quemada (q), de 0 a 1. Va sobre el video y debajo de subtítulos y gráficos.
const Ajuste: React.FC<{k: number; q: number}> = ({k, q}) => (k + q <= 0.001 ? null : (
  <>
    <div style={{position: 'absolute', inset: 0, background: '#FF9A3C', mixBlendMode: 'soft-light', opacity: 0.75 * k}} />
    <div style={{position: 'absolute', inset: 0, background: '#E8A04A', mixBlendMode: 'multiply', opacity: 0.22 * k}} />
    <div style={{position: 'absolute', inset: 0, mixBlendMode: 'screen', opacity: q,
      background: 'radial-gradient(circle at 78% 18%, rgba(255,236,190,0.75) 0%, rgba(255,220,160,0.35) 45%, rgba(255,210,150,0.18) 100%)'}} />
  </>
));

// 4) Lista: lo malo de la luz del techo
const Fila: React.FC<{t: number; at: number; children: React.ReactNode; y: number}> = ({t, at, children, y}) => (
  <div style={{position: 'absolute', left: 48, top: y, display: 'flex', alignItems: 'center', gap: 26, ...ap(t, at)}}>
    <svg width="40" height="40" viewBox="0 0 40 40"><path d="M10 10 L30 30 M30 10 L10 30" stroke={C.crema} strokeWidth="5" strokeLinecap="round" /></svg>
    <div style={txt(54)}>{children}</div>
  </div>
);
const Malos: React.FC<{t: number}> = ({t}) => (
  <Card sp={{in: 20.95, out: 24.4}} h={330}>
    <Fila t={t} at={21.1} y={40}>Te achina los ojos</Fila>
    <Fila t={t} at={22.15} y={135}>Sombras raras</Fila>
    <Fila t={t} at={23.45} y={230}>Se ve <Marcador t={t} at={23.9} size={54}>horrible</Marcador></Fila>
  </Card>
);

// 5) Temperatura de color: la aguja cae a lo cálido y tiñe el producto
const Kelvin: React.FC<{t: number}> = ({t}) => {
  const p = prog(t, 25.6, 0.9);
  const k = Math.round(lerp(5500, 2700, p) / 100) * 100;
  return (
    <Card sp={{in: 25.0, out: 27.85}} h={300}>
      <div style={{position: 'absolute', left: 48, top: 36, ...etiqueta}}>Temperatura de color</div>
      <div style={{position: 'absolute', left: 48, top: 104, width: 460, height: 26, borderRadius: 13,
        background: `linear-gradient(90deg, ${C.ambar} 0%, ${C.ambar300} 25%, ${C.crema} 70%, #FFFFFF 100%)`}} />
      <div style={{position: 'absolute', left: 48 + lerp(380, 36, p) - 4, top: 88, width: 8, height: 58, borderRadius: 4, background: C.espresso, border: `2px solid ${C.crema}`}} />
      <div style={{position: 'absolute', left: 48, top: 170, ...txt(72, 700), fontVariantNumeric: 'tabular-nums'}}>{k} K</div>
      <div style={{position: 'absolute', left: 50, top: 254, ...etiqueta, fontSize: 22, opacity: p}}>amarilla y cálida</div>
      <div style={{position: 'absolute', left: 560, top: 70, width: 112, height: 150, borderRadius: 18, background: '#FFFFFF', overflow: 'hidden', ...ap(t, 25.1)}}>
        <div style={{position: 'absolute', inset: 0, background: C.ambar, opacity: prog(t, 26.75, 0.7) * 0.7}} />
      </div>
      <div style={{position: 'absolute', left: 540, width: 152, top: 236, textAlign: 'center', ...etiqueta, fontSize: 22, ...ap(t, 25.1)}}>tu producto</div>
    </Card>
  );
};

// 6) Luz de lado = volumen
const Volumen: React.FC<{t: number}> = ({t}) => {
  const lado = prog(t, 31.4, 1.0);
  return (
    <Card sp={{in: 28.4, out: 35.45}} h={360}>
      <svg width={AN} height={360} style={{position: 'absolute'}}>
        <defs>
          <radialGradient id="esf" cx="0.3" cy="0.4" r="0.85">
            <stop offset="0" stopColor="#FFFFFF" /><stop offset="0.45" stopColor={C.crema300} /><stop offset="1" stopColor={C.espresso} />
          </radialGradient>
        </defs>
        <g opacity={prog(t, 29.0, 0.4)}><Ventana x={110} y={165} w={90} h={160} /></g>
        <Trazo t={t} at={29.1} dur={0.5} d="M175 120 L330 140" largo={160} color={C.crema} ancho={4} />
        <Trazo t={t} at={29.2} dur={0.5} d="M175 165 L320 165" largo={150} color={C.crema} ancho={4} />
        <Trazo t={t} at={29.3} dur={0.5} d="M175 210 L330 190" largo={160} color={C.crema} ancho={4} />
        <g opacity={prog(t, 29.7, 0.5)}>
          <circle cx="480" cy="165" r="110" fill={C.crema300} />
          <circle cx="480" cy="165" r="110" fill="url(#esf)" opacity={lado} />
        </g>
      </svg>
      <div style={{position: 'absolute', left: 370, width: 220, top: 292, textAlign: 'center'}}>
        <Marcador t={t} at={34.4} size={44}>Volumen</Marcador>
      </div>
    </Card>
  );
};

// 7) Pasos
const Check: React.FC<{t: number; at: number}> = ({t, at}) => {
  const p = prog(t, at + 0.1, 0.4);
  return (
    <svg width="46" height="46" viewBox="0 0 46 46">
      <circle cx="23" cy="23" r="20" fill="none" stroke="rgba(242,235,221,0.35)" strokeWidth="3" />
      <path d="M13 24 L20 31 L34 16" fill="none" stroke={C.crema} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="34" strokeDashoffset={34 * (1 - p)} />
    </svg>
  );
};
const Paso: React.FC<{t: number; at: number; y: number; children: React.ReactNode}> = ({t, at, y, children}) => (
  <div style={{position: 'absolute', left: 44, top: y, display: 'flex', alignItems: 'center', gap: 24, ...ap(t, at)}}>
    <Check t={t} at={at} /><div style={txt(50)}>{children}</div>
  </div>
);
const Pasos: React.FC<{t: number}> = ({t}) => (
  <Card sp={{in: 35.7, out: 44.05}} h={400} top={1080}>
    <div style={{position: 'absolute', left: 48, top: 34, ...etiqueta}}>Para empezar</div>
    <Paso t={t} at={36.6} y={92}>Apagá la luz del techo</Paso>
    <Paso t={t} at={38.3} y={180}>Fondo blanco</Paso>
    <Paso t={t} at={39.8} y={268}>Al lado de una ventana</Paso>
    <div style={{position: 'absolute', left: 114, top: 336, ...etiqueta, fontSize: 26, ...ap(t, 42.4)}}>
      ¿No tenés? <Marcador t={t} at={43.3} size={26} weight={600}>Una lámpara</Marcador>
    </div>
  </Card>
);

// 8) Difusor: luz dura → tela o papel → luz suave
const Difusor: React.FC<{t: number}> = ({t}) => {
  const panel = prog(t, 46.0, 0.5), suave = prog(t, 47.2, 0.7);
  return (
    <Card sp={{in: 44.35, out: 48.3}} h={340}>
      <svg width={AN} height={340} style={{position: 'absolute'}}>
        <defs>
          <linearGradient id="fan" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={C.crema} stopOpacity="0.55" /><stop offset="1" stopColor={C.crema} stopOpacity="0" />
          </linearGradient>
        </defs>
        <g opacity={prog(t, 44.4, 0.4)}>
          <circle cx="90" cy="170" r="34" fill={C.crema} />
          <line x1="90" y1="110" x2="90" y2="130" stroke={C.crema} strokeWidth="5" />
        </g>
        {[130, 170, 210].map((y, i) => (
          <Trazo key={i} t={t} at={44.5 + i * 0.08} dur={0.45} d={`M135 ${y} L${lerp(600, 330, panel)} ${y}`} largo={480} color={C.crema} ancho={4} />
        ))}
        <g opacity={panel} transform={`translate(0 ${(1 - panel) * -30})`}>
          <rect x="336" y="60" width="18" height="220" rx="6" fill={C.crema300} opacity="0.85" />
        </g>
        <path d="M356 130 L560 60 L560 280 L356 210 Z" fill="url(#fan)" opacity={suave} />
        <g transform="translate(600 170)" opacity={prog(t, 44.45, 0.4)}>
          <rect x="-34" y="-50" width="68" height="100" rx="10" fill={C.crema300} />
        </g>
      </svg>
      <div style={{position: 'absolute', left: 260, width: 170, top: 286, textAlign: 'center', ...etiqueta, fontSize: 24, opacity: panel}}>Tela o papel</div>
      <div style={{position: 'absolute', left: 40, top: 28, ...etiqueta, fontSize: 24, opacity: 1 - suave}}>Luz fuerte</div>
      <div style={{position: 'absolute', left: 40, top: 28, ...etiqueta, fontSize: 24, opacity: suave, color: C.crema}}>Luz suave</div>
    </Card>
  );
};

// 9) Rebote con hoja blanca (vista desde arriba)
const Rebote: React.FC<{t: number}> = ({t}) => {
  const hoja = prog(t, 53.6, 0.5), oscuro = prog(t, 54.8, 0.5), reb = prog(t, 56.7, 0.5);
  return (
    <Card sp={{in: 52.8, out: 57.95}} h={340}>
      <svg width={AN} height={340} style={{position: 'absolute'}}>
        <defs>
          <linearGradient id="prod" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FFFFFF" /><stop offset="0.5" stopColor={C.crema300} />
            <stop offset="1" stopColor={C.esp700} />
          </linearGradient>
        </defs>
        <g opacity={prog(t, 52.9, 0.4)}><Ventana x={90} y={160} w={70} h={150} /></g>
        <Trazo t={t} at={53.0} dur={0.45} d="M140 160 L290 160" largo={150} color={C.crema} ancho={4} />
        <circle cx="360" cy="160" r="66" fill="url(#prod)" opacity={prog(t, 52.95, 0.4)} />
        <path d="M360 94 A66 66 0 0 1 360 226 Z" fill={C.espresso} opacity={oscuro * (1 - reb) * 0.6} />
        <g opacity={hoja} transform={`translate(${(1 - hoja) * 40} 0)`}>
          <rect x="560" y="60" width="22" height="200" rx="4" fill="#FFFFFF" />
        </g>
        <Trazo t={t} at={56.7} dur={0.45} d="M440 140 L550 120" largo={115} ancho={6} />
        <Trazo t={t} at={56.85} dur={0.45} d="M550 200 L440 180" largo={115} ancho={6} />
      </svg>
      <div style={{position: 'absolute', left: 500, width: 140, top: 282, textAlign: 'center', ...etiqueta, fontSize: 24, opacity: hoja}}>Hoja blanca</div>
      <div style={{position: 'absolute', left: 290, width: 140, top: 282, textAlign: 'center', ...etiqueta, fontSize: 24, opacity: oscuro}}>Lado oscuro</div>
    </Card>
  );
};

// 10) Cierre: mandame tu foto
const Mandame: React.FC<{t: number}> = ({t}) => (
  <MotionBlur pose={(x) => poseOf({in: 59.45, out: 99, dy: 40, s0: 0.94, inDur: 0.55}, x)} style={{left: 540 - 270, top: 1200, width: 540, height: 110}}>
    <div style={{...TEMA.pastilla, position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22}}>
      <svg width="44" height="44" viewBox="0 0 24 24" style={{transform: `translate(${prog(t, 59.8, 0.5) * 4}px, ${-prog(t, 59.8, 0.5) * 4}px)`}}>
        <path d="M3 11.5 L21 3 L14 21 L11 13 Z" fill={C.ambar} stroke={C.espresso} strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      <div style={{fontFamily: 'Archivo', fontWeight: 700, fontSize: 44, color: C.espresso}}>Mandame tu foto</div>
    </div>
  </MotionBlur>
);

export const Detras: React.FC = () => {
  const t = useT();
  const sol = prog(t, 18.6, 0.8) * (1 - prog(t, 20.2, 0.45));
  const kel = prog(t, 25.6, 0.9) * (1 - prog(t, 27.85, 0.35));
  return (
    <>
      <Ajuste k={Math.max(sol * 0.8, kel)} q={sol * 0.6} />
      <Sol />
    </>
  );
};

export const Delante: React.FC = () => {
  const t = useT();
  return (
    <>
      <Gancho t={t} />
      <Presentacion at={3.4} fin={5.95} />
      <Etiqueta at={6.35} fin={8.4} texto="Consejo de luz" />
      <Comparacion t={t} />
      <Malos t={t} />
      <Kelvin t={t} />
      <Volumen t={t} />
      <Pasos t={t} />
      <Difusor t={t} />
      <Etiqueta at={48.7} fin={52.3} texto="Tip profesional" />
      <Rebote t={t} />
      <Mandame t={t} />
    </>
  );
};
