// Gráficos PROPIOS de este reel. Snail · "Lo que buscan las empresas: modelar bien en 3D".
// Hilo: la lemniscata (lo abstracto de la facultad) aparece, se tacha, y vuelve al final a chocar contra la puerta del laburo serio.
import React from 'react';
import {useT, Anim, Palabras, Contador, Trazo, prog, lerp, clamp, EMOVE, EIO} from './kit';
import {TEMA} from './tema';
import {Etiqueta, Enfasis, Cierre} from '../sistemas/snail/piezas';
import {SNAIL} from '../sistemas/snail/tema';

const CAJA: React.CSSProperties = {left: 110, top: 1110, width: 860};
const mono = (tam: number, color: string = SNAIL.bruma): React.CSSProperties => ({
  fontFamily: SNAIL.mono, fontWeight: 500, fontSize: tam, letterSpacing: '0.12em', textTransform: 'uppercase', color});

// Lemniscata de Bernoulli como path SVG.
const lemPath = (a: number, cx: number, cy: number) => {
  const pts: string[] = [];
  for (let i = 0; i <= 120; i++) {
    const th = (i / 120) * Math.PI * 2, d = 1 + Math.sin(th) ** 2;
    pts.push(`${(cx + (a * Math.cos(th)) / d).toFixed(1)} ${(cy + (a * Math.sin(th) * Math.cos(th)) / d).toFixed(1)}`);
  }
  return 'M' + pts.join(' L') + ' Z';
};

// ───────────── 1. Intro: momento de reflexión → título ─────────────
const Intro: React.FC<{t: number}> = ({t}) => {
  const b = prog(t, 3.55, 0.6);
  return (
    <Anim sp={{in: 0.15, out: 7.45, dy: 70, s0: 0.96, oy: -30, outDur: 0.4}} style={CAJA}>
      <div style={{...TEMA.tarjeta, padding: '36px 44px 42px', overflow: 'hidden'}}>
        <Etiqueta t={t} at={0.25} texto="Momento de reflexión" color={SNAIL.bruma} />
        <div style={{position: 'relative', height: lerp(0, 190, b), opacity: b, marginTop: 22 * b}}>
          <div style={{fontWeight: 800, fontSize: 70, lineHeight: 1.08, letterSpacing: '-0.015em', color: SNAIL.caracol}}>
            <Palabras t={t} at={3.65} texto="Tu portfolio vs." cada={0.07} />
            <br />
            <span style={{opacity: prog(t, 3.95, 0.35)}}>lo que buscan </span>
            <span style={{display: 'inline-block', opacity: prog(t, 4.1, 0.3)}}>
              <Enfasis t={t} at={4.3} tinta={SNAIL.caracol}>las empresas</Enfasis>
            </span>
          </div>
        </div>
      </div>
    </Anim>
  );
};

// ───────────── 2. CVs que llegan ─────────────
const Hoja: React.FC<{t: number; at: number; i: number; titulo?: string; tAt?: number}> = ({t, at, i, titulo, tAt = 0}) => {
  const p = EMOVE(clamp((t - at) / 0.55));
  const rot = [-9, 4, -2][i], x = [0, 110, 220][i];
  const pt = titulo ? prog(t, tAt, 0.4) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: 0, width: 200, height: 260, borderRadius: 14, background: SNAIL.caracol,
      boxShadow: '0 20px 40px rgba(2,31,45,0.45)', opacity: clamp(p * 2), padding: 22,
      transform: `translate(${(1 - p) * 260}px, ${(1 - p) * -60}px) rotate(${rot + (1 - p) * 18}deg)`}}>
      <div style={{display: 'flex', gap: 12, alignItems: 'center'}}>
        <div style={{width: 46, height: 46, borderRadius: 999, background: `linear-gradient(135deg, ${SNAIL.brillo}, ${SNAIL.marino})`}} />
        <div style={{...mono(24, SNAIL.petroleo), fontWeight: 500}}>{pt > 0.5 ? titulo : 'CV'}</div>
      </div>
      {[0.9, 0.7, 0.8, 0.55, 0.75].map((w, k) => (
        <div key={k} style={{height: 10, width: `${w * 100}%`, borderRadius: 5, background: SNAIL.bruma, marginTop: k === 0 ? 26 : 16}} />
      ))}
      {titulo && (
        <svg width={156} height={70} style={{position: 'absolute', left: 22, bottom: 16, opacity: pt}}>
          {/* boceto abstracto: lo que suele ir en el portfolio */}
          <path d={lemPath(60, 78, 35)} fill="none" stroke={SNAIL.marino} strokeWidth={5} />
        </svg>
      )}
    </div>
  );
};
const CVs: React.FC<{t: number}> = ({t}) => (
  <Anim sp={{in: 7.65, out: 14.75, dy: 70, s0: 0.96, oy: -30, outDur: 0.4}} style={CAJA}>
    <div style={{...TEMA.tarjeta, padding: '34px 44px 40px', height: 380, position: 'relative', overflow: 'hidden'}}>
      <Etiqueta t={t} at={9.0} texto="Snail · Diseño industrial" color={SNAIL.bruma} />
      <div style={{position: 'absolute', left: 60, top: 92, width: 520, height: 270}}>
        <Hoja t={t} at={7.75} i={0} />
        <Hoja t={t} at={8.05} i={1} />
        <Hoja t={t} at={8.35} i={2} titulo="Portfolio" tAt={13.1} />
      </div>
      <div style={{position: 'absolute', right: 48, top: 130, textAlign: 'right'}}>
        <div style={{fontWeight: 800, fontSize: 110, lineHeight: 1, color: SNAIL.caracol}}>
          +<Contador t={t} at={7.9} dur={1.4} hasta={100} />
        </div>
        <div style={{...mono(22), marginTop: 10, opacity: prog(t, 8.4, 0.5)}}>consultas</div>
      </div>
    </div>
  </Anim>
);

