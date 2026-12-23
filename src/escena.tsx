// Reel "molde hidráulico" (Snail). El video ya viene montado con la pantalla dividida (reels/snl-molde/montar.py);
// acá van el panel de abajo con el dibujo del molde y los gráficos sobre la imagen.
import React from 'react';
import {useT, Anim, Palabras, prog, lerp, clamp, Trazo, EMOVE} from './kit';
import {TEMA} from './tema';
import {SNAIL} from '../sistemas/snail/tema';
import {Cierre} from '../sistemas/snail/piezas';

const ROJO = '#E4572E', BRONCE = '#C98A45', BRONCE2 = '#8A5A28';
const RAD = Math.PI / 180;
const pol = (r: number, g: number): [number, number] => [r * Math.cos(g * RAD), r * Math.sin(g * RAD)];
const arco = (r: number, a: number, b: number) => {
  const [x0, y0] = pol(r, a), [x1, y1] = pol(r, b);
  return `M${x0} ${y0}A${r} ${r} 0 ${Math.abs(b - a) > 180 ? 1 : 0} ${b > a ? 1 : 0} ${x1} ${y1}`;
};
// valor entre puntos (t, v) con curva suave en cada tramo
const curva = (t: number, p: [number, number][]) => {
  let v = p[0][1];
  for (let i = 1; i < p.length; i++) if (t > p[i - 1][0]) v = lerp(p[i - 1][1], p[i][1], EMOVE(clamp((t - p[i - 1][0]) / (p[i][0] - p[i - 1][0]))));
  return v;
};
const lineal = (t: number, p: number[][], k: number) => {
  let v = p[0][k];
  for (let i = 1; i < p.length; i++) if (t > p[i - 1][0]) v = lerp(p[i - 1][k], p[i][k], clamp((t - p[i - 1][0]) / (p[i][0] - p[i - 1][0])));
  return v;
};
const card: React.CSSProperties = {...TEMA.tarjeta, color: TEMA.texto, boxSizing: 'border-box'};

/* ---------- Dibujo del molde (misma posición que en el video) ----------
   abre: 0 = brazo adentro, 1 = brazo afuera. bloque: 0 = cerrado, 1 = afuera. */
const Molde: React.FC<{t: number; abre: number; bloque: number; hid: number; luzBrazo: number; luzBloque: number}> =
  ({t, abre, bloque, hid, luzBrazo, luzBloque}) => {
    const R = 150, g = abre * 112;
    const A = pol(76, 100 + g), B: [number, number] = [-172, -196];
    const dx = A[0] - B[0], dy = A[1] - B[1], ang = Math.atan2(dy, dx) / RAD, L = Math.hypot(dx, dy);
    const [ex, ey] = pol(R, -50);
    const out = bloque * 46;
    const bx = ex + Math.sin(-50 * RAD) * out, by = ey - Math.cos(-50 * RAD) * out;
    const azul = (l: number) => (l > 0.02 ? `rgba(86,148,170,${0.25 + 0.75 * l})` : 'transparent');
    return (
      <svg width="515" height="493" viewBox="-215 -225 460 440" style={{overflow: 'visible', display: 'block'}}>
        <rect x="-110" y="-205" width="335" height="410" rx="16" fill="#0A3A50" stroke="rgba(204,216,216,0.28)" strokeWidth="2" />
        {[[-84, -180], [200, -180], [200, 180]].map(([x, y]) => <circle key={x + 'a' + y} cx={x} cy={y} r="11" fill={SNAIL.abismo} stroke="rgba(204,216,216,0.35)" strokeWidth="3" />)}
        {/* cavidad: el hueco con forma de la pieza */}
        <path d={arco(R, -54, 56)} stroke={SNAIL.abismo} strokeWidth="58" fill="none" />
        <path d={arco(R, -50, 52)} stroke="#04222F" strokeWidth="50" fill="none" strokeDasharray="3 9" />
        {/* brazo que gira con el macho curvo */}
        <g transform={`rotate(${g})`}>
          <path d={arco(R, -40, 62)} stroke="#93A7AC" strokeWidth="36" fill="none" />
          <path d={arco(R + 7, -39, 62)} stroke="#E6EBEB" strokeWidth="8" fill="none" opacity="0.8" />
          <g transform={`rotate(68) translate(${R} 0)`}>
            <rect x="-24" y="-20" width="48" height="26" rx="4" fill="#B9C6C8" />
            <rect x="-42" y="4" width="84" height="54" rx="8" fill="#D5DDDD" stroke={azul(luzBrazo)} strokeWidth="7" />
          </g>
          <path d="M0 0L-13 82L38 146" stroke={luzBrazo > 0.02 ? SNAIL.brillo : '#7F979E'} strokeWidth="34" strokeLinejoin="round" strokeLinecap="round" fill="none" />
        </g>
        <circle r="31" fill="#B9C6C8" /><circle r="21" fill={BRONCE} /><circle r="12" fill={SNAIL.petroleo} />
        {/* bloque de enfrente: se desliza sobre su guía */}
        <g transform={`translate(${ex} ${ey}) rotate(-50)`}>
          <rect x="-46" y="-112" width="92" height="104" rx="8" fill="#06283A" stroke="rgba(204,216,216,0.25)" strokeWidth="2" />
        </g>
        <g transform={`translate(${bx} ${by}) rotate(-50)`}>
          <rect x="-19" y="-12" width="38" height="34" rx="4" fill="#B9C6C8" />
          <rect x="-40" y="-62" width="80" height="54" rx="8" fill="#D5DDDD" stroke={azul(luzBloque)} strokeWidth="7" />
        </g>
        {/* hidráulico */}
        {hid > 0.01 && (
          <g transform={`translate(${B[0]} ${B[1]}) rotate(${ang})`} opacity={hid}>
            <rect x="150" y="-8" width={(L - 150) * hid} height="16" rx="4" fill="#E6EBEB" />
            <circle cx={L * hid} r={14 * hid} fill={SNAIL.caracol} />
            <rect x="0" y="-25" width="172" height="50" rx="9" fill={SNAIL.oleaje} stroke={SNAIL.caracol} strokeWidth="4" />
            <rect x="11" y="-14" width={clamp((L - 190) / 145) * 122 + 18} height="28" rx="4" fill={SNAIL.brillo} opacity="0.9" />
          </g>
        )}
      </svg>
    );
  };

