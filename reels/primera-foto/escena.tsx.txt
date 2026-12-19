// Gráficos del reel "Primera foto" (cómo elegir la primera foto de una publicación).
// Cortes: 5.61, 14.98, 22.32, 28.29, 33.30, 36.57.
// Mismo lenguaje que "sucio": entra desde abajo con curva FÁRA y asentamiento leve, sale hacia arriba más rápido;
// una tarjeta por idea, en el centro del pecho (y 1290); textos con máscara; un solo marcador ámbar por tarjeta.
// Producto dibujado: una taza (la "foto" que se elige), con parámetros para ensuciarla o limpiarla.
import React from 'react';
import {Easing, Img} from 'remotion';
import {useT, Anim, Marcador, Trazo, prog, lerp, clamp, EMOVE, Spec} from './kit';
import {TEMA} from './tema';
import {C, etiqueta} from '../sistemas/fara/tema';
import {LOGO_FARA} from '../sistemas/fara/logo';
import {PORTADA} from './portada';

export const Detras: React.FC = () => null;

// ---------- Base ----------
const EBACK = Easing.bezier(0.34, 1.45, 0.64, 1);
const L = 150, Wd = 780;
const Y = (h: number) => 1290 - h / 2;
const sp = (a: number, b: number, extra: Partial<Spec> = {}): Spec =>
  ({in: a, out: b, dy: 70, s0: 0.96, oy: -40, s1: 0.98, inDur: 0.6, outDur: 0.3, ...extra});
const card = (h: number, pad = '30px 38px'): React.CSSProperties =>
  ({...TEMA.tarjeta, position: 'absolute', inset: 0, height: h, padding: pad, boxSizing: 'border-box'});
const st = {fill: 'none', stroke: C.crema, strokeWidth: 3.5, strokeLinecap: 'round', strokeLinejoin: 'round'} as const;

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
const Check: React.FC<{t: number; at: number; size?: number}> = ({t, at, size = 46}) => {
  const c = prog(t, at, 0.35, EBACK);
  return (
    <div style={{width: size, height: size, borderRadius: 12, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
      border: `3px solid ${c > 0.1 ? C.ambar : 'rgba(242,235,221,0.4)'}`, background: c > 0.1 ? C.ambar : 'transparent'}}>
      <svg width={size * 0.58} height={size * 0.58} viewBox="0 0 20 20"><path d="M4 10 L8.5 14.5 L16 6" fill="none" stroke={C.crema} strokeWidth={3}
        strokeLinecap="round" strokeLinejoin="round" strokeDasharray="20" strokeDashoffset={20 * (1 - clamp(c))} /></svg>
    </div>
  );
};

