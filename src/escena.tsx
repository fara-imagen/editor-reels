// Gráficos PROPIOS de este reel. Snail · "¿Tienen un producto propio?" (BRUSHÖO, el cubre cepillo con forma de chanchito).
// Hilo: el chanchito es el protagonista. Nace, trabaja, se encarece y termina con el sello de INVIABLE.
import React, {useId} from 'react';
import {useT, Anim, Palabras, Trazo, prog, lerp, clamp, EMOVE, EIO} from './kit';
import {TEMA} from './tema';
import {Etiqueta, Enfasis, Cierre} from '../sistemas/snail/piezas';
import {SNAIL} from '../sistemas/snail/tema';

const CAJA: React.CSSProperties = {left: 110, top: 1110, width: 860};
const ENTRA = {dy: 70, s0: 0.96, oy: -30, outDur: 0.4};
const mono = (tam: number, color: string = SNAIL.bruma): React.CSSProperties => ({
  fontFamily: SNAIL.mono, fontWeight: 500, fontSize: tam, letterSpacing: '0.12em', textTransform: 'uppercase', color});
const T = (texto: string, x: number, y: number, tam: number, color: string, extra: React.SVGProps<SVGTextElement> = {}) => (
  <text x={x} y={y} fontSize={tam} fill={color} fontFamily={SNAIL.mono} fontWeight={500} letterSpacing={tam * 0.1} {...extra}>{texto}</text>
);

// ───────────── Chanchito (dibujado del producto real), viewBox 200 × 260 ─────────────
const AMARILLO = ['#FFE04A', '#F7C800', '#C99A00'], ROSA = ['#FF86C2', '#F0479B', '#B42670'];
const CUERPO = 'M100 14 C150 14 167 52 172 104 C179 176 174 238 100 238 C26 238 21 176 28 104 C33 52 50 14 100 14 Z';
type ChP = {rosa?: number; abre?: number; triste?: boolean; dentro?: React.ReactNode};
// abre 0→1: la tapa gira sobre la bisagra izquierda, como el real. `dentro` se dibuja entre el fondo y la tapa.
const ChanchoG: React.FC<ChP> = ({rosa = 0, abre = 0, triste, dentro}) => {
  const id = 'ch' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const sx = Math.cos(abre * Math.PI * 0.72);
  const capa = (c: string[], o: number, k: string) => (
    <g opacity={o}>
      <defs><linearGradient id={id + k} x1="0" y1="0" x2="1" y2="0.6"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient></defs>
      <circle cx={56} cy={34} r={15} fill={c[1]} /><circle cx={144} cy={34} r={15} fill={c[1]} />
      <ellipse cx={24} cy={164} rx={16} ry={12} fill={c[1]} /><ellipse cx={176} cy={164} rx={16} ry={12} fill={c[1]} />
      <circle cx={68} cy={236} r={14} fill={c[1]} /><circle cx={132} cy={236} r={14} fill={c[1]} />
      <path d={CUERPO} fill={`url(#${id + k})`} />
      {sx > 0 ? <>
        <ellipse cx={74} cy={62} rx={20} ry={28} fill="#fff" opacity={0.22} transform="rotate(20 74 62)" />
        {triste ? <g stroke={SNAIL.petroleo} strokeWidth={5} strokeLinecap="round">
          <path d="M60 84 l14 14 M74 84 l-14 14 M126 84 l14 14 M140 84 l-14 14" />
        </g> : <><circle cx={67} cy={92} r={6} fill={SNAIL.petroleo} /><circle cx={133} cy={92} r={6} fill={SNAIL.petroleo} /></>}
        <ellipse cx={100} cy={122} rx={29} ry={20} fill={c[2]} opacity={0.55} transform="translate(0 5)" />
        <ellipse cx={100} cy={120} rx={29} ry={20} fill={c[0]} />
        <ellipse cx={90} cy={120} rx={5} ry={7} fill={c[2]} /><ellipse cx={110} cy={120} rx={5} ry={7} fill={c[2]} />
        <path d={triste ? 'M86 158 Q100 146 114 158' : 'M86 152 Q100 162 114 152'} fill="none" stroke={c[2]} strokeWidth={5} strokeLinecap="round" />
      </> : <path d={CUERPO} fill={c[2]} opacity={0.55} transform="translate(12 14) scale(0.88)" />}
    </g>
  );
  return (
    <g>
      {abre > 0.01 && <>
        <path d={CUERPO} fill={AMARILLO[1]} />
        <path d={CUERPO} fill={AMARILLO[2]} transform="translate(12 14) scale(0.88)" />
      </>}
      {dentro}
      <g transform={`translate(28 0) scale(${Math.abs(sx) < 0.03 ? 0.03 : sx} 1) translate(-28 0)`}>
        {rosa < 1 && capa(AMARILLO, 1, 'a')}
        {rosa > 0 && capa(ROSA, rosa, 'r')}
      </g>
    </g>
  );
};
const Chancho: React.FC<ChP & {w: number; style?: React.CSSProperties}> = ({w, style, ...p}) => (
  <svg width={w} height={w * 1.3} viewBox="0 0 200 260" style={{overflow: 'visible', flex: 'none', ...style}}><ChanchoG {...p} /></svg>
);
// Cepillo de frente, cabeza arriba. Origen: centro de la cabeza.
const Cepillo: React.FC<{largo?: number}> = ({largo = 300}) => (
  <g>
    <rect x={-9} y={30} width={18} height={largo} rx={9} fill={SNAIL.brillo} />
    <rect x={-22} y={-52} width={44} height={96} rx={18} fill={SNAIL.brillo} />
    {[-12, 0, 12].map((x) => [-34, -16, 2, 20].map((y) => <rect key={`${x}${y}`} x={x - 5} y={y - 7} width={10} height={14} rx={3} fill={SNAIL.caracol} />))}
  </g>
);
const Sello: React.FC<{t: number; at: number; tam: number; giro?: number; children: React.ReactNode; style?: React.CSSProperties}> =
  ({t, at, tam, giro = -8, children, style}) => {
    const p = EIO(clamp((t - at + 0.18) / 0.28));
    return (
      <div style={{position: 'absolute', padding: `${tam * 0.22}px ${tam * 0.5}px`, border: `${Math.max(5, tam * 0.08)}px solid ${SNAIL.caracol}`,
        borderRadius: 14, background: SNAIL.marino, color: SNAIL.caracol, fontWeight: 800, fontSize: tam, lineHeight: 1, letterSpacing: '0.02em',
        whiteSpace: 'nowrap', opacity: clamp(p * 1.6), transform: `rotate(${giro}deg) scale(${lerp(2.1, 1, p)})`,
        boxShadow: '0 20px 40px rgba(2,31,45,0.5)', ...style}}>{children}</div>
    );
  };

