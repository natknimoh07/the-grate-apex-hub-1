// Cholesterol and Bile Biosynthesis → spelling out short forms. The engine and the rules are in src/data/spell-out.ts; this is
// the topic's own list. The lesson text carries its own marks (bold, highlights, lists), written by hand
// like Gastrointestinal and Cardiovascular Physiology (owner, 2026-12-17).
import { makeSpellOut, type Meanings } from '@/data/spell-out';

/** [short form, full meaning]. */
const MEANINGS: Meanings = [
  ['CoA', 'coenzyme A'],
  ['HMG-CoA', '3-hydroxy-3-methylglutaryl-CoA'],
  ['HMGR', 'HMG-CoA reductase'],
  ['IPP', 'isopentenyl pyrophosphate'],
  ['NADPH', 'reduced nicotinamide adenine dinucleotide phosphate, the cell’s electron donor for building'],
  ['NADP⁺', 'the oxidised form of NADPH'],
  ['NADH', 'reduced nicotinamide adenine dinucleotide'],
  ['NAD⁺', 'the oxidised form of NADH'],
  ['AMP', 'adenosine monophosphate'],
  ['AMPK', 'AMP-activated protein kinase'],
  ['AMPKK', 'AMPK kinase, the enzyme that switches AMPK on'],
  ['PKA', 'protein kinase A'],
  ['PPI-1', 'phosphoprotein phosphatase inhibitor-1'],
  ['LDL', 'low-density lipoprotein'],
  ['HDL', 'high-density lipoprotein'],
  ['ACAT', 'acyl-CoA:cholesterol acyltransferase'],
  ['SSD', 'sterol-sensing domain'],
  ['PPi', 'pyrophosphate'],
  ['H₂O', 'water'],
];

/** A reading section with each short form spelled out where it is first used (in reading order). */
export const spellOutChunk = makeSpellOut(MEANINGS);