/* ---------- Panel de abajo ---------- */
const Panel: React.FC = () => {
  const t = useT();
  if (t < 10.2 || t >= 34.1) return null;
  const top = lerp(1920, 1250, prog(t, 10.2, 0.5)) - 290 * prog(t, 14.8, 0.6);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, height: 1000, background: `radial-gradient(90% 60% at 50% 0%, ${SNAIL.petroleo}, ${SNAIL.abismo} 75%)`,
      borderTop: `4px solid ${SNAIL.brillo}`}} />
  );
};

const Cifra: React.FC<{t: number; at: number; n: string; txt: string}> = ({t, at, n, txt}) => {
  const p = prog(t, at, 0.5);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 22, opacity: p, transform: `translateY(${(1 - p) * 30}px)`, color: TEMA.texto}}>
      <span style={{fontWeight: 800, fontSize: 168, lineHeight: 0.9, letterSpacing: '-0.04em'}}>{n}</span>
      <span style={{fontWeight: 600, fontSize: 46, lineHeight: 1.08, whiteSpace: 'pre-line'}}>{txt}</span>
    </div>
  );
};

const DosManos: React.FC = () => {
  const t = useT();
  return (
    <Anim sp={{in: 10.45, out: 14.4, dy: 50}} style={{left: 110, top: 1310, width: 850}}>
      <div style={{display: 'flex', justifyContent: 'space-between'}}>
        <Cifra t={t} at={10.8} n="2" txt={'movi-\nmientos'} />
        <Cifra t={t} at={12.1} n="2" txt={'manos para\nmoverlo'} />
      </div>
    </Anim>
  );
};

// El dibujo acompaña lo que hace la mano en el video horizontal (tramo 14,8 – 25,1 s).
const ABRE: [number, number][] = [[16.1, 1], [22.0, 0]];
const BLOQUE: [number, number][] = [[17.2, 1], [21.0, 0]];
const DibujoMolde: React.FC = () => {
  const t = useT();
  const br = prog(t, 17.2, 0.4) * (1 - prog(t, 22.0, 0.5)), bl = prog(t, 17.7, 0.4) * (1 - prog(t, 22.0, 0.5));
  return (
    <Anim sp={{in: 14.95, out: 24.65, dy: 60, outDur: 0.4}} style={{left: 62, top: 1066}}>
      <Molde t={t} abre={curva(t, ABRE)} bloque={curva(t, BLOQUE)} hid={prog(t, 15.7, 0.6)} luzBrazo={br} luzBloque={bl} />
    </Anim>
  );
};