// ───────────── 1. Intro: la pregunta y el sello ─────────────
const Intro: React.FC<{t: number}> = ({t}) => (
  <Anim sp={{in: 0.05, out: 4.2, inDur: 0.5, ...ENTRA}} style={CAJA}>
    <div style={{background: SNAIL.caracol, borderRadius: 22, padding: '38px 46px 46px', boxShadow: '0 30px 70px rgba(2,31,45,0.45)', position: 'relative'}}>
      <Etiqueta t={t} at={0.15} texto="Nos preguntaron" color={SNAIL.oleaje} />
      <div style={{marginTop: 20, fontWeight: 800, fontSize: 88, lineHeight: 1.04, letterSpacing: '-0.02em', color: SNAIL.petroleo}}>
        <Palabras t={t} at={0.2} texto="¿Tienen un" cada={0.12} /><br /><Palabras t={t} at={0.6} texto="producto propio?" cada={0.16} />
      </div>
      <Sello t={t} at={3.1} tam={104} giro={9} style={{right: 26, top: -44}}>SÍ</Sello>
    </div>
  </Anim>
);

// ───────────── 2. Ficha del producto: 2006 ─────────────
const Ficha: React.FC<{t: number}> = ({t}) => {
  const anio = Math.round(lerp(2026, 2006, prog(t, 4.85, 1.0)));
  const p = prog(t, 6.9, 0.45), rosa = prog(t, 10.4, 0.35);
  return (
    <Anim sp={{in: 4.65, out: 11.25, ...ENTRA}} style={CAJA}>
      <div style={{...TEMA.tarjeta, height: 390, position: 'relative', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 310, background: 'rgba(86,148,170,0.16)'}} />
        <svg width={220} height={286} viewBox="0 0 200 260" style={{position: 'absolute', left: 45, top: 52, overflow: 'visible', opacity: 1 - p}}>
          <path d={CUERPO} fill="none" stroke={SNAIL.bruma} strokeWidth={4} strokeDasharray="12 12" strokeDashoffset={-t * 30} />
        </svg>
        <Chancho w={220} rosa={rosa} style={{position: 'absolute', left: 45, top: 52, opacity: clamp(p * 2),
          transform: `scale(${lerp(0.6, 1, p)}) rotate(${Math.sin(prog(t, 10.35, 0.6) * Math.PI) * -9}deg)`}} />
        <div style={{position: 'absolute', left: 354, top: 40}}>
          <Etiqueta t={t} at={4.8} texto="Año" color={SNAIL.bruma} />
          <div style={{fontWeight: 800, fontSize: 150, lineHeight: 1.05, letterSpacing: '-0.03em', fontVariantNumeric: 'tabular-nums', color: SNAIL.caracol}}>{anio}</div>
          <div style={{marginTop: 14, fontWeight: 700, fontSize: 62, lineHeight: 1, color: SNAIL.caracol}}><Palabras t={t} at={7.5} texto="BRUSHÖO" /></div>
          <div style={{...mono(23), marginTop: 18, opacity: prog(t, 8.3, 0.4)}}>Cubre cepillo de dientes</div>
        </div>
      </div>
    </Anim>
  );
};