// ---------- La "foto": una taza de producto ----------
// recorte: 1 = encuadre cortado (no se ve entera); ruido: objetos y fondo cargado; texto: cartel encima; gris: foto apagada.
type FotoP = {w: number; h: number; recorte?: number; ruido?: number; texto?: number; gris?: number; vapor?: number; radius?: number; tipo?: 'taza' | 'detalle' | 'uso' | 'precio'};
const Taza: React.FC<{vapor?: number}> = ({vapor = 0}) => (
  <g>
    <ellipse cx="50" cy="98" rx="30" ry="5" fill="rgba(26,20,16,0.22)" />
    <path d="M70 62 C86 62 86 84 68 84" fill="none" stroke={C.esp700} strokeWidth="6" strokeLinecap="round" />
    <path d="M28 52 L72 52 L69 92 C68 96 65 98 61 98 L39 98 C35 98 32 96 31 92 Z" fill={C.espresso} />
    <path d="M33 56 L36 90" stroke="rgba(242,235,221,0.18)" strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="50" cy="52" rx="22" ry="5" fill={C.esp700} />
    <ellipse cx="50" cy="52.5" rx="18" ry="3.6" fill={C.ambar700} />
    {vapor > 0 && [38, 50, 62].map((x, i) => (
      <path key={i} d={`M${x} 44 C${x - 6} 36 ${x + 6} 30 ${x} 20`} fill="none" stroke={C.crema} strokeWidth="2.6" strokeLinecap="round"
        opacity={0.7 * vapor} strokeDasharray="30" strokeDashoffset={30 * (1 - vapor)} />
    ))}
  </g>
);
const Foto: React.FC<FotoP> = ({w, h, recorte = 0, ruido = 0, texto = 0, gris = 0, vapor = 0, radius = 14, tipo = 'taza'}) => {
  const z = lerp(1, 2.1, recorte), ox = lerp(0, 22, recorte), oy = lerp(0, 18, recorte);
  return (
    <div style={{position: 'relative', width: w, height: h, borderRadius: radius, overflow: 'hidden', flexShrink: 0,
      background: C.crema, filter: gris > 0 ? `grayscale(${gris}) brightness(${1 - 0.35 * gris})` : undefined}}>
      <svg width={w} height={h} viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice" style={{position: 'absolute', inset: 0}}>
        <defs><linearGradient id="piso" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.crema} /><stop offset="1" stopColor={C.crema300} /></linearGradient></defs>
        <rect width="100" height="125" fill="url(#piso)" />
        {/* fondo cargado: estantería, planta, cables */}
        <g opacity={ruido}>
          <rect width="100" height="125" fill={C.crema400} />
          <rect x="0" y="30" width="100" height="4" fill={C.esp500} />
          <rect x="6" y="14" width="10" height="16" fill={C.ambar300} /><rect x="18" y="18" width="7" height="12" fill={C.esp500} />
          <rect x="74" y="10" width="16" height="20" rx="2" fill={C.esp700} />
          <path d="M86 108 C80 90 92 80 84 66 M86 108 C94 92 82 86 92 72" stroke="#5E7A4A" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M0 112 C20 104 30 122 52 114 S88 104 100 118" stroke={C.esp700} strokeWidth="2.5" fill="none" />
          <circle cx="16" cy="96" r="9" fill={C.ambar700} opacity="0.8" />
        </g>
        {tipo === 'taza' && (
          <g transform={`translate(${50 - 50 * z + ox} ${62 - 62 * z + oy}) scale(${z})`}><Taza vapor={vapor} /></g>
        )}
        {tipo === 'detalle' && (
          <g>
            <circle cx="50" cy="70" r="62" fill={C.espresso} />
            {Array.from({length: 40}, (_, i) => <circle key={i} cx={20 + ((i * 37) % 62)} cy={40 + ((i * 53) % 60)} r={0.9 + (i % 3) * 0.5} fill="rgba(242,235,221,0.22)" />)}
            <path d="M8 40 C30 30 70 30 92 40" stroke={C.ambar700} strokeWidth="6" fill="none" />
          </g>
        )}
        {tipo === 'uso' && (
          <g>
            {/* foto ambientada: la taza servida en una mesa, con plato, cuchara y galletita */}
            <rect x="0" y="92" width="100" height="33" fill={C.ambar300} />
            <rect x="0" y="92" width="100" height="2" fill={C.ambar700} opacity="0.5" />
            <ellipse cx="44" cy="104" rx="30" ry="6" fill={C.crema} stroke={C.crema400} strokeWidth="1.2" />
            <path d="M58 106 L80 100" stroke={C.esp500} strokeWidth="2.4" strokeLinecap="round" />
            <ellipse cx="82" cy="99.5" rx="3.2" ry="2" fill={C.esp500} />
            <circle cx="86" cy="114" r="7" fill={C.ambar700} /><circle cx="84" cy="112" r="1" fill={C.espresso} /><circle cx="88" cy="116" r="1" fill={C.espresso} />
            <g transform="translate(-6 6) scale(1)"><Taza vapor={1} /></g>
          </g>
        )}
        {tipo === 'precio' && (
          <g>
            <g transform="translate(-14 14) scale(0.85)"><Taza /></g>
            <g transform="rotate(-12 72 46)">
              <path d="M56 34 L88 34 L88 58 L56 58 L48 46 Z" fill={C.ambar} />
              <circle cx="55" cy="46" r="2.4" fill={C.crema} />
              <text x="73" y="52" textAnchor="middle" fontFamily="Archivo" fontWeight="800" fontSize="16" fill={C.crema}>$</text>
            </g>
          </g>
        )}
      </svg>
      {texto > 0 && (
        <div style={{position: 'absolute', left: '8%', right: '8%', top: '12%', padding: '6px 0', textAlign: 'center', background: '#E0402A', color: '#fff',
          fontWeight: 900, fontSize: w * 0.15, lineHeight: 1, transform: `rotate(-8deg) scale(${lerp(0.6, 1, texto)})`, opacity: texto}}>50% OFF</div>
      )}
    </div>
  );
};

