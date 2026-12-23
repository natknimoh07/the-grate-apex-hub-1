// Anatomy drill pictures: which 3D scene or lecture diagram each drill uses (../visual-types.ts).
// Checked by tests/drill-visuals.test.mjs, and by eye with scripts/drill-models/check.cjs.
import type { TopicVisuals } from '../visual-types';

export const visuals: TopicVisuals = {
  layers: {
    'vertebral-regions': { scene: 'spine', how: 'trace', steps: ['cervical', 'thoracic', 'lumbar', 'sacral', 'coccygeal'] },
    'sternum-parts': { scene: 'thorax', focus: ['manubrium', 'body', 'xiphoid'], zoom: 0.8, how: 'trace', steps: ['manubrium', 'body', 'xiphoid'] },
    'lower-limb-bones': { scene: 'lower-limb', focus: ['tibia', 'phalanges'], zoom: 0.9, how: 'trace', steps: ['tibia', ['talus', 'calcaneus', 'otherTarsals'], 'metatarsus', 'phalanges'] },
  },
  cases: {
    'soft-spot': { scene: 'skull', dir: [-0.5, 0.9, 0.7], hit: ['frontal', 'parietal'] },
    swayback: { scene: 'spine', hit: 'lumbar' },
    'ankle-knob': {
      scene: 'ankle', focus: ['tibia', 'talus', 'calcaneus'], zoom: 0.8, hit: 'tibia', wrong: ['fibula', 'talus', 'calcaneus'], mark: { kind: 'break', at: '@medialMalleolus' },
    },
    'old-woman-hip': { scene: 'skeleton', hit: 'femur', wrong: ['tibia', 'clavicle', 'humerus'], mark: { kind: 'break', at: '@femoralNeck', after: true } },
    'big-toe-urate': { scene: 'ankle', hit: ['metatarsus', 'phalanges'] },
  },
  why: {
    'secondary-curves': { scene: 'spine', show: ['cervical', 'lumbar'] },
    'sesamoid-tendon': { scene: 'lower-limb', focus: ['patella'], zoom: 0.25, show: ['patella'] },
    'diaphragm-cavities': { scene: 'lungs', show: ['diaphragm'] },
  },
};
