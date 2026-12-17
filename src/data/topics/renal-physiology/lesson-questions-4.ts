// Physiology → Renal Physiology: more practice questions for lesson 4 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/renal-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions4: Q[] = [
  // ─── S1 Why a countercurrent? ──────────────────────────────────────
  mcq('lq4-1-1', 'countercurrent-multiplier', 'What is the normal osmolarity of body fluids?', 'About 300 mOsm', ['About 100 mOsm', 'About 1200 mOsm', 'About 3000 mOsm'], { explanation: 'The kidneys keep it there.' }),
  mcq('lq4-1-2', 'countercurrent-multiplier', 'What is the medullary gradient?', 'From about 300 mOsm at the cortex to about 1200 mOsm at the tips', ['From 1200 to 300 mOsm', 'From 300 to 600 mOsm in the majority of normal healthy adults at rest', 'Uniform at 300 mOsm'], { explanation: 'Water leaves the ducts into it.' }),
  mcq('lq4-1-3', 'countercurrent-multiplier', 'What is a countercurrent?', 'Fluids flowing in opposite directions in adjacent tubes', ['Two fluids flowing the same way', 'A single tube with turbulent flow', 'A pump in the majority of normal healthy adults at rest at rest'], { explanation: 'Like a hairpin.' }),
  mcq('lq4-1-4', 'countercurrent-multiplier', 'Which structure is the countercurrent multiplier?', 'The loop of Henle', ['The vasa recta', 'The collecting duct', 'The glomerulus'], { explanation: 'It spends energy to create the gradient.' }),
  mcq('lq4-1-5', 'countercurrent-exchanger', 'Which structure is the countercurrent exchanger?', 'The vasa recta', ['The loop of Henle', 'The distal tubule', 'The renal pelvis'], { explanation: 'It preserves the gradient.' }),
  // ─── S2 The countercurrent multiplier ──────────────────────────────
  mcq('lq4-2-1', 'countercurrent-multiplier', 'What does the descending limb allow?', 'Water out but not salt', ['Salt out but not water', 'Both', 'Neither'], { explanation: 'It becomes more concentrated.' }),
  mcq('lq4-2-2', 'countercurrent-multiplier', 'What does the thick ascending limb do?', 'Pumps salt out without letting water follow', ['Lets water out under normal resting conditions', 'Reabsorbs glucose', 'Secretes protein'], { explanation: 'It makes the tissue saltier.' }),
  mcq('lq4-2-3', 'countercurrent-multiplier', 'What is the osmolarity at the loop’s bend?', 'About 1200 mOsm', ['About 300 mOsm', 'About 100 mOsm at rest', 'About 600 mOsm'], { explanation: 'Slide 67.' }),
  mcq('lq4-2-4', 'countercurrent-multiplier', 'What is the fluid leaving the loop like?', 'Dilute, about 100 mOsm', ['Concentrated', 'Isotonic', 'Protein-rich in most cases'], { explanation: 'Salt lost without water.' }),
  mcq('lq4-2-5', 'countercurrent-multiplier', 'What is meant by “multiplier”?', 'A small difference at each level is multiplied along the loop', ['Doubling of GFR in the majority of normal healthy adults at rest', 'More tubules', 'More blood flow'], { explanation: 'Slide text.' }),
  mcq('lq4-2-6', 'countercurrent-multiplier', 'How does urea contribute?', 'It leaves the inner medullary collecting duct and is trapped in the medulla', ['It dilutes the medulla', 'It is secreted by the loop in the majority of normal healthy adults at rest at rest', 'It is destroyed'], { explanation: 'Helped by ADH; it recycles.' }),
  // ─── S3 The countercurrent exchanger ───────────────────────────────
  mcq('lq4-3-1', 'countercurrent-exchanger', 'Why would ordinary capillaries wash out the gradient?', 'Blood at 300 mOsm would pick up salt and carry it away', ['They are too narrow', 'They contain no salt', 'They are impermeable in the majority of normal healthy adults at rest'], { explanation: 'The vasa recta solve this.' }),
  mcq('lq4-3-2', 'countercurrent-exchanger', 'What happens in the descending vasa recta?', 'Blood loses water and gains salt', ['Blood gains water and loses salt', 'Blood is unchanged', 'Blood loses protein'], { explanation: 'It matches the surrounding tissue.' }),
  mcq('lq4-3-3', 'countercurrent-exchanger', 'What happens in the ascending vasa recta?', 'Blood gains water and loses salt', ['Blood loses water and gains salt', 'Blood is unchanged', 'Blood gains protein'], { explanation: 'Slide 73.' }),
  mcq('lq4-3-4', 'countercurrent-exchanger', 'What is the osmolarity of blood leaving the vasa recta?', 'About 325 mOsm', ['About 100 mOsm', 'About 1200 mOsm', 'About 600 mOsm'], { explanation: 'Only slightly more than it entered.' }),
  mcq('lq4-3-5', 'countercurrent-exchanger', 'Does the exchanger create the gradient?', 'No, it only protects what the multiplier built', ['Yes, it creates it under normal resting conditions', 'Yes, with ATP', 'It destroys it'], { explanation: 'Slide text.' }),
  mcq('lq4-3-6', 'countercurrent-exchanger', 'Why is vasa recta blood flow slow?', 'Fast flow would wash out the gradient', ['The vessels are narrow', 'Pressure is low during quiet breathing', 'The medulla needs less blood'], { explanation: 'Slide text.' }),
  // ─── S4 ADH ────────────────────────────────────────────────────────
  mcq('lq4-4-1', 'adh-kidney', 'Where does ADH act?', 'On principal cells of the collecting ducts', ['On the glomerulus', 'On the proximal tubule', 'On the loop under normal resting conditions'], { explanation: 'It raises cAMP.' }),
  mcq('lq4-4-2', 'adh-kidney', 'What does ADH insert into the luminal membrane?', 'Aquaporin water channels', ['Sodium pumps in most cases', 'Glucose carriers', 'Potassium channels'], { explanation: 'Water can then leave into the medulla.' }),
  mcq('lq4-4-3', 'adh-kidney', 'What second messenger does ADH use?', 'cAMP', ['IP₃', 'cGMP', 'Calcium only'], { explanation: 'Slide 78.' }),
  mcq('lq4-4-4', 'adh-kidney', 'What is urine like with ADH?', 'Concentrated and small in volume', ['Dilute and large in volume', 'Sweet under normal resting conditions', 'Bloody'], { explanation: 'Water is retained.' }),
  mcq('lq4-4-5', 'adh-kidney', 'What stimulates ADH release?', 'A rise in blood osmolarity detected by hypothalamic osmoreceptors', ['A fall in osmolarity', 'A rise in blood volume', 'Alcohol in the majority of normal healthy adults at rest in adults'], { explanation: 'Angiotensin II also stimulates it.' }),
  mcq('lq4-4-6', 'adh-kidney', 'What is diabetes insipidus?', 'Inability to concentrate urine because of absent or ineffective ADH', ['Sweet urine in the majority of normal healthy adults at rest at rest', 'Excess ADH', 'Kidney stones'], { explanation: '“Tasteless” urine.' }),
  // ─── S5 Diuretics ──────────────────────────────────────────────────
  mcq('lq4-5-1', 'diuretics', 'What is a diuretic?', 'A substance that increases urine output', ['A substance that decreases urine output', 'A hormone', 'An enzyme'], { explanation: 'Slide 81.' }),
  mcq('lq4-5-2', 'diuretics', 'What is an osmotic diuresis?', 'Unreabsorbed solute holds water in the tubule', ['Excess ADH', 'Blocked sodium pump under normal resting conditions', 'Low GFR'], { explanation: 'E.g. glucose above its Tm.' }),
  mcq('lq4-5-3', 'diuretics', 'Why does uncontrolled diabetes mellitus cause large urine volumes?', 'Glucose stays in the tubule and drags water out', ['ADH is absent', 'GFR is high', 'Ketones are excreted under normal resting conditions'], { explanation: 'An osmotic diuresis.' }),
  mcq('lq4-5-4', 'diuretics', 'What does furosemide block?', 'The Na⁺-K⁺-2Cl⁻ co-transporter in the thick ascending limb', ['Aquaporins in the majority of normal healthy adults at rest', 'The glucose carrier', 'Renin'], { explanation: 'It also collapses the medullary gradient.' }),
  mcq('lq4-5-5', 'diuretics', 'Why is furosemide so powerful?', 'It leaves salt in the tubule and stops the multiplier', ['It destroys nephrons', 'It increases ADH in the majority of normal healthy adults at rest', 'It raises GFR'], { explanation: 'The kidney cannot concentrate urine.' }),
  mcq('lq4-5-6', 'diuretics', 'How does caffeine cause diuresis?', 'It reduces sodium reabsorption so less water follows', ['It raises ADH', 'It raises GFR only', 'It stops filtration in the majority of normal healthy adults at rest'], { explanation: 'Xanthines.' }),
  mcq('lq4-5-7', 'diuretics', 'How does alcohol cause diuresis?', 'It suppresses ADH release', ['It blocks the loop', 'It raises aldosterone', 'It dilates the glomerulus'], { explanation: 'The collecting ducts become watertight.' }),
];