// ---------- 1 · Gancho (0.2 – 5.45) ----------
const Gancho: React.FC<{t: number}> = ({t}) => {
  const resto = prog(t, 4.2, 0.5);
  return (
    <Anim sp={sp(0.2, 5.4)} style={{left: L, top: Y(410), width: Wd, height: 410}}>
      <div style={{...card(410, '32px 40px'), display: 'flex', flexDirection: 'column', gap: 22}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <svg width="40" height="40" viewBox="0 0 40 40">
            <circle cx="20" cy="22" r="15" fill="none" stroke="rgba(242,235,221,0.25)" strokeWidth="4" />
            <circle cx="20" cy="22" r="15" fill="none" stroke={C.ambar} strokeWidth="4" strokeLinecap="round" transform="rotate(-90 20 22)"
              strokeDasharray={94.2} strokeDashoffset={94.2 * prog(t, 0.3, 5, (x) => x)} />
            <rect x="16" y="2" width="8" height="4" rx="1.5" fill={C.crema} />
          </svg>
          <Eti t={t} at={0.22}>En 40 segundos</Eti>
        </div>
        <div style={{display: 'flex', alignItems: 'baseline', flexWrap: 'wrap'}}>
          <Revela t={t} at={1.44} texto="Cómo elegir la" size={56} weight={800} />
          <div style={{opacity: prog(t, 1.95, 0.3)}}>{t > 1.95 && <Marcador t={t} at={2.13} size={56} weight={800}>primera foto</Marcador>}</div>
        </div>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 14, position: 'relative'}}>
          {[0, 1, 2, 3, 4].map((i) => {
            const on = i === 0;
            return (
              <Pop key={i} t={t} at={2.75 + i * 0.07} from={0.7}>
                <div style={{position: 'relative', borderRadius: 14, outline: on ? `4px solid ${prog(t, 3.03, 0.3) > 0.5 ? C.ambar : 'transparent'}` : 'none', outlineOffset: 3,
                  opacity: on ? 1 : lerp(1, 0.35, resto), transform: on ? `scale(${lerp(1, 1.08, resto)})` : undefined, transformOrigin: 'bottom left'}}>
                  <Foto w={118} h={148} tipo={(['taza', 'detalle', 'uso', 'precio', 'taza'] as const)[i]} vapor={i === 4 ? 1 : 0} />
                </div>
              </Pop>
            );
          })}
          <div style={{position: 'absolute', left: 160, top: 52, opacity: resto, transform: `translateX(${(1 - resto) * -16}px)`}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '8px 16px', borderRadius: 999, background: C.ambar}}>
              <svg width="30" height="20" viewBox="0 0 30 20"><path d="M2 10 C8 2 22 2 28 10 C22 18 8 18 2 10 Z" {...st} stroke={C.crema} strokeWidth={2.5} /><circle cx="15" cy="10" r="3.6" fill={C.crema} /></svg>
              <span style={{fontWeight: 700, fontSize: 26, color: C.crema}}>la que todos ven</span>
            </div>
          </div>
        </div>
      </div>
    </Anim>
  );
};

