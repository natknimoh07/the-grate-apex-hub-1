// Respiratory Physiology → easier reading (owner, 2026-12-07). The engine and the rules are in
// src/data/lesson-polish.ts. Keys are "<lesson number>.<section index>"; `hl` is [teaching paragraph,
// sentence]; `teach` replaces a teaching paragraph with a list written out again, fact for fact.
import { makePolish, type SectionPolish } from '@/data/lesson-polish';
import type { Meanings } from '@/data/spell-out';

const MEANINGS: Meanings = [
  ['PO₂', 'partial pressure of oxygen'],
  ['PCO₂', 'partial pressure of carbon dioxide'],
  ['PN₂', 'partial pressure of nitrogen'],
  ['P50', 'the partial pressure of oxygen at which haemoglobin is half saturated'],
  ['2,3-DPG', '2,3-diphosphoglycerate'],
  ['CO', 'carbon monoxide'],
  ['CSF', 'cerebrospinal fluid'],
  ['TV', 'tidal volume'],
  ['IRV', 'inspiratory reserve volume'],
  ['ERV', 'expiratory reserve volume'],
  ['RV', 'residual volume'],
  ['VC', 'vital capacity'],
  ['FEV1', 'forced expiratory volume in one second'],
  ['FEV', 'forced expiratory volume'],
  ['HbO₂', 'oxyhaemoglobin'],
  ['V/Q', 'ventilation–perfusion ratio'],
  ['TB', 'tuberculosis'],
  ['SCUBA', 'self-contained underwater breathing apparatus'],
  ['H₂O₂', 'hydrogen peroxide'],
  ['H₂O', 'water'],
];