// ───────────── 3. Para qué sirve ─────────────
const ParaQue: React.FC<{t: number}> = ({t}) => {
  const abre = prog(t, 14.3, 0.6) * (1 - prog(t, 16.85, 0.4));
  const y = lerp(420, 130, EMOVE(clamp((t - 15.65) / 0.95)));
  const tic = (at: number, txt: string) => {
    const p = prog(t, at, 0.35);
    return (
      <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 18, opacity: lerp(0.28, 1, p)}}>
        <svg width={54} height={54}>
          <circle cx={27} cy={27} r={24} fill={p > 0.3 ? SNAIL.marino : 'none'} stroke={SNAIL.bruma} strokeWidth={3} />
          <Trazo t={t} at={at + 0.08} dur={0.3} d="M15 28 L24 37 L40 18" largo={40} color={SNAIL.caracol} ancho={6} />
        </svg>
        <span style={{fontWeight: 700, fontSize: 52, color: SNAIL.caracol}}>{txt}</span>
      </div>
    );
  };
  return (
    <Anim sp={{in: 12.95, out: 21.3, ...ENTRA}} style={CAJA}>
      <div style={{...TEMA.tarjeta, height: 390, position: 'relative', overflow: 'hidden'}}>
        <svg width={400} height={390} viewBox="-120 -20 400 390" style={{position: 'absolute', left: 0, top: 0}}>
          <ChanchoG abre={abre} dentro={<g transform={`translate(100 ${y})`}><Cepillo largo={360} /></g>} />
        </svg>
        <div style={{position: 'absolute', left: 430, top: 44}}>
          <Etiqueta t={t} at={13.1} texto="Para qué sirve" color={SNAIL.bruma} />
          <div style={{marginTop: 30}}>{tic(18.65, 'Sin olor')}{tic(19.55, 'Sin hongos')}{tic(20.8 - 0.3, 'Atóxico')}</div>
        </div>
      </div>
    </Anim>
  );
};