// ---------- 2 · Tapa de libro → teléfono (5.75 – 14.85) ----------
const Libro: React.FC<{t: number}> = ({t}) => {
  const gris = prog(t, 8.4, 0.5);
  const sacude = t > 9.55 && t < 10.15 ? Math.sin((t - 9.55) * 40) * 3 * (1 - (t - 9.55) / 0.6) : 0;
  return (
    <div style={{position: 'relative', width: 210, height: 270, transform: `rotate(${-4 + sacude}deg)`}}>
      {/* hojas */}
      <div style={{position: 'absolute', left: 14, top: 8, width: 190, height: 258, borderRadius: '4px 10px 10px 4px', background: C.crema300}} />
      <div style={{position: 'absolute', left: 10, top: 4, width: 190, height: 258, borderRadius: '4px 10px 10px 4px', background: C.crema150}} />
      {/* tapa */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 192, height: 258, borderRadius: '4px 12px 12px 4px', overflow: 'hidden', background: C.esp700,
        boxShadow: '0 14px 30px rgba(0,0,0,0.4)'}}>
        <div style={{position: 'absolute', left: 16, top: 14}}><Foto w={166} h={230} gris={gris} radius={6} /></div>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 14, background: C.espresso}} />
      </div>
      {/* candado: no se abre */}
      <div style={{position: 'absolute', right: -14, top: 106, opacity: prog(t, 9.6, 0.35), transform: `scale(${lerp(0.5, 1, prog(t, 9.6, 0.45, EBACK))})`}}>
        <svg width="56" height="64" viewBox="0 0 28 32"><path d="M8 14 V9 a6 6 0 0 1 12 0 V14" fill="none" stroke={C.crema} strokeWidth="3" /><rect x="4" y="14" width="20" height="16" rx="4" fill={C.ambar} /></svg>
      </div>
    </div>
  );
};
const Telefono: React.FC<{t: number}> = ({t}) => {
  const scroll = prog(t, 11.0, 1.2, EMOVE) * 120 + prog(t, 14.13, 0.45, EMOVE) * 520;
  const reloj = prog(t, 12.55, 1.0, (x) => x);
  return (
    <div style={{position: 'relative', width: 190, height: 330, borderRadius: 30, background: C.espresso, border: `5px solid ${C.esp500}`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 12, right: 12, top: 18 - scroll, display: 'flex', flexDirection: 'column', gap: 12}}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} style={{display: 'flex', flexDirection: 'column', gap: 6}}>
            <div style={{display: 'flex', gap: 6, alignItems: 'center'}}><div style={{width: 16, height: 16, borderRadius: 8, background: C.esp500}} /><div style={{width: 60, height: 6, borderRadius: 3, background: C.esp500}} /></div>
            <Foto w={156} h={190} gris={i === 1 ? 0 : 0.6} ruido={i % 2 ? 0 : 0.8} recorte={i % 3 === 0 ? 0.7 : 0} tipo="taza" radius={8} />
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 70, right: 70, top: 8, height: 8, borderRadius: 4, background: '#000'}} />
      {/* 1 segundo */}
      <div style={{position: 'absolute', left: 45, top: 115, width: 100, height: 100, opacity: prog(t, 12.48, 0.3) * (1 - prog(t, 14.1, 0.2))}}>
        <svg width="100" height="100" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="46" fill="rgba(26,20,16,0.85)" />
          <circle cx="50" cy="50" r="40" fill="none" stroke={C.ambar} strokeWidth="7" strokeLinecap="round" transform="rotate(-90 50 50)"
            strokeDasharray={251} strokeDashoffset={251 * (1 - reloj)} />
          <text x="50" y="61" textAnchor="middle" fontFamily="Archivo" fontWeight="800" fontSize="32" fill={C.crema}>1 s</text>
        </svg>
      </div>
    </div>
  );
};
const TapaLibro: React.FC<{t: number}> = ({t}) => {
  const f = prog(t, 10.85, 0.6, EMOVE);
  return (
    <Anim sp={sp(5.75, 14.8)} style={{left: L, top: Y(420), width: Wd, height: 420}}>
      <div style={{...card(420, '34px 44px'), overflow: 'hidden'}}>
        {/* fase A: libro */}
        <div style={{position: 'absolute', inset: '30px 40px', display: 'flex', alignItems: 'center', gap: 40, opacity: 1 - f, transform: `translateX(${-f * 120}px)`}}>
          <Pop t={t} at={6.85} from={0.7}><Libro t={t} /></Pop>
          <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 12}}>
            <Eti t={t} at={5.8}>La primera foto es</Eti>
            <div style={{display: 'flex', alignItems: 'baseline', flexWrap: 'wrap'}}>
              <div style={{opacity: prog(t, 6.75, 0.3)}}>{t > 6.75 && <Marcador t={t} at={6.93} size={50} weight={800}>la tapa</Marcador>}</div>
              <Revela t={t} at={7.17} texto="de un libro" size={50} weight={800} style={{marginLeft: 10}} />
            </div>
            <div style={{height: 2, background: 'rgba(242,235,221,0.16)', transform: `scaleX(${prog(t, 7.8, 0.6)})`, transformOrigin: 'left'}} />
            <Revela t={t} at={8.4} texto="Si no te llama," size={36} weight={500} color={TEMA.textoSuave} />
            <Revela t={t} at={9.6} texto="ni lo abrís" size={42} weight={800} />
          </div>
        </div>
        {/* fase B: teléfono */}
        <div style={{position: 'absolute', inset: '30px 44px', display: 'flex', alignItems: 'center', gap: 44, opacity: f, transform: `translateX(${(1 - f) * 120}px)`}}>
          {f > 0 && <Telefono t={t} />}
          <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 18}}>
            <Eti t={t} at={10.95}>En el teléfono</Eti>
            <Revela t={t} at={11.6} texto="La gente decide en" size={44} weight={500} color={TEMA.textoSuave} />
            <div style={{opacity: prog(t, 12.35, 0.3)}}>{t > 12.35 && <Marcador t={t} at={12.48} size={64} weight={800}>un segundo</Marcador>}</div>
            <Eti t={t} at={13.3} color={C.crema}>si se queda</Eti>
            <Eti t={t} at={14.13}>o pasa de largo ↑</Eti>
          </div>
        </div>
      </div>
    </Anim>
  );
};

