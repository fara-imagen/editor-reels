// Gráficos PROPIOS de este reel. Se reescribe en cada video.
// Detras: queda entre el video y la silueta recortada (solo dentro de las ventanas BEHIND de data.ts).
// Delante: encima de todo. Usar las herramientas de kit.tsx (Anim, MotionBlur, Marcador, Palabras, Contador, Trazo)
// y, si el sistema de diseño tiene piezas guardadas, importarlas de ../sistemas/<nombre>/piezas.
import React from 'react';
import {useT, Anim, Palabras, ZONA_PECHO} from './kit';
import {TEMA} from './tema';

export const Detras: React.FC = () => null;

// Ejemplo (borrar): una tarjeta en la zona pecho entre 1 s y 3 s.
export const Delante: React.FC = () => {
  const t = useT();
  return (
    <Anim sp={{in: 1, out: 3}} style={{...ZONA_PECHO}}>
      <div style={{...TEMA.tarjeta, padding: '34px 40px', color: TEMA.texto, fontSize: 56, fontWeight: 700}}>
        <Palabras t={t} at={1.1} texto="Gráfico de ejemplo" />
      </div>
    </Anim>
  );
};
