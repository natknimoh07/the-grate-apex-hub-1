// Respiratory Physiology → spelling out short forms. The engine and the rules are in src/data/spell-out.ts; this is
// the topic's own list. The lesson text carries its own marks (bold, highlights, lists), written by hand
// like Gastrointestinal and Cardiovascular Physiology (owner, 2026-12-17).
import { makeSpellOut, type Meanings } from '@/data/spell-out';

/** [short form, full meaning]. */
const MEANINGS: Meanings = [
  ['PO₂', 'partial pressure of oxygen'],
  ['PCO₂', 'partial pressure of carbon dioxide'],
  ['PN₂', 'partial pressure of nitrogen'],
  ['P50', 'the partial pressure of oxygen at which haemoglobin is half saturated'],
  ['2,3-DPG', '2,3-diphosphoglycerate'],
  ['CO', 'carbon monoxide'],
  ['CSF', 'cerebrospinal fluid'],
  ['TV', 'tidal volume'],
  ['IRV', 'inspiratory reserve volume'],
  ['ERV', 'expiratory reserve volume'],
  ['RV', 'residual volume'],
  ['VC', 'vital capacity'],
  ['FEV1', 'forced expiratory volume in one second'],
  ['FEV', 'forced expiratory volume'],
  ['HbO₂', 'oxyhaemoglobin'],
  ['V/Q', 'ventilation–perfusion ratio'],
  ['TB', 'tuberculosis'],
  ['SCUBA', 'self-contained underwater breathing apparatus'],
  ['H₂O₂', 'hydrogen peroxide'],
  ['H₂O', 'water'],
];

/** A reading section with each short form spelled out where it is first used (in reading order). */
export const spellOutChunk = makeSpellOut(MEANINGS);