// ---------- 3 · La regla (15.1 – 22.25) ----------
const Regla: React.FC<{t: number}> = ({t}) => {
  const rec = 1 - prog(t, 16.71, 0.7, EMOVE);
  const ruido = 1 - prog(t, 19.35, 0.6);
  const tx = 1 - prog(t, 20.58, 0.4);
  const fila = (txt: string, at: number) => (
    <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
      <Check t={t} at={at} />
      <Revela t={t} at={at - 0.25} texto={txt} size={42} weight={700} />
    </div>
  );
  return (
    <Anim sp={sp(15.1, 22.22)} style={{left: L, top: Y(420), width: Wd, height: 420}}>
      <div style={{...card(420, '34px 40px'), display: 'flex', alignItems: 'center', gap: 40}}>
        <Pop t={t} at={15.6} from={0.7} style={{position: 'relative'}}>
          <Foto w={230} h={300} recorte={rec} ruido={ruido} texto={tx} />
          {/* tachado del cartel */}
          <svg width="230" height="300" viewBox="0 0 230 300" style={{position: 'absolute', left: 0, top: 0, opacity: tx}}>
            <Trazo t={t} at={20.4} dur={0.25} d="M30 34 L200 100" largo={185} ancho={7} color={C.crema} />
          </svg>
        </Pop>
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 22}}>
          <Eti t={t} at={15.2}>La primera foto</Eti>
          {fila('Producto entero', 17.04)}
          {fila('Fondo limpio', 19.65)}
          {fila('Sin texto encima', 20.91)}
        </div>
      </div>
      {/* "como ya te enseñé": portada real del reel de fondo blanco */}
      <div style={{position: 'absolute', right: -24, top: -150, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
        <Pop t={t} at={21.37} from={0.6}>
          <Img src={PORTADA} style={{width: 112, height: 199, borderRadius: 12, display: 'block', transform: 'rotate(5deg)',
            boxShadow: '0 16px 30px rgba(0,0,0,0.45)', outline: '2px solid rgba(242,235,221,0.3)'}} />
        </Pop>
        <Eti t={t} at={21.5} size={18} color={C.ambar300}>Reel anterior</Eti>
      </div>
    </Anim>
  );
};