// ───────────── 4. Dónde va: cajón, cartera, mochila. El chanchito salta de uno a otro ─────────────
const DondeVa: React.FC<{t: number}> = ({t}) => {
  const c = [140, 430, 720];
  const s1 = EMOVE(clamp((t - 23.65) / 0.5)), s2 = EMOVE(clamp((t - 25.05) / 0.5)), e = prog(t, 22.0, 0.45);
  const x = lerp(lerp(c[0], c[1], s1), c[2], s2);
  const salto = Math.sin(s1 * Math.PI) * 60 + Math.sin(s2 * Math.PI) * 60;
  const on = [prog(t, 22.1, 0.3), prog(t, 23.6, 0.25), prog(t, 25.0, 0.25)];
  const L = {fill: SNAIL.marino, stroke: SNAIL.caracol, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  return (
    <Anim sp={{in: 21.65, out: 28.0, ...ENTRA}} style={CAJA}>
      <div style={{...TEMA.tarjeta, height: 390, position: 'relative', overflow: 'hidden'}}>
        <svg width={860} height={390}>
          {/* fondos: lo que queda detrás del chanchito */}
          <g opacity={lerp(0.35, 1, on[0])}><rect x={50} y={196} width={180} height={30} {...L} fill={SNAIL.abismo} /></g>
          <g opacity={lerp(0.35, 1, on[1])}><path d="M380 210 C380 60 480 60 480 210" {...L} fill="none" strokeWidth={9} /></g>
          <g opacity={lerp(0.35, 1, on[2])}><path d="M696 120 C696 84 744 84 744 120" {...L} fill="none" strokeWidth={9} /><path d="M640 220 C640 110 800 110 800 220 Z" {...L} fill={SNAIL.abismo} /></g>
          <g transform={`translate(${x - 55} ${lerp(260, 92, e) - salto}) scale(0.55)`} opacity={clamp(e * 2)}><ChanchoG /></g>
          {/* frentes */}
          <g opacity={lerp(0.35, 1, on[0])}><rect x={36} y={216} width={208} height={92} rx={8} {...L} /><rect x={112} y={252} width={56} height={16} rx={8} fill={SNAIL.caracol} /></g>
          <g opacity={lerp(0.35, 1, on[1])}><path d="M340 200 L520 200 L536 308 L324 308 Z" {...L} /><circle cx={430} cy={226} r={11} fill={SNAIL.caracol} /></g>
          <g opacity={lerp(0.35, 1, on[2])}><path d="M632 200 L808 200 L808 290 Q808 308 790 308 L650 308 Q632 308 632 290 Z" {...L} /><rect x={668} y={238} width={104} height={50} rx={10} fill="none" stroke={SNAIL.caracol} strokeWidth={5} /></g>
          {['CAJÓN', 'CARTERA', 'MOCHILA'].map((n, i) => <g key={n} opacity={lerp(0.35, 1, on[i])}>{T(n, c[i], 356, 26, SNAIL.caracol, {textAnchor: 'middle'})}</g>)}
        </svg>
      </div>
    </Anim>
  );
};

// ───────────── 5. Línea de caja ─────────────
const Caja: React.FC<{t: number}> = ({t}) => {
  const v = EMOVE(clamp((t - 40.2) / 2.0)), av = lerp(0, 330, v), bip = clamp((t - 42.3) / 0.12) * (1 - clamp((t - 42.75) / 0.35));
  const sig = EMOVE(clamp((t - 43.0) / 0.9)) * 122, pasado = prog(t, 42.35, 0.3);
  const cx = 60 + av + sig;
  return (
    <Anim sp={{in: 39.95, out: 44.75, ...ENTRA}} style={CAJA}>
      <div style={{...TEMA.tarjeta, height: 390, position: 'relative', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 44, top: 34}}><Etiqueta t={t} at={40.1} texto="Farmacia · línea de caja" color={SNAIL.bruma} /></div>
        <svg width={860} height={390} style={{position: 'absolute', left: 0, top: 0}}>
          {/* cinta */}
          <rect x={0} y={300} width={640} height={34} fill={SNAIL.oleaje} />
          {Array.from({length: 14}, (_, k) => <rect key={k} x={((k * 60 + av + sig) % 840) - 60} y={300} width={8} height={34} fill={SNAIL.petroleo} opacity={0.6} />)}
          <rect x={0} y={334} width={860} height={56} fill={SNAIL.marino} />
          {/* lo que siempre hay en la caja */}
          <g transform={`translate(${190 + av + sig} 0)`}><rect x={0} y={222} width={62} height={78} rx={6} fill={SNAIL.bruma} /><rect x={10} y={242} width={42} height={12} rx={3} fill={SNAIL.oleaje} /></g>
          <g transform={`translate(${-60 + av * 0.75 + sig} 0)`}><rect x={0} y={250} width={90} height={50} rx={8} fill={SNAIL.brillo} /><rect x={12} y={268} width={50} height={10} rx={3} fill={SNAIL.caracol} /></g>
          <g transform={`translate(${cx} ${150 - Math.sin(clamp((t - 42.3) / 0.45) * Math.PI) * 26}) scale(0.58)`}><ChanchoG /></g>
          {/* escáner y caja */}
          <path d="M448 110 L395 300 L501 300 Z" fill={SNAIL.caracol} opacity={0.5 * bip} />
          <rect x={410} y={88} width={76} height={26} rx={8} fill={SNAIL.caracol} />
          <rect x={640} y={150} width={220} height={240} fill={SNAIL.petroleo} stroke={SNAIL.bruma} strokeWidth={4} />
          <rect x={662} y={172} width={176} height={92} rx={8} fill={pasado > 0.5 ? SNAIL.caracol : SNAIL.abismo} />
          {T(pasado > 0.5 ? '¡BIP!' : '. . .', 750, 232, 40, pasado > 0.5 ? SNAIL.petroleo : SNAIL.bruma, {textAnchor: 'middle'})}
          {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={672 + (k % 3) * 56} y={284 + Math.floor(k / 3) * 40} width={42} height={28} rx={5} fill={SNAIL.oleaje} />)}
        </svg>
      </div>
    </Anim>
  );
};

