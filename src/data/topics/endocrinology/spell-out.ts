// Endocrinology → spelling out short forms. The engine and the rules are in src/data/spell-out.ts; this is
// the topic's own list. The lesson text carries its own marks (bold, highlights, lists), written by hand
// like Gastrointestinal and Cardiovascular Physiology (owner, 2026-12-17).
import { makeSpellOut, type Meanings } from '@/data/spell-out';

/** [short form, full meaning]. */
const MEANINGS: Meanings = [
  ['ACTH', 'adrenocorticotropic hormone'],
  ['ADH', 'antidiuretic hormone'],
  ['TSH', 'thyroid-stimulating hormone'],
  ['T3', 'triiodothyronine'],
  ['T4', 'thyroxine'],
  ['PTH', 'parathyroid hormone'],
  ['MSH', 'melanocyte-stimulating hormone'],
  ['TRH', 'thyrotropin-releasing hormone'],
  ['GH', 'growth hormone'],
  ['CRH', 'corticotropin-releasing hormone'],
  ['LH', 'luteinising hormone'],
  ['FSH', 'follicle-stimulating hormone'],
  ['GnRH', 'gonadotropin-releasing hormone'],
  ['GHRH', 'growth-hormone-releasing hormone'],
  ['SIADH', 'syndrome of inappropriate ADH secretion'],
  ['POMC', 'pro-opiomelanocortin'],
  ['IGFs', 'insulin-like growth factors'],
  ['VMA', 'vanillylmandelic acid'],
  ['BMR', 'basal metabolic rate'],
  ['CCK', 'cholecystokinin'],
  ['LDL', 'low-density lipoprotein'],
  ['IDDM', 'insulin-dependent diabetes mellitus'],
  ['NIDDM', 'non-insulin-dependent diabetes mellitus'],
  ['DI', 'diabetes insipidus'],
  ['TRF', 'thyrotropin-releasing factor'],
  ['BP', 'blood pressure'],
  ['ECF', 'extracellular fluid'],
  ['ACE', 'angiotensin-converting enzyme'],
  ['GABA', 'gamma-aminobutyric acid'],
];

/** A reading section with each short form spelled out where it is first used (in reading order). */
export const spellOutChunk = makeSpellOut(MEANINGS);