// ───────────── 3. Lemniscata (detrás de la cabeza) + epígrafe de museo ─────────────
const LEM = lemPath(430, 480, 220);
const LemniscataGrande: React.FC<{t: number}> = ({t}) => {
  const sale = prog(t, 21.35, 0.4);
  const giro = 0.78 + 0.22 * Math.cos((t - 15.2) * 1.6);
  const tacha = prog(t, 19.62, 0.35);
  return (
    <div style={{position: 'absolute', left: 60, top: 330, width: 960, height: 440, opacity: 1 - sale,
      transform: `scale(${1 - 0.15 * sale})`}}>
      <svg width={960} height={440} style={{overflow: 'visible', transform: `scaleX(${giro})`}}>
        <defs>
          <filter id="lemGlow" x="-20%" y="-40%" width="140%" height="180%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>
        <g opacity={0.8} filter="url(#lemGlow)"><Trazo t={t} at={15.2} dur={1.2} d={LEM} largo={2800} color={SNAIL.brillo} ancho={30} /></g>
        <Trazo t={t} at={15.2} dur={1.2} d={LEM} largo={2800} color={SNAIL.caracol} ancho={16} />
      </svg>
      <svg width={960} height={440} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <path d="M80 420 L880 20" stroke={SNAIL.marino} strokeWidth={26} strokeLinecap="round"
          strokeDasharray={900} strokeDashoffset={900 * (1 - tacha)} />
      </svg>
    </div>
  );
};
const Epigrafe: React.FC<{t: number}> = ({t}) => {
  const fila = (at: number, k: string, v: React.ReactNode) => (
    <div style={{display: 'flex', gap: 24, alignItems: 'baseline', marginTop: 16, opacity: prog(t, at, 0.4),
      transform: `translateY(${(1 - prog(t, at, 0.4)) * 14}px)`}}>
      <div style={{...mono(22, SNAIL.oleaje), width: 230, flex: 'none'}}>{k}</div>
      <div style={{fontWeight: 700, fontSize: 40, lineHeight: 1.15, color: SNAIL.petroleo}}>{v}</div>
    </div>
  );
  return (
    <Anim sp={{in: 16.4, out: 21.4, dy: 70, s0: 0.96, oy: -30, outDur: 0.4}} style={CAJA}>
      <div style={{background: SNAIL.caracol, borderRadius: 22, padding: '30px 42px 36px', boxShadow: '0 30px 70px rgba(2,31,45,0.45)'}}>
        <div style={{...mono(22, SNAIL.petroleo), opacity: 0.6}}>Facultad de Diseño · Sala 1</div>
        {fila(16.5, 'Obra', 'Lemniscata omnipresente de profundidad')}
        {fila(18.0, 'Técnica', 'Mixta')}
        {fila(19.5, 'Utilidad laboral', <Enfasis t={t} at={19.64} tinta={SNAIL.petroleo}>Ninguna</Enfasis>)}
      </div>
    </Anim>
  );
};

