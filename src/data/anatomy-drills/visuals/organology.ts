// Anatomy drill pictures: which 3D scene or lecture diagram each drill uses (../visual-types.ts).
// Checked by tests/drill-visuals.test.mjs, and by eye with scripts/drill-models/check.cjs.
import type { TopicVisuals } from '../visual-types';

// The lectures' organ pictures have no labelled parts, and the layers of a wall are too thin for the
// 3D models, so most of these drills stay as text.
export const visuals: TopicVisuals = {
  layers: {},
  cases: {
    'kidney-vessels': { scene: 'urinary', focus: ['leftKidney', 'pelvis'], zoom: 0.8, hide: ['sma'], hit: ['renalArtery', 'leftRenalVein', 'rightRenalVein', 'pelvis'] },
    'lymphoid-ring': { scene: 'gut', hide: ['jejunum', 'liver'], hit: 'appendix' },
    'no-submucosa': { scene: 'gut', hide: ['transverse', 'jejunum'], hit: 'gallbladder', wrong: ['stomach', 'appendix', null] },
  },
  why: {
    'compact-no-coats': { scene: 'gut', show: ['liver'] },
    'serosa-gut': { scene: 'gut', show: ['jejunum'] },
    'trachea-cartilage': { scene: 'bronchi', show: ['trachea'] },
    'left-ventricle-thick': { scene: 'coronaries', show: ['lv', 'rv'] },
  },
};