// ---------- 4 · Lo demás va después (22.4 – 28.15) ----------
const Siguen: React.FC<{t: number}> = ({t}) => {
  const items: [FotoP['tipo'], string, number][] = [['detalle', 'Detalle', 22.47], ['uso', 'Uso', 23.25], ['precio', 'Precio', 24.39]];
  return (
    <Anim sp={sp(22.42, 28.12)} style={{left: L, top: Y(430), width: Wd, height: 430}}>
      <div style={{...card(430, '30px 36px'), display: 'flex', flexDirection: 'column', gap: 20}}>
        <div style={{display: 'flex', gap: 16, alignItems: 'flex-start'}}>
          <Pop t={t} at={22.5} from={0.8} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
            <div style={{borderRadius: 14, outline: `4px solid ${C.ambar}`, outlineOffset: 3}}><Foto w={150} h={190} /></div>
            <div style={{...etiqueta, fontSize: 22, color: C.ambar300}}>1ª</div>
          </Pop>
          <svg width="30" height="190" viewBox="0 0 30 190" style={{overflow: 'visible', flexShrink: 0}}>
            <Trazo t={t} at={25.2} dur={0.35} d="M4 95 C12 92 20 98 26 95 M18 86 L27 95 L18 104" largo={50} ancho={4} color={C.crema} />
          </svg>
          {items.map(([tipo, txt, at]) => (
            <Pop key={txt} t={t} at={at} from={0.7} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
              <Foto w={150} h={190} tipo={tipo} vapor={tipo === 'uso' ? 1 : 0} />
              <div style={{...etiqueta, fontSize: 22, color: C.crema}}>{txt}</div>
            </Pop>
          ))}
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <Revela t={t} at={25.2} texto="Van en las fotos que siguen" size={42} weight={800} />
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: -6}}>
          <Pop t={t} at={26.94} from={0.4}>
            <svg width="30" height="28" viewBox="0 0 24 22"><path d="M12 21 C4 15 1 11 1 7 a5.5 5.5 0 0 1 11 -1.5 A5.5 5.5 0 0 1 23 7 c0 4 -3 8 -11 14 Z" fill={C.ambar} /></svg>
          </Pop>
          <Eti t={t} at={26.22} size={22}>para quien ya se interesó</Eti>
        </div>
      </div>
    </Anim>
  );
};

