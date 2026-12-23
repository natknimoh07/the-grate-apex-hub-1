// Anatomy drill pictures: which 3D scene or lecture diagram each drill uses (../visual-types.ts).
// Checked by tests/drill-visuals.test.mjs, and by eye with scripts/drill-models/check.cjs.
import type { TopicVisuals } from '../visual-types';

export const visuals: TopicVisuals = {
  layers: {
    scalp: { figure: 'scalp-layers', how: 'peel', steps: ['skin', 'connective-tissue', 'aponeurosis', 'loose-connective-tissue', 'pericranium-periosteum'] },
    'sound-path': { scene: 'ear', how: 'trace', steps: [null, null, 'drum', 'malleus', 'incus', 'stapes', 'cochlea'] },
    tears: { scene: 'tears', how: 'trace', steps: ['gland', null, null, 'canaliculi', 'sac', 'duct', null] },
    'larynx-cavity': { figure: 'larynx-sagittal', how: 'trace', steps: [null, 'quadrangular-membrane', 'vestibular-ligament', null, 'vocal-ligament', 'cricovocal-membrane', 'cricoid-cartilage'] },
    'submandibular-pathway': { scene: 'salivary', how: 'trace', steps: [null, 'facial', 'chorda', 'lingual', null, ['submandibular', 'sublingual']] },
    'parotid-pathway': { scene: 'salivary', how: 'trace', steps: [null, 'glossopharyngeal', null, null, null, null, 'parotid'] },
  },
  cases: {
    mediastinitis: { figure: 'cervical-fascia', hit: ['pretracheal-layer', 'oesophagus'] },
    'scalp-infection': { figure: 'scalp-layers', hit: ['emissary-vein', 'loose-connective-tissue'] },
    cephalhaematoma: { figure: 'scalp-layers', hit: 'pericranium-periosteum', wrong: ['connective-tissue', 'loose-connective-tissue', null] },
    'central-retinal': { scene: 'orbit', hit: 'optic' },
    'raised-icp': {
      scene: 'orbit', hit: 'abducens', wrong: ['trochlear', 'oculomotor', 'optic'],
      then: { q: 'Which eye muscle has lost its nerve?', right: 'Lateral rectus', wrong: ['Superior oblique', 'Medial rectus'], why: 'The abducent nerve supplies lateral rectus, the muscle that turns the eye outwards.' },
    },
    pituitary: { scene: 'brain-deep', focus: ['chiasm', 'opticNerve', 'opticTract'], hit: 'chiasm', mark: { kind: 'press', at: 'chiasm', after: true } },
    cribriform: { figure: 'coronal-sinuses', hit: 'cribriform-plate-of-ethmoid' },
    'thyroid-surgery': { scene: 'larynx', focus: ['thyroidGland', 'inferiorThyroid'], hit: 'inferiorThyroid' },
    'superior-thyroid': {
      scene: 'larynx', hide: ['thyroidGland', 'carotid', 'jugular'], hit: 'cricothyroid', wrong: ['posteriorCrico', null, null],
    },
    cricothyrotomy: { scene: 'larynx', hide: ['carotid', 'jugular', 'vagus'], hit: 'cricothyroidMembrane', wrong: ['thyrohyoid', 'trachea', null], mark: { kind: 'needle', at: 'cricothyroidMembrane', after: true } },
    'sinusitis-tooth': { figure: 'coronal-sinuses', hit: 'maxillary-sinus' },
  },
  why: {
    'scalp-bleeds': { figure: 'scalp-layers', show: ['connective-tissue'] },
    'coronal-gape': { figure: 'scalp-layers', show: ['aponeurosis'] },
    'crocodile-tears': { scene: 'salivary', show: ['facial', 'submandibular', 'sublingual'] },
    'submandibular-stones': { figure: 'salivary-glands', show: ['submandibular-gland', 'salivary-gland-stone'] },
    'parotid-facial': { scene: 'salivary', show: ['parotid', 'facial'] },
    'middle-ear-facial': { scene: 'ear', show: ['facial', 'stapes'] },
    'auditory-tube': { scene: 'ear', show: ['tube', 'drum'] },
    'vocal-watershed': { figure: 'larynx-sagittal', show: ['vocal-ligament'] },
  },
};
