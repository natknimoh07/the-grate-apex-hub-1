import { HB1_PATHWAYS } from '@/data/pathways/hb1';
import { HB2_PATHWAYS } from '@/data/pathways/hb2';

import { type Board, boardOf } from './board';

export const HB1_MAPS: readonly Board[] = HB1_PATHWAYS.map(boardOf);
export const HB2_MAPS: readonly Board[] = HB2_PATHWAYS.map(boardOf);
export const FULL_MAPS: readonly Board[] = [...HB1_MAPS, ...HB2_MAPS];
