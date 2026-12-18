// Gráficos del reel "Fotos iguales". Cortes: 3.24, 8.81, 12.51, 16.08, 22.69, 25.13, 27.46, 35.54, 38.71, 40.74, 43.94, 48.78.
// Lenguaje de movimiento único: todo entra desde abajo con curva FÁRA y leve asentamiento, sale hacia arriba más rápido;
// grupos escalonados a 70 ms; textos revelados con máscara; ninguna entrada/salida cruza un corte.
import React from 'react';
import {Easing, Img} from 'remotion';
import {useT, Anim, Marcador, Trazo, prog, lerp, clamp, EMOVE, EIO, Spec} from './kit';
import {TEMA} from './tema';
import {C, etiqueta} from '../sistemas/fara/tema';
import {LOGO_FARA} from '../sistemas/fara/logo';

export const Detras: React.FC = () => null;

// ---------- Base ----------
const EBACK = Easing.bezier(0.34, 1.45, 0.64, 1); // asentamiento: se pasa apenas y vuelve
const L = 150, Wd = 780;
const Y = (h: number) => 1290 - h / 2; // todas las tarjetas centradas en y 1290: arriba de los subtítulos libres, abajo dentro del margen seguro (1500)
const sp = (a: number, b: number, extra: Partial<Spec> = {}): Spec =>
  ({in: a, out: b, dy: 70, s0: 0.96, oy: -40, s1: 0.98, inDur: 0.6, outDur: 0.3, ...extra});
const card = (h: number, pad = '30px 38px'): React.CSSProperties =>
  ({...TEMA.tarjeta, position: 'absolute', inset: 0, height: h, padding: pad, boxSizing: 'border-box'});