const Punto: React.FC<{t: number; at: number; texto: string}> = ({t, at, texto}) => {
  const p = prog(t, at, 0.45);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 20, opacity: p, transform: `translateX(${(1 - p) * -24}px)`,
      fontWeight: 600, fontSize: 38, lineHeight: 1.1, color: TEMA.texto}}>
      <svg width="40" height="40" viewBox="0 0 40 40" style={{flex: 'none'}}>
        <path d="M6 20H32M22 9L33 20L22 31" fill="none" stroke={SNAIL.brillo} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="70" strokeDashoffset={70 * (1 - p)} />
      </svg>
      {texto}
    </div>
  );
};

const UnHidraulico: React.FC = () => {
  const t = useT();
  return (
    <Anim sp={{in: 15.85, out: 19.95, dx: 40, dy: 0}} style={{left: 592, top: 1130, width: 372}}>
      <Cifra t={t} at={15.9} n="1" txt={'solo\nhidráulico'} />
      <Punto t={t} at={17.25} texto="Gira el brazo" />
      <Punto t={t} at={18.9} texto="Se cierra el lado de enfrente" />
    </Anim>
  );
};

const Barras: React.FC = () => {
  const t = useT();
  const fila = (txt: string, at: number, de: number, a: number, color: string) => (
    <div style={{marginTop: 30, opacity: prog(t, at - 0.3, 0.35)}}>
      <div style={{fontWeight: 600, fontSize: 38, color: TEMA.texto}}>{txt}</div>
      <div style={{marginTop: 12, height: 44, borderRadius: 10, background: 'rgba(204,216,216,0.14)', overflow: 'hidden'}}>
        <div style={{height: '100%', borderRadius: 10, width: `${lerp(de, a, prog(t, at, 0.7))}%`, background: color}} />
      </div>
    </div>
  );
  return (
    <Anim sp={{in: 20.35, out: 22.7, dx: 40, dy: 0, inDur: 0.45, outDur: 0.3}} style={{left: 592, top: 1150, width: 368}}>
      {fila('Complejidad', 20.75, 30, 92, SNAIL.caracol)}
      {fila('Mantenimiento', 21.85, 92, 22, SNAIL.brillo)}
    </Anim>
  );
};

const Corredera: React.FC = () => (
  <Anim sp={{in: 23.1, out: 24.7, dy: -50, s0: 0.92, inDur: 0.45}} style={{left: 590, top: 1170, width: 370}}>
    <div style={{borderRadius: 14, overflow: 'hidden', background: SNAIL.caracol, boxShadow: '0 24px 60px rgba(0,0,0,0.4)'}}>
      <div style={{height: 34, background: `repeating-linear-gradient(-45deg, ${SNAIL.petroleo} 0 26px, ${SNAIL.brillo} 26px 52px)`}} />
      <div style={{padding: '26px 28px 28px', color: SNAIL.petroleo}}>
        <div style={{fontWeight: 800, fontSize: 54, lineHeight: 1.02, letterSpacing: '-0.02em'}}>Falta la corredera</div>
        <div style={{marginTop: 14, fontWeight: 600, fontSize: 30}}>Disculpe las molestias</div>
      </div>
      <div style={{height: 34, background: `repeating-linear-gradient(-45deg, ${SNAIL.petroleo} 0 26px, ${SNAIL.brillo} 26px 52px)`}} />
    </div>
  </Anim>
);

/* ---------- Marcas sobre el video horizontal ---------- */
const Marca: React.FC<{sp: [number, number]; pts: number[][]; r: number; texto: string; color?: string; abajo?: boolean}> = ({sp, pts, r, texto, color = SNAIL.caracol, abajo}) => {
  const t = useT();
  const x = lineal(t, pts, 1), y = lineal(t, pts, 2), p = prog(t, sp[0], 0.5), o = p * (1 - prog(t, sp[1] - 0.35, 0.35));
  if (o <= 0.001) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
      <svg width={r * 2 + 20} height={r * 2 + 20} viewBox={`${-r - 10} ${-r - 10} ${2 * r + 20} ${2 * r + 20}`} style={{position: 'absolute', left: -r - 10, top: -r - 10}}>
        <circle r={r} fill="none" stroke={SNAIL.abismo} strokeOpacity="0.5" strokeWidth="13" strokeDasharray={r * 6.29} strokeDashoffset={r * 6.29 * (1 - p)} transform="rotate(-90)" />
        <circle r={r} fill="none" stroke={color} strokeWidth="7" strokeDasharray={r * 6.29} strokeDashoffset={r * 6.29 * (1 - p)} transform="rotate(-90)" />
      </svg>
      <div style={{position: 'absolute', top: abajo ? r + 14 : -r - 72, left: 0, transform: 'translateX(-50%)', whiteSpace: 'nowrap',
        background: SNAIL.marino, color: SNAIL.caracol, borderRadius: 999, padding: '8px 22px', fontWeight: 700, fontSize: 34}}>{texto}</div>
    </div>
  );
};

