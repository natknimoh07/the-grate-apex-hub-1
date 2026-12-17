// Renal Physiology → spelling out short forms. The engine and the rules are in src/data/spell-out.ts; this is
// the topic's own list. The lesson text carries its own marks (bold, highlights, lists), written by hand
// like Gastrointestinal and Cardiovascular Physiology (owner, 2026-12-17).
import { makeSpellOut, type Meanings } from '@/data/spell-out';

/** [short form, full meaning]. */
const MEANINGS: Meanings = [
  ['GFR', 'glomerular filtration rate'],
  ['PAH', 'para-aminohippuric acid'],
  ['NFP', 'net filtration pressure'],
  ['GBHP', 'glomerular blood hydrostatic pressure'],
  ['CHP', 'capsular hydrostatic pressure'],
  ['BCOP', 'blood colloid osmotic pressure'],
  ['PCT', 'proximal convoluted tubule'],
  ['DCT', 'distal convoluted tubule'],
  ['ACE', 'angiotensin-converting enzyme'],
  ['RPF', 'renal plasma flow'],
  ['ANP', 'atrial natriuretic peptide'],
  ['ADH', 'antidiuretic hormone'],
  ['PTH', 'parathyroid hormone'],
  ['UTI', 'urinary tract infection'],
  ['BP', 'blood pressure'],
  ['SNS', 'sympathetic nervous system'],
  ['PaCO₂', 'arterial partial pressure of carbon dioxide'],
  ['NaHCO₃', 'sodium bicarbonate'],
  ['NaOH', 'sodium hydroxide'],
  ['Na₂HPO₄', 'disodium phosphate'],
  ['NaH₂PO₄', 'monosodium phosphate'],
  ['H₂O', 'water'],
  ['mOsm', 'milliosmoles'],
];

/** A reading section with each short form spelled out where it is first used (in reading order). */
export const spellOutChunk = makeSpellOut(MEANINGS);