// ───────────── 6. Impuestos: la etiqueta de precio crece detrás de Nico hasta irse de la escala ─────────────
const CAPAS: [number, string, string][] = [
  [48.8, 'IVA', SNAIL.oleaje], [49.4, 'Ingresos brutos', SNAIL.azul], [50.4, 'Imp. al cheque', SNAIL.oleaje],
  [51.1, 'Tasas', SNAIL.azul], [51.9, 'Ganancias', SNAIL.oleaje],
];
const Impuestos: React.FC<{t: number}> = ({t}) => {
  const H = 104, base = 900, ent = prog(t, 47.6, 0.6), fuera = EIO(clamp((t - 53.75) / 0.9));
  const alto = CAPAS.reduce((a, [at]) => a + H * prog(t, at, 0.35), 210);
  const temblor = Math.sin(t * 38) * 5 * prog(t, 52.9, 0.4) * (1 - fuera);
  const top = base - alto;
  let y = base - 210;
  return (
    <svg width={1080} height={1322} style={{position: 'absolute', left: 0, top: 0, overflow: 'hidden', opacity: 1 - prog(t, 54.95, 0.4)}}>
      {/* el alto llega hasta el borde de la mesa: la etiqueta sale de atrás de la mesa */}
      {/* la escala: queda quieta y la etiqueta la pasa de largo */}
      <g opacity={ent}>
        <rect x={948} y={330} width={92} height={570} rx={12} fill={SNAIL.abismo} opacity={0.92} />
        {Array.from({length: 11}, (_, k) => <rect key={k} x={960} y={384 + k * 48} width={k % 5 ? 28 : 50} height={5} fill={SNAIL.caracol} />)}
        {T('MÁX', 994, 368, 27, SNAIL.caracol, {textAnchor: 'middle'})}
        <polygon points={`924,${Math.max(300, top + 60)} 956,${Math.max(300, top + 60) - 18} 956,${Math.max(300, top + 60) + 18}`} fill={SNAIL.caracol} />
      </g>
      <g transform={`translate(${temblor} ${(1 - ent) * 500 - fuera * 1250})`} opacity={clamp(ent * 2)}>
        <path d={`M40 ${y} L920 ${y} L920 ${base + 900} L40 ${base + 900} Z`} fill={SNAIL.petroleo} />
        {CAPAS.map(([at, n, col]) => {
          const p = prog(t, at, 0.35); y -= H * p;
          return p > 0 ? (
            <g key={n} opacity={clamp(p * 1.5)}>
              <rect x={40} y={y} width={880} height={H * p} fill={col} />
              <rect x={40} y={y} width={880} height={3} fill={SNAIL.caracol} opacity={0.35} />
              <text x={66} y={y + 66 * p} fontSize={42} fontWeight={700} fill={SNAIL.caracol} fontFamily={TEMA.fuente}>{n}</text>
              <text x={892} y={y + 68 * p} textAnchor="end" fontSize={50} fontWeight={800} fill={SNAIL.caracol} fontFamily={TEMA.fuente}>+$</text>
            </g>
          ) : null;
        })}
        {/* punta de la etiqueta */}
        <path d={`M40 ${y + 1} L40 ${y - 60} L100 ${y - 120} L860 ${y - 120} L920 ${y - 60} L920 ${y + 1} Z`} fill={SNAIL.caracol} />
        <circle cx={130} cy={y - 60} r={24} fill={SNAIL.petroleo} />
        <text x={890} y={y - 24} textAnchor="end" fontSize={58} fontWeight={800} fill={SNAIL.petroleo} fontFamily={TEMA.fuente}>PRECIO</text>
        <g transform={`translate(70 ${base - 196}) scale(0.5)`}><ChanchoG /></g>
      </g>
    </svg>
  );
};