const Rotulo: React.FC<{x: number; texto: string}> = ({x, texto}) => (
  <Anim sp={{in: 15.0, out: 24.7, dy: 30}} style={{left: x, top: 846, width: 480}}>
    <div style={{textAlign: 'center'}}>
      <span style={{...TEMA.pastilla, display: 'inline-block', padding: '10px 28px', fontWeight: 700, fontSize: 40, color: SNAIL.petroleo}}>{texto}</span>
    </div>
  </Anim>
);

/* ---------- Buje en corte ---------- */
const Buje: React.FC = () => {
  const t = useT();
  const giro = curva(t, [[25.2, 0], [27.2, -70], [29.4, 20], [31.6, -70], [33.6, 10]]);
  const br = prog(t, 28.1, 0.6), aceite = prog(t, 29.0, 1.2);
  return (
    <>
      <Anim sp={{in: 25.25, out: 33.65, dy: 60, outDur: 0.4}} style={{left: 62, top: 1076}}>
        <svg width="493" height="482" viewBox="-220 -215 440 430" style={{overflow: 'visible', display: 'block'}}>
          <g transform={`rotate(${giro})`}>
            <path d="M-62 60L-62 250L62 250L62 60Z" fill="#8FA3A8" transform="rotate(35)" />
            <circle r="178" fill="#B9C6C8" /><circle r="178" fill="none" stroke="#E6EBEB" strokeWidth="6" />
            {[0, 90, 180, 270].map((a) => <circle key={a} cx={pol(154, a + 45)[0]} cy={pol(154, a + 45)[1]} r="11" fill={SNAIL.petroleo} />)}
          </g>
          {/* bronce con sus tapones de lubricante */}
          <circle r="107" fill="none" stroke={br > 0 ? BRONCE : '#6F868D'} strokeWidth="50" />
          <circle r="107" fill="none" stroke={BRONCE} strokeWidth={50 + 14 * Math.sin(Math.PI * br)} opacity={br} />
          {Array.from({length: 12}, (_, i) => {
            const [x, y] = pol(107, i * 30);
            return <circle key={i} cx={x} cy={y} r={10 * prog(t, 28.6 + i * 0.03, 0.4)} fill={BRONCE2} />;
          })}
          {/* película de lubricante entre el bronce y el eje */}
          <circle r="80" fill="none" stroke={SNAIL.caracol} strokeWidth="9" strokeDasharray={503} strokeDashoffset={503 * (1 - aceite)} transform="rotate(-90)" opacity="0.95" />
          <g transform={`rotate(${giro})`}>
            <circle r="75" fill={SNAIL.oleaje} />
            <path d="M0 -58V-28" stroke={SNAIL.caracol} strokeWidth="9" strokeLinecap="round" />
          </g>
        </svg>
      </Anim>
      <Anim sp={{in: 25.7, out: 28.0, dx: 40, dy: 0}} style={{left: 592, top: 1220, width: 370}}>
        <div style={{fontWeight: 700, fontSize: 58, lineHeight: 1.06, color: TEMA.texto}}>El eje, visto en corte</div>
      </Anim>
      <Anim sp={{in: 28.15, out: 33.65, dx: 40, dy: 0, outDur: 0.4}} style={{left: 592, top: 1130, width: 372}}>
        <div style={{fontWeight: 800, fontSize: 60, lineHeight: 1.02, letterSpacing: '-0.02em', color: TEMA.texto}}>
          <Palabras t={t} at={28.2} texto="Buje de bronce" />
        </div>
        <div style={{marginTop: 14, fontWeight: 600, fontSize: 38, color: '#E3B071', opacity: prog(t, 29.0, 0.4)}}>autolubricado</div>
        <Punto t={t} at={31.7} texto="No se engrana" />
        <Punto t={t} at={32.75} texto="Menos mantenimiento" />
      </Anim>
    </>
  );
};

