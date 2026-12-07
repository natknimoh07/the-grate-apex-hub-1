// Cardiovascular Physiology → spelling out short forms (owner, 2026-12-07). The engine and the rules
// are in src/data/spell-out.ts; this is the topic's own list.
import { makeSpellOut, type Meanings } from '@/data/spell-out';

/** [short form, full meaning]. */
const MEANINGS: Meanings = [
  ['BP', 'blood pressure'],
  ['CSF', 'cerebrospinal fluid'],
  ['AV', 'atrioventricular'],
  ['SA', 'sinoatrial'],
  ['QRS', 'the wave of ventricular depolarisation'],
  ['JVP', 'jugular venous pressure or pulse'],
  ['VMC', 'vasomotor centre'],
  ['CVP', 'central venous pressure'],
  ['ADH', 'antidiuretic hormone'],
  ['ANP', 'atrial natriuretic peptide'],
  ['PAH', 'para-aminohippuric acid, a test substance'],
  ['ACTH', 'adrenocorticotropic hormone'],
  ['2,3-DPG', '2,3-diphosphoglycerate'],
  ['PCO₂', 'partial pressure of carbon dioxide'],
  ['PO₂', 'partial pressure of oxygen'],
  ['VSD', 'ventricular septal defect'],
  ['ASD', 'atrial septal defect'],
  ['EDV', 'end-diastolic volume'],
  ['ESV', 'end-systolic volume'],
  ['MI', 'myocardial infarction, a heart attack'],
  ['VIP', 'vasoactive intestinal peptide'],
  ['GFR', 'glomerular filtration rate'],
  ['IVC', 'inferior vena cava'],
  ['HbF', 'fetal haemoglobin'],
  ['HCN', 'hyperpolarisation-activated cyclic-nucleotide-gated'],
  ['EMF', 'endomyocardial fibrosis'],
  ['EDRF', 'endothelium-derived relaxing factor'],
  ['TPR', 'total peripheral resistance'],
  ['HR', 'heart rate'],
  ['PGI₂', 'prostacyclin'],
  ['PND', 'paroxysmal nocturnal dyspnoea, waking short of breath'],
  ['EKG', 'electrocardiogram'],
  ['AMP', 'adenosine monophosphate'],
  ['5-HT', 'serotonin (5-hydroxytryptamine)'],
  ['S1', 'the first heart sound'],
  ['S2', 'the second heart sound'],
  ['I_K1', 'the inward-rectifier potassium current'],
];

/** A reading section with each short form spelled out where it is first used (in reading order). */
export const spellOutChunk = makeSpellOut(MEANINGS);
