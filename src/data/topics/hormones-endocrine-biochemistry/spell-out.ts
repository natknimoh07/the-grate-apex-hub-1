// Endocrine System: Hormones → spelling out short forms. The engine and the rules are in src/data/spell-out.ts; this is
// the topic's own list. The lesson text carries its own marks (bold, highlights, lists), written by hand
// like Gastrointestinal and Cardiovascular Physiology (owner, 2026-12-17).
import { makeSpellOut, type Meanings } from '@/data/spell-out';

/** [short form, full meaning]. */
const MEANINGS: Meanings = [
  ['ACTH', 'adrenocorticotropic hormone'],
  ['CRF', 'corticotropin-releasing factor'],
  ['GTP', 'guanosine triphosphate'],
  ['GDP', 'guanosine diphosphate'],
  ['FSH', 'follicle-stimulating hormone'],
  ['LH', 'luteinising hormone'],
  ['TSH', 'thyroid-stimulating hormone'],
  ['TRH', 'thyrotropin-releasing hormone'],
  ['PTH', 'parathyroid hormone'],
  ['ADH', 'antidiuretic hormone'],
  ['DAG', 'diacylglycerol'],
  ['IP₃', 'inositol trisphosphate'],
  ['PIP₂', 'phosphatidylinositol bisphosphate'],
  ['LDL', 'low-density lipoprotein'],
  ['WAT', 'white adipose tissue'],
  ['BAT', 'brown adipose tissue'],
  ['ER', 'endoplasmic reticulum'],
  ['HPA', 'hypothalamic–pituitary–adrenal'],
  ['AMP', 'adenosine monophosphate'],
];

/** A reading section with each short form spelled out where it is first used (in reading order). */
export const spellOutChunk = makeSpellOut(MEANINGS);