/* ---------- Principio ---------- */
const Medidor: React.FC = () => {
  const t = useT();
  const onda = prog(t, 2.35, 0.4);
  const temblor = t < 1.9 ? Math.sin(t * 61) * 5 * prog(t, 0.45, 0.2) * (1 - prog(t, 1.4, 0.5)) : 0;
  const nivel = t < 2.35 ? prog(t, 0.42, 0.3) * (0.93 + 0.07 * Math.sin(t * 40)) : lerp(1, 0.2, prog(t, 2.35, 0.3)) + 0.7 * prog(t, 2.7, 1.1);
  return (
    <Anim sp={{in: 0.1, out: 5.55, dy: 50, inDur: 0.4}} style={{left: 110, top: 1110, width: 850}}>
      <div style={{...card, padding: '34px 44px 40px', transform: `translateX(${temblor}px)`}}>
        <div style={{position: 'relative', height: 128}}>
          <div style={{position: 'absolute', inset: 0, opacity: 1 - onda}}>
            <div style={{fontWeight: 800, fontSize: 66, letterSpacing: '-0.02em'}}>(grito inentendible)</div>
            <div style={{fontWeight: 500, fontSize: 36, color: TEMA.textoSuave, opacity: prog(t, 0.85, 0.3)}}>Traducción: no disponible</div>
          </div>
          <div style={{position: 'absolute', inset: 0, opacity: onda}}>
            <div style={{fontWeight: 800, fontSize: 66, letterSpacing: '-0.02em'}}>Onda: bastante</div>
            <div style={{fontWeight: 500, fontSize: 36, color: TEMA.textoSuave, opacity: prog(t, 3.9, 0.4)}}>Video aburrido: evitado</div>
          </div>
        </div>
        <div style={{display: 'flex', gap: 9, marginTop: 26}}>
          {Array.from({length: 20}, (_, i) => {
            const on = nivel * 20 > i;
            const c = i > 14 ? (onda > 0.5 ? SNAIL.caracol : ROJO) : i > 9 ? SNAIL.bruma : SNAIL.brillo;
            return <div key={i} style={{flex: 1, height: 58, borderRadius: 6, background: on ? c : 'rgba(204,216,216,0.13)'}} />;
          })}
        </div>
      </div>
    </Anim>
  );
};