// ───────────── 4. Modelar bien en 3D + cubo wireframe ─────────────
const V3 = [-1, 1].flatMap((x) => [-1, 1].flatMap((y) => [-1, 1].map((z) => [x, y, z])));
const ARISTAS = V3.flatMap((a, i) => V3.map((b, j) => [i, j] as const).filter(([, j]) =>
  j > i && a.reduce((n, c, k) => n + (c !== V3[j][k] ? 1 : 0), 0) === 1));
const Cubo: React.FC<{t: number; at: number}> = ({t, at}) => {
  const a = (t - at) * 0.9, tilt = 0.5, sc = 72 * prog(t, at, 0.6);
  const P = V3.map(([x, y, z]) => {
    const x1 = x * Math.cos(a) + z * Math.sin(a), z1 = -x * Math.sin(a) + z * Math.cos(a);
    const y1 = y * Math.cos(tilt) - z1 * Math.sin(tilt);
    return [130 + x1 * sc, 130 + y1 * sc];
  });
  return (
    <svg width={260} height={260} style={{flex: 'none'}}>
      {ARISTAS.map(([i, j], k) => (
        <line key={k} x1={P[i][0]} y1={P[i][1]} x2={P[j][0]} y2={P[j][1]} stroke={SNAIL.caracol} strokeWidth={4} strokeLinecap="round" />
      ))}
      {P.map((p, k) => <circle key={k} cx={p[0]} cy={p[1]} r={7} fill={SNAIL.brillo} />)}
    </svg>
  );
};
const Modelar: React.FC<{t: number}> = ({t}) => (
  <Anim sp={{in: 21.95, out: 30.95, dy: 70, s0: 0.96, oy: -30, outDur: 0.4}} style={CAJA}>
    <div style={{...TEMA.tarjeta, padding: '34px 40px', display: 'flex', alignItems: 'center', gap: 30}}>
      <Cubo t={t} at={22.1} />
      <div>
        <Etiqueta t={t} at={22.1} texto="Lo que se busca" color={SNAIL.bruma} />
        <div style={{marginTop: 20, fontWeight: 800, fontSize: 58, lineHeight: 1.15, color: SNAIL.caracol, whiteSpace: 'nowrap'}}>
          <Palabras t={t} at={25.3} texto="Gente que sepa" cada={0.08} />
          <div style={{opacity: prog(t, 26.1, 0.3), marginTop: 10}}>
            <Enfasis t={t} at={26.32} tinta={SNAIL.caracol}>modelar bien en 3D</Enfasis>
          </div>
        </div>
      </div>
    </div>
  </Anim>
);