// ───────────── 7. Balanza: un chanchito = 13 cepillos ─────────────
const Balanza: React.FC<{t: number}> = ({t}) => {
  const n = Math.min(13, Math.max(0, Math.floor((t - 62.3) / 0.095) + 1)) * (t >= 62.3 ? 1 : 0);
  const baja = prog(t, 61.0, 0.5), peso = EMOVE(clamp((t - 62.4) / 1.3));
  const a = -13 * baja * (1 - peso) + Math.sin(Math.max(0, t - 63.6) * 9) * 1.6 * Math.exp(-Math.max(0, t - 63.6) * 3) * (t > 63.6 ? 1 : 0);
  const r = (a * Math.PI) / 180, R = 210, cx = 300, cy = 96;
  const A = [cx - R * Math.cos(r), cy - R * Math.sin(r)], B = [cx + R * Math.cos(r), cy + R * Math.sin(r)];
  const plato = ([x, y]: number[], hijo: React.ReactNode) => (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0 L-84 170 M0 0 L84 170" stroke={SNAIL.bruma} strokeWidth={3} />
      {hijo}
      <path d="M-96 170 L96 170 Q80 202 0 202 Q-80 202 -96 170 Z" fill={SNAIL.brillo} />
    </g>
  );
  return (
    <Anim sp={{in: 60.35, out: 64.95, ...ENTRA}} style={CAJA}>
      <div style={{...TEMA.tarjeta, height: 390, position: 'relative', overflow: 'hidden'}}>
        <svg width={600} height={390} style={{position: 'absolute', left: 0, top: 0}}>
          <rect x={cx - 7} y={cy} width={14} height={260} fill={SNAIL.bruma} /><rect x={cx - 70} y={350} width={140} height={14} rx={7} fill={SNAIL.bruma} />
          {plato(A, <g transform="translate(-48 48) scale(0.48)"><ChanchoG /></g>)}
          {plato(B, Array.from({length: n}, (_, k) => {
            const p = prog(t, 62.3 + k * 0.095, 0.2);
            return <g key={k} transform={`translate(${-66 + k * 11} ${lerp(-10, 92, p)}) scale(0.42)`} opacity={clamp(p * 2)}><Cepillo largo={150} /></g>;
          }))}
          <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={SNAIL.caracol} strokeWidth={12} strokeLinecap="round" /><circle cx={cx} cy={cy} r={16} fill={SNAIL.caracol} />
        </svg>
        <div style={{position: 'absolute', left: 634, top: 74, width: 210}}>
          <Etiqueta t={t} at={60.5} texto="Precio" color={SNAIL.bruma} />
          <div style={{marginTop: 24, fontWeight: 800, fontSize: 150, lineHeight: 0.95, letterSpacing: '-0.04em', fontVariantNumeric: 'tabular-nums',
            color: SNAIL.caracol, opacity: prog(t, 62.25, 0.2)}}>{n}</div>
          <div style={{fontWeight: 700, fontSize: 44, color: SNAIL.caracol, opacity: prog(t, 62.9, 0.3)}}>cepillos</div>
        </div>
      </div>
    </Anim>
  );
};

// ───────────── 8. Visión integral: el círculo que se completa ─────────────
const Vision: React.FC<{t: number}> = ({t}) => {
  const C = 2 * Math.PI * 128, items: [number, string, string][] = [
    [76.3, 'Diseño', SNAIL.brillo], [83.38, 'Distribución', SNAIL.oleaje], [84.34, 'Comercialización', SNAIL.bruma]];
  const cierra = prog(t, 88.5, 0.7), hueco = lerp(16, 0, cierra);
  return (
    <Anim sp={{in: 74.1, out: 90.05, ...ENTRA}} style={CAJA}>
      <div style={{...TEMA.tarjeta, height: 390, position: 'relative', overflow: 'hidden'}}>
        <svg width={360} height={390} style={{position: 'absolute', left: 14, top: 0}}>
          <g transform={`rotate(${-90 + 120 * cierra} 180 195)`}>
            <circle cx={180} cy={195} r={128} fill="none" stroke={SNAIL.bruma} strokeOpacity={0.35} strokeWidth={4} strokeDasharray="10 12" strokeDashoffset={-t * 14} />
            {items.map(([at, n, col], i) => {
              const l = Math.max(0, (C / 3 - hueco) * prog(t, at, 0.7));
              return <circle key={n} cx={180} cy={195} r={128} fill="none" stroke={col} strokeWidth={34} strokeDasharray={`${l} ${C}`}
                strokeDashoffset={-(C / 3) * i - hueco / 2} opacity={t >= at ? 1 : 0} />;
            })}
          </g>
          <g transform={`translate(${180 - 58 * (1 + 0.14 * cierra)} ${195 - 75 * (1 + 0.14 * cierra)}) scale(${0.58 * (1 + 0.14 * cierra)})`}
            opacity={lerp(0.3, 1, clamp((prog(t, 76.3, 0.5) + prog(t, 83.38, 0.5) + prog(t, 84.34, 0.5)) / 3))}><ChanchoG /></g>
        </svg>
        <div style={{position: 'absolute', left: 388, top: 44}}>
          <div style={{position: 'relative', height: 34}}>
            <div style={{position: 'absolute', whiteSpace: 'nowrap', opacity: 1 - prog(t, 86.8, 0.3)}}><Etiqueta t={t} at={74.3} texto="Hacer un producto" color={SNAIL.bruma} /></div>
            <div style={{position: 'absolute', whiteSpace: 'nowrap'}}>{t > 86.9 && <Etiqueta t={t} at={87.0} texto="Visión integral" color={SNAIL.caracol} />}</div>
          </div>
          {items.map(([at, n, col], i) => {
            const a2 = i === 0 ? 74.4 : at, p = prog(t, a2, 0.45);
            return (
              <div key={n} style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: i ? 24 : 34, opacity: p, transform: `translateX(${(1 - p) * 40}px)`}}>
                <span style={{width: 26, height: 26, borderRadius: 7, background: col, flex: 'none'}} />
                <span style={{fontWeight: 700, fontSize: 44, lineHeight: 1.25, color: SNAIL.caracol}}>{n}</span>
              </div>
            );
          })}
        </div>
      </div>
    </Anim>
  );
};

