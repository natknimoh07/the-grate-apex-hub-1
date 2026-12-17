// Oxygen Carriers: Myoglobin and Haemoglobin → spelling out short forms. The engine and the rules are in src/data/spell-out.ts; this is
// the topic's own list. The lesson text carries its own marks (bold, highlights, lists), written by hand
// like Gastrointestinal and Cardiovascular Physiology (owner, 2026-12-17).
import { makeSpellOut, type Meanings } from '@/data/spell-out';

/** [short form, full meaning]. */
const MEANINGS: Meanings = [
  ['BPG', '2,3-bisphosphoglycerate'],
  ['P50', 'the oxygen pressure at which half the haemoglobin is saturated'],
  ['HbF', 'fetal haemoglobin'],
  ['HbA', 'adult haemoglobin'],
  ['HbA₂', 'a minor adult haemoglobin made of two α and two δ chains'],
  ['HbH', 'haemoglobin H, four β chains'],
  ['HbC', 'haemoglobin C'],
  ['HbS', 'sickle haemoglobin'],
  ['HPFH', 'hereditary persistence of fetal haemoglobin'],
  ['MCV', 'mean cell volume, the average size of the red cells'],
  ['ODC', 'oxygen dissociation curve'],
  ['CO', 'carbon monoxide'],
  ['DNA', 'deoxyribonucleic acid'],
];

/** A reading section with each short form spelled out where it is first used (in reading order). */
export const spellOutChunk = makeSpellOut(MEANINGS);
