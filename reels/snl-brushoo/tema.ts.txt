// Sistema de diseño activo: Snail. En este reel la camisa es blanca: los subtítulos llevan una sombra más marcada.
import {TEMA as SNAIL_TEMA} from '../sistemas/snail/tema';
export const TEMA = {...SNAIL_TEMA, subs: {...SNAIL_TEMA.subs, peso: 700,
  sombra: '0 0 5px rgba(2,31,45,0.95), 0 2px 16px rgba(2,31,45,0.9), 0 0 40px rgba(2,31,45,0.7)'}};