// ───────────── 9. El curso más caro ─────────────
const Diploma: React.FC<{t: number}> = ({t}) => (
  <Anim sp={{in: 90.7, out: 95.35, ...ENTRA}} style={CAJA}>
    <div style={{background: SNAIL.caracol, borderRadius: 22, padding: 18, boxShadow: '0 30px 70px rgba(2,31,45,0.45)', position: 'relative'}}>
      <div style={{border: `4px double ${SNAIL.oleaje}`, borderRadius: 12, padding: '28px 34px 32px', textAlign: 'center'}}>
        <div style={{...mono(24, SNAIL.oleaje), opacity: prog(t, 90.9, 0.4)}}>Diploma · El curso más caro</div>
        <div style={{marginTop: 18, fontWeight: 800, fontSize: 66, lineHeight: 1.08, letterSpacing: '-0.02em', color: SNAIL.petroleo}}>
          <Palabras t={t} at={91.7} texto="Hacerlo" /><br /><Palabras t={t} at={92.7} texto="y no venderlo" cada={0.14} />
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 34, height: 56}}>
          <div style={{...mono(22, SNAIL.petroleo), borderTop: `2px solid ${SNAIL.bruma}`, paddingTop: 10, opacity: prog(t, 93.1, 0.4)}}>Egresados: Snail</div>
        </div>
      </div>
      <Sello t={t} at={93.7} tam={40} giro={-6} style={{right: 44, bottom: 42}}>Arancel: carísimo</Sello>
    </div>
  </Anim>
);

