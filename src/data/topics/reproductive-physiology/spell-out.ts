// Reproductive Physiology → spelling out short forms. The engine and the rules are in src/data/spell-out.ts; this is
// the topic's own list. The lesson text carries its own marks (bold, highlights, lists), written by hand
// like Gastrointestinal and Cardiovascular Physiology (owner, 2026-12-17).
import { makeSpellOut, type Meanings } from '@/data/spell-out';

/** [short form, full meaning]. */
const MEANINGS: Meanings = [
  ['FSH', 'follicle-stimulating hormone'],
  ['LH', 'luteinising hormone'],
  ['GnRH', 'gonadotropin-releasing hormone'],
  ['DHT', 'dihydrotestosterone'],
  ['SHBG', 'sex hormone–binding globulin'],
  ['CRH', 'corticotropin-releasing hormone'],
  ['hCG', 'human chorionic gonadotropin'],
  ['ABP', 'androgen-binding protein'],
  ['INSL3', 'insulin-like factor 3'],
  ['GPR54', 'the kisspeptin receptor'],
  ['EPOR', 'excitement, plateau, orgasm, resolution'],
  ['ZP3', 'zona pellucida protein 3'],
  ['DHEAS', 'dehydroepiandrosterone sulphate'],
  ['PGF2α', 'prostaglandin F2α'],
  ['PGE2', 'prostaglandin E2'],
  ['PGE1', 'prostaglandin E1'],
  ['IgA', 'immunoglobulin A'],
  ['HDL', 'high-density lipoprotein'],
  ['VLDL', 'very-low-density lipoprotein'],
  ['ACTH', 'adrenocorticotropic hormone'],
  ['PTH', 'parathyroid hormone'],
  ['BMI', 'body mass index'],
  ['NANC', 'non-adrenergic, non-cholinergic'],
  ['ACh', 'acetylcholine'],
  ['VIP', 'vasoactive intestinal peptide'],
  ['GMP', 'guanosine monophosphate'],
  ['IP₃', 'inositol trisphosphate'],
  ['DAG', 'diacylglycerol'],
  ['IGFs', 'insulin-like growth factors'],
];

/** A reading section with each short form spelled out where it is first used (in reading order). */
export const spellOutChunk = makeSpellOut(MEANINGS);
