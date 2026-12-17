// Haem and Haem Metabolism → spelling out short forms. The engine and the rules are in src/data/spell-out.ts; this is
// the topic's own list. The lesson text carries its own marks (bold, highlights, lists), written by hand
// like Gastrointestinal and Cardiovascular Physiology (owner, 2026-12-17).
import { makeSpellOut, type Meanings } from '@/data/spell-out';

/** [short form, full meaning]. */
const MEANINGS: Meanings = [
  ['ALA', 'δ-aminolevulinic acid'],
  ['PBG', 'porphobilinogen'],
  ['CoA', 'coenzyme A'],
  ['TCA', 'tricarboxylic acid'],
  ['PLP', 'pyridoxal phosphate, the active form of vitamin B₆'],
  ['UDP', 'uridine diphosphate'],
  ['UGT', 'UDP-glucuronosyltransferase'],
  ['GABA', 'gamma-aminobutyric acid'],
  ['G6PD', 'glucose-6-phosphate dehydrogenase'],
  ['ABO', 'the ABO blood group system'],
  ['NADPH', 'reduced nicotinamide adenine dinucleotide phosphate'],
  ['P450', 'cytochrome P450, a family of drug-metabolising enzymes'],
  ['H₂O', 'water'],
  ['CO', 'carbon monoxide'],
];

/** A reading section with each short form spelled out where it is first used (in reading order). */
export const spellOutChunk = makeSpellOut(MEANINGS);
