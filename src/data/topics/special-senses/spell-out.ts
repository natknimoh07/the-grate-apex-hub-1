// Special Senses → spelling out short forms. The engine and the rules are in src/data/spell-out.ts; this is
// the topic's own list. The lesson text carries its own marks (bold, highlights, lists), written by hand
// like Gastrointestinal and Cardiovascular Physiology (owner, 2026-12-17).
import { makeSpellOut, type Meanings } from '@/data/spell-out';

/** [short form, full meaning]. */
const MEANINGS: Meanings = [
  ['cGMP', 'cyclic guanosine monophosphate'],
  ['GMP', 'guanosine monophosphate'],
  ['CNG', 'cyclic nucleotide–gated'],
  ['GCAP', 'guanylyl cyclase–activating protein'],
  ['LGN', 'lateral geniculate nucleus'],
  ['MET', 'mechanoelectrical transduction'],
  ['TRPM5', 'transient receptor potential channel M5'],
  ['GPCR', 'G-protein-coupled receptor'],
  ['GPCRs', 'G-protein-coupled receptors'],
  ['PLC', 'phospholipase C'],
  ['IP₃', 'inositol trisphosphate'],
  ['DAG', 'diacylglycerol'],
  ['UV', 'ultraviolet'],
  ['CaCO₃', 'calcium carbonate'],
  ['T1R1', 'taste receptor type 1, member 1'],
  ['T1R2', 'taste receptor type 1, member 2'],
  ['T1R3', 'taste receptor type 1, member 3'],
  ['T2R', 'taste receptor type 2'],
  ['PKD2L1', 'polycystic kidney disease 2–like 1 channel'],
  ['TRP', 'transient receptor potential'],
  ['dB', 'decibels'],
  ['Hz', 'hertz'],
];

/** A reading section with each short form spelled out where it is first used (in reading order). */
export const spellOutChunk = makeSpellOut(MEANINGS);
