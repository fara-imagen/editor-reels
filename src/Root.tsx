import React from 'react';
import {Composition, staticFile, continueRender, delayRender} from 'remotion';
import {Reel} from './Reel';
import {FPS, DUR} from './data';
import {setAsset} from './assets';
import {TEMA} from './tema';

setAsset((n) => staticFile(n === 'video' ? 'video.mp4' : n === 'persona' ? 'persona.webm' : n));
const h = delayRender('fuente');
const ff = new FontFace(TEMA.fuente, `url(${staticFile('archivo.woff2')}) format('woff2')`, {weight: '100 900', stretch: '62.5% 125%'});
// Fuentes extra del sistema (ej. mono): TEMA.extras = [{familia, archivo, peso}]
const extras = ((TEMA as any).extras ?? []) as {familia: string; archivo: string; peso: string}[];
Promise.all([ff, ...extras.map((x) => new FontFace(x.familia, `url(${staticFile(x.archivo)}) format('woff2')`, {weight: x.peso}))]
  .map((f) => f.load().then((g) => { (document.fonts as any).add(g); }))).then(() => continueRender(h));

export const Root: React.FC = () => (
  <Composition id="Reel" component={Reel} durationInFrames={Math.floor(DUR * FPS)} fps={FPS} width={1080} height={1920}
    defaultProps={{preview: false}} />
);