const st = {fill: 'none', stroke: C.crema, strokeWidth: 4.5, strokeLinecap: 'round', strokeLinejoin: 'round'} as const;

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, p: number) => {
  const A = hex(a), B = hex(b);
  return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], p))).join(',')})`;
};

// Texto revelado con máscara: cada palabra sube desde debajo de una línea invisible, escalonada.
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
// Aparición con asentamiento (escala con rebote leve), para íconos y piezas sueltas.
const Pop: React.FC<{t: number; at: number; children: React.ReactNode; style?: React.CSSProperties; from?: number}> = ({t, at, children, style, from = 0.55}) => {
  const p = clamp((t - at) / 0.5);
  const s = lerp(from, 1, EBACK(p));
  return <div style={{opacity: clamp(p * 2.2), transform: `scale(${s})`, ...style}}>{children}</div>;
};

// "Foto de producto" dibujada: fondo + sombra + frasco. bg y prod cambian el look.
const Foto: React.FC<{w: number; h: number; bg: string; prod?: string; px?: number; py?: number; ps?: number; borde?: string; sol?: boolean; mesa?: boolean}> =
  ({w, h, bg, prod = C.espresso, px = 0.5, py = 0.62, ps = 1, borde, sol, mesa}) => {
    const u = Math.min(w, h) * 0.28 * ps;
    const cx = w * px, cy = h * py;
    return (
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{display: 'block', borderRadius: 14, overflow: 'hidden', boxShadow: '0 14px 30px rgba(0,0,0,0.35)', outline: borde}}>
        <rect width={w} height={h} fill={bg} />
        {mesa && <><rect y={h * 0.7} width={w} height={h * 0.3} fill={C.ambar700} /><path d={`M0 ${h * 0.8} H${w} M0 ${h * 0.9} H${w}`} stroke="rgba(0,0,0,0.25)" strokeWidth={3} /></>}
        {sol && <circle cx={w * 0.8} cy={h * 0.2} r={w * 0.13} fill="#FFE2A8" />}
        <ellipse cx={cx + (sol ? u * 0.5 : 0)} cy={cy + u * 1.02} rx={u * (sol ? 1.1 : 0.75)} ry={u * 0.14} fill="rgba(0,0,0,0.28)" />
        <rect x={cx - u * 0.42} y={cy - u * 1.1} width={u * 0.84} height={u * 0.3} rx={u * 0.06} fill={C.ambar} />
        <rect x={cx - u * 0.6} y={cy - u * 0.8} width={u * 1.2} height={u * 1.82} rx={u * 0.22} fill={prod} />
        <rect x={cx - u * 0.38} y={cy - u * 0.2} width={u * 0.76} height={u * 0.6} rx={u * 0.06} fill={C.crema} opacity={0.9} />
      </svg>
    );
  };

// ---------- 1 · Gancho: marca vs improvisado (0.25 – 3.24) ----------
const Gancho: React.FC<{t: number}> = ({t}) => {
  const ordenada = [0, 1, 2, 3];
  const caos = [
    {bg: '#FFFFFF', r: -7, x: -6, y: 4, ps: 1.2, px: 0.35},
    {bg: C.esp500, r: 5, x: 8, y: -6, ps: 0.8, px: 0.6},
    {bg: C.ambar300, r: 9, x: -4, y: 10, ps: 1, px: 0.5, sol: true},
    {bg: C.crema400, r: -4, x: 6, y: -2, ps: 0.7, px: 0.7, mesa: true},
  ];
  const T = 132;
  return (
    <Anim sp={sp(0.25, 2.94)} style={{left: L, top: Y(410), width: Wd, height: 410}}>
      <div style={{...card(410, '30px 40px'), display: 'flex', gap: 40}}>
        {[0, 1].map((lado) => (
          <div key={lado} style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
            <div style={{display: 'grid', gridTemplateColumns: `${T}px ${T}px`, gap: 12}}>
              {(lado === 0 ? ordenada : caos).map((c, i) => {
                const at = (lado === 0 ? 0.45 : 1.95) + i * 0.07;
                if (lado === 0) return <Pop key={i} t={t} at={at}><Foto w={T} h={T} bg={C.crema} /></Pop>;
                const k = c as typeof caos[0];
                return (
                  <Pop key={i} t={t} at={at} style={{transform: undefined}}>
                    <div style={{transform: `translate(${k.x}px, ${k.y}px) rotate(${k.r * prog(t, at, 0.6, EBACK)}deg)`}}>
                      <Foto w={T} h={T} bg={k.bg} ps={k.ps} px={k.px} sol={k.sol} mesa={k.mesa} />
                    </div>
                  </Pop>
                );
              })}
            </div>
            {lado === 0
              ? <div style={{height: 50}}>{t > 1.55 && <Marcador t={t} at={1.6} size={38} weight={800}>MARCA</Marcador>}</div>
              : <div style={{height: 50, display: 'flex', alignItems: 'center'}}><Eti t={t} at={2.37} size={30}>Improvisado</Eti></div>}
          </div>
        ))}
        <div style={{position: 'absolute', left: '50%', top: 40, bottom: 40, width: 2, background: 'rgba(242,235,221,0.16)', transform: `scaleY(${prog(t, 0.6, 0.6)})`}} />
      </div>
    </Anim>
  );
};

// ---------- 2 · Que todas se parezcan (3.45 – 8.81) ----------
const Parecidas: React.FC<{t: number}> = ({t}) => {
  const k = prog(t, 5.91, 0.75, EMOVE);
  const ini = [
    {bg: '#FFFFFF', r: -8, y: 22, s: 1.12, px: 0.35, ps: 1.25},
    {bg: C.esp500, r: 6, y: -18, s: 0.86, px: 0.62, ps: 0.75},
    {bg: C.ambar300, r: -3, y: 10, s: 1.0, px: 0.5, ps: 1.05},
  ];
  const line = prog(t, 6.57, 0.55);
  return (
    <Anim sp={sp(3.45, 8.48)} style={{left: L, top: Y(420), width: Wd, height: 420}}>
      <div style={{...card(420), display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
        <div style={{alignSelf: 'flex-start'}}><Eti t={t} at={4.2}>Detalle muy importante</Eti></div>
        <div style={{display: 'flex', gap: 26, height: 220, alignItems: 'center'}}>
          {ini.map((c, i) => (
            <Pop key={i} t={t} at={3.75 + i * 0.07}>
              <div style={{transform: `translateY(${c.y * (1 - k)}px) rotate(${c.r * (1 - k)}deg) scale(${lerp(c.s, 1, k)})`}}>
                <Foto w={200} h={200} bg={mix(c.bg === '#FFFFFF' ? '#FFFFFF' : c.bg, C.crema, k)} px={lerp(c.px, 0.5, k)} ps={lerp(c.ps, 1, k)} />
              </div>
            </Pop>
          ))}
        </div>
        <svg width="660" height="40" viewBox="0 0 660 40" style={{marginTop: -6}}>
          <Trazo t={t} at={6.57} dur={0.55} d="M10 20 H650" largo={640} ancho={5} />
          {[110, 330, 550].map((x, i) => <circle key={i} cx={x} cy={20} r={9} fill={C.ambar} opacity={clamp(line * 3 - i * 0.6)} />)}
        </svg>
      </div>
    </Anim>
  );
};

// ---------- 3 · Camisetas: picado vs equipo (8.95 – 16.08) ----------
const CAMI = 'M30 8 L18 14 L6 30 L16 40 L24 34 V92 H76 V34 L84 40 L94 30 L82 14 L70 8 Q50 20 30 8 Z';
const Camiseta: React.FC<{estilo: number; equipo: number; n: number}> = ({estilo, equipo, n}) => {
  const id = `ray${estilo}`;
  const fills = [C.crema, C.esp500, `url(#${id})`, 'none', C.crema400];
  const f = equipo ? C.ambar : fills[estilo];
  return (
    <svg width="120" height="120" viewBox="0 0 100 100" style={{overflow: 'visible'}}>
      <defs><pattern id={id} width="12" height="12" patternUnits="userSpaceOnUse"><rect width="6" height="12" fill={C.crema} /><rect x="6" width="6" height="12" fill={C.esp700} /></pattern></defs>
      <path d={CAMI} fill={f} stroke={equipo ? C.ambar300 : C.crema} strokeWidth={3} strokeLinejoin="round" />
      {(equipo || estilo === 4) && <text x="50" y="70" textAnchor="middle" fontFamily="Archivo" fontWeight={800} fontSize={30} fill={equipo ? C.crema : C.espresso}>{equipo ? n : 7}</text>}
      {!equipo && estilo === 1 && <circle cx="50" cy="55" r="10" fill={C.crema} />}
    </svg>
  );
};
const Camisetas: React.FC<{t: number}> = ({t}) => {
  const swap = prog(t, 14.9, 0.3);
  return (
    <Anim sp={sp(8.95, 15.76)} style={{left: L, top: Y(330), width: Wd, height: 330}}>
      <div style={{...card(330), display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
        <div style={{display: 'flex', gap: 22, marginTop: 10}}>
          {[0, 1, 2, 3, 4].map((i) => {
            const f = prog(t, 13.68 + i * 0.07, 0.42, EIO);
            const sx = Math.abs(Math.cos(Math.PI * f));
            const lift = Math.sin(Math.PI * f) * -18;
            return (
              <Pop key={i} t={t} at={9.24 + i * 0.07}>
                <div style={{transform: `translateY(${lift}px) scaleX(${Math.max(0.02, sx)})`}}>
                  <Camiseta estilo={i} equipo={f > 0.5 ? 1 : 0} n={i + 1} />
                </div>
              </Pop>
            );
          })}
        </div>
        <div style={{position: 'relative', height: 70, width: '100%', display: 'flex', justifyContent: 'center'}}>
          <div style={{position: 'absolute', opacity: 1 - swap, transform: `translateY(${-swap * 20}px)`}}>
            <Revela t={t} at={11.37} texto="Picado entre amigos" size={50} weight={600} color={TEMA.textoSuave} />
          </div>
          <div style={{position: 'absolute', opacity: swap}}>
            {t > 14.9 && <Marcador t={t} at={15.0} size={50} weight={800}>Equipo profesional</Marcador>}
          </div>
        </div>
      </div>
    </Anim>
  );
};

// ---------- 4 · Rejunte (17.85 – 22.69) ----------
const Rejunte: React.FC<{t: number}> = ({t}) => {
  const fotos = [
    {at: 18.03, dx: -260, r: -9, x: -150, y: 10, cap: 'Fondo blanco', bg: '#FFFFFF'},
    {at: 19.2, dx: 260, r: 7, x: 140, y: -14, cap: 'Mesa de la cocina', bg: C.crema150, mesa: true},
    {at: 20.52, dx: 0, r: -3, x: 0, y: 30, cap: 'Abajo del sol', bg: C.ambar300, sol: true},
  ];
  const sello = clamp((t - 21.99) / 0.38);
  const shake = t > 21.99 && t < 22.3 ? Math.sin((t - 21.99) * 90) * 6 * (1 - (t - 21.99) / 0.31) : 0;
  return (
    <Anim sp={sp(17.85, 22.38, {dy: 0, s0: 1, inDur: 0.01})} style={{left: 0, top: 1090, width: 1080, height: 420}}>
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${shake}px)`}}>
        {fotos.map((f, i) => {
          const p = prog(t, f.at, 0.55);
          const pr = prog(t, f.at, 0.65, EBACK);
          return (
            <div key={i} style={{position: 'absolute', left: 540 - 125 + f.x, top: 40 + f.y, opacity: clamp(p * 2),
              transform: `translate(${f.dx * (1 - p)}px, ${(1 - p) * 120}px) rotate(${f.r * pr}deg)`}}>
              <div style={{background: C.crema, padding: '12px 12px 0', borderRadius: 16, boxShadow: '0 24px 50px rgba(0,0,0,0.45)'}}>
                <Foto w={226} h={226} bg={f.bg} mesa={f.mesa} sol={f.sol} />
                <div style={{fontWeight: 600, fontSize: 26, color: C.espresso, textAlign: 'center', padding: '14px 0 16px', whiteSpace: 'nowrap'}}>{f.cap}</div>
              </div>
            </div>
          );
        })}
        {sello > 0 && (
          <div style={{position: 'absolute', left: 540 - 250, top: 150, width: 500, textAlign: 'center',
            opacity: clamp(sello * 3), transform: `rotate(-8deg) scale(${lerp(1.7, 1, EBACK(sello))})`}}>
            <span style={{display: 'inline-block', padding: '10px 34px', border: `7px solid ${C.ambar}`, borderRadius: 18, background: 'rgba(26,20,16,0.88)',
              color: C.ambar300, fontWeight: 800, fontSize: 92, letterSpacing: '0.06em'}}>REJUNTE</span>
          </div>
        )}
      </div>
    </Anim>
  );
};

// ---------- 5 · 4 pasos (22.85 – 24.95) ----------
const CuatroPasos: React.FC<{t: number}> = ({t}) => (
  <Anim sp={sp(22.85, 24.83)} style={{left: 240, top: Y(210), width: 600, height: 210}}>
    <div style={{...card(210), display: 'flex', alignItems: 'center', gap: 34}}>
      <div style={{display: 'grid', gridTemplateColumns: '56px 56px', gap: 10}}>
        {[0, 1, 2, 3].map((i) => (
          <Pop key={i} t={t} at={23.1 + i * 0.07}>
            <div style={{width: 56, height: 56, borderRadius: 14, background: prog(t, 24.33 + i * 0.07, 0.25) > 0.5 ? C.ambar : 'rgba(242,235,221,0.14)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 28, color: C.crema}}>{i + 1}</div>
          </Pop>
        ))}
      </div>
      <div>
        <Eti t={t} at={23.3}>Para que salgan igual</Eti>
        <Revela t={t} at={24.33} texto="Hacé esto" size={66} weight={800} />
      </div>
    </div>
  </Anim>
);

// ---------- Paso: tarjeta común con barra de progreso de 4 tramos ----------
const Paso: React.FC<{a: number; b: number; n: number; titulo: string; tAt: number; h?: number; children?: React.ReactNode; titulo2?: [string, number]}> =
  ({a, b, n, titulo, tAt, h = 330, children, titulo2}) => {
    const t = useT();
    const sw = titulo2 ? prog(t, titulo2[1], 0.35) : 0;
    return (
      <Anim sp={sp(a, b)} style={{left: L, top: Y(h), width: Wd, height: h}}>
        <div style={{...card(h, '26px 38px'), display: 'flex', flexDirection: 'column', gap: 16}}>
          <div style={{display: 'flex', gap: 8}}>
            {[1, 2, 3, 4].map((k) => (
              <div key={k} style={{flex: 1, height: 6, borderRadius: 3, background: 'rgba(242,235,221,0.14)', overflow: 'hidden'}}>
                <div style={{height: '100%', background: k < n ? C.crema300 : C.ambar, transformOrigin: 'left',
                  transform: `scaleX(${k < n ? 1 : k === n ? prog(t, a + 0.25, 0.6) : 0})`}} />
              </div>
            ))}
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <Eti t={t} at={a + 0.2}>{`Paso ${n} de 4`}</Eti>
          </div>
          <div style={{position: 'relative', height: 60}}>
            <div style={{position: 'absolute', opacity: 1 - sw, transform: `translateY(${-sw * 16}px)`}}><Revela t={t} at={tAt} texto={titulo} size={54} weight={800} /></div>
            {titulo2 && <div style={{position: 'absolute'}}><Revela t={t} at={titulo2[1] + 0.1} texto={titulo2[0]} size={54} weight={800} /></div>}
          </div>
          <div style={{flex: 1, position: 'relative'}}>{children}</div>
        </div>
      </Anim>
    );
  };

// Paso 1 · Iluminá el fondo + miniatura del reel anterior (25.25 – 27.16)
const Paso1: React.FC<{t: number}> = ({t}) => (
  <Paso a={25.25} b={27.16} n={1} titulo="Iluminá el fondo" tAt={25.62} h={300}>
    <div style={{position: 'absolute', right: 0, top: -140, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
      <Pop t={t} at={26.0}>
        <svg width="120" height="200" viewBox="0 0 120 200" style={{borderRadius: 14, boxShadow: '0 16px 30px rgba(0,0,0,0.4)'}}>
          <defs><radialGradient id="luzF" cx="0.5" cy="0.35" r="0.6"><stop offset="0" stopColor="#FFE6B8" /><stop offset="1" stopColor={C.ambar700} /></radialGradient></defs>
          <rect width="120" height="200" fill="url(#luzF)" />
          <path d="M40 150 Q60 120 80 150 V200 H40 Z" fill={C.espresso} /><circle cx="60" cy="112" r="16" fill={C.espresso} />
          <circle cx="60" cy="70" r="20" fill="rgba(26,20,16,0.55)" /><path d="M54 60 L70 70 L54 80 Z" fill={C.crema} />
        </svg>
      </Pop>
      <Eti t={t} at={26.3} size={18} color={C.ambar300}>Reel anterior</Eti>
    </div>
  </Paso>
);

// Paso 2 · Marcá el lugar: mesa vista desde arriba con cruces de cinta (27.6 – 35.24)
const Cruz: React.FC<{t: number; at: number}> = ({t, at}) => {
  const a = prog(t, at, 0.3), b = prog(t, at + 0.12, 0.3);
  return (
    <g>
      <rect x={-34} y={-7} width={68} height={14} rx={3} fill={C.ambar} transform={`rotate(45) scale(${a} 1)`} />
      <rect x={-34} y={-7} width={68} height={14} rx={3} fill={C.ambar} transform={`rotate(-45) scale(${b} 1)`} />
    </g>
  );
};
const Paso2: React.FC<{t: number}> = ({t}) => {
  const pulse = clamp((t - 35.04) / 0.5);
  return (
    <Paso a={27.6} b={35.24} n={2} titulo="Marcá el lugar" tAt={28.05} h={420}>
      <svg width="645" height="220" viewBox="0 0 704 240" style={{position: 'absolute', left: 0, top: 4}}>
        <rect x="2" y="2" width="700" height="236" rx="18" fill="rgba(242,235,221,0.06)" stroke="rgba(242,235,221,0.22)" strokeWidth={2} strokeDasharray="10 10" />
        <Trazo t={t} at={33.6} dur={0.7} d="M222 120 H486" largo={264} ancho={4} color={C.crema300} />
        {t > 33.6 && <path d="M222 120 H486" stroke={C.espresso} strokeWidth={6} strokeDasharray="4 14" />}
        <g transform="translate(180 120)"><Cruz t={t} at={28.47} />
          {pulse > 0 && pulse < 1 && <circle r={40 + pulse * 50} fill="none" stroke={C.ambar} strokeWidth={4} opacity={1 - pulse} />}
          <g opacity={prog(t, 29.88, 0.4)} transform={`translate(0 ${-30 * prog(t, 29.88, 0.5, EBACK)})`}>
            <rect x="-26" y="-36" width="52" height="60" rx="12" fill={C.crema} /><rect x="-16" y="-48" width="32" height="14" rx="4" fill={C.ambar} />
          </g>
        </g>
        <g transform="translate(530 120)"><Cruz t={t} at={30.84} />
          <g opacity={prog(t, 31.92, 0.4)} transform={`translate(0 ${-30 * prog(t, 31.92, 0.5, EBACK)})`}>
            <rect x="-22" y="-42" width="44" height="80" rx="9" fill="none" stroke={C.crema} strokeWidth={5} /><circle cx="0" cy="-26" r="5" fill={C.crema} />
          </g>
        </g>
        <text x="180" y="218" textAnchor="middle" fontFamily="Archivo" fontWeight={600} fontSize={24} letterSpacing="3" fill={C.crema300} opacity={prog(t, 29.88, 0.4)}>PRODUCTO</text>
        <text x="530" y="218" textAnchor="middle" fontFamily="Archivo" fontWeight={600} fontSize={24} letterSpacing="3" fill={C.crema300} opacity={prog(t, 31.92, 0.4)}>CELULAR</text>
        <g opacity={prog(t, 34.8, 0.4)}>
          <rect x="262" y="70" width="180" height="44" rx="22" fill={C.crema} />
          <text x="352" y="100" textAnchor="middle" fontFamily="Archivo" fontWeight={700} fontSize={24} fill={C.espresso}>Mismo lugar</text>
        </g>
      </svg>
    </Paso>
  );
};

// Paso 3 · Misma luz, misma hora: ventana + reloj que gira y se clava (35.7 – 38.41)
const Paso3: React.FC<{t: number}> = ({t}) => {
  const rayos = prog(t, 37.11, 0.5);
  const giro = prog(t, 36.9, 1.38, EMOVE);
  const ang = lerp(-540, 300, giro); // termina en las 10
  return (
    <Paso a={35.7} b={38.41} n={3} titulo="Misma luz, misma hora" tAt={35.85}>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 70}}>
        <Pop t={t} at={36.2}>
          <svg width="150" height="150" viewBox="0 0 100 100" style={{overflow: 'visible'}}>
            {[0, 1, 2].map((i) => <path key={i} d={`M${70 + i * 8} ${30 + i * 18} L${100 + i * 8} ${20 + i * 18}`} stroke={C.ambar300} strokeWidth={5} strokeLinecap="round" opacity={rayos} strokeDasharray="40" strokeDashoffset={40 * (1 - rayos)} />)}
            <rect x="10" y="10" width="60" height="80" rx="4" {...st} fill={`rgba(217,155,82,${0.25 * rayos})`} />
            <path d="M40 10 V90 M10 50 H70" {...st} />
          </svg>
        </Pop>
        <Pop t={t} at={36.5}>
          <svg width="150" height="150" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" {...st} />
            {Array.from({length: 12}, (_, i) => <path key={i} d="M50 14 V19" {...st} strokeWidth={3} transform={`rotate(${i * 30} 50 50)`} />)}
            <path d="M50 50 V30" stroke={C.crema} strokeWidth={5} strokeLinecap="round" transform={`rotate(${ang / 12 + 270} 50 50)`} />
            <path d="M50 50 V20" stroke={C.ambar} strokeWidth={4} strokeLinecap="round" transform={`rotate(${ang} 50 50)`} />
            <circle cx="50" cy="50" r="4" fill={C.ambar} />
          </svg>
        </Pop>
      </div>
    </Paso>
  );
};

// Paso 4 · Sacá muchas fotos (ráfaga) y elegí la mejor (38.9 – 43.64)
const Paso4: React.FC<{t: number}> = ({t}) => {
  const best = prog(t, 41.79, 0.5, EBACK);
  const cnt = Math.round(lerp(0, 36, prog(t, 39.87, 0.5)));
  return (
    <Paso a={38.9} b={43.64} n={4} titulo="Sacá muchas fotos" tAt={39.57} h={400} titulo2={['Elegí la mejor', 40.8]}>
      <div style={{position: 'absolute', left: 0, top: 0, display: 'flex', gap: 30, alignItems: 'center'}}>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(5, 92px)', gap: 10}}>
          {Array.from({length: 10}, (_, i) => {
            const at = 39.87 + i * 0.045;
            const f = clamp((t - at) / 0.12);
            const isBest = i === 6;
            const dim = 1 - 0.55 * prog(t, 41.6, 0.4) * (isBest ? 0 : 1);
            return (
              <div key={i} style={{opacity: t < at ? 0 : dim, position: 'relative',
                transform: `scale(${isBest ? 1 + 0.16 * best : 1})`, zIndex: isBest ? 2 : 1}}>
                <Foto w={92} h={92} bg={C.crema} px={0.45 + ((i * 37) % 10) / 100} ps={0.9 + ((i * 13) % 4) / 20} />
                <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: '#fff', opacity: 1 - f}} />
                {isBest && <div style={{position: 'absolute', inset: -5, borderRadius: 17, border: `5px solid ${C.ambar}`, opacity: best}} />}
                {isBest && <div style={{position: 'absolute', right: -14, top: -14, width: 36, height: 36, borderRadius: 18, background: C.ambar,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${best})`}}>
                  <svg width="20" height="20" viewBox="0 0 20 20"><path d="M4 10 L8.5 14.5 L16 6" fill="none" stroke={C.crema} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></svg></div>}
              </div>
            );
          })}
        </div>
        <div style={{textAlign: 'center', opacity: prog(t, 39.87, 0.3)}}>
          <div style={{fontWeight: 800, fontSize: 64, color: C.crema, fontVariantNumeric: 'tabular-nums', lineHeight: 1}}>{cnt}</div>
          <div style={{...etiqueta, fontSize: 20}}>fotos</div>
        </div>
      </div>
    </Paso>
  );
};

