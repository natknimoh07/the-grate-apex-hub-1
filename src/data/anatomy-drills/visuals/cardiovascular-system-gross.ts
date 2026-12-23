// Anatomy drill pictures: which 3D scene or lecture diagram each drill uses (../visual-types.ts).
// Checked by tests/drill-visuals.test.mjs, and by eye with scripts/drill-models/check.cjs.
import type { TopicVisuals } from '../visual-types';

export const visuals: TopicVisuals = {
  layers: {
    'mediastinum-front-back': { scene: 'mediastinum-side', how: 'trace', steps: ['sternum', null, 'heart', ['oesophagus', 'aorta'], 'vertebrae'] },
    'pericardium-outside-in': { figure: 'pericardium-layers', how: 'peel', steps: ['fibrous-pericardium', 'parietal-layer-of-serous-pericardium', 'pericardial-cavity', 'visceral-layer-of-serous-pericardium-epi'] },
    'heart-outline': { scene: 'heart-chest', how: 'trace', steps: ['@r3', '@r6', '@apex', '@l2'] },
    conduction: { figure: 'conduction-system', how: 'trace', steps: ['sinoatrial-node-san', 'atrioventricular-node-avn', 'bundle-of-his', ['right-bundle-branch-rbb', 'left-bundle-branch-lbb'], 'purkinje-fibres-pf'] },
    'aorta-parts': { scene: 'great-vessels', hide: ['rv', 'pulmonaryTrunk', 'leftPulmonary', 'rightPulmonary', 'left'], focus: ['arch', 'abdominalAorta', 'thoracicAorta'], how: 'trace', steps: ['ascendingAorta', 'arch', 'thoracicAorta', 'abdominalAorta'] },
    'arch-branches': { scene: 'great-vessels', hide: ['jugular', 'leftBrachiocephalicVein', 'rightBrachiocephalicVein', 'subclavianVein'], focus: ['arch', 'brachiocephalicTrunk', 'leftSubclavian'], zoom: 0.8, how: 'trace', steps: ['brachiocephalicTrunk', 'leftCarotid', 'leftSubclavian'] },
    'catheter-route': { scene: 'great-vessels', how: 'trace', steps: [['jugular', 'subclavianVein'], 'ra', 'rv', 'pulmonaryTrunk', ['rightPulmonary', 'leftPulmonary']] },
    'ventral-branches': { scene: 'abdominal-aorta', how: 'trace', steps: ['coeliac', 'sma', 'ima', 'medianSacral'] },
  },
  cases: {
    tamponade: { figure: 'pericardium-layers', hit: ['pericardial-cavity', 'fibrous-pericardium'] },
    cardiomegaly: { scene: 'heart-chest', solid: ['heart', 'sternum'], hit: '@apex' },
    'aortic-area': {
      scene: 'heart-valves', hit: 'aortic', wrong: ['pulmonary', 'mitral', 'tricuspid'], mark: { kind: 'press', at: '@r2space' },
    },
    'rca-nodes': { figure: 'conduction-system', hit: ['sinoatrial-node-san', 'atrioventricular-node-avn'] },
    'ima-territory': { scene: 'colon', hide: ['taeniae'], hit: ['descending', 'sigmoid'] },
    'sma-angle': { scene: 'urinary', focus: ['leftRenalVein', 'rightRenalVein'], zoom: 0.45, hit: 'leftRenalVein' },
  },
  why: {
    'right-carotid': { scene: 'great-vessels', hide: ['jugular', 'leftBrachiocephalicVein', 'rightBrachiocephalicVein'], show: ['rightCarotid', 'brachiocephalicTrunk', 'arch'] },
    'tamponade-why': { figure: 'pericardium-layers', show: ['fibrous-pericardium', 'pericardial-cavity'] },
    'pericardium-pain': { figure: 'pericardium-layers', show: ['fibrous-pericardium', 'parietal-layer-of-serous-pericardium'] },
    'base-of-heart': { figure: 'heart-posterior', show: ['left-atrium', 'left-superior-pulmonary-vein', 'right-superior-pulmonary-vein', 'left-inferior-pulmonary-vein', 'right-inferior-pulmonary-vein'] },
    chordae: { scene: 'heart-valves', show: ['papillary', 'mitral', 'tricuspid'] },
    auscultation: { scene: 'heart-valves', show: ['aortic', '@r2space'] },
    'elastic-aorta': { scene: 'great-vessels', show: ['ascendingAorta', 'arch', 'thoracicAorta'] },
  },
};
