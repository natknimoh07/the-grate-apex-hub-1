import type { LabelSize } from './svg-text';

// How much larger the words of each drawing are on phones. Measured in the browser at 390 px
// (every situation of each simulation): as large as needed to read (about 11 px), or as far as
// they go before two words or name tags touch. `least` is used where only the small words have room to grow.
// A drawing that is not listed is readable as it is. Change a drawing's words: check it on a phone.
const times = (value: number): LabelSize => ({ times: value, least: 0 });
const least = (value: number): LabelSize => ({ times: 1, least: value });

export const LABEL_SIZES: Record<string, LabelSize> = {
  'vessel-flow': times(1.45),
  'breathing-mechanics': times(1.8),
  'lung-compliance': times(1.8),
  'alveolar-ventilation': least(15),
  'o2-dissociation': times(1.3),
  'vq-matching': least(12),
  'altitude-hypoxia': times(1.8),
  'stretch-reflex': times(1.45),
  'dorsal-horn': times(1.6),
  'cerebellar-reach': least(16),
  'basal-ganglia': least(16),
  'glucose-insulin': least(16),
  'gut-muscle': times(1.3),
  'renal-vessels': times(1.45),
  'glucose-tm': least(14),
  'urine-concentration': times(1.15),
  'micturition': times(1.8),
  'spermatogenesis': times(1.3),
  'acid-base': times(1.45),
  'menstrual-cycle': least(13),
  'accommodation': times(2),
  'phototransduction': least(11),
  'visual-fields': times(1.8),
  'pupil-reflex': times(1.8),
  'sound-transmission': least(15),
  'hearing-loss': times(2),
  'vestibular': times(1.8),
};

// Drawings with their own phone layout (phone.tsx): made to fit, so their words are not resized.
export const PHONE_LAYOUTS: ReadonlySet<string> = new Set([
  'pv-loop',
  'cardiac-cycle',
  'sounds-jvp',
  'ecg',
  'cerebral-flow',
  'spirometry',
  'glomerular-filtration',
  'renal-clearance',
  'receptor-adaptation',
  'pain-gate',
  'sensory-tracts',
  'motor-lesion',
  'brain-lesion',
]);
