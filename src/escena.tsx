// Gráficos PROPIOS de este reel: "Fondo blanco perfecto con una cartulina" (FÁRA).
import React from 'react';
import {useT, Anim, Marcador, Palabras, Trazo, prog, lerp, clamp} from './kit';
import {TEMA} from './tema';
import {C, etiqueta} from '../sistemas/fara/tema';
import {Presentacion, Halo, Etiqueta} from '../sistemas/fara/piezas';

const titulo: React.CSSProperties = {fontWeight: 700, fontSize: 60, letterSpacing: '-0.02em', color: C.crema, lineHeight: 1.12};
const CARD: React.CSSProperties = {...TEMA.tarjeta, position: 'absolute', inset: 0};

// Ondas de ruido que salen detrás de la cabeza (el bar). No hay que leerlas.
const Ruido: React.FC<{a: number; b: number}> = ({a, b}) => {
  const t = useT();
  const on = prog(t, a, 0.6) * (1 - prog(t, b - 0.5, 0.5));
  if (on <= 0) return null;
  return (
    <svg width={1080} height={1100} style={{position: 'absolute', left: 0, top: 0, opacity: on}}>
      {[0, 1, 2, 3, 4].map((i) => {
        const f = ((t - a) * 0.55 + i / 5) % 1;
        return <circle key={i} cx={540} cy={520} r={lerp(180, 620, f)} fill="none" stroke={C.ambar}
          strokeWidth={lerp(10, 2, f)} opacity={0.55 * (1 - f)} />;
      })}
    </svg>
  );
};

// Foto de producto en fondo blanco: botella con sombra suave sobre un fondo continuo.
const FotoBlanca: React.FC<{at: number; out: number}> = ({at, out}) => {
  const t = useT();
  const luz = prog(t, at + 0.25, 0.7);
  return (
    <Anim sp={{in: at, out, dy: 70, s0: 0.94, inDur: 0.65}} style={{left: 190, top: 1100, width: 700, height: 400}}>
      <div style={{...CARD, display: 'flex', alignItems: 'center', gap: 34, padding: '0 34px'}}>
        <div style={{width: 260, height: 330, borderRadius: 18, overflow: 'hidden', position: 'relative',
          background: `linear-gradient(180deg, #FFFFFF 0%, #F7F5F1 70%, ${lerp(0, 1, luz) > 0.5 ? '#ECE8E1' : '#E4DED4'} 100%)`}}>
          <div style={{position: 'absolute', left: 70, top: 255, width: 120, height: 22, borderRadius: '50%',
            background: 'rgba(26,20,16,0.22)', filter: 'blur(8px)', opacity: luz}} />
          <svg width={260} height={330} style={{position: 'absolute', inset: 0}}>
            <g transform={`translate(0 ${(1 - luz) * 20})`} opacity={clamp(luz * 1.5)}>
              <rect x={108} y={70} width={44} height={36} rx={8} fill={C.esp700} />
              <path d="M96 112 Q96 104 108 104 L152 104 Q164 104 164 112 L172 140 Q176 150 176 162 L176 250 Q176 266 160 266 L100 266 Q84 266 84 250 L84 162 Q84 150 88 140 Z" fill={C.ambar700} />
              <rect x={96} y={170} width={68} height={56} rx={6} fill={C.crema} />
            </g>
          </svg>
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
          <div style={{...etiqueta, fontSize: 26}}>Fondo</div>
          <div style={{...titulo, fontSize: 64}}>blanco<br /><Marcador t={t} at={11.85} size={64}>perfecto</Marcador></div>
        </div>
      </div>
    </Anim>
  );
};

