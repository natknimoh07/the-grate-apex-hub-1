// Anatomy drill pictures: which 3D scene or lecture diagram each drill uses (../visual-types.ts).
// Checked by tests/drill-visuals.test.mjs, and by eye with scripts/drill-models/check.cjs.
import type { TopicVisuals } from '../visual-types';

export const visuals: TopicVisuals = {
  layers: {
    'skull-to-brain': { figure: 'meninges-layers', how: 'peel', steps: ['calvaria', null, 'dura-mater-outer-and-inner-layers', 'subdural-space-potential', 'arachnoid', 'subarachnoid-space', 'pia-mater', 'cerebral-hemisphere'] },
    'dura-layers': { figure: 'dura-coronal', how: 'trace', steps: ['dura-mater-outer-layer', 'superior-sagittal-sinus', 'dura-mater-inner-layer'] },
    'brain-parts': { scene: 'brain', how: 'trace', steps: [['frontal', 'parietal', 'temporal', 'occipital'], null, 'midbrain', 'pons', 'medulla'] },
    lobes: { scene: 'brain', how: 'trace', steps: ['frontal', 'centralSulcus', 'parietal', 'parietoOccipital', 'occipital'] },
    'venous-drainage': { scene: 'sinuses', how: 'trace', steps: ['superiorSagittal', null, 'transverse', 'sigmoid', 'jugular'] },
    'visual-pathway': { scene: 'brain-deep', how: 'trace', steps: ['opticTract', 'lgb', null, 'visual'] },
    'basal-movement': { scene: 'brain-deep', hide: ['thalamus'], focus: ['caudate', 'putamen', 'pallidus'], how: 'trace', steps: ['caudate', 'putamen', 'pallidus'] },
  },
  cases: {
    broca: {
      scene: 'brain-areas', hit: 'broca', wrong: ['wernicke', 'angular', 'visual'],
      then: { q: 'What is this loss of speech called?', right: 'Expressive aphasia', wrong: ['Receptive aphasia', 'Contralateral hemianopia'], why: 'Broca’s area forms words, so its lesion causes expressive aphasia. Wernicke’s lesions cause receptive aphasia.' },
    },
    'frontal-eye-field': { scene: 'brain-areas', hit: 'middleFrontal' },
    'visual-cortex': { scene: 'brain-areas', dir: [0.6, 0.1, -0.8], hit: 'visual' },
    'thalamus-vpl': { scene: 'brain-deep', focus: ['thalamus', 'caudate'], hide: ['putamen', 'pallidus'], hit: 'thalamus' },
    ventromedial: { figure: 'hypothalamic-nuclei', hit: 'ventromedial-hypothalamus' },
    'anterior-hypothalamus': { figure: 'hypothalamic-nuclei', hit: 'anterior-hypothalamus' },
    'diabetes-insipidus': { figure: 'hypothalamic-nuclei', hit: ['paraventricular-nucleus-of-hypothalamus', 'posterior-pituitary'] },
    extradural: { figure: 'dura-coronal', hit: 'middle-meningeal-artery-and-vein' },
    subdural: { figure: 'csf-cisterns', hit: 'bridging-veins' },
    'cavernous-aneurysm': { figure: 'venous-sinuses', hit: 'cavernous-sinus' },
    'mastoid-sinus': { scene: 'sinuses', hit: 'sigmoid', wrong: ['superiorSagittal', 'cavernous', 'inferiorSagittal'] },
    meningitis: { figure: 'dura-coronal', hit: ['arachnoid', 'pia-mater'] },
    'lumbar-puncture': { scene: 'lumbar-puncture', hit: 'cauda', mark: { kind: 'needle', at: '@l34' } },
  },
  why: {
    gyri: { scene: 'brain', show: ['frontal', 'parietal', 'temporal', 'occipital'] },
    'split-brain': { figure: 'basal-nuclei-coronal', show: ['corpus-callosum'] },
    'smell-thalamus': { scene: 'brain-deep', show: ['thalamus'] },
    'posterior-pituitary': { figure: 'hypothalamic-nuclei', show: ['paraventricular-nucleus-of-hypothalamus', 'posterior-pituitary'] },
    'anterior-pituitary-portal': { figure: 'hypothalamic-nuclei', show: ['anterior-pituitary'] },
    'dural-folds': { figure: 'dura-coronal', show: ['falx-cerebri'] },
    'sinus-infection': { scene: 'sinuses', show: ['superiorSagittal', 'transverse', 'cavernous'] },
    'cavernous-many': { figure: 'venous-sinuses', show: ['cavernous-sinus'] },
    'csf-return': { figure: 'dura-coronal', show: ['arachnoid-granulation', 'superior-sagittal-sinus'] },
  },
};
