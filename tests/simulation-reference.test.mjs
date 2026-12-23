// The models against the values students are examined on (textbook resting values and
// well-known changes: Guyton & Hall, Costanzo, and the lectures). A range, because every
// model is a simplified teaching model; the direction and rough size must be right.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

const { SIMULATIONS } = await import('@/data/simulations');

// [simulation, settings changed from normal, readout, lowest, highest, what is checked]
const CHECKS = [
  ['cardiac-cycle', {}, 'systole', 0.27, 0.35, 'systole about 0.3 s at rest'],
  ['cardiac-cycle', {}, 'diastole', 0.45, 0.6, 'diastole about 0.5 s at rest'],
  ['cardiac-cycle', {}, 'edv', 110, 140, 'end-diastolic volume 110–140 mL'],
  ['pv-loop', {}, 'ef', 55, 70, 'ejection fraction 55–70%'],
  ['pv-loop', {}, 'co', 5, 6, 'cardiac output about 5–5.5 L/min'],
  ['pv-loop', {}, 'esv', 40, 60, 'end-systolic volume 40–60 mL'],
  ['vessel-flow', { r: 2 }, 'flow', 1590, 1610, 'Poiseuille: twice the radius, 16 times the flow'],
  ['vessel-flow', { length: 2 }, 'flow', 49, 51, 'Poiseuille: twice the length, half the flow'],
  ['vessel-flow', { stenosis: 50 }, 'velocity', 390, 410, 'continuity: half the diameter, 4 times the speed'],
  ['capillary-starling', {}, 'filtered', 20, 24, 'about 20–24 L filtered a day'],
  ['capillary-starling', {}, 'lymph', 2, 5, 'about 2–4 L a day returns as lymph'],
  ['baroreflex', {}, 'map', 90, 100, 'mean pressure about 93 mmHg'],
  ['shock', {}, 'urine', 50, 100, 'urine about 60 mL/h'],
  ['cerebral-flow', {}, 'cpp', 70, 90, 'cerebral perfusion pressure 70–90 mmHg'],
  ['cerebral-flow', { map: 65 }, 'flow', 90, 105, 'autoregulation holds flow down to about 60–65 mmHg'],
  ['cerebral-flow', { co2: 25 }, 'flow', 45, 75, 'hyperventilation cuts brain flow by about a third or more'],
  ['ecg', {}, 'pr', 120, 200, 'PR interval 120–200 ms'],
  ['ecg', { rhythm: 4 }, 'ventricularRate', 30, 45, 'ventricular escape rhythm 15–40 a minute (junctional 40–60)'],
  ['breathing-mechanics', {}, 'tidal', 450, 550, 'tidal volume 500 ml'],
  ['spirometry', {}, 'vc', 4500, 4800, 'vital capacity about 4600 ml'],
  ['spirometry', {}, 'tlc', 5700, 6000, 'total lung capacity about 5800 ml'],
  ['spirometry', {}, 'frc', 2200, 2400, 'functional residual capacity about 2300 ml'],
  ['spirometry', {}, 'rv', 1100, 1300, 'residual volume about 1200 ml'],
  ['alveolar-ventilation', {}, 'alveolar', 4, 4.4, 'alveolar ventilation 4.2 L/min'],
  ['alveolar-ventilation', { rate: 24, tidal: 250 }, 'alveolar', 2.3, 2.5, 'same minute volume, shallow: (250 − 150) × 24 = 2.4 L/min'],
  ['o2-dissociation', {}, 'p50', 26, 27, 'P50 about 26.6 mmHg'],
  ['o2-dissociation', {}, 'sat', 96, 98.5, 'arterial saturation 97%'],
  ['o2-dissociation', { po2: 40 }, 'sat', 72, 78, 'mixed venous saturation 75% at 40 mmHg'],
  ['o2-dissociation', { po2: 60 }, 'sat', 88, 91, 'saturation about 90% at 60 mmHg'],
  ['o2-dissociation', {}, 'content', 19, 21, 'about 20 ml O₂ in each decilitre'],
  ['vq-matching', { vq: 0 }, 'artO2', 39, 41, 'shunt: mixed venous blood, PO₂ 40'],
  ['vq-matching', { vq: 0 }, 'artCO2', 44, 47, 'shunt: PCO₂ about 45–46'],
  ['vq-matching', { vq: 3.3 }, 'alvO2', 125, 135, 'apex of the lung: PO₂ about 130'],
  ['breathing-control', {}, 'ventilation', 5.5, 6.5, 'about 6 L/min at rest'],
  ['altitude-hypoxia', { altitude: 3000 }, 'pao2', 55, 65, 'about 60 mmHg at 3000 m (lecture)'],
  ['altitude-hypoxia', { problem: 1 }, 'pao2', 95, 101, 'anaemia leaves the PO₂ normal'],
  ['glomerular-filtration', {}, 'gfr', 120, 130, 'GFR 125 ml/min'],
  ['glomerular-filtration', {}, 'daily', 175, 185, '180 L filtered a day'],
  ['glomerular-filtration', {}, 'nfp', 9, 11, 'net filtration pressure 10 mmHg'],
  ['glucose-tm', {}, 'tm', 370, 380, 'tubular maximum for glucose 375 mg/min'],
  ['glucose-tm', { glucose: 180 }, 'excreted', 0, 5, 'threshold about 180 mg/dl: at most a trace'],
  ['glucose-tm', { glucose: 400 }, 'excreted', 115, 135, '125 × 4 − 375 = 125 mg/min lost'],
  ['urine-concentration', {}, 'peak', 1150, 1250, 'medulla about 1200 mOsm'],
  ['urine-concentration', { adh: 0 }, 'urineOsm', 50, 120, 'no ADH: urine as dilute as 50–100 mOsm'],
  ['urine-concentration', { adh: 100 }, 'urineOsm', 1100, 1250, 'most ADH: urine up to 1200 mOsm'],
  ['renal-clearance', {}, 'rbf', 1100, 1250, 'renal blood flow about 1.2 L/min'],
  ['renal-clearance', {}, 'rpf', 600, 700, 'renal plasma flow about 650 ml/min'],
  ['micturition', { volume: 300 }, 'urge', 30, 70, 'a clear urge by about 300 ml'],
  ['acid-base', {}, 'ph', 7.38, 7.42, 'pH 7.40'],
  ['acid-base', {}, 'hco3', 23, 25, 'HCO₃⁻ 24 mEq/L'],
  ['adh-water', {}, 'na', 138, 142, 'plasma Na⁺ 140 mmol/L'],
  ['adrenal-axis', {}, 'k', 3.8, 4.6, 'plasma K⁺ about 4.3 mmol/L'],
  ['calcium', {}, 'ca', 2.2, 2.6, 'plasma Ca²⁺ 2.2–2.6 mmol/L'],
  ['glucose-insulin', {}, 'peak', 7, 10, 'a healthy tolerance test peaks under 10 mmol/L'],
  ['glucose-insulin', { diabetes: 1 }, 'peak', 11.1, 40, 'untreated diabetes passes 11.1 mmol/L'],
  ['gut-water', {}, 'entering', 8.5, 9.5, 'about 9 L enters the gut a day'],
  ['gut-water', {}, 'faeces', 80, 200, 'about 100 mL a day is lost in faeces'],
  ['saliva', { stimulus: 0 }, 'osm', 50, 200, 'resting saliva is hypotonic'],
  ['saliva', { stimulus: 2 }, 'osm', 100, 290, 'fast saliva is less hypotonic, never above plasma'],
  ['gut-muscle', {}, 'freq', 3, 3, 'gastric slow waves 3 a minute'],
  ['bilirubin', {}, 'total', 0.2, 1.2, 'total bilirubin below about 1.2 mg/dL'],
  ['spermatogenesis', { day: 74 }, 'progress', 95, 100, 'spermatogenesis takes about 74 days'],
  ['ovarian-cycle', { day: 13 }, 'size', 17, 25, 'the Graafian follicle is about 2 cm'],
  ['menstrual-cycle', { day: 21 }, 'temp', 36.7, 37.4, 'temperature 0.3–0.5 °C higher after ovulation'],
  ['aqueous-humour', {}, 'iop', 12, 20, 'intraocular pressure about 15 mmHg'],
  ['aqueous-humour', {}, 'flow', 2, 3, 'aqueous 2–3 µL/min'],
  ['accommodation', { distance: 25 }, 'used', 3.8, 4.2, '25 cm needs 4 dioptres'],
  ['phototransduction', {}, 'potential', -45, -30, 'a rod sits at about −30 mV in the dark (lecture)'],
  ['phototransduction', { light: 4 }, 'potential', -90, -65, 'and moves towards −90 mV in the light (lecture)'],
  ['hearing-loss', { condition: 1 }, 'gap', 15, 60, 'conductive loss: an air–bone gap'],
  ['hearing-loss', { condition: 3 }, 'gap', 0, 10, 'sensorineural loss: no gap'],
];

describe('simulation models against textbook values', () => {
  for (const [sim, changed, key, low, high, what] of CHECKS) {
    it(`${sim}: ${what}`, () => {
      const definition = SIMULATIONS[sim];
      for (const name of Object.keys(changed)) assert.ok(name in definition.initial, `unknown control ${name}`);
      const value = definition.model({ ...definition.initial, ...changed }).readouts[key];
      assert.ok(value >= low - 1e-9 && value <= high + 1e-9, `${key} is ${value}, expected ${low} to ${high}`);
    });
  }
});
