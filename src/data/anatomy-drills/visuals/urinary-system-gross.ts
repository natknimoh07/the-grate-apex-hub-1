// Anatomy drill pictures: which 3D scene or lecture diagram each drill uses (../visual-types.ts).
// Checked by tests/drill-visuals.test.mjs, and by eye with scripts/drill-models/check.cjs.
import type { TopicVisuals } from '../visual-types';

export const visuals: TopicVisuals = {
  layers: {
    'kidney-coverings': { figure: 'renal-fascia-sagittal', how: 'trace', steps: ['fibrous-capsule-of-kidney', 'perirenal-fat', 'anterior-and-posterior-layers-of-renal-g', 'pararenal-fat-retroperitoneal'] },
    'hilum-front-back': { scene: 'urinary', focus: ['rightRenalVein', 'leftRenalVein', 'pelvis'], zoom: 0.9, hide: ['sma'], how: 'trace', steps: [['leftRenalVein', 'rightRenalVein'], 'renalArtery', 'pelvis'] },
    'hilum-top-down': { scene: 'urinary', focus: ['rightRenalVein', 'leftRenalVein', 'pelvis'], zoom: 0.9, hide: ['sma'], how: 'trace', steps: ['renalArtery', ['leftRenalVein', 'rightRenalVein'], 'pelvis'] },
    'urine-collection': { figure: 'kidney-dissection', how: 'trace', steps: ['renal-papilla', 'minor-calyx', 'major-calyx', 'renal-pelvis', 'ureter'] },
    'ureter-narrowings': { figure: 'ureter-constrictions', how: 'trace', steps: ['ureteropelvic-junction', 'crossing-of-iliac-artery-midureter', 'ureterovesical-junction'] },
    'male-urethra': { figure: 'male-urethra', how: 'trace', steps: ['prostatic-part-of-urethra', 'membranous-part-of-urethra', 'spongy-part-of-urethra', 'external-urethral-orifice'] },
  },
  cases: {
    'perinephric-pus': { figure: 'renal-fascia-sagittal', hit: ['perirenal-fat', 'anterior-and-posterior-layers-of-renal-g'] },
    'right-nephrectomy': { scene: 'kidney-relations', hit: 'duodenum', wrong: ['pancreas', 'descending', 'jejunum'] },
    'biopsy-pleura': { figure: 'renal-fascia-sagittal', hit: 'costodiaphragmatic-recess' },
    nutcracker: { scene: 'urinary', focus: ['leftRenalVein', 'rightRenalVein'], zoom: 0.45, hit: 'leftRenalVein', wrong: ['rightRenalVein', null, null], mark: { kind: 'press', at: 'leftRenalVein', after: true } },
    'stone-site': { figure: 'ureter-constrictions', hit: 'ureterovesical-junction', wrong: ['ureteropelvic-junction', null, null] },
    'colic-radiation': { scene: 'urinary', hit: 'ureter' },
    'stress-incontinence': { figure: 'bladder-interior', hit: 'external-urethral-sphincter', wrong: ['internal-urethral-sphincter', 'detrusor', 'centre-of-trigone'] },
    'catheter-injury': { figure: 'male-urethra', hit: 'membranous-part-of-urethra', wrong: ['prostatic-part-of-urethra', 'spongy-part-of-urethra', 'external-urethral-orifice'] },
    turp: { figure: 'prostatic-urethra', hit: ['seminal-colliculus', 'external-urethral-sphincter-skeletal-mus'] },
  },
  why: {
    'right-lower': { scene: 'kidney-relations', hide: ['jejunum'], show: ['rightKidney', 'liver'] },
    'adrenal-stays': { scene: 'urinary', focus: ['suprarenals', 'rightKidney', 'leftKidney'], show: ['suprarenals'] },
    'left-donor': { scene: 'urinary', focus: ['leftRenalVein', 'rightRenalVein'], zoom: 0.6, hide: ['sma'], show: ['leftRenalVein', 'rightRenalVein'] },
    brodel: { figure: 'segmental-arteries', show: ['anterior-branch-of-renal-artery', 'posterior-branch-of-renal-artery-posteri'] },
    'oblique-ureter': { figure: 'bladder-interior', show: ['ureter', 'ureteral-orifices'] },
    'ureter-approach': { scene: 'urinary', show: ['ureter'] },
    trigone: { figure: 'bladder-interior', show: ['centre-of-trigone', 'rugae', 'ureteral-orifices'] },
    'infant-incontinence': { figure: 'bladder-interior', show: ['external-urethral-sphincter'] },
  },
};
