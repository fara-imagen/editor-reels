// Reel "filtros": gráficos a medida (sistema FÁRA).
// Cortes: 5.0, 10.28, 14.01, 22.72, 32.27, 34.80, 36.50, 39.81, 44.08, 47.21.
import React from 'react';
import {useT, Anim, MotionBlur, poseOf, Marcador, Trazo, prog, lerp, clamp, Spec, EMOVE} from './kit';
import {TEMA} from './tema';
import {C, etiqueta} from '../sistemas/fara/tema';
import {Presentacion} from '../sistemas/fara/piezas';
import {MINI} from './miniatura';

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
const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({position: 'absolute', left, top, ...extra});

// Colores de producto (contenido, no acento): el real y el que deja el filtro
const REAL = '#B5543A', FILTRADO = '#3FB58A';
const MUESTRAS = ['#2F5D7A', '#6B7A3A', REAL, '#D9B44A', '#7A3A5C'];
const mezcla = (a: string, b: string, p: number) => {
  const h = (s: string, i: number) => parseInt(s.slice(1 + i * 2, 3 + i * 2), 16);
  return '#' + [0, 1, 2].map((i) => Math.round(lerp(h(a, i), h(b, i), p)).toString(16).padStart(2, '0')).join('');
};

// Frasco de producto (vista frontal), centrado en 0,0
const Frasco: React.FC<{color: string; s?: number}> = ({color, s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx="0" cy="92" rx="62" ry="10" fill="rgba(0,0,0,0.35)" />
    <rect x="-30" y="-92" width="60" height="26" rx="6" fill={C.esp700} />
    <rect x="-52" y="-66" width="104" height="156" rx="18" fill={color} />
    <rect x="-36" y="-50" width="14" height="110" rx="7" fill="#FFFFFF" opacity="0.22" />
    <rect x="-34" y="-6" width="68" height="40" rx="4" fill={C.crema} opacity="0.9" />
  </g>
);

// 1) Gancho: el peor error
const Gancho: React.FC<{t: number}> = ({t}) => (
  <Card sp={{in: 0.3, out: 4.5}} h={230}>
    <div style={abs(48, 40, etiqueta)}>Fotografiar productos</div>
    <div style={abs(48, 100, txt(84, 700))}>El peor <Marcador t={t} at={1.35} size={84}>error</Marcador></div>
  </Card>
);

// 2) Lo esencial: el color (muestras que entran una por una)
const Muestras: React.FC<{t: number; at: number; y: number; sel?: number; elegida?: number}> = ({t, at, y, sel, elegida = 0}) => (
  <>
    {MUESTRAS.map((c, i) => {
      const p = prog(t, at + i * 0.12, 0.45);
      const on = i === 2 ? elegida : 0;
      return (
        <div key={i} style={abs(58 + i * 124, y + (1 - p) * 24, {width: 104, height: 104, borderRadius: 16, background: c, opacity: p,
          transform: `scale(${1 + on * 0.12})`, boxShadow: on ? `0 0 0 ${5 * on}px ${C.crema}` : 'none'})} />
      );
    })}
    {sel !== undefined && (
      <div style={abs(58 + sel * 124 - 8, y - 8, {width: 120, height: 120, borderRadius: 22, border: `4px solid ${C.crema}`, opacity: clamp((t - at - 0.6) * 3) * (1 - elegida)})} />
    )}
  </>
);
const Esencial: React.FC<{t: number}> = ({t}) => (
  <Card sp={{in: 10.5, out: 13.75}} h={300}>
    <div style={abs(48, 36, etiqueta)}>Lo esencial en la foto</div>
    <Muestras t={t} at={11.2} y={96} />
    <div style={abs(48, 228, txt(48, 700))}><Marcador t={t} at={13.3} size={48}>El color</Marcador></div>
  </Card>
);

// 3) Horas buscando el mejor color: reloj que gira y selector que recorre las muestras hasta elegir
const Reloj: React.FC<{t: number}> = ({t}) => {
  const a = (t - 14.2) * 540;
  return (
    <svg width="64" height="64" viewBox="-32 -32 64 64">
      <circle r="27" fill="none" stroke={C.crema} strokeWidth="4" />
      <line x1="0" y1="0" x2="0" y2="-19" stroke={C.crema} strokeWidth="4" strokeLinecap="round" transform={`rotate(${a})`} />
      <line x1="0" y1="0" x2="0" y2="-12" stroke={C.crema} strokeWidth="4" strokeLinecap="round" transform={`rotate(${a / 12})`} />
    </svg>
  );
};
const Buscando: React.FC<{t: number}> = ({t}) => {
  // el selector salta de muestra en muestra (ida y vuelta) y frena en la terracota al decir "mejor color"
  const pasos = [0, 1, 2, 3, 4, 3, 1, 2];
  const k = clamp((t - 14.9) / 1.9) * (pasos.length - 1);
  const i0 = Math.floor(k), i1 = Math.min(pasos.length - 1, i0 + 1);
  const sel = lerp(pasos[i0], pasos[i1], EMOVE(k - i0));
  const elegida = prog(t, 16.85, 0.4);
  return (
    <Card sp={{in: 14.1, out: 18.4}} h={300}>
      <div style={abs(48, 30, {display: 'flex', alignItems: 'center', gap: 18})}>
        <Reloj t={t} /><div style={etiqueta}>Horas buscando</div>
      </div>
      <Muestras t={t} at={14.3} y={110} sel={sel} elegida={elegida} />
      <div style={abs(48, 238, {...etiqueta, fontSize: 26, color: C.crema, ...ap(t, 16.9)})}>El mejor color para tu producto</div>
    </Card>
  );
};

// 4) Ponerle un filtro: la foto del producto pasa de Original a un filtro, y la imagen entera se tiñe
const FILTROS = ['Original', 'Vívido', 'Retro', 'Pop'];
const PonerFiltro: React.FC<{t: number}> = ({t}) => {
  const f = prog(t, 21.6, 0.35);
  const x = lerp(0, 1, f);
  return (
    <Card sp={{in: 18.75, out: 22.45}} h={360}>
      <div style={abs(48, 36, {width: 230, height: 288, borderRadius: 18, background: C.crema150, overflow: 'hidden', ...ap(t, 18.85)})}>
        <svg width="230" height="288" viewBox="-115 -150 230 288"><Frasco color={mezcla(REAL, FILTRADO, f)} s={1.05} /></svg>
        <div style={{position: 'absolute', inset: 0, mixBlendMode: 'overlay', opacity: f * 0.8, background: 'linear-gradient(160deg, #12d6b0 0%, #ffd23f 100%)'}} />
        <div style={abs(14, 14, {...etiqueta, fontSize: 18, color: C.espresso, opacity: 0.75})}>Tu foto</div>
      </div>
      {FILTROS.map((n, i) => (
        <div key={n} style={abs(318, 46 + i * 70, {...txt(40, 600), ...ap(t, 19.2 + i * 0.12), color: (i === 0 ? 1 - x : i === 1 ? x : 0) > 0.5 ? C.crema : 'rgba(242,235,221,0.45)'})}>{n}</div>
      ))}
      <div style={abs(296, 46 + 4 + lerp(0, 70, x), {width: 6, height: 40, borderRadius: 3, background: C.ambar, opacity: prog(t, 19.6, 0.3)})} />
    </Card>
  );
};
// Imagen entera "con filtro": saturada, virada a turquesa/rosa y con viñeta. Va sobre el video, debajo de subtítulos y gráficos.
const ImagenFiltrada: React.FC<{f: number}> = ({f}) => (f <= 0.001 ? null : (
  <>
    <div style={{position: 'absolute', inset: 0, background: 'hsl(170,100%,45%)', mixBlendMode: 'saturation', opacity: 0.8 * f}} />
    <div style={{position: 'absolute', inset: 0, background: '#1FB89A', mixBlendMode: 'color', opacity: 0.3 * f}} />
    <div style={{position: 'absolute', inset: 0, mixBlendMode: 'overlay', opacity: f, background: 'linear-gradient(170deg, #12d6b0 0%, #7be07a 55%, #ffd23f 100%)'}} />
    <div style={{position: 'absolute', inset: 0, mixBlendMode: 'multiply', opacity: f, background: 'radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 45%, rgba(0,30,25,0.75) 100%)'}} />
  </>
));

// 5) Mejor vs distinto
const Distinto: React.FC<{t: number}> = ({t}) => (
  <Card sp={{in: 22.8, out: 26.75}} h={360}>
    <svg width={AN} height={250} style={{position: 'absolute', top: 10}}>
      <g transform="translate(200 130)" opacity={prog(t, 23.0, 0.4)}><Frasco color={REAL} s={0.95} /></g>
      <g transform="translate(520 130)" opacity={prog(t, 23.25, 0.4)}><Frasco color={FILTRADO} s={0.95} /></g>
    </svg>
    <div style={abs(0, 238, {width: 400, textAlign: 'center', ...etiqueta, ...ap(t, 23.0)})}>Real</div>
    <div style={abs(320, 238, {width: 400, textAlign: 'center', ...etiqueta, ...ap(t, 23.25)})}>Con filtro</div>
    <div style={abs(0, 290, {width: AN, textAlign: 'center', ...txt(46, 700)})}>
      <span style={{position: 'relative', opacity: 0.55 * prog(t, 23.9, 0.3)}}>
        Mejor
        <svg width="140" height="60" style={{position: 'absolute', left: -6, top: -4}}><Trazo t={t} at={24.4} dur={0.3} d="M4 32 L128 28" largo={125} ancho={6} /></svg>
      </span>
      <span style={{marginLeft: 26}}><Marcador t={t} at={25.15} size={46}>Distinto</Marcador></span>
    </div>
  </Card>
);

// 6) Lo que viste vs lo que llegó
const Telefono: React.FC<{t: number}> = ({t}) => (
  <div style={abs(70, 40, {width: 170, height: 300, borderRadius: 28, border: `5px solid ${C.crema}`, background: C.esp850, overflow: 'hidden', ...ap(t, 27.2)})}>
    <svg width="160" height="250" viewBox="-80 -120 160 250" style={{position: 'absolute', top: 20}}><Frasco color={FILTRADO} s={0.85} /></svg>
    <div style={abs(30, 252, {width: 100, height: 26, borderRadius: 13, background: C.ambar, opacity: prog(t, 27.6, 0.4)})} />
  </div>
);
const Paquete: React.FC<{t: number}> = ({t}) => {
  const abre = prog(t, 28.85, 0.5), sale = prog(t, 29.1, 0.5);
  return (
    <svg width="300" height="340" style={{position: 'absolute', left: 380, top: 10}} opacity={prog(t, 28.5, 0.35)}>
      <g transform={`translate(150 ${lerp(230, 140, sale)})`} opacity={sale}><Frasco color={REAL} s={0.8} /></g>
      <rect x="40" y="200" width="220" height="120" rx="8" fill={C.ambar700} />
      <g transform={`rotate(${-lerp(0, 120, abre)} 40 200)`}><rect x="40" y="186" width="110" height="16" rx="4" fill={C.ambar} /></g>
      <g transform={`rotate(${lerp(0, 120, abre)} 260 200)`}><rect x="150" y="186" width="110" height="16" rx="4" fill={C.ambar} /></g>
    </svg>
  );
};
const Viste: React.FC<{t: number}> = ({t}) => (
  <Card sp={{in: 27.1, out: 30.7}} h={400} top={1080}>
    <Telefono t={t} />
    <Paquete t={t} />
    <div style={abs(300, 150, {...txt(80, 700), ...ap(t, 29.6)})}>≠</div>
    <div style={abs(40, 352, {width: 230, textAlign: 'center', ...etiqueta, fontSize: 24, ...ap(t, 27.3)})}>Lo que viste</div>
    <div style={abs(420, 352, {width: 230, textAlign: 'center', ...etiqueta, fontSize: 24, ...ap(t, 29.0)})}>Lo que llegó</div>
  </Card>
);

// 7) Reclamos: mensajes que se apilan (pueden cruzar el corte de 32.27 para terminar de leerse)
const MENSAJES = ['El color no es el mismo', 'No es lo que compré', 'Quiero devolverlo'];
const Reclamos: React.FC = () => (
  <>
    {MENSAJES.map((m, i) => (
      <MotionBlur key={m} pose={(x) => poseOf({in: 31.1 + i * 0.4, out: 33.3, dx: 80, dy: 0, s0: 0.94, inDur: 0.45, outDur: 0.3}, x)}
        style={{left: 180 + (i % 2) * 60, top: 1120 + i * 112, width: 640, height: 92}}>
        <div style={{...TEMA.pastilla, position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', gap: 18, paddingLeft: 28}}>
          <div style={{width: 14, height: 14, borderRadius: 7, background: C.ambar}} />
          <div style={{...txt(36, 600), color: C.espresso, whiteSpace: 'nowrap'}}>{m}</div>
        </div>
      </MotionBlur>
    ))}
  </>
);

// 8) Tres reglas
const Num: React.FC<{t: number; at: number; n: number}> = ({t, at, n}) => {
  const p = prog(t, at + 0.1, 0.4);
  return (
    <div style={{width: 54, height: 54, borderRadius: 27, border: `3px solid ${C.crema}`, background: p > 0.5 ? C.crema : 'transparent',
      display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 700), color: p > 0.5 ? C.espresso : C.crema}}>{n}</div>
  );
};
const Regla: React.FC<{t: number; at: number; y: number; n: number; children: React.ReactNode}> = ({t, at, y, n, children}) => (
  <div style={abs(44, y, {display: 'flex', alignItems: 'center', gap: 24, ...ap(t, at)})}>
    <Num t={t} at={at} n={n} /><div style={txt(48)}>{children}</div>
  </div>
);
const Reglas: React.FC<{t: number}> = ({t}) => (
  <Card sp={{in: 33.7, out: 43.95}} h={380} top={1090}>
    <div style={abs(48, 34, etiqueta)}>Para que el color salga real</div>
    <Regla t={t} at={34.85} y={96} n={1}>
      <span style={{position: 'relative'}}>Filtros
        <svg width="190" height="60" style={{position: 'absolute', left: -8, top: -2}}><Trazo t={t} at={35.6} dur={0.3} d="M4 32 L176 28" largo={175} ancho={6} /></svg>
      </span>
      <span style={{marginLeft: 18}}><Marcador t={t} at={35.6} size={48}>cero</Marcador></span>
    </Regla>
    <Regla t={t} at={36.55} y={186} n={2}>Iluminalo bien</Regla>
    <Regla t={t} at={39.85} y={276} n={3}>Compará con la pantalla</Regla>
  </Card>
);
// Miniatura del video pasado ("cómo iluminar"), arriba a la derecha de la tarjeta
const Miniatura: React.FC = () => (
  <MotionBlur pose={(x) => ({...poseOf({in: 38.3, out: 40.95, dx: 60, dy: 0, s0: 0.9, inDur: 0.5}, x), r: 4})}
    style={{left: 740, top: 690, width: 200, height: 356}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 18, overflow: 'hidden', border: `4px solid ${C.crema}`, boxShadow: '0 12px 30px rgba(0,0,0,0.35)'}}>
      <img src={MINI} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    </div>
    <div style={abs(-40, -44, {width: 280, textAlign: 'center', whiteSpace: 'nowrap', ...etiqueta, fontSize: 22, color: C.crema})}>Video anterior</div>
  </MotionBlur>
);

// 9) Si no se ve igual: ajustar los colores (deslizadores)
const Desliz: React.FC<{t: number; y: number; nombre: string; de: number; a: number; at: number}> = ({t, y, nombre, de, a, at}) => {
  const p = prog(t, at, 0.8);
  return (
    <>
      <div style={abs(48, y, {...etiqueta, fontSize: 24})}>{nombre}</div>
      <div style={abs(250, y + 12, {width: 400, height: 6, borderRadius: 3, background: 'rgba(242,235,221,0.3)'})} />
      <div style={abs(250 + lerp(de, a, p) * 400 - 14, y, {width: 28, height: 28, borderRadius: 14, background: C.crema})} />
    </>
  );
};
const Ajustar: React.FC<{t: number}> = ({t}) => {
  const p = prog(t, 46.0, 0.8);
  return (
    <Card sp={{in: 44.15, out: 46.95}} h={340}>
      <svg width={AN} height={190} style={{position: 'absolute', top: 6}}>
        <g opacity={prog(t, 44.3, 0.4)}>
          <rect x="150" y="30" width="190" height="130" rx="10" fill={C.esp850} stroke={C.crema} strokeWidth="5" />
          <g transform="translate(245 100)"><Frasco color={mezcla(FILTRADO, REAL, p)} s={0.5} /></g>
          <rect x="230" y="160" width="30" height="16" fill={C.crema} />
        </g>
        <g transform="translate(470 100)" opacity={prog(t, 44.5, 0.4)}><Frasco color={REAL} s={0.72} /></g>
        <text x="390" y="112" fill={C.crema} style={{fontFamily: 'Archivo', fontWeight: 700, fontSize: 56}} textAnchor="middle" opacity={prog(t, 44.6, 0.3)}>{p > 0.7 ? '=' : '≠'}</text>
      </svg>
      <Desliz t={t} y={210} nombre="Tono" de={0.75} a={0.5} at={46.0} />
      <Desliz t={t} y={270} nombre="Saturación" de={0.85} a={0.55} at={46.15} />
    </Card>
  );
};

// 10) Cierre: mandale este video
const Mandale: React.FC<{t: number}> = ({t}) => (
  <MotionBlur pose={(x) => poseOf({in: 50.6, out: 99, dy: 40, s0: 0.94, inDur: 0.5}, x)} style={{left: 540 - 290, top: 1200, width: 580, height: 110}}>
    <div style={{...TEMA.pastilla, position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22}}>
      <svg width="44" height="44" viewBox="0 0 24 24" style={{transform: `translate(${prog(t, 50.9, 0.5) * 4}px, ${-prog(t, 50.9, 0.5) * 4}px)`}}>
        <path d="M3 11.5 L21 3 L14 21 L11 13 Z" fill={C.ambar} stroke={C.espresso} strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      <div style={{fontFamily: 'Archivo', fontWeight: 700, fontSize: 44, color: C.espresso}}>Mandale este video</div>
    </div>
  </MotionBlur>
);

export const Detras: React.FC = () => {
  const t = useT();
  // la imagen entera entra al filtro con "ponerle un filtro" y vuelve limpia de golpe en el corte de 22.72
  const f = t < 22.72 ? prog(t, 21.6, 0.3) : 0;
  return <ImagenFiltrada f={f} />;
};

export const Delante: React.FC = () => {
  const t = useT();
  return (
    <>
      <Gancho t={t} />
      <Presentacion at={5.1} fin={9.9} />
      <Esencial t={t} />
      <Buscando t={t} />
      <PonerFiltro t={t} />
      <Distinto t={t} />
      <Viste t={t} />
      <Reclamos />
      <Reglas t={t} />
      <Miniatura />
      <Ajustar t={t} />
      <Mandale t={t} />
    </>
  );
};