const QueSale: React.FC = () => {
  const t = useT();
  return (
    <Anim sp={{in: 6.15, out: 9.75, dy: 60}} style={{left: 110, top: 1130, width: 850}}>
      <div style={{...card, padding: '40px 48px', display: 'flex', alignItems: 'center', gap: 40}}>
        <div style={{flex: 1, fontWeight: 800, fontSize: 82, lineHeight: 1.02, letterSpacing: '-0.025em'}}>
          <Palabras t={t} at={6.4} texto="¿Qué sale de este molde?" cada={0.12} />
        </div>
        <div style={{width: 190, height: 190, borderRadius: 26, background: SNAIL.marino, border: `5px dashed ${SNAIL.brillo}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 800, fontSize: 130, transform: `rotate(${Math.sin(t * 5) * 5 * prog(t, 7.2, 0.4)}deg) scale(${0.6 + 0.4 * prog(t, 6.9, 0.5)})`, opacity: prog(t, 6.9, 0.3)}}>?</div>
      </div>
    </Anim>
  );
};

/* ---------- La adivinanza ---------- */
const Barra: React.FC<{x: number; candado?: number}> = ({x, candado = 0}) => (
  <div style={{position: 'relative', height: 100, marginTop: 34, marginRight: 60}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 43, height: 14, borderRadius: 7, background: 'rgba(204,216,216,0.22)'}} />
    <div style={{position: 'absolute', left: 0, width: `${x}%`, top: 43, height: 14, borderRadius: 7, background: SNAIL.brillo}} />
    <div style={{position: 'absolute', left: `${x}%`, top: 27, width: 46, height: 46, marginLeft: -23, borderRadius: 99, background: SNAIL.caracol}} />
    <div style={{position: 'absolute', right: -60, top: 0, width: 100, height: 100, borderRadius: 20, background: SNAIL.marino, border: `4px solid ${candado > 0.5 ? ROJO : SNAIL.brillo}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', fontWeight: 800, fontSize: 64}}>
      {candado > 0.02 ? (
        <svg width="60" height="64" viewBox="0 0 60 64"><path d={`M16 30V${20 - 6 * (1 - candado)}A14 14 0 0 1 44 ${20 - 6 * (1 - candado)}V30`} fill="none" stroke={SNAIL.caracol} strokeWidth="8" />
          <rect x="6" y="28" width="48" height="34" rx="7" fill={SNAIL.caracol} /></svg>
      ) : '?'}
    </div>
  </div>
);

const AlFinal: React.FC = () => {
  const t = useT();
  return (
    <Anim sp={{in: 34.4, out: 37.65, dy: 60}} style={{left: 110, top: 1120, width: 850}}>
      <div style={{...card, padding: '38px 48px 40px'}}>
        <div style={{fontWeight: 800, fontSize: 68, lineHeight: 1.05, letterSpacing: '-0.02em'}}><Palabras t={t} at={34.6} texto="La pieza aparece al final" /></div>
        <Barra x={45 * prog(t, 34.9, 1.4)} />
      </div>
    </Anim>
  );
};

const OPC: [string, number, string][] = [
  ['¿Un manubrio?', 38.2, 'M10 34C10 14 30 12 45 12S80 14 80 34'],
  ['¿Un bastón?', 39.6, 'M62 60V26A17 17 0 0 0 28 26V32'],
  ['¿Una bombilla de mate para gigantes?', 41.0, 'M24 60L52 22Q56 14 72 12M18 66L30 54'],
];
const Opciones: React.FC = () => {
  const t = useT();
  return (
    <>
      {OPC.map(([txt, at, d], i) => (
        <Anim key={i} sp={{in: at, out: 42.2 + i * 0.05, dx: i % 2 ? 90 : -90, dy: 0, inDur: 0.5, outDur: 0.3}} style={{left: 110, top: 1090 + i * 134, width: 850}}>
          <div style={{...card, borderRadius: 20, padding: '14px 32px', height: 118, display: 'flex', alignItems: 'center', gap: 28, fontWeight: 700, fontSize: 44, lineHeight: 1.05}}>
            <svg width="92" height="74" viewBox="0 0 92 74" style={{flex: 'none'}}><Trazo t={t} at={at + 0.2} d={d} largo={140} color={SNAIL.brillo} ancho={11} /></svg>
            {txt}
          </div>
        </Anim>
      ))}
    </>
  );
};

const Trampa: React.FC = () => {
  const t = useT();
  const x = curva(t, [[42.7, 45], [43.45, 90], [43.75, 45]]);
  return (
    <Anim sp={{in: 42.6, out: 44.4, dy: 40, inDur: 0.4, outDur: 0.3}} style={{left: 110, top: 1120, width: 850}}>
      <div style={{...card, padding: '38px 48px 40px'}}>
        <div style={{fontWeight: 800, fontSize: 68, lineHeight: 1.05, letterSpacing: '-0.02em'}}><Palabras t={t} at={42.7} texto="No vale adelantar" /></div>
        <Barra x={x} candado={prog(t, 43.4, 0.2)} />
      </div>
    </Anim>
  );
};

const Comentario: React.FC = () => {
  const t = useT();
  const txt = 'Para mí, de ahí sale un…';
  const n = Math.floor(clamp((t - 45.2) / 1.6) * txt.length);
  const tap = prog(t, 48.4, 0.15) * (1 - prog(t, 48.6, 0.25));
  return (
    <Anim sp={{in: 44.75, out: 49.4, dy: 60}} style={{left: 110, top: 1130, width: 850}}>
      <div style={{...card, padding: '38px 44px 42px'}}>
        <div style={{fontWeight: 800, fontSize: 60, letterSpacing: '-0.02em'}}>Dejá tu respuesta abajo</div>
        <div style={{display: 'flex', gap: 18, marginTop: 28}}>
          <div style={{flex: 1, height: 104, borderRadius: 52, background: SNAIL.caracol, color: SNAIL.petroleo, display: 'flex', alignItems: 'center', padding: '0 38px', fontWeight: 600, fontSize: 42, whiteSpace: 'pre'}}>
            {txt.slice(0, n)}<span style={{width: 4, height: 48, marginLeft: 4, background: SNAIL.oleaje, opacity: Math.floor(t * 2.4) % 2 ? 0 : 1}} />
          </div>
          <div style={{width: 104, height: 104, borderRadius: 52, background: SNAIL.brillo, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - 0.14 * tap})`}}>
            <svg width="52" height="52" viewBox="0 0 52 52"><path d="M26 44V10M10 25L26 9L42 25" fill="none" stroke={SNAIL.caracol} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </div>
      </div>
    </Anim>
  );
};

/* ---------- Inyección ---------- */
const PASOS: [string, number, number][] = [
  ['Cierra', 50.0, 54.0], ['Inyecta y enfría', 54.2, 56.9], ['Abre', 57.1, 59.3], ['Gira', 59.5, 62.9], ['¡Sale!', 63.1, 64.9],
];
const Pasos: React.FC = () => {
  const t = useT();
  return (
    <>
      <Anim sp={{in: 50.0, out: 64.6, dy: 40}} style={{left: 90, top: 1200, width: 470}}>
        <div style={{display: 'flex', gap: 10}}>
          {PASOS.map((p, i) => (
            <div key={i} style={{flex: 1, height: 12, borderRadius: 6, background: 'rgba(2,31,45,0.6)', overflow: 'hidden'}}>
              <div style={{height: '100%', width: `${100 * clamp((t - p[1]) / (p[2] - p[1]))}%`, background: SNAIL.caracol}} />
            </div>
          ))}
        </div>
      </Anim>
      {PASOS.map(([txt, a, b], i) => (
        <Anim key={i} sp={{in: a, out: b - 0.3, dy: 50, inDur: 0.4, outDur: 0.28}} style={{left: 90, top: 1236}}>
          <div style={{...card, padding: '22px 34px', display: 'flex', alignItems: 'center', gap: 24, fontWeight: 800, fontSize: 64, letterSpacing: '-0.02em', whiteSpace: 'nowrap'}}>
            <span style={{fontFamily: SNAIL.mono, fontWeight: 500, fontSize: 38, letterSpacing: 0, color: SNAIL.brillo}}>{i + 1}</span>{txt}
          </div>
        </Anim>
      ))}
      <Anim sp={{in: 54.4, out: 56.6, dy: 40, inDur: 0.4, outDur: 0.28}} style={{left: 90, top: 1376}}>
        <div style={{...TEMA.pastilla, borderRadius: 22, padding: '14px 32px', display: 'flex', alignItems: 'center', gap: 22, color: SNAIL.petroleo, fontWeight: 700, fontSize: 46}}>
          <svg width="62" height="62" viewBox="-31 -31 62 62"><circle r="26" fill="none" stroke={SNAIL.petroleo} strokeWidth="6" />
            <path d="M0 0V-17" stroke={SNAIL.petroleo} strokeWidth="6" strokeLinecap="round" transform={`rotate(${360 * 3 * clamp((t - 54.2) / 2.8)})`} /></svg>
          <span style={{fontVariantNumeric: 'tabular-nums'}}>{Math.round(28 * clamp((t - 54.2) / 2.6))} s reales</span>
        </div>
      </Anim>
    </>
  );
};

const Repeticion: React.FC = () => {
  const t = useT();
  return (
    <Anim sp={{in: 65.05, out: 67.5, dx: -70, dy: 0, inDur: 0.4}} style={{left: 90, top: 300}}>
      <div style={{...card, padding: '16px 34px', display: 'flex', alignItems: 'center', gap: 20, fontWeight: 800, fontSize: 52}}>
        <span style={{width: 26, height: 26, borderRadius: 99, background: ROJO, opacity: Math.floor(t * 2.5) % 2 ? 0.25 : 1}} />Repetición
      </div>
    </Anim>
  );
};

/* ---------- Revelación: el codo une dos caños y pasa el cable ---------- */
const CAMINO = 'M330 -12V330A290 290 0 0 0 620 620H790';
const Codo: React.FC = () => {
  const t = useT();
  const pc = prog(t, 68.3, 0.7), pe = prog(t, 68.95, 0.6, EMOVE), cable = prog(t, 70.1, 1.7), luz = prog(t, 71.85, 0.25);
  const LARGO = 342 + 455.5 + 170;
  return (
    <>
      <Anim sp={{in: 68.0, out: 73.2, dy: 50}} style={{left: 90, top: 290, width: 870}}>
        <div style={{fontWeight: 800, fontSize: 104, lineHeight: 0.98, letterSpacing: '-0.03em', color: TEMA.texto}}><Palabras t={t} at={68.1} texto="Es un codo para caños de luz" cada={0.1} /></div>
      </Anim>
      <Anim sp={{in: 68.2, out: 73.2, dy: 0}} style={{left: 0, top: 560}}>
        <svg width="1080" height="900" viewBox="0 0 1080 900" style={{overflow: 'visible'}}>
          {/* caños */}
          <g stroke="#AEBCBE" strokeWidth="74" fill="none">
            <path d="M330 -20V330" transform={`translate(0 ${-60 * (1 - pc)})`} opacity={pc} />
            <path d="M620 620H790" transform={`translate(${520 * (1 - pc)} 0)`} />
          </g>
          {/* codo translúcido con sus dos bocas más anchas */}
          <g transform={`translate(${-430 * (1 - pe)} ${300 * (1 - pe)}) rotate(${-50 * (1 - pe)} 400 540)`} opacity={clamp(pe * 3)}>
            <path d="M330 325A295 295 0 0 0 625 620" stroke={SNAIL.caracol} strokeWidth="84" fill="none" />
            <path d="M300 330A325 325 0 0 0 620 650" stroke="#C3CFD0" strokeWidth="14" fill="none" />
            <path d="M330 250V345M605 620H700" stroke="#FFFFFF" strokeWidth="106" fill="none" />
            <path d="M277 345H383M605 567V673" stroke="#B3C1C3" strokeWidth="5" />
          </g>
          {/* cable: se ve por adentro mientras pasa */}
          <path d={CAMINO} stroke={SNAIL.petroleo} strokeWidth="30" fill="none" strokeDasharray={LARGO} strokeDashoffset={LARGO * (1 - cable)} opacity={cable > 0 ? 0.35 : 0} />
          <path d={CAMINO} stroke={SNAIL.oleaje} strokeWidth="16" fill="none" strokeDasharray={LARGO} strokeDashoffset={LARGO * (1 - cable)} opacity={cable > 0 ? 1 : 0} />
          {/* lamparita */}
          <g transform="translate(790 620)" opacity={pc}>
            <circle cx="92" r={150} fill="#FFE9A8" opacity={0.28 * luz} />
            <circle cx="96" r="62" fill={luz > 0.5 ? '#FFE08A' : 'rgba(204,216,216,0.25)'} stroke={SNAIL.caracol} strokeWidth="7" />
            <rect x="0" y="-32" width="46" height="64" rx="8" fill={SNAIL.bruma} />
          </g>
        </svg>
      </Anim>
      <Anim sp={{in: 70.2, out: 73.2, dy: 40}} style={{left: 90, top: 1330, width: 870}}>
        <div style={{fontWeight: 600, fontSize: 50, lineHeight: 1.12, color: TEMA.texto}}>Curva larga y redonda, para que el cable pase por adentro.</div>
      </Anim>
    </>
  );
};

// Sombra suave detrás de los subtítulos cuando van sobre el metal claro.
const SombraSubs: React.FC = () => {
  const t = useT();
  if (!(t < 14.8 || (t >= 34.1 && t < 49.8))) return null;
  return <div style={{position: 'absolute', left: 0, right: 0, top: 820, height: 380, background: 'linear-gradient(rgba(2,31,45,0), rgba(2,31,45,0.62) 50%, rgba(2,31,45,0))'}} />;
};

export const Detras: React.FC = () => <><SombraSubs /><Panel /></>;

export const Delante: React.FC = () => {
  const t = useT();
  const T = 14.8 - 2.6; // segundo del reel = segundo del video horizontal + T
  return (
    <>
      <Medidor /><QueSale /><DosManos />
      <DibujoMolde /><UnHidraulico /><Barras /><Corredera />
      <Rotulo x={30} texto="2 manos" /><Rotulo x={570} texto="1 mano" />
      <Marca sp={[17.9, 22.0]} r={74} texto="se mueve solo" abajo
        pts={[[3, 832, 225], [4.5, 815, 215], [5.5, 812, 215], [6.5, 800, 232], [7.5, 800, 225], [8.5, 834, 214], [9.5, 857, 202], [11, 860, 205]].map(([s, x, y]) => [s + T, x, y])} />
      <Buje />
      <Marca sp={[28.2, 30.6]} r={150} texto="acá" color="#E3B071" abajo pts={[[28, 620, 285], [29, 575, 420], [30, 470, 430], [30.6, 470, 420]]} />
      <AlFinal /><Opciones /><Trampa /><Comentario />
      <Pasos /><Repeticion /><Codo />
      <Cierre t={t} at={73.6} />
    </>
  );
};