// ---------- 5 · La prueba (28.4 – 38.1) ----------
const Prueba: React.FC<{t: number}> = ({t}) => {
  const viaje = prog(t, 33.4, 0.6, EMOVE);
  const duda = prog(t, 36.85, 0.35, EBACK);
  const cambio = prog(t, 37.44, 0.55, EMOVE);
  const ok = prog(t, 37.85, 0.35, EBACK);
  const tiembla = t > 36.85 && t < 37.4 ? Math.sin((t - 36.85) * 45) * 4 : 0;
  return (
    <Anim sp={sp(28.42, 38.12)} style={{left: L, top: Y(420), width: Wd, height: 420}}>
      <div style={{...card(420, '30px 40px'), display: 'flex', flexDirection: 'column', gap: 18}}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 16}}>
          <div style={{opacity: prog(t, 28.95, 0.3)}}>{t > 28.95 && <Marcador t={t} at={29.1} size={52} weight={800}>La prueba</Marcador>}</div>
          <Revela t={t} at={30.1} texto="¿elegiste bien?" size={40} weight={500} color={TEMA.textoSuave} />
        </div>
        <div style={{position: 'relative', flex: 1}}>
          {/* persona que no sabe qué vendés */}
          <Pop t={t} at={31.77} from={0.6} style={{position: 'absolute', right: 30, top: 40}}>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
              <svg width="130" height="130" viewBox="0 0 84 84">
                <circle cx="42" cy="42" r="42" fill={C.esp700} />
                <circle cx="42" cy="34" r="15" fill={C.crema400} /><path d="M14 84 C16 60 68 60 70 84 Z" fill={C.crema400} />
              </svg>
              <Eti t={t} at={32.0} size={20}>no sabe qué vendés</Eti>
            </div>
          </Pop>
          {/* globo: ¿entendés? → ¿? */}
          <Pop t={t} at={34.45} from={0.5} style={{position: 'absolute', right: 150, top: -6, transformOrigin: 'right bottom'}}>
            <div style={{padding: '12px 20px', borderRadius: '22px 22px 4px 22px', background: duda > 0.05 ? C.ambar : C.crema, color: duda > 0.05 ? C.crema : C.espresso,
              fontWeight: 800, fontSize: 30, whiteSpace: 'nowrap', transform: `rotate(${tiembla}deg)`}}>
              {ok > 0.05 ? '¡Una taza!' : duda > 0.05 ? 'Mmm… ¿?' : '¿Qué vendo?'}
            </div>
          </Pop>
          {/* la foto viaja hacia la persona y, si duda, se cambia */}
          <div style={{position: 'absolute', left: lerp(0, 150, viaje), top: 10, opacity: prog(t, 33.4, 0.3), transform: `rotate(${lerp(-6, 3, viaje)}deg)`}}>
            <div style={{position: 'relative', width: 160, height: 205}}>
              <div style={{position: 'absolute', inset: 0, opacity: 1 - cambio, transform: `translateY(${cambio * 40}px) rotate(${-cambio * 12}deg)`}}>
                <Foto w={160} h={205} recorte={0.85} ruido={0.9} texto={1} />
              </div>
              <div style={{position: 'absolute', inset: 0, opacity: cambio, transform: `translateY(${(1 - cambio) * -40}px)`}}>
                <Foto w={160} h={205} />
              </div>
              <div style={{position: 'absolute', right: -16, bottom: -14, opacity: ok, transform: `scale(${lerp(0.4, 1, ok)})`}}>
                <div style={{width: 50, height: 50, borderRadius: 25, background: C.ambar, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <svg width="28" height="28" viewBox="0 0 20 20"><path d="M4 10 L8.5 14.5 L16 6" fill="none" stroke={C.crema} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
              </div>
            </div>
          </div>
          <div style={{position: 'absolute', left: 0, bottom: -4, display: 'flex', gap: 12, alignItems: 'center'}}>
            <Eti t={t} at={36.9} color={C.crema}>Si duda,</Eti>
            <Eti t={t} at={37.44} color={C.ambar300}>cambiala</Eti>
          </div>
        </div>
      </div>
    </Anim>
  );
};

// ---------- 6 · Cierre: guardá este video (38.3 – fin) ----------
const Cierre: React.FC<{t: number}> = ({t}) => {
  const fill = prog(t, 38.6, 0.35);
  const golpe = Math.sin(Math.PI * clamp((t - 38.6) / 0.3)) * 0.12;
  return (
    <Anim sp={sp(38.3, 999)} style={{left: L, top: Y(330), width: Wd, height: 330}}>
      <div style={{...card(330, '34px 44px'), display: 'flex', alignItems: 'center', gap: 36}}>
        <Pop t={t} at={38.35} from={0.6}>
          <div style={{width: 150, height: 150, borderRadius: 34, background: 'rgba(242,235,221,0.08)', border: '1.5px solid rgba(242,235,221,0.18)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <svg width="76" height="76" viewBox="0 0 24 24" style={{transform: `scale(${1 + golpe})`}}>
              <path d="M6 3.5h12v17l-6-4.2-6 4.2Z" fill={`rgba(200,135,58,${fill})`} stroke={C.crema} strokeWidth="1.8" strokeLinejoin="round" />
            </svg>
          </div>
        </Pop>
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 16}}>
          <Revela t={t} at={38.37} texto="Guardá este video" size={54} weight={800} />
          <Eti t={t} at={39.39} size={22}>para tu próxima publicación</Eti>
          <div style={{opacity: prog(t, 40.6, 0.5), transform: `translateY(${(1 - prog(t, 40.6, 0.5)) * 12}px)`}}>
            <Img src={LOGO_FARA} style={{height: 38, opacity: 0.85}} />
          </div>
        </div>
      </div>
    </Anim>
  );
};

export const Delante: React.FC = () => {
  const t = useT();
  return (
    <>
      <Gancho t={t} />
      <TapaLibro t={t} />
      <Regla t={t} />
      <Siguen t={t} />
      <Prueba t={t} />
      <Cierre t={t} />
    </>
  );
};
