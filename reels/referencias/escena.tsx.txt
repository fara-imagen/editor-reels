// Gráficos del reel "Referencias". Cortes: 4.10, 6.67, 14.85, 18.45, 29.26, 34.27, 39.47, 47.05.
// Tarjetas en el centro del pecho (x 330–910): el cubo chico queda a la izquierda y el grande arriba a la derecha.
import React from 'react';
import {useT, Anim, Palabras, Marcador, Trazo, prog, lerp, clamp, EMOVE, Spec} from './kit';
import {TEMA} from './tema';
import {C, etiqueta} from '../sistemas/fara/tema';
import {Cierre} from '../sistemas/fara/piezas';

export const Detras: React.FC = () => null;

const L = 330, Wd = 580, TOP = 1215;
const card = (h: number): React.CSSProperties => ({...TEMA.tarjeta, position: 'absolute', inset: 0, height: h, padding: '30px 36px', boxSizing: 'border-box'});
const sp = (a: number, b: number, extra: Partial<Spec> = {}): Spec => ({in: a, out: b, dy: 50, s0: 0.97, oy: 20, inDur: 0.6, outDur: 0.35, ...extra});
const st = {fill: 'none', stroke: C.crema, strokeWidth: 4.5, strokeLinecap: 'round', strokeLinejoin: 'round'} as const;