export const POLISH: Record<string, SectionPolish> = {
  // ── Lesson 1: Respiration, airways and the mechanics of breathing
  '1.0': {
    bold: ['respiratory system', 'lungs', 'chest wall', 'respiratory muscles'],
    hl: [0, 2],
    teach: {
      2: 'To carry out external respiration, the system has **three parts** that work together:\n1. The **lungs** are the gas-exchange organs, where air and blood come close together.\n2. The **chest wall and respiratory muscles** act as a pump that moves air in and out of the lungs.\n3. A **control centre in the brainstem** sets the rhythm and depth of breathing to match the body’s needs.',
    },
  },
  '1.1': { bold: ['diaphragm', 'external intercostal muscles', 'accessory muscles', 'internal intercostal'], hl: [3, 0] },
  '1.2': { bold: ['trachea', 'bronchi', 'bronchioles', 'terminal bronchioles', 'respiratory bronchioles', 'alveolar ducts', 'alveolus', 'type I cells'], hl: [2, 0] },
  '1.3': { bold: ['parasympathetic', 'acetylcholine', 'muscarinic receptors', 'atropine', 'β2 receptors', 'adrenaline', 'salbutamol', 'bronchospasm'], hl: [0, 1] },
  '1.4': { bold: ['Boyle’s law', 'partial pressure', 'inversely related'], hl: [1, 2] },
  '1.5': { bold: ['inspiration', 'expiration', 'atmospheric pressure'], hl: [0, 1] },
  '1.6': { bold: ['pleural membrane', 'pleural space', 'negative'], hl: [1, 3] },
  // ── Lesson 2: Lung volumes and capacities
  '2.0': {
    hl: [3, 1],
    teach: {
      1: '- The **tidal volume** is the air we breathe in or out in a normal, quiet breath, about half a litre.\n- But we can breathe in much more than this when needed: the extra air we can take in with a maximal effort, after a normal breath in, is the **inspiratory reserve volume**.\n- Similarly, after a normal breath out, we can force out still more air; this extra is the **expiratory reserve volume**.',
    },
    bold: ['residual volume', 'volume', 'capacity'],
  },
  '2.1': {
    hl: [0, 0],
    bold: ['functional residual capacity', 'minute volume'],
    teach: {
      1: '- The **vital capacity** is the largest amount of air a person can breathe out after taking the deepest possible breath in: the inspiratory reserve volume plus the tidal volume plus the expiratory reserve volume. It measures how much air a person can move with a single breath.\n- The **inspiratory capacity**, the tidal volume plus the inspiratory reserve volume, is the most air that can be breathed in from the normal resting position.',
    },
  },
  '2.2': { bold: ['spirometer', 'residual volume', 'forced expiratory volume in one second', 'asthma', 'fibrosis'], hl: [2, 0] },
  '2.3': { bold: ['vital capacity', 'posture'], hl: [2, 3] },
  // ── Lesson 3: Compliance, surfactant and the work of breathing
  '3.0': { bold: ['elastic recoil'], hl: [1, 1] },
  '3.1': { bold: ['pulmonary fibrosis', 'Emphysema', 'lower compliance'], hl: [2, 0] },
  '3.2': {
    bold: ['surfactant', 'surface tension', 'type II'],
    hl: [0, 3],
    teach: {
      2: 'Surfactant has **three important effects**:\n- It makes the lungs much easier to inflate, reducing the work of breathing.\n- It stabilises the alveoli: as an alveolus shrinks, its surfactant becomes more concentrated and lowers the surface tension further, so small alveoli do not collapse into larger ones.\n- It helps keep the alveoli dry, because high surface tension would suck fluid out of the capillaries into the alveoli.',
    },
  },
  '3.3': { bold: ['atelectasis', 'respiratory distress syndrome', 'hyaline membrane disease', 'corticosteroids'], hl: [0, 1] },
  '3.4': { bold: ['Resistance', 'radius', 'dyspnoea'], hl: [1, 1] },
  // ── Lesson 4: Ventilation, dead space and the pulmonary circulation
  '4.0': { bold: ['Ventilation', 'gravity', 'intrapleural pressure'], hl: [0, 1] },
  '4.1': { bold: ['dead space', 'Anatomical dead space', 'Alveolar dead space', 'physiological dead space'], hl: [0, 3] },
  '4.2': { bold: ['Alveolar ventilation', 'tidal volume', 'dead space'], hl: [2, 0] },
  '4.3': { bold: ['pulmonary circulation', 'bronchial circulation', 'low-pressure', 'pulmonary oedema'], hl: [1, 0] },
  '4.4': { bold: ['hypoxic pulmonary vasoconstriction', 'constricting'], hl: [1, 2] },
  // ── Lesson 5: Oxygen transport and the dissociation curve
  '5.0': { bold: ['partial pressure', 'haemoglobin', 'dissolved'], hl: [2, 1] },
  '5.1': { bold: ['haemoglobin', 'α chains', 'β chains', 'haem group', 'ferrous (Fe²⁺)', 'methaemoglobin'], hl: [0, 3] },
  '5.2': { bold: ['dissociation curve', 'affinity', 'cooperate'], hl: [1, 2] },
  '5.3': { bold: ['safety margin', 'steep'], hl: [2, 0] },
  '5.4': {
    teach: {
      1: 'The curve can shift sideways:\n- When it moves to the **right**, the P50 rises: a higher partial pressure is needed to reach the same saturation, because haemoglobin’s affinity for oxygen has fallen. Haemoglobin then holds oxygen less tightly and gives it up more readily. A right shift is useful in the tissues, especially when demand is high, as in exercise, or when the supply is poor, as after severe blood loss.',
      2: '- When the curve moves to the **left**, the P50 falls, and haemoglobin’s affinity rises. Haemoglobin then grabs oxygen more easily but releases it more reluctantly. A left shift helps loading in the lungs, but if it is extreme it starves the tissues, since the oxygen stays bound to haemoglobin.\nOne way to remember: ==right shift, release; left shift, latch on.==',
    },
  },
  // ── Lesson 6: Shifting the curve, myoglobin, carbon monoxide and CO₂ transport
  '6.0': {
    hl: [2, 0],
    teach: {
      1: 'Four factors shift the curve to the **right**, lowering affinity and releasing more oxygen:\n- a rise in temperature\n- a fall in pH (more acid)\n- a rise in carbon dioxide\n- a rise in 2,3-DPG, a substance made in red cells\nThe opposite changes, a fall in temperature, a rise in pH, less carbon dioxide and less 2,3-DPG, shift it to the **left**.',
    },
  },
  '6.1': { bold: ['2,3-Diphosphoglycerate', '2,3-DPG', 'β chains', 'anaemia', 'altitude'], hl: [1, 0] },
  '6.2': { bold: ['Bohr effect', 'Haldane effect', 'carbonic acid', 'hydrogen ions'], hl: [3, 1] },
  '6.3': { bold: ['fetal haemoglobin', 'γ chains', 'Myoglobin', 'one haem'], hl: [2, 0] },
  '6.4': { bold: ['Carbon monoxide', 'carboxyhaemoglobin', 'cherry-red', 'hyperbaric'], hl: [0, 1] },
  '6.5': { bold: ['bicarbonate', 'carbonic anhydrase', 'carbaminohaemoglobin', 'dissolved'], hl: [2, 0] },
  // ── Lesson 7: Gas exchange, diffusion and ventilation–perfusion
  '7.0': { bold: ['diffusion', 'mixed venous blood'], hl: [0, 1] },
  '7.1': { bold: ['alveolar air', 'alveolar oxygen', 'alveolar carbon dioxide'], hl: [2, 2] },
  '7.2': { bold: ['respiratory membrane', 'Fick’s law', 'surface area', 'oedema', 'emphysema'], hl: [2, 0] },
  '7.3': { bold: ['diffusing capacity', 'twenty times greater'], hl: [1, 1] },
  '7.4': { bold: ['ventilation–perfusion ratio', 'shunted', 'dead space'], hl: [0, 1] },
  '7.5': { bold: ['apex', 'base', 'tuberculosis'], hl: [1, 0] },
  // ── Lesson 8: Control of breathing and respiratory reflexes
  '8.0': { bold: ['cerebral cortex', 'automatic', 'voluntary'], hl: [2, 2] },
  '8.1': {
    bold: ['medulla', 'inspiratory neurons', 'expiratory neurons'],
    hl: [1, 0],
    teach: {
      2: 'These neurons are gathered into **two groups**:\n- The **dorsal respiratory group**, near the nucleus of the tractus solitarius, mainly contains inspiratory neurons and receives sensory information from the lungs and chemoreceptors through the vagus and glossopharyngeal nerves.\n- The **ventral respiratory group**, near the nucleus ambiguus, contains both inspiratory and expiratory neurons.',
    },
  },
  '8.2': { bold: ['pons', 'apneusis', 'vagus', 'medulla'], hl: [3, 1] },
  '8.3': { bold: ['Hering–Breuer inflation reflex', 'stretch receptors', 'overinflated'], hl: [0, 3] },
  '8.4': { bold: ['peripheral chemoreceptors', 'central chemoreceptors', 'carotid bodies', 'aortic bodies', 'glossopharyngeal', 'hydrogen ions'], hl: [1, 2] },
  '8.5': { bold: ['hypoxic drive', 'hyperventilating', 'compensated'], hl: [2, 0] },
  '8.6': {
    bold: ['sneeze', 'swallowing'],
    hl: [2, 0],
    teach: {
      0: 'The lungs protect themselves with reflexes that expel irritants. A **cough** clears the lower airways. When something touches the lining of the trachea or bronchi, signals pass up the vagus nerve to the medulla, which triggers a coordinated sequence:\n1. A **deep breath** is taken in.\n2. The epiglottis and vocal cords **close tightly**, trapping air in the lungs.\n3. The abdominal muscles and internal intercostals **contract forcefully**, so the pressure in the lungs rises greatly.\n4. Suddenly the vocal cords and epiglottis **open**, and air explodes out at very high speed, carrying the irritant with it.',
    },
  },
  '8.7': { bold: ['exercise', 'lactic acid'], hl: [2, 0] },
  // ── Lesson 9: Hypoxia, cyanosis and breathing in unusual conditions
  '9.0': {
    hl: [0, 0],
    teach: {
      1: '- **Hypoxic hypoxia**: the partial pressure of oxygen in the arterial blood is low, because too little oxygen reaches the blood. This happens at high altitude, where the air has less oxygen, and in lung diseases that impair gas exchange.',
      2: '- **Anaemic hypoxia**: the partial pressure of oxygen is normal but the blood cannot carry enough oxygen, because there is too little working haemoglobin, as in anaemia or carbon monoxide poisoning.\n- **Stagnant (ischaemic) hypoxia**: the blood carries enough oxygen but flows too slowly to deliver it, as in shock or heart failure, or when an artery is blocked.',
      3: '- **Histotoxic hypoxia**: oxygen reaches the tissues normally, but the cells cannot use it because their enzymes are poisoned, as in cyanide poisoning, which blocks the mitochondria.',
    },
  },
  '9.1': {
    hl: [0, 0],
    teach: {
      1: 'Breathing changes in characteristic ways, and doctors use precise words for them:\n- **Dyspnoea** is the unpleasant feeling of difficulty or effort in breathing, being short of breath.\n- **Tachypnoea** is rapid, shallow breathing.\n- **Hyperpnoea** is an increase in both the rate and depth of breathing, as occurs in exercise.',
    },
  },
  '9.2': {
    hl: [2, 0],
    teach: {
      1: 'Cyanosis is divided into **two kinds**:\n- **Central cyanosis**, seen in the tongue and lips, means the arterial blood itself is poorly oxygenated, as in lung or heart disease.\n- **Peripheral cyanosis**, seen only in the fingers and skin, happens when blood flow through the skin is slow, so each red cell gives up more of its oxygen; moderate cold causes this by constricting the skin vessels.\nIn severe cold, however, there is no cyanosis, because the cold shifts the dissociation curve to the left, so haemoglobin holds on to its oxygen.',
    },
  },
  '9.3': { bold: ['partial pressure', 'acute mountain sickness', 'hyperventilation'], hl: [0, 2] },
  '9.4': { bold: ['acclimatisation', 'alkalosis', '2,3-DPG', 'erythropoietin'], hl: [1, 5] },
  '9.5': { bold: ['mismatching of ventilation and perfusion', 'shunt', 'atelectasis', 'emphysema'], hl: [0, 1] },
  '9.6': { bold: ['pure oxygen', 'bronchopulmonary dysplasia'], hl: [0, 3] },
  '9.7': { bold: ['Hypercapnia', 'respiratory acidosis', 'Hypocapnia', 'respiratory alkalosis', 'Asphyxia'], hl: [2, 0] },
  '9.8': { bold: ['nitrogen narcosis', 'decompression sickness', 'recompression', 'Fresh water', 'Sea water'], hl: [2, 2] },
  '9.9': { bold: ['Heimlich manoeuvre', 'Henderson–Hasselbalch equation', 'bicarbonate'], hl: [2, 3] },
};

/** A reading section polished: lists, highlight, bold key words, short forms spelled out. */
export const polishChunk = makePolish(MEANINGS, POLISH);
