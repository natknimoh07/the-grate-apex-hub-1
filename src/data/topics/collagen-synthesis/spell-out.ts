// Collagen and Elastin → spelling out short forms. The engine and the rules are in src/data/spell-out.ts; this is
// the topic's own list. The lesson text carries its own marks (bold, highlights, lists), written by hand
// like Gastrointestinal and Cardiovascular Physiology (owner, 2026-12-17).
import { makeSpellOut, type Meanings } from '@/data/spell-out';

/** [short form, full meaning]. */
const MEANINGS: Meanings = [
  ['TGF', 'transforming growth factor'],
  ['RGD', 'the Arg-Gly-Asp sequence (arginine–glycine–aspartate)'],
  ['GAGs', 'glycosaminoglycans'],
  ['ER', 'endoplasmic reticulum'],
  ['Tm', 'melting temperature'],
];

/** A reading section with each short form spelled out where it is first used (in reading order). */
export const spellOutChunk = makeSpellOut(MEANINGS);
