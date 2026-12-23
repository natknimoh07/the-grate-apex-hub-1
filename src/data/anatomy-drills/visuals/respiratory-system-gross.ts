// Anatomy drill pictures: which 3D scene or lecture diagram each drill uses (../visual-types.ts).
// Checked by tests/drill-visuals.test.mjs, and by eye with scripts/drill-models/check.cjs.
import type { TopicVisuals } from '../visual-types';

export const visuals: TopicVisuals = {
  layers: {
    'superior-mediastinum': { scene: 'mediastinum-side', focus: ['arch', 'thymus', 'brachiocephalicVein'], zoom: 0.55, how: 'trace', steps: ['sternum', 'thymus', 'brachiocephalicVein', 'arch', null, 'trachea'] },
    airway: { scene: 'airway', how: 'trace', steps: ['nose', ['nasopharynx', 'oropharynx', 'laryngopharynx'], 'larynx', 'trachea', 'bronchi', null, null] },
    pharynx: { scene: 'airway', focus: ['nasopharynx', 'laryngopharynx', 'nose'], zoom: 0.8, hide: ['larynx'], how: 'trace', steps: ['nasopharynx', 'oropharynx', 'laryngopharynx', 'oesophagus'] },
    waldeyer: { figure: 'pharynx-posterior', how: 'trace', steps: ['pharyngeal-tonsil', 'torus-tubarius', 'palatine-tonsil', null] },
    'chest-wall-needle': { scene: 'chest-wall', how: 'peel', steps: ['external', 'internal', ['artery', 'nerve'], 'innermost', null, 'pleura'] },
    van: { scene: 'chest-wall', dir: [1, 0.05, -0.3], hide: ['pleura', 'innermost'], how: 'trace', steps: [null, 'artery', 'nerve'] },
    'diaphragm-openings': { scene: 'diaphragm', how: 'trace', steps: ['ivc', 'oesophagus', 'aorta'] },
    'bronchial-tree': { scene: 'bronchi', how: 'trace', steps: ['@carina', ['rightMain', 'leftMain'], 'lobar', ['segmental', 'lingular'], null] },
    'left-root': { scene: 'left-lung-root', how: 'trace', steps: ['artery', 'bronchus', 'lowerVein'] },
  },
  cases: {
    'thyroid-surgery': { figure: 'dissection-trachea-in-neck', hit: 'recurrent-laryngeal', then: { q: 'Both of these nerves supply the muscles that move which part?', right: 'The larynx', wrong: ['The diaphragm', 'The tongue'], why: 'The recurrent laryngeal nerves supply the larynx, so an injury in thyroid surgery affects the voice.' } },
    'chest-drain': { scene: 'chest-wall', hide: ['external', 'internal'], hit: ['artery', 'nerve'] },
    'phrenic-cut': {
      scene: 'diaphragm', hit: 'rightHalf', wrong: [null, 'externalIntercostals', null],
      then: { q: 'Which spinal segments did that half of the diaphragm just lose?', right: 'C3, C4 and C5', wrong: ['T7 to T12', 'C8 and T1'], why: 'The phrenic nerve comes from C3 to C5: “C3, 4, 5 keeps the diaphragm alive”.' },
    },
    'shoulder-tip': { scene: 'lungs', hit: 'diaphragm' },
    effusion: { figure: 'pleura-coronal', hit: 'costodiaphragmatic-recess', wrong: ['cervical-pleura-cupola', null, 'visceral-pleura'] },
    'neck-wound': { scene: 'lungs', focus: ['clavicles', 'trachea'], zoom: 0.8, solid: ['clavicles', 'leftUpper', 'rightUpper'], hit: '@cupola', mark: { kind: 'knife', at: '@cupola' } },
    peanut: { scene: 'bronchi', hit: 'rightMain', wrong: ['leftMain', 'lingular', null] },
  },
  why: {
    'left-rln': { figure: 'dissection-trachea-in-neck', show: ['recurrent-laryngeal', 'trachea', 'right-vagus'] },
    'drain-above-rib': { scene: 'chest-wall', hide: ['external', 'internal'], show: ['artery', 'nerve'] },
    'phrenic-c345': { scene: 'diaphragm', show: ['rightHalf', 'leftHalf'] },
    recess: { figure: 'pleura-coronal', show: ['costodiaphragmatic-recess'] },
    'right-bronchus': { scene: 'bronchi', show: ['rightMain', 'leftMain'] },
    'segment-resection': { scene: 'bronchi', show: ['segmental'] },
    'bronchial-arteries': { figure: 'bronchial-arteries', show: ['right-bronchial-artery', 'upper-left-bronchial-artery', 'lower-left-bronchial-artery'] },
    'voice-deepens': { scene: 'larynx', hide: ['thyroidGland'], show: ['thyroidCartilage'] },
  },
};