// ───────────── 5. Ejercicio: envase real + calibre → copia exacta ─────────────
const BOTELLA = 'M112 20 L148 20 L148 62 Q148 84 168 104 Q190 126 190 156 L190 300 Q190 322 168 322 L92 322 Q70 322 70 300 L70 156 Q70 126 92 104 Q112 84 112 62 Z';
const Ejercicio: React.FC<{t: number}> = ({t}) => {
  const cal = prog(t, 33.9, 0.5);                         // entra el calibre
  const cierra = EMOVE(clamp((t - 34.7) / 0.9));          // la mandíbula aprieta el cuerpo
  const mx = lerp(250, 190, cierra);
  const sello = EMOVE(clamp((t - 44.5) / 0.3));
  const item = (at: number, n: string, txt: string) => (
    <div style={{display: 'flex', gap: 18, alignItems: 'center', marginTop: 22, opacity: prog(t, at, 0.4),
      transform: `translateX(${(1 - prog(t, at, 0.4)) * 30}px)`}}>
      <div style={{...mono(22, SNAIL.brillo)}}>{n}</div>
      <div style={{fontWeight: 700, fontSize: 44, color: SNAIL.caracol}}>{txt}</div>
    </div>
  );
  return (
    <Anim sp={{in: 31.4, out: 45.3, dy: 70, s0: 0.96, oy: -30, outDur: 0.4}} style={{...CAJA, top: 1080}}>
      <div style={{...TEMA.tarjeta, padding: '30px 40px', display: 'flex', alignItems: 'center', gap: 26, position: 'relative'}}>
        <svg width={270} height={360} viewBox="0 -10 270 360" style={{flex: 'none'}}>
          <Trazo t={t} at={31.6} dur={1.6} d={BOTELLA} largo={760} color={SNAIL.caracol} ancho={5} />
          <g opacity={prog(t, 37.6, 0.6)}>{[150, 190, 230, 270].map((y) => (
            <line key={y} x1={74} x2={186} y1={y} y2={y} stroke={SNAIL.oleaje} strokeWidth={2} strokeDasharray="6 8" />))}</g>
          <g opacity={cal} transform={`translate(${(1 - cal) * 60} 0)`}>
            <rect x={40} y={226} width={230} height={16} rx={4} fill={SNAIL.bruma} />
            <rect x={58} y={176} width={12} height={66} rx={3} fill={SNAIL.bruma} />
            <rect x={mx} y={176} width={12} height={66} rx={3} fill={SNAIL.caracol} />
            {Array.from({length: 18}, (_, k) => <line key={k} x1={78 + k * 10} x2={78 + k * 10} y1={226} y2={k % 5 ? 232 : 236} stroke={SNAIL.petroleo} strokeWidth={2} />)}
          </g>
        </svg>
        <div style={{flex: 1}}>
          <Etiqueta t={t} at={31.5} texto="Ejercicio" color={SNAIL.bruma} />
          {item(31.7, '01', 'Envase real')}
          {item(33.9, '02', 'Calibre')}
          <div style={{marginTop: 22, fontWeight: 800, fontSize: 64, color: SNAIL.caracol, opacity: prog(t, 34.8, 0.4)}}>
            {(66.2 * prog(t, 34.8, 1.0)).toFixed(1).replace('.', ',')}<span style={{...mono(26), marginLeft: 10}}>mm</span>
          </div>
          {item(36.0, '03', 'Copia 1:1')}
        </div>
        <div style={{position: 'absolute', right: 34, bottom: 30, padding: '12px 26px', border: `5px solid ${SNAIL.caracol}`, borderRadius: 12,
          ...mono(34, SNAIL.caracol), background: SNAIL.marino, opacity: clamp(sello * 1.5),
          transform: `rotate(-8deg) scale(${lerp(1.8, 1, sello)})`}}>
          Copia exacta ✓
        </div>
      </div>
    </Anim>
  );
};

// ───────────── 6. Camino: existente → modelar → modificar ─────────────
const Camino: React.FC<{t: number}> = ({t}) => {
  const paso = (at: number, n: string, txt: string) => {
    const p = prog(t, at, 0.5);
    return (
      <div style={{display: 'flex', gap: 24, alignItems: 'center', marginTop: 20, opacity: lerp(0.35, 1, p)}}>
        <div style={{width: 64, height: 64, borderRadius: 999, flex: 'none', border: `3px solid ${SNAIL.bruma}`,
          background: p > 0.4 ? SNAIL.marino : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center',
          ...mono(24, SNAIL.caracol), transform: `scale(${1 + 0.15 * Math.sin(p * Math.PI)})`}}>{n}</div>
        <div style={{fontWeight: 700, fontSize: 48, color: SNAIL.caracol}}>{txt}</div>
      </div>
    );
  };
  return (
    <Anim sp={{in: 56.1, out: 62.95, dy: 70, s0: 0.96, oy: -30, outDur: 0.35}} style={CAJA}>
      <div style={{...TEMA.tarjeta, padding: '34px 44px 40px'}}>
        <Etiqueta t={t} at={56.2} texto="Lo que pide el mercado" color={SNAIL.bruma} />
        {paso(58.4, '01', 'Agarrar un producto existente')}
        {paso(60.2, '02', 'Modelarlo bien')}
        {paso(61.3, '03', 'Hacerle una modificación')}
      </div>
    </Anim>
  );
};

