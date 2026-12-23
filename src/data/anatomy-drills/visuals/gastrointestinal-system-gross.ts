// Anatomy drill pictures: which 3D scene or lecture diagram each drill uses (../visual-types.ts).
// Checked by tests/drill-visuals.test.mjs, and by eye with scripts/drill-models/check.cjs.
import type { TopicVisuals } from '../visual-types';

export const visuals: TopicVisuals = {
  layers: {
    'abdominal-wall': { figure: 'wall-layers', how: 'peel', steps: ['skin-cut-edge', 'superficial-fatty-layer-of-subcutaneous', 'deep-membranous-layer-of-subcutaneous-ti', ['external-oblique', 'internal-oblique', 'transversus-abdominis'], 'endoabdominal-transversalis-fascia', 'extraperitoneal-fat', 'parietal-peritoneum'] },
    'flat-muscles': { scene: 'abdominal-wall', dir: [-0.8, 0.05, 0.8], how: 'peel', steps: ['external', 'internal', null, 'transversus'] },
    'umbilical-folds': { figure: 'umbilical-folds', how: 'trace', steps: ['median-umbilical-fold', null, 'medial-umbilical-fold', null, 'lateral-umbilical-fold', null] },
    duodenum: { scene: 'upper-abdomen', hide: ['stomach', 'liver', 'smv', 'sma', 'gastroduodenal'], how: 'trace', steps: ['d1', 'd2', 'd3', 'd4', null] },
    'large-bowel': { scene: 'colon', how: 'trace', steps: ['caecum', 'ascending', 'transverse', 'descending', 'sigmoid', null, null] },
    'aortic-levels': { scene: 'abdominal-aorta', how: 'trace', steps: ['coeliac', 'sma', 'renal', 'ima', 'commonIliac'] },
    'portal-route': { scene: 'portal-veins', how: 'trace', steps: ['smv', 'portal', null, null, 'liver'] },
  },
  cases: {
    mcburney: { scene: 'gut', hide: ['jejunum'], focus: ['appendix', 'caecum', 'gallbladder'], zoom: 0.8, solid: ['caecum'], hit: 'appendix' },
    'below-arcuate': { figure: 'umbilical-folds', hit: 'arcuate-line' },
    'direct-hernia': { scene: 'groin', solid: ['inguinalLigament', 'femoralArtery', 'femoralVein', 'epigastricArtery'], hit: '@hesselbach', wrong: ['@deepRing', '@femoralRing', null] },
    'femoral-hernia': { scene: 'groin', solid: ['inguinalLigament', 'femoralArtery', 'femoralVein', 'epigastricArtery'], hit: '@femoralRing', wrong: ['@hesselbach', '@deepRing', null] },
    'stomach-bed-ulcer': { scene: 'gut', hide: ['transverse', 'jejunum'], hit: 'pancreas', wrong: ['liver', 'gallbladder', null] },
    'posterior-duodenal-ulcer': {
      scene: 'upper-abdomen', hide: ['smv', 'splenicVein', 'liver'], hit: 'gastroduodenal', wrong: ['leftGastric', 'splenicArtery', null], mark: { kind: 'press', at: 'd1' },
    },
    wilkie: { scene: 'upper-abdomen', hide: ['stomach', 'liver', 'gastroduodenal', 'pancreas'], hit: 'd3', wrong: ['d1', 'd4', null], mark: { kind: 'press', at: 'd3', after: true } },
    'pancreas-head-cancer': { figure: 'dissection-pancreas-duodenum', hit: ['head-of-pancreas', 'bile-duct'] },
    'spleen-injury': { scene: 'gut', hide: ['jejunum'], hit: 'spleen', wrong: ['liver', 'appendix', 'sigmoid'] },
    calot: { scene: 'upper-abdomen', focus: ['gallbladder', 'bileDuct', 'commonHepatic'], hide: ['stomach'], hit: 'gallbladder' },
    watershed: { scene: 'colon', solid: ['caecum', 'ascending', 'transverse', 'descending', 'sigmoid', 'taeniae'], hit: '@splenic', wrong: ['@caecumSite', '@ascendingSite', '@analCanal'] },
    varices: { figure: 'portosystemic-anastomoses', hit: ['left-gastric-vein', 'azygos-vein-caval'] },
    haemorrhoids: { figure: 'anal-canal', hit: 'pectinate-line' },
  },
  why: {
    'linea-alba': { scene: 'abdominal-wall', dir: [0, 0, 1], show: ['lineaAlba'] },
    'no-transversus-covering': { figure: 'inguinal-canal', show: ['transversus-abdominis', 'deep-inguinal-ring'] },
    'indirect-strangulates': { figure: 'inguinal-canal', show: ['deep-inguinal-ring'] },
    'gonad-nodes': { scene: 'abdominal-aorta', show: ['gonadal', 'aorta'] },
    'rolling-no-reflux': { figure: 'gastro-oesophageal-junction', show: ['diaphragm', 'phrenico-oesophageal-ligament-ascending'] },
    'major-papilla': { figure: 'duodenum-parts', show: ['major-duodenal-papilla', 'bile-duct'] },
    'find-appendix': { scene: 'colon', focus: ['caecum', 'appendix'], zoom: 0.7, show: ['taeniae', 'appendix'] },
    pectinate: { figure: 'anal-canal', show: ['pectinate-line'] },
    'gallbladder-gangrene': { figure: 'liver-visceral', show: ['gallbladder'] },
    'spleen-enlarges': { figure: 'spleen', show: ['splenorenal-lienorenal-ligament', 'colic-impression'] },
    'portal-valveless': { scene: 'portal-veins', show: ['portal', 'smv', 'splenic', 'imv'] },
    'vagus-no-pain': { scene: 'gut', hide: ['jejunum'], show: ['stomach'] },
  },
};