// Íconos de línea (viewBox 100×100).
const Cubo = () => <g {...st}><path d="M50 12 L86 32 L86 72 L50 92 L14 72 L14 32 Z M14 32 L50 52 L86 32 M50 52 L50 92" /></g>;
const Caja = () => <g {...st}><path d="M50 12 L86 32 L86 72 L50 92 L14 72 L14 32 Z M14 32 L50 52 L86 32 M50 52 L50 92" /><path d="M32 22 L68 42 V58" stroke={C.ambar} /></g>;
const Vela = () => <g {...st}><path d="M34 42 H66 V90 H34 Z M50 36 V42" /><path d="M50 12 C59 22 59 31 50 36 C41 31 41 22 50 12 Z" fill={C.ambar} stroke={C.ambar} /></g>;
const Mochila = () => <g {...st}><path d="M24 42 Q24 26 50 26 Q76 26 76 42 V90 H24 Z M40 26 Q40 13 50 13 Q60 13 60 26 M34 60 H66 V78 H34 Z" /></g>;
const Taza = () => <g {...st}><path d="M20 34 H66 V72 Q66 86 52 86 H34 Q20 86 20 72 Z M66 44 Q84 44 84 57 Q84 70 66 70" /></g>;
const Celu = () => <g {...st}><rect x="30" y="8" width="40" height="84" rx="9" /><path d="M44 18 H56" /></g>;
// Mano abierta (trazo tipo Lucide "hand", viewBox 24 escalado a 100).
const Mano = () => <g {...st} strokeWidth={1.25} transform="scale(4.1667)"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" /><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" /><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" /><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" /></g>;
const Cartera = () => <g {...st}><path d="M20 52 H80 L73 90 H27 Z M32 52 Q50 4 68 52" /><path d="M46 64 H54" stroke={C.ambar} /></g>;
const Ico: React.FC<{size: number; children: React.ReactNode; style?: React.CSSProperties}> = ({size, children, style}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{overflow: 'visible', ...style}}>{children}</svg>
);
// Ícono que aparece con un pequeño rebote de escala.
const Pop: React.FC<{t: number; at: number; size: number; children: React.ReactNode; s?: number}> = ({t, at, size, children, s = 1}) => {
  const p = prog(t, at, 0.45);
  return <div style={{opacity: clamp(p * 1.6), transform: `scale(${lerp(0.6, 1, p) * s})`}}><Ico size={size}>{children}</Ico></div>;
};
const Num: React.FC<{n: number}> = ({n}) => (
  <div style={{width: 64, height: 64, borderRadius: 32, background: C.ambar, color: C.crema, fontWeight: 700, fontSize: 38,
    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{n}</div>
);
const Titulo: React.FC<{children: React.ReactNode; size?: number}> = ({children, size = 52}) => (
  <div style={{fontWeight: 700, fontSize: size, color: C.crema, letterSpacing: '-0.02em', lineHeight: 1.05}}>{children}</div>
);

// 1 · Compra online: la caja se achica hasta ser un llavero.
const Compra: React.FC<{t: number}> = ({t}) => {
  const k = prog(t, 3.5, 0.45, EMOVE);
  return (
    <Anim sp={sp(0.5, 4.75)} style={{left: L, top: TOP, width: Wd, height: 270}}>
      <div style={{...card(270), display: 'flex', alignItems: 'center', gap: 34}}>
        <div style={{width: 190, height: 190, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{transform: `scale(${lerp(1, 0.32, k)}) translateY(${k * 120}px)`}}><Ico size={180}><Caja /></Ico></div>
          <svg width="190" height="190" viewBox="0 0 190 190" style={{position: 'absolute', inset: 0, opacity: k}}>
            <circle cx="95" cy="80" r="26" {...st} stroke={C.ambar} strokeWidth={6} />
          </svg>
        </div>
        <div>
          <div style={{...etiqueta, fontSize: 26}}>Lo que compraste</div>
          <div style={{position: 'relative', height: 62, marginTop: 8}}>
            <div style={{position: 'absolute', opacity: 1 - k}}><Titulo>Tu producto</Titulo></div>
            <div style={{position: 'absolute', opacity: k}}><Titulo>Un llavero</Titulo></div>
          </div>
        </div>
      </div>
    </Anim>
  );
};

// 2 · Foto sin referencia: marco con el cubo y un "?" ámbar.
const SinRef: React.FC<{t: number}> = ({t}) => {
  const q = prog(t, 5.55, 0.45);
  return (
    <Anim sp={sp(5.0, 6.3, {inDur: 0.45})} style={{left: L, top: TOP, width: Wd, height: 270}}>
      <div style={{...card(270), display: 'flex', alignItems: 'center', gap: 34}}>
        <svg width="200" height="200" viewBox="0 0 200 200">
          <path d="M10 46 V10 H46 M154 10 H190 V46 M190 154 V190 H154 M46 190 H10 V154" {...st} />
          <g transform="translate(55 52) scale(0.9)"><Cubo /></g>
          <text x="166" y="72" textAnchor="middle" fontFamily="Archivo" fontWeight={700} fontSize={64} fill={C.ambar}
            opacity={q} transform={`translate(166 52) scale(${lerp(0.5, 1, q)}) translate(-166 -52)`}>?</text>
        </svg>
        <div>
          <div style={{...etiqueta, fontSize: 26}}>En la foto</div>
          <Titulo><Palabras t={t} at={5.1} texto="Ninguna referencia" /></Titulo>
        </div>
      </div>
    </Anim>
  );
};

// 3 · Cubo, vela, mochila: cualquier tamaño, 5 o 50 cm; el cliente se lo imagina (cambian de tamaño).
const Tamanos: React.FC<{t: number}> = ({t}) => {
  const m = prog(t, 13.35, 0.8, EMOVE);
  const cm = Math.round(lerp(5, 50, prog(t, 11.45, 0.55)));
  const n = prog(t, 10.4, 0.4);
  return (
    <Anim sp={sp(6.8, 14.45)} style={{left: L, top: TOP, width: Wd, height: 300}}>
      <div style={{...card(300), display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
        <div style={{display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', width: '100%', height: 160}}>
          <Pop t={t} at={6.96} size={130} s={lerp(1, 1.18, m)}><Cubo /></Pop>
          <Pop t={t} at={7.68} size={130} s={lerp(1, 0.6, m)}><Vela /></Pop>
          <Pop t={t} at={8.22} size={130} s={lerp(1, 0.82, m)}><Mochila /></Pop>
        </div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 16, opacity: n, transform: `translateY(${(1 - n) * 14}px)`}}>
          <span style={{...etiqueta, fontSize: 26}}>Puede medir</span>
          <span style={{fontWeight: 700, fontSize: 64, color: C.crema, fontVariantNumeric: 'tabular-nums'}}>{cm} cm</span>
        </div>
      </div>
    </Anim>
  );
};

// 4 · Reclamos: mensajes que se apilan.
const Burbuja: React.FC<{at: number; y: number; x: number; texto: string; acento?: boolean}> = ({at, y, x, texto, acento}) => (
  <Anim sp={sp(at, 19.2, {dy: 30, dx: 40, s0: 0.9, inDur: 0.45})} style={{left: x, top: y}}>
    <div style={{...TEMA.pastilla, borderRadius: 30, padding: '20px 32px', display: 'flex', alignItems: 'center', gap: 14,
      fontWeight: 600, fontSize: 40, color: C.espresso, whiteSpace: 'nowrap'}}>
      {acento && <div style={{width: 14, height: 14, borderRadius: 7, background: C.ambar}} />}{texto}
    </div>
  </Anim>
);
const Reclamos: React.FC = () => (
  <>
    <Burbuja at={15.45} y={1220} x={400} texto="¿Esto es todo?" />
    <Burbuja at={16.4} y={1320} x={360} texto="Es diminuto" />
    <Burbuja at={17.65} y={1420} x={420} texto="Quiero devolverlo" acento />
  </>
);

// 5 · REFERENCIAS.
const Referencias: React.FC<{t: number}> = ({t}) => (
  <Anim sp={sp(19.5, 20.5, {inDur: 0.5})} style={{left: 230, top: 1230, width: 620, height: 150}}>
    <div style={{...card(150), display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0}}>
      <Marcador t={t} at={19.77} size={72} weight={800}>REFERENCIAS</Marcador>
    </div>
  </Anim>
);

// Tarjeta numerada de cada referencia.
const Paso: React.FC<{a: number; b: number; n: number; titulo: React.ReactNode; sub?: React.ReactNode; children?: React.ReactNode}> =
  ({a, b, n, titulo, sub, children}) => (
    <Anim sp={sp(a, b)} style={{left: L - 40, top: TOP, width: Wd + 80, height: 290}}>
      <div style={{...card(290), display: 'flex', alignItems: 'center', gap: 26}}>
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 14}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}><Num n={n} /><div style={{...etiqueta, fontSize: 24}}>Referencia</div></div>
          <Titulo size={46}>{titulo}</Titulo>
          {sub}
        </div>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 10}}>{children}</div>
      </div>
    </Anim>
  );

const UnaMano: React.FC<{t: number}> = ({t}) => {
  const c = prog(t, 28.3, 0.5);
  return (
    <Paso a={20.9} b={29.95} n={1} titulo="Una mano"
      sub={<div style={{...etiqueta, fontSize: 24, color: C.ambar300, opacity: c}}>Todos sabemos cuánto mide</div>}>
      <div style={{position: 'relative'}}>
        <Pop t={t} at={21.9} size={190}><Mano /></Pop>
        <svg width="70" height="190" viewBox="0 0 70 190" style={{position: 'absolute', left: -62, top: 0}}>
          <Trazo t={t} at={28.3} dur={0.5} d="M40 26 V176 M28 26 H52 M28 176 H52" largo={210} ancho={5} />
          <text x="18" y="108" textAnchor="middle" fontFamily="Archivo" fontWeight={700} fontSize={26} fill={C.crema} opacity={c}
            transform="rotate(-90 18 101)">18 cm</text>
        </svg>
      </div>
    </Paso>
  );
};

const Conocido: React.FC<{t: number}> = ({t}) => {
  const h1 = prog(t, 33.06, 0.3), h2 = prog(t, 33.69, 0.3);
  return (
    <Paso a={30.25} b={33.95} n={2} titulo={<>Al lado de algo<br />conocido</>}>
      <div style={{textAlign: 'center'}}><Pop t={t} at={31.35} size={120} s={1 + 0.08 * h1 * (1 - h2)}><Taza /></Pop>
        <div style={{height: 6, borderRadius: 3, background: C.ambar, transform: `scaleX(${h1 * (1 - h2)})`, marginTop: 6}} /></div>
      <div style={{textAlign: 'center'}}><Pop t={t} at={31.75} size={120} s={1 + 0.08 * h2}><Celu /></Pop>
        <div style={{height: 6, borderRadius: 3, background: C.ambar, transform: `scaleX(${h2})`, marginTop: 6}} /></div>
    </Paso>
  );
};

const DondeSeUsa: React.FC<{t: number}> = ({t}) => (
  <Paso a={34.4} b={39.05} n={3} titulo="Donde se usa"
    sub={<div><Marcador t={t} at={34.5} size={34} weight={700}>La mejor</Marcador></div>}>
    <div style={{position: 'relative'}}>
      <Pop t={t} at={36.42} size={130}><Mano /></Pop>
      <div style={{position: 'absolute', left: 38, top: -26}}><Pop t={t} at={36.7} size={56}><Cubo /></Pop></div>
    </div>
    <Pop t={t} at={38.07} size={130}><Cartera /></Pop>
  </Paso>
);

// 6 · Poné cuánto mide: regla con 5,7 cm; después foto = referencia / medida = confirma.
const Medida: React.FC<{t: number}> = ({t}) => {
  const f1 = 1 - prog(t, 43.0, 0.35), f2 = prog(t, 43.25, 0.45);
  const cm = lerp(0, 5.7, prog(t, 41.67, 0.6));
  const r1 = prog(t, 43.41, 0.4), r2 = prog(t, 45.03, 0.4);
  const fila = (p: number): React.CSSProperties => ({opacity: p, transform: `translateY(${(1 - p) * 14}px)`, display: 'flex', alignItems: 'baseline', gap: 16});
  return (
    <Anim sp={sp(39.65, 46.65)} style={{left: L - 40, top: TOP, width: Wd + 80, height: 270}}>
      <div style={{...card(270)}}>
        <div style={{position: 'absolute', inset: '30px 36px', opacity: f1}}>
          <Titulo size={44}><Palabras t={t} at={40.41} texto="Siempre poné cuánto mide" /></Titulo>
          <svg width="588" height="110" viewBox="0 0 588 110" style={{marginTop: 10}}>
            <Trazo t={t} at={41.6} dur={0.6} d="M10 70 H400 M10 50 V90 M400 50 V90" largo={470} ancho={5} />
            {Array.from({length: 7}, (_, i) => <path key={i} d={`M${10 + i * 65} 70 V58`} {...st} strokeWidth={3} opacity={prog(t, 41.7 + i * 0.07, 0.2)} />)}
            <text x="425" y="84" fontFamily="Archivo" fontWeight={700} fontSize={40} fill={C.crema} opacity={prog(t, 41.67, 0.3)}>{cm.toFixed(1).replace('.', ',')} cm</text>
          </svg>
        </div>
        <div style={{position: 'absolute', inset: '44px 36px', opacity: f2, display: 'flex', flexDirection: 'column', gap: 30}}>
          <div style={fila(r1)}><span style={{...etiqueta, fontSize: 28, width: 230, whiteSpace: 'nowrap'}}>La foto</span><Titulo size={50}>da referencia</Titulo></div>
          <div style={fila(r2)}><span style={{...etiqueta, fontSize: 28, width: 230, whiteSpace: 'nowrap'}}>La medida</span>
            <Marcador t={t} at={45.39} size={50} weight={700}>confirma</Marcador></div>
        </div>
      </div>
    </Anim>
  );
};

export const Delante: React.FC = () => {
  const t = useT();
  return (
    <>
      <Compra t={t} />
      <SinRef t={t} />
      <Tamanos t={t} />
      <Reclamos />
      <Referencias t={t} />
      <UnaMano t={t} />
      <Conocido t={t} />
      <DondeSeUsa t={t} />
      <Medida t={t} />
      <Cierre at={47.2} logoAt={49.9} />
    </>
  );
};