// ───────────── 10. El pajarito que espera el derrame ─────────────
const Pajarito: React.FC<{t: number}> = ({t}) => {
  const golpe = 109.95, cae = clamp((t - 109.45) / 0.5), y = lerp(86, 168, cae * cae), reb = clamp((t - golpe) / 0.6);
  const pegado = t >= golpe;
  const pia = pegado ? 0 : 0.55 + 0.45 * Math.sin((t - 105.4) * 11);
  const sac = pegado ? Math.sin((t - golpe) * 30) * 7 * Math.exp(-(t - golpe) * 5) : Math.sin((t - 105.4) * 5.5) * 3;
  const caño = prog(t, 108.3, 0.45);
  return (
    <Anim sp={{in: 105.35, out: 111.0, ...ENTRA}} style={{...CAJA, top: 1090}}>
      <div style={{...TEMA.tarjeta, height: 410, position: 'relative', overflow: 'hidden'}}>
        <svg width={860} height={410}>
          {/* caño del derrame */}
          <g transform={`translate(0 ${(1 - caño) * -130})`}>
            <rect x={-10} y={26} width={452} height={44} fill={SNAIL.oleaje} /><path d="M400 26 L450 26 Q480 26 480 56 L480 84 L392 84 L392 70 Z" fill={SNAIL.oleaje} />
            <rect x={380} y={80} width={112} height={16} rx={6} fill={SNAIL.brillo} />
            {T('DERRAME IMPOSITIVO', 26, 57, 25, SNAIL.caracol)}
          </g>
          {/* pichón */}
          <g transform={`translate(436 ${262 + (pegado ? 10 * Math.exp(-(t - golpe) * 4) : 0)}) rotate(${sac})`}>
            <ellipse cx={0} cy={50} rx={78} ry={70} fill={SNAIL.brillo} />
            <circle cx={0} cy={-22} r={52} fill={SNAIL.brillo} />
            <path d="M-6 -72 Q-18 -96 -30 -94 M2 -73 Q4 -98 18 -100" stroke={SNAIL.brillo} strokeWidth={8} fill="none" strokeLinecap="round" />
            {pegado ? <path d="M-34 -34 l16 16 M-18 -34 l-16 16 M18 -34 l16 16 M34 -34 l-16 16" stroke={SNAIL.abismo} strokeWidth={6} strokeLinecap="round" />
              : <><circle cx={-27} cy={-28} r={8} fill={SNAIL.abismo} /><circle cx={27} cy={-28} r={8} fill={SNAIL.abismo} /></>}
            <polygon points={`-26,-8 26,-8 0,${-18 - 26 * pia}`} fill={AMARILLO[0]} />
            <polygon points={`-26,-8 26,-8 0,${8 + 18 * pia}`} fill={AMARILLO[1]} />
            {pia > 0.15 && <ellipse cx={0} cy={-8} rx={15} ry={9 * pia} fill={ROSA[2]} />}
          </g>
          {/* nido */}
          <path d="M296 306 Q436 344 576 306 Q566 400 436 400 Q306 400 296 306 Z" fill="#7A5B3C" />
          {Array.from({length: 11}, (_, k) => <path key={k} d={`M${300 + k * 24} ${318 + (k % 3) * 14} q34 ${k % 2 ? 26 : -8} 62 ${k % 2 ? 6 : 22}`} stroke={k % 2 ? '#A17E57' : '#5B4229'} strokeWidth={6} fill="none" strokeLinecap="round" />)}
          {/* la única moneda */}
          {t > 109.4 && <g transform={`translate(${436 + reb * 150} ${pegado ? 168 - Math.sin(reb * Math.PI * 0.8) * 70 + reb * 130 : y}) rotate(${reb * 300})`}>
            <circle r={24} fill={AMARILLO[1]} stroke={AMARILLO[2]} strokeWidth={5} /><text y={11} textAnchor="middle" fontSize={32} fontWeight={800} fill={AMARILLO[2]}>$</text></g>}
          <g opacity={1 - prog(t, 108.2, 0.3)}>{T('PÍO', 590, 190, 30, SNAIL.bruma, {opacity: clamp(Math.sin((t - 105.4) * 5.5) * 3)})}{T('PÍO', 236, 160, 30, SNAIL.bruma, {opacity: clamp(-Math.sin((t - 105.4) * 5.5) * 3)})}</g>
        </svg>
      </div>
    </Anim>
  );
};

// ───────────── 11. Inviable + cierre ─────────────
const Inviable: React.FC<{t: number}> = ({t}) => (
  <Anim sp={{in: 111.2, out: 113.45, ...ENTRA, outDur: 0.35}} style={CAJA}>
    <div style={{...TEMA.tarjeta, height: 390, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Chancho w={250} triste={t >= 112.3} style={{transform: `scale(${1 - 0.06 * Math.sin(clamp((t - 112.28) / 0.3) * Math.PI)}, ${1 - 0.14 * Math.sin(clamp((t - 112.28) / 0.3) * Math.PI)})`}} />
      <Sello t={t} at={112.3} tam={112} style={{left: 118, top: 212}}>INVIABLE</Sello>
    </div>
  </Anim>
);
const Final: React.FC<{t: number}> = ({t}) => {
  const p = prog(t, 113.0, 0.6);
  return p > 0 ? <div style={{position: 'absolute', inset: 0, opacity: p, background: `radial-gradient(70% 45% at 50% 42%, ${SNAIL.azul}, ${SNAIL.abismo})`}} /> : null;
};

export const Detras: React.FC = () => {
  const t = useT();
  return t >= 47.5 && t < 55.4 ? <Impuestos t={t} /> : null;
};

export const Delante: React.FC = () => {
  const t = useT();
  return (
    <>
      <Intro t={t} />
      <Ficha t={t} />
      <ParaQue t={t} />
      <DondeVa t={t} />
      <Caja t={t} />
      <Balanza t={t} />
      <Vision t={t} />
      <Diploma t={t} />
      <Pajarito t={t} />
      <Final t={t} />
      <Inviable t={t} />
      <div style={{position: 'absolute', inset: 0, transform: 'translateY(-420px)'}}><Cierre t={t} at={113.6} /></div>
    </>
  );
};
