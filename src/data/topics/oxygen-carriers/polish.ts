// Oxygen Carriers → easier reading (owner, 2026-12-07). The engine and the rules are in
// src/data/lesson-polish.ts. Keys are "<lesson number>.<section index>"; `hl` is [teaching paragraph,
// sentence]; `teach` replaces a teaching paragraph with a list written out again, fact for fact.
import { makePolish, type SectionPolish } from '@/data/lesson-polish';
import type { Meanings } from '@/data/spell-out';

const MEANINGS: Meanings = [
  ['BPG', '2,3-bisphosphoglycerate'],
  ['P50', 'the oxygen pressure at which half the haemoglobin is saturated'],
  ['HbF', 'fetal haemoglobin'],
  ['HbA', 'adult haemoglobin'],
  ['HbA₂', 'a minor adult haemoglobin made of two α and two δ chains'],
  ['HbH', 'haemoglobin H, four β chains'],
  ['HbC', 'haemoglobin C'],
  ['HbS', 'sickle haemoglobin'],
  ['HPFH', 'hereditary persistence of fetal haemoglobin'],
  ['MCV', 'mean cell volume, the average size of the red cells'],
  ['ODC', 'oxygen dissociation curve'],
  ['CO', 'carbon monoxide'],
  ['DNA', 'deoxyribonucleic acid'],
];

export const POLISH: Record<string, SectionPolish> = {
  // ── Lesson 1: Myoglobin
  '1.0': { hl: [2, 2], bold: ['myoglobin', 'haemoglobin', 'haem'] },
  '1.1': { hl: [1, 1], bold: ['ferrous', 'ferric', 'methaemoglobin', 'six bonds'] },
  '1.2': { hl: [0, 1], bold: ['eight', 'A to H'] },
  '1.3': { hl: [0, 2], bold: ['proline'] },
  '1.4': { hl: [2, 1], bold: ['nonpolar', 'two histidines', 'polar'] },
  // ── Lesson 2: Active site
  '2.0': {
    hl: [0, 1],
    teach: {
      1: '- The **proximal histidine**, F8, is bonded directly to the iron, occupying its fifth coordination position.\n- This is the only bond holding the haem to the protein.\n- Without oxygen, the iron sits slightly out of the plane of the ring, pulled towards this histidine.',
      2: '- On the opposite side of the haem, the sixth coordination position is where oxygen binds.\n- The **distal histidine**, E7, lies nearby on this side but is not bonded to the iron.\n- It shapes the space where oxygen binds: it forms a hydrogen bond with the bound oxygen, stabilising it, and, as we will see, it protects the iron from oxidation and makes it harder for carbon monoxide to bind.',
    },
  },
  '2.1': { hl: [1, 1], bold: ['sandwich', 'ferrous', 'ferric'] },
  '2.2': { hl: [1, 0], bold: ['carbon monoxide', 'straight line', 'twenty-five thousand'] },
  '2.3': { hl: [1, 0], bold: ['conserved', 'proximal histidine', 'distal histidine', 'glycine B6', 'proline C2'] },
  // ── Lesson 3: Haemoglobin
  '3.0': { hl: [2, 2], bold: ['two α chains and two β chains', '141', '146', 'haemoglobin A'] },
  '3.1': { hl: [0, 1], bold: ['allosteric', '2,3-bisphosphoglycerate', 'hydrogen ions', 'carbon dioxide'] },
  '3.2': {
    hl: [1, 2],
    teach: {
      0: 'Haemoglobin exists in two main shapes:\n- **Deoxyhaemoglobin**, without oxygen, has a **tense (T)** shape, held together by many bonds between the chains: hydrogen bonds, salt bridges (attractions between oppositely charged groups) and other weak forces. The T shape has a low affinity for oxygen.\n- **Oxyhaemoglobin** has a **relaxed (R)** shape, in which many of those bonds have been broken; the R shape has a high affinity for oxygen.',
    },
  },
  '3.3': { hl: [1, 0], bold: ['cooperatively', 'myoglobin', 'T state'] },
  '3.4': { hl: [2, 2], bold: ['hyperbolic', 'sigmoid', 'P50', '100 torr', '20 torr'] },
  // ── Lesson 4: Oxygen delivery
  '4.0': { hl: [0, 2], bold: ['Bohr effect', 'Haldane', 'right', 'left'] },
  '4.1': { hl: [2, 0], bold: ['T state', 'buffer', 'hydrogen ions'] },
  '4.2': { hl: [2, 2], bold: ['2,3-BPG', 'deoxyhaemoglobin', 'cross-linking', 'six positive charges'] },
  '4.3': { hl: [0, 1], bold: ['26 torr', '26-fold', 'high altitude'] },
  '4.4': { hl: [2, 0], bold: ['fetal haemoglobin', 'γ chain', 'serine', 'histidine', 'position 143'] },
  // ── Lesson 5: Thalassaemias
  '5.0': { hl: [0, 2], bold: ['thalassaemias', 'ineffective erythropoiesis', 'malaria'] },
  '5.1': {
    teach: {
      0: 'Each person has four α-globin genes, two on each copy of chromosome 16, and alpha thalassaemia usually results from deleting some of them. ==The more genes are lost, the worse the condition.==\n- Losing **one** gene causes no illness.\n- Losing **two** gives a mild trait with small red cells but little anaemia.',
      1: '- Losing **three** genes leaves too few α chains, so the surplus β chains group into fours, forming haemoglobin H. HbH holds oxygen too tightly and is unstable, so the cells break down, giving moderate anaemia, an enlarged liver and spleen, and jaundice.\n- Losing **all four** genes means no α chains can be made at all. Before birth the fetus forms Hb Barts from four γ chains, which binds oxygen so tightly it cannot release it to the tissues, so the fetus develops severe swelling, hydrops fetalis, and dies in the womb.',
    },
  },
  '5.2': {
    hl: [0, 2],
    teach: {
      1: '- With **one normal gene**, the trait or minor form, a person is usually well, with mild anaemia and small red cells. It is easily mistaken for iron deficiency, but iron levels are normal and HbA₂ is raised, which is the key test.\n- With **two mildly reduced genes**, the intermedia form gives moderate anaemia that does not need regular transfusion.',
      2: '- With **two severely affected genes**, the major form or Cooley’s anaemia, almost no normal adult haemoglobin is made.\n- The child becomes severely anaemic in the first year as fetal haemoglobin declines.\n- The marrow expands enormously, thickening the skull and facial bones, and blood is made outside the marrow in the liver and spleen.\n- Regular transfusion is needed for life, and the iron it brings in builds up in the heart, liver and endocrine glands, eventually causing heart failure, diabetes and growth problems.',
    },
  },
  '5.3': { hl: [1, 1], bold: ['Lepore', 'Constant Spring', 'hereditary persistence of fetal haemoglobin'] },
  '5.4': { hl: [1, 0], bold: ['haemoglobin electrophoresis', 'transfusion', 'desferrioxamine', 'one-in-four'] },
};

/** A reading section polished: lists, highlight, bold key words, short forms spelled out. */
export const polishChunk = makePolish(MEANINGS, POLISH);
