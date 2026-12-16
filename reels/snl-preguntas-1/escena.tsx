// Gráficos PROPIOS de este reel. Se reescribe en cada video.
// Reel Snail · Preguntas (parte 1): intro + pregunta 01 (comentario de nicotowi).
import React from 'react';
import {useT, Anim, Palabras} from './kit';
import {Etiqueta, Enfasis, Pregunta} from '../sistemas/snail/piezas';
import {TEMA} from './tema';
import {SNAIL} from '../sistemas/snail/tema';

export const Detras: React.FC = () => null;

// Intro: qué es este video (0,25 – 6,9 s).
const Intro: React.FC<{t: number}> = ({t}) => (
  <Anim sp={{in: 0.25, out: 6.9, inDur: 0.7, dy: 70, s0: 0.96, oy: -30, outDur: 0.45}} style={{left: 110, top: 1130, width: 860}}>
    <div style={{...TEMA.tarjeta, padding: '40px 48px 46px',
      background: `radial-gradient(70% 90% at 0% 0%, rgba(86,148,170,0.35), transparent 70%), ${SNAIL.abismo}`}}>
      <Etiqueta t={t} at={0.55} texto="Snail · Diseño e ingeniería" color={SNAIL.bruma} />
      <div style={{marginTop: 22, fontWeight: 800, fontSize: 96, lineHeight: 1.02, letterSpacing: '-0.02em', color: SNAIL.caracol}}>
        <Palabras t={t} at={0.75} texto="Respondemos sus" cada={0.12} />
        <div style={{marginTop: 8}}><Enfasis t={t} at={2.0} tinta={SNAIL.caracol}>preguntas</Enfasis></div>
      </div>
    </div>
  </Anim>
);

export const Delante: React.FC = () => {
  const t = useT();
  return (
    <>
      <Intro t={t} />
      <Pregunta t={t} at={8.68} fin={18.05} n="01" usuario="nicotowi" enfAt={16.87}
        antes="¡Qué grande el Pela! ¿Cómo es el proceso para llegar a un" enfasis="producto terminado?" />
    </>
  );
};