// Pregunta del capítulo.
const Pregunta: React.FC = () => {
  const t = useT();
  return (
    <Anim sp={{in: 18.85, out: 20.95, dy: 60, s0: 0.95}} style={{left: 160, top: 1130, width: 760, height: 270}}>
      <div style={{...CARD, padding: '40px 48px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16}}>
        <div style={{...etiqueta}}>Primero</div>
        <div style={titulo}><Palabras t={t} at={19.45} texto="¿Por qué importa tanto el" cada={0.12} />
          <Marcador t={t} at={20.45} size={60}>fondo?</Marcador></div>
      </div>
    </Anim>
  );
};

const RuidoFondo: React.FC = () => {
  const t = useT();
  return (
    <Anim sp={{in: 26.55, out: 28.25, dy: 60, s0: 0.95}} style={{left: 200, top: 1150, width: 680, height: 230}}>
      <div style={{...CARD, padding: '0 48px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 12}}>
        <div style={{...etiqueta}}>Todo ese ruido</div>
        <div style={titulo}>es el <Marcador t={t} at={27.85} size={60}>fondo</Marcador></div>
      </div>
    </Anim>
  );
};

// Lo que aparece en el fondo de la foto: pastillas desordenadas.
const Chip: React.FC<{at: number; x: number; y: number; r: number; txt: string}> = ({at, x, y, r, txt}) => (
  <Anim sp={{in: at, out: 33.15, dy: 40, s0: 0.85, inDur: 0.45, oy: 30, s1: 0.9}} style={{left: x, top: y}}>
    <div style={{...TEMA.pastilla, padding: '22px 36px', transform: `rotate(${r}deg)`, whiteSpace: 'nowrap',
      fontWeight: 600, fontSize: 40, color: C.espresso}}>{txt}</div>
  </Anim>
);

// Volumen: el fondo "habla" más fuerte que el producto.
const Volumen: React.FC = () => {
  const t = useT();
  const fila = (nombre: string, at: number, hasta: number, acento: boolean) => {
    const p = prog(t, at, 0.8);
    const vib = acento ? 0.03 * Math.sin(t * 22) * p : 0;
    return (
      <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
        <div style={{...etiqueta, width: 190, fontSize: 28}}>{nombre}</div>
        <div style={{flex: 1, height: 34, borderRadius: 17, background: 'rgba(242,235,221,0.12)', overflow: 'hidden'}}>
          <div style={{height: '100%', width: `${(hasta + vib) * p * 100}%`, borderRadius: 17, background: acento ? C.ambar : C.crema300}} />
        </div>
      </div>
    );
  };
  return (
    <Anim sp={{in: 33.3, out: 35.5, dy: 60, s0: 0.95}} style={{left: 160, top: 1140, width: 760, height: 300}}>
      <div style={{...CARD, padding: '36px 46px', display: 'flex', flexDirection: 'column', gap: 30}}>
        <div style={{...titulo, fontSize: 50}}>¿Quién habla más fuerte?</div>
        {fila('Fondo', 33.55, 0.92, true)}
        {fila('Producto', 33.75, 0.3, false)}
      </div>
    </Anim>
  );
};

// Esquema de perfil: pared, mesa, cartulina en curva y producto. Acompaña todo el paso a paso.
const Esquema: React.FC = () => {
  const t = useT();
  const hoja = prog(t, 38.15, 0.6) * (1 - prog(t, 42.1, 0.35));
  const grande = prog(t, 39.55, 0.6);
  const pasos: [number, number, React.ReactNode][] = [
    [37.0, 42.25, <>Cartulina <Marcador t={t} at={39.55} size={50}>grande</Marcador></>],
    [42.4, 47.6, <>Pegala y dejala caer</>],
    [47.8, 53.25, <>Fondo <Marcador t={t} at={50.95} size={50}>continuo</Marcador></>],
    [53.4, 57.0, <>Separalo del fondo</>],
  ];
  const prod = prog(t, 54.45, 0.5);
  const sep = prog(t, 55.05, 0.9);
  const px = lerp(410, 270, sep);
  const sombra = (1 - prog(t, 56.25, 0.6)) * prod;
  return (
    <Anim sp={{in: 36.9, out: 57.0, dy: 70, s0: 0.95, inDur: 0.65}} style={{left: 150, top: 1100, width: 780, height: 400}}>
      <div style={{...CARD}}>
        {pasos.map(([a, b, txt], i) => (
          <Anim key={i} sp={{in: a, out: b, dy: 24, oy: -16, inDur: 0.5, outDur: 0.25}} style={{left: 44, top: 36, width: 520}}>
            <div style={{...titulo, fontSize: 50}}>{txt}</div>
          </Anim>
        ))}
        <svg width={780} height={400} style={{position: 'absolute', inset: 0}}>
          {/* hoja de cartulina antes de armar */}
          <g opacity={hoja} transform={`translate(390 245) scale(${lerp(0.6, 1, grande) * lerp(0.9, 1, hoja)}) translate(-390 -245)`}>
            <rect x={250} y={175} width={280} height={150} rx={6} fill={C.crema} transform="rotate(-6 390 250)" />
          </g>
          {/* pared y mesa */}
          <g opacity={prog(t, 42.35, 0.4)}>
            <line x1={640} y1={40} x2={640} y2={350} stroke={C.esp500} strokeWidth={6} strokeLinecap="round" />
            <line x1={70} y1={350} x2={640} y2={350} stroke={C.esp500} strokeWidth={6} strokeLinecap="round" />
            <text x={662} y={200} fill={TEMA.textoSuave} fontSize={24} fontWeight={600} letterSpacing="0.12em" transform="rotate(90 662 200)">PARED</text>
            <text x={90} y={385} fill={TEMA.textoSuave} fontSize={24} fontWeight={600} letterSpacing="0.12em">MESA</text>
          </g>
          {/* cartulina: primero el tramo pegado a la pared, después la caída con la curva */}
          <Trazo t={t} at={42.7} dur={0.8} d="M626 120 L626 260" largo={140} color={C.crema} ancho={10} />
          <Trazo t={t} at={44.7} dur={1.2} d="M626 260 Q626 338 548 338 L100 338" largo={560} color={C.crema} ancho={10} />
          <rect x={612} y={104} width={28} height={22} rx={4} fill={C.crema300} opacity={prog(t, 43.0, 0.3)} />
          {/* la curva, resaltada */}
          <g opacity={1 - prog(t, 53.3, 0.4)}>
            <Trazo t={t} at={46.4} dur={0.7} d="M626 240 Q626 338 528 338" largo={160} color={C.ambar} ancho={14} />
          </g>
          {/* producto y su sombra sobre la cartulina */}
          <g opacity={prod} transform={`translate(0 ${(1 - prod) * -30})`}>
            <ellipse cx={lerp(560, 480, sep)} cy={330} rx={lerp(70, 40, sep)} ry={9} fill="rgba(0,0,0,0.55)" opacity={sombra} />
            <rect x={px - 30} y={250} width={60} height={82} rx={10} fill={C.ambar} />
            <rect x={px - 14} y={230} width={28} height={24} rx={5} fill={C.ambar700} />
          </g>
        </svg>
      </div>
    </Anim>
  );
};

// Mismo color de fondo = fotos iguales.
const Iguales: React.FC = () => {
  const t = useT();
  const prods = [
    <circle cx={60} cy={92} r={34} fill={C.esp700} />,
    <><rect x={42} y={50} width={36} height={78} rx={10} fill={C.ambar700} /><rect x={50} y={36} width={20} height={16} rx={4} fill={C.esp700} /></>,
    <rect x={30} y={66} width={60} height={60} rx={6} fill={C.esp500} />,
  ];
  return (
    <Anim sp={{in: 59.6, out: 62.85, dy: 60, s0: 0.95}} style={{left: 160, top: 1110, width: 760, height: 380}}>
      <div style={{...CARD, padding: '34px 44px', display: 'flex', flexDirection: 'column', gap: 26}}>
        <div style={{...titulo, fontSize: 50}}>Mismo <Marcador t={t} at={60.0} size={50}>color</Marcador> de fondo</div>
        <div style={{display: 'flex', gap: 24}}>
          {prods.map((p, i) => {
            const q = prog(t, 61.25 + i * 0.15, 0.45);
            return (
              <div key={i} style={{width: 210, height: 190, borderRadius: 16, background: `linear-gradient(180deg, ${C.crema} 0%, ${C.crema150} 100%)`,
                opacity: q, transform: `translateY(${(1 - q) * 30}px) scale(${lerp(0.9, 1, q)})`, display: 'flex', justifyContent: 'center'}}>
                <svg width={120} height={150} style={{marginTop: 20}}>{p}</svg>
              </div>
            );
          })}
        </div>
      </div>
    </Anim>
  );
};

const Cierre: React.FC = () => {
  const t = useT();
  const mas = prog(t, 63.35, 0.4);
  return (
    <>
      <Anim sp={{in: 63.05, out: 64.7, dy: 50, s0: 0.9}} style={{left: 540 - 190, top: 1190, width: 380, height: 110}}>
        <div style={{...TEMA.pastilla, position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20}}>
          <div style={{width: 56, height: 56, borderRadius: 28, background: C.ambar, display: 'flex', alignItems: 'center', justifyContent: 'center',
            transform: `rotate(${(1 - mas) * -90}deg)`}}>
            <svg width={30} height={30}><path d="M15 5v20M5 15h20" stroke={C.crema} strokeWidth={4.5} strokeLinecap="round" /></svg>
          </div>
          <div style={{fontWeight: 700, fontSize: 48, color: C.espresso}}>Seguime</div>
        </div>
      </Anim>
      <Anim sp={{in: 64.8, out: 9999, dy: 60, s0: 0.95}} style={{left: 180, top: 1150, width: 720, height: 230}}>
        <div style={{...CARD, padding: '0 46px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 12}}>
          <div style={{...etiqueta}}>Próximo video</div>
          <div style={titulo}>Cómo <Marcador t={t} at={65.3} size={60}>iluminarlo</Marcador></div>
        </div>
      </Anim>
    </>
  );
};

export const Detras: React.FC = () => (
  <>
    <Halo win={[7.2, 12.8]} />
    <Ruido a={21.4} b={28.4} />
  </>
);

export const Delante: React.FC = () => (
  <>
    <Etiqueta at={0.2} fin={3.3} texto="Consejo de foto" />
    <Presentacion at={3.45} fin={6.5} />
    <FotoBlanca at={10.9} out={12.65} />
    <Etiqueta at={15.85} fin={17.25} texto="En tu casa" ancho={400} />
    <Etiqueta at={17.4} fin={18.7} texto="Solo una cartulina" ancho={560} />
    <Pregunta />
    <RuidoFondo />
    <Chip at={30.05} x={150} y={1150} r={-5} txt="Televisor" />
    <Chip at={31.25} x={560} y={1200} r={4} txt="Mantel" />
    <Chip at={31.75} x={250} y={1330} r={-2} txt="Cosas en la mesa" />
    <Volumen />
    <Esquema />
    <Iguales />
    <Cierre />
  </>
);
