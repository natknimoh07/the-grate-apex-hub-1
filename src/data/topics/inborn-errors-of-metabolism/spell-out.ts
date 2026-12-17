// Inborn Errors of Metabolism → spelling out short forms. The engine and the rules are in src/data/spell-out.ts; this is
// the topic's own list. The lesson text carries its own marks (bold, highlights, lists), written by hand
// like Gastrointestinal and Cardiovascular Physiology (owner, 2026-12-17).
import { makeSpellOut, type Meanings } from '@/data/spell-out';

/** [short form, full meaning]. */
const MEANINGS: Meanings = [
  ['PKU', 'phenylketonuria'],
  ['CoA', 'coenzyme A'],
  ['CFTR', 'cystic fibrosis transmembrane conductance regulator'],
  ['G6PD', 'glucose-6-phosphate dehydrogenase'],
  ['GALT', 'galactose-1-phosphate uridyl transferase'],
  ['UDP', 'uridine diphosphate'],
  ['GM2', 'a ganglioside, a complex lipid of nerve-cell membranes'],
  ['ADA', 'adenosine deaminase'],
  ['SCID', 'severe combined immunodeficiency'],
  ['TSH', 'thyroid-stimulating hormone'],
  ['ACTH', 'adrenocorticotropic hormone'],
  ['CAH', 'congenital adrenal hyperplasia'],
  ['PAH', 'phenylalanine hydroxylase'],
  ['HbA', 'adult haemoglobin'],
  ['HbH', 'haemoglobin H'],
  ['LDL', 'low-density lipoprotein'],
  ['IEM', 'inborn error of metabolism'],
  ['MMA', 'methylmalonic aciduria'],
  ['ER', 'endoplasmic reticulum'],
  ['ENaC', 'epithelial sodium channel'],
  ['DNA', 'deoxyribonucleic acid'],
  ['RNA', 'ribonucleic acid'],
  ['ATP', 'adenosine triphosphate'],
];

/** A reading section with each short form spelled out where it is first used (in reading order). */
export const spellOutChunk = makeSpellOut(MEANINGS);
