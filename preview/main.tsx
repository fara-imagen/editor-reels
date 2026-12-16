import React, {useRef, useEffect, useState, useMemo, memo} from 'react';
import {createRoot} from 'react-dom/client';
import {Player, PlayerRef} from '@remotion/player';
import {Reel} from '../src/Reel';
import {FPS, DUR, EVENTS} from '../src/data';
import {setAsset, setPreview} from '../src/assets';
setPreview(true);
setAsset((n) => (n === 'video' ? 'proxy.mp4' : n === 'persona' ? 'persona_proxy.webm' : n));

const N = Math.floor(DUR * FPS);
const fmt = (t: number) => `${Math.floor(t / 60)}:${(t % 60).toFixed(2).padStart(5, '0')}`;

const Vista = memo(React.forwardRef<PlayerRef, {rate: number; mb: boolean}>(({rate, mb}, ref) => {
  const props = useMemo(() => ({preview: true, mb}) as any, [mb]);
  return (
    <Player ref={ref} component={Reel} inputProps={props} durationInFrames={N}
      fps={FPS} compositionWidth={1080} compositionHeight={1920} controls clickToPlay playbackRate={rate}
      style={{height: 'min(84vh, 880px)', aspectRatio: '9 / 16', borderRadius: 14, overflow: 'hidden'}} />
  );
}));

const App = () => {
  const ref = useRef<PlayerRef>(null);
  const [f, setF] = useState(0);
  const [rate, setRate] = useState(1);
  const [mb, setMb] = useState(false);
  const [loop, setLoop] = useState<number | null>(null);
  useEffect(() => {
    const p = ref.current; if (!p) return;
    const on = (e: any) => setF(e.detail.frame);
    p.addEventListener('frameupdate', on); return () => p.removeEventListener('frameupdate', on);
  }, []);
  // repetir el tramo elegido
  useEffect(() => {
    if (loop === null) return;
    const ev = EVENTS[loop];
    if (f >= Math.round(ev.b * FPS)) ref.current?.seekTo(Math.round(ev.a * FPS));
  }, [f, loop]);
  useEffect(() => { setPreview(!mb); if (mb) ref.current?.pause(); }, [mb]);
  const go = (i: number) => {
    setLoop(i); ref.current?.seekTo(Math.round(EVENTS[i].a * FPS)); if (!mb) ref.current?.play();
  };
  const step = (d: number) => { ref.current?.pause(); ref.current?.seekTo(Math.max(0, Math.min(N - 1, f + d))); };
  const t = f / FPS;
  return (
    <div className="wrap">
      <div className="left">
        <Vista ref={ref} rate={rate} mb={mb} />
        <div className="tc">{fmt(t)} · cuadro {f}</div>
      </div>
      <div className="panel">
        <h1>Editor</h1>
        <div className="row">
          <button onClick={() => step(-1)} aria-label="Cuadro anterior">− 1 cuadro</button>
          <button onClick={() => step(1)} aria-label="Cuadro siguiente">+ 1 cuadro</button>
        </div>
        <div className="row">
          {[1, 0.5, 0.25].map((r) => (
            <button key={r} className={rate === r ? 'on' : ''} onClick={() => setRate(r)}>{r === 1 ? 'Normal' : `${r}×`}</button>
          ))}
        </div>
        <label className="chk"><input type="checkbox" checked={mb} onChange={(e) => setMb(e.target.checked)} />
          Ver desenfoque de movimiento (pausado, cuadro a cuadro)</label>
        <h2>Animaciones <span>tocá una para repetirla</span></h2>
        <ol>
          {EVENTS.map((e, i) => {
            const act = t >= e.a && t < e.b;
            return (
              <li key={i} className={(loop === i ? 'loop ' : '') + (act ? 'act' : '')} onClick={() => go(i)}>
                <b>{fmt(e.a).slice(0, -1)}</b> {e.n}
              </li>
            );
          })}
        </ol>
        {loop !== null && <button className="full" onClick={() => setLoop(null)}>Dejar de repetir</button>}
        <p className="hint">Para pedir un cambio: comentá en esta página o escribí en el chat el segundo y qué cambiar.</p>
      </div>
    </div>
  );
};
createRoot(document.getElementById('root')!).render(<App />);
