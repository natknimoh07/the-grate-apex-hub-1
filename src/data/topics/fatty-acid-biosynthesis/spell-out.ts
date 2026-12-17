// Fatty Acid Biosynthesis → spelling out short forms. The engine and the rules are in src/data/spell-out.ts; this is
// the topic's own list. The lesson text carries its own marks (bold, highlights, lists), written by hand
// like Gastrointestinal and Cardiovascular Physiology (owner, 2026-12-17).
import { makeSpellOut, type Meanings } from '@/data/spell-out';

/** [short form, full meaning]. */
const MEANINGS: Meanings = [
  ['CoA', 'coenzyme A'],
  ['ACP', 'acyl carrier protein'],
  ['NADPH', 'reduced nicotinamide adenine dinucleotide phosphate, the cell’s electron donor for building'],
  ['NADP⁺', 'the oxidised form of NADPH'],
  ['NADH', 'reduced nicotinamide adenine dinucleotide'],
  ['NAD⁺', 'the oxidised form of NADH'],
  ['FAD', 'flavin adenine dinucleotide'],
  ['FADH₂', 'the reduced form of FAD'],
  ['TCA', 'tricarboxylic acid'],
  ['PPi', 'pyrophosphate'],
  ['AMP', 'adenosine monophosphate'],
  ['H₂O', 'water'],
];

/** A reading section with each short form spelled out where it is first used (in reading order). */
export const spellOutChunk = makeSpellOut(MEANINGS);
