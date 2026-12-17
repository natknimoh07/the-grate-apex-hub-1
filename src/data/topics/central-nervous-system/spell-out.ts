// Central Nervous System → spelling out short forms. The engine and the rules are in src/data/spell-out.ts; this is
// the topic's own list. The lesson text carries its own marks (bold, highlights, lists), written by hand
// like Gastrointestinal and Cardiovascular Physiology (owner, 2026-12-17).
import { makeSpellOut, type Meanings } from '@/data/spell-out';

/** [short form, full meaning]. */
const MEANINGS: Meanings = [
  ['CSF', 'cerebrospinal fluid'],
  ['BP', 'blood pressure'],
  ['GABA', 'gamma-aminobutyric acid, the brain’s main inhibitory transmitter'],
  ['WDR', 'wide dynamic range'],
  ['NS', 'nociceptive-specific'],
  ['LT', 'low threshold'],
  ['LMN', 'lower motor neuron'],
  ['UMN', 'upper motor neuron'],
  ['EPSP', 'excitatory postsynaptic potential'],
  ['IPSPs', 'inhibitory postsynaptic potentials'],
  ['IPSP', 'inhibitory postsynaptic potential'],
  ['ANS', 'autonomic nervous system'],
  ['TENS', 'transcutaneous electrical nerve stimulation'],
  ['CVS', 'cardiovascular system'],
  ['GI', 'gastrointestinal'],
];

/** A reading section with each short form spelled out where it is first used (in reading order). */
export const spellOutChunk = makeSpellOut(MEANINGS);