// Copiá todo: checklist que se tilda palabra por palabra (44.05 – 48.48)
const Checklist: React.FC<{t: number}> = ({t}) => {
  const items: [string, number][] = [['Iluminación', 44.46], ['Ángulo', 45.81], ['Fondo', 46.77], ['Tamaño', 47.7]];
  return (
    <Anim sp={sp(44.05, 48.48)} style={{left: L, top: Y(420), width: Wd, height: 420}}>
      <div style={{...card(420, '30px 40px'), display: 'flex', flexDirection: 'column', gap: 16}}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 16}}>
          <Revela t={t} at={44.12} texto="Copiá todo:" size={54} weight={800} />
          <Revela t={t} at={44.25} texto="lo mismo" size={54} weight={500} color={TEMA.textoSuave} />
        </div>
        {items.map(([txt, at], i) => {
          const p = prog(t, at - 0.12, 0.45);
          const c = prog(t, at + 0.05, 0.35, EBACK);
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 24, opacity: clamp(p * 1.6), transform: `translateY(${(1 - p) * 24}px)`}}>
              <div style={{width: 52, height: 52, borderRadius: 14, border: `3px solid ${c > 0.1 ? C.ambar : 'rgba(242,235,221,0.4)'}`,
                background: c > 0.1 ? C.ambar : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
                <svg width="30" height="30" viewBox="0 0 20 20"><path d="M4 10 L8.5 14.5 L16 6" fill="none" stroke={C.crema} strokeWidth={3}
                  strokeLinecap="round" strokeLinejoin="round" strokeDasharray="20" strokeDashoffset={20 * (1 - clamp(c))} /></svg>
              </div>
              <div style={{fontWeight: 600, fontSize: 48, color: C.crema}}>
                <span style={{...etiqueta, fontSize: 26, marginRight: 14}}>Misma</span>{txt.toLowerCase()}
              </div>
            </div>
          );
        })}
      </div>
    </Anim>
  );
};