// ───────────── 7. La puerta del laburo serio (vuelve la lemniscata y choca) ─────────────
const Puerta: React.FC<{t: number}> = ({t}) => {
  const abre = EIO(clamp((t - 63.35) / 0.8)) * (1 - EIO(clamp((t - 70.45) / 0.22)));
  const x1 = 210 - 150 * 0.82 * abre, dy = 22 * abre;
  const cerrada = t >= 70.55;
  const fA = 1 - prog(t, 65.6, 0.35), fB = prog(t, 65.85, 0.45);
  // lemniscata chica: entra, avanza hacia la puerta y rebota cuando se cierra
  const avanza = EMOVE(clamp((t - 69.0) / 1.5)), rebota = EMOVE(clamp((t - 70.55) / 0.6));
  const lx = lerp(0, 330, avanza) - 150 * rebota;
  const lr = lerp(0, 25, avanza) - 40 * rebota + 15 * Math.sin(Math.max(0, t - 70.55) * 9) * (1 - rebota);
  return (
    <Anim sp={{in: 63.0, out: 73.0, dy: 70, s0: 0.96, oy: -30, outDur: 0.4}} style={CAJA}>
      <div style={{...TEMA.tarjeta, padding: '34px 44px', height: 400, position: 'relative', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 44, top: 40, opacity: fA}}>
          <Etiqueta t={t} at={63.2} texto="Punto de entrada" color={SNAIL.bruma} />
          <div style={{marginTop: 22, fontWeight: 800, fontSize: 76, lineHeight: 1.05, color: SNAIL.caracol}}>
            <Palabras t={t} at={64.2} texto="Laburo" /><br /><Palabras t={t} at={64.5} texto="serio" />
          </div>
        </div>
        <div style={{position: 'absolute', left: 44, top: 40, opacity: fB}}>
          <Etiqueta t={t} at={65.9} texto="Lo abstracto" color={SNAIL.bruma} />
          <div style={{marginTop: 18, ...mono(22, SNAIL.oleaje), opacity: prog(t, 68.4, 0.4)}}>Ideal para lo académico</div>
        </div>
        <svg width={170} height={100} style={{position: 'absolute', left: 44, top: 210, opacity: fB, overflow: 'visible',
          transform: `translateX(${lx}px) rotate(${lr}deg)`}}>
          <path d={lemPath(78, 85, 50)} fill="none" stroke={SNAIL.caracol} strokeWidth={9} />
        </svg>
        {/* la puerta */}
        <svg width={300} height={340} style={{position: 'absolute', right: 34, top: 30}}>
          <text x={140} y={24} textAnchor="middle" fontFamily={SNAIL.mono} fontWeight={500} fontSize={20} letterSpacing="3" fill={SNAIL.bruma}>LABURO SERIO</text>
          <rect x={52} y={44} width={176} height={270} rx={6} fill="none" stroke={SNAIL.bruma} strokeWidth={6} />
          <rect x={58} y={50} width={164} height={258} fill={SNAIL.brillo} opacity={0.85 * abre} />
          <polygon points={`60,52 ${x1},${52 - dy} ${x1},${308 + dy} 60,308`} fill={SNAIL.marino} stroke={SNAIL.caracol} strokeWidth={4} strokeLinejoin="round" />
          <circle cx={lerp(196, x1 - 18, abre)} cy={186} r={8} fill={SNAIL.caracol} />
        </svg>
        <div style={{position: 'absolute', right: 98, bottom: 26, padding: '6px 18px', borderRadius: 999,
          background: cerrada ? SNAIL.caracol : SNAIL.marino, ...mono(20, cerrada ? SNAIL.petroleo : SNAIL.caracol),
          opacity: prog(t, 63.6, 0.4), transform: `scale(${cerrada ? 1 + 0.25 * (1 - prog(t, 70.55, 0.3)) : 1})`}}>
          {cerrada ? 'Cerrado' : 'Abierto'}
        </div>
      </div>
    </Anim>
  );
};

// ───────────── 8. Outro ─────────────
const CTA: React.FC<{t: number}> = ({t}) => (
  <Anim sp={{in: 81.5, out: 9999, dy: 40, s0: 0.9}} style={{left: 110, top: 1415, width: 860, display: 'flex', justifyContent: 'center'}}>
    <div style={{...TEMA.pastilla, padding: '16px 34px', fontWeight: 700, fontSize: 40, color: SNAIL.petroleo}}>¿Dudas? Escribinos</div>
  </Anim>
);

export const Detras: React.FC = () => {
  const t = useT();
  return t >= 15.1 && t < 21.9 ? <LemniscataGrande t={t} /> : null;
};

export const Delante: React.FC = () => {
  const t = useT();
  return (
    <>
      <Intro t={t} />
      <CVs t={t} />
      <Epigrafe t={t} />
      <Modelar t={t} />
      <Ejercicio t={t} />
      <Camino t={t} />
      <Puerta t={t} />
      <Cierre t={t} at={80.0} />
      <CTA t={t} />
    </>
  );
};