// Cierre: logo + "Todas las semanas" + botón Seguime que se llena en ámbar (48.95 – fin)
const Cierre: React.FC<{t: number}> = ({t}) => {
  const btn = clamp((t - 52.95) / 0.35);
  const press = Math.sin(Math.PI * clamp((t - 52.95) / 0.25)) * 0.06;
  return (
    <Anim sp={sp(48.95, 999)} style={{left: L + 40, top: Y(340), width: Wd - 80, height: 340}}>
      <div style={{...card(340, '34px 40px'), display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
        <Pop t={t} at={49.15} from={0.8}><Img src={LOGO_FARA} style={{height: 64}} /></Pop>
        <Revela t={t} at={49.6} texto="Todas las semanas, fotos que venden" size={38} weight={600} color={TEMA.textoSuave} style={{textAlign: 'center'}} />
        <Pop t={t} at={51.84} from={0.7}>
          <div style={{transform: `scale(${1 - press})`, padding: '18px 48px', borderRadius: 999, display: 'flex', alignItems: 'center', gap: 14,
            border: `3px solid ${C.ambar}`, background: mix('#1A1410', C.ambar, btn), color: C.crema, fontWeight: 800, fontSize: 44}}>
            <svg width="34" height="34" viewBox="0 0 24 24"><path d={btn > 0.5 ? 'M5 12 L10 17 L19 7' : 'M12 5 V19 M5 12 H19'} fill="none" stroke={C.crema} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" /></svg>
            {btn > 0.5 ? 'Siguiendo' : 'Seguime'}
          </div>
        </Pop>
      </div>
    </Anim>
  );
};

export const Delante: React.FC = () => {
  const t = useT();
  return (
    <>
      <Gancho t={t} />
      <Parecidas t={t} />
      <Camisetas t={t} />
      <Rejunte t={t} />
      <CuatroPasos t={t} />
      <Paso1 t={t} />
      <Paso2 t={t} />
      <Paso3 t={t} />
      <Paso4 t={t} />
      <Checklist t={t} />
      <Cierre t={t} />
    </>
  );
};
