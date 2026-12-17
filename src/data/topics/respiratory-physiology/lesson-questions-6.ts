// Physiology → Respiratory Physiology: more practice questions for lesson 6 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/respiratory-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions6: Q[] = [
  // ─── S1 What shifts the curve ──────────────────────────────────────
  mcq('lq6-1-1', 'curve-shift-factors', 'Which shifts the curve to the right?', 'A rise in temperature', ['A fall in temperature', 'A rise in pH', 'A fall in CO₂'], { explanation: 'Also falling pH, rising CO₂ and 2,3-DPG.' }),
  mcq('lq6-1-2', 'curve-shift-factors', 'Which shifts the curve to the left?', 'A rise in pH', ['A fall in pH', 'A rise in CO₂', 'A rise in 2,3-DPG'], { explanation: 'Slide 57.' }),
  mcq('lq6-1-3', 'curve-shift-factors', 'Why does working muscle shift the curve to the right?', 'It is warm, acidic and high in CO₂', ['It is cold and alkaline', 'It has low CO₂ during quiet breathing', 'It has low 2,3-DPG'], { explanation: 'Haemoglobin releases more O₂.' }),
  mcq('lq6-1-4', 'curve-shift-factors', 'What happens to the curve in the lungs?', 'It shifts left, helping loading', ['It shifts right', 'No change', 'It flattens during quiet breathing'], { explanation: 'Cooler, less CO₂, higher pH.' }),
  mcq('lq6-1-5', 'curve-shift-factors', 'How does acidosis affect O₂ release?', 'It increases release by right shift', ['It decreases release in healthy adults', 'No effect', 'It blocks binding'], { explanation: 'Slide 58.' }),
  // ─── S2 2,3-DPG ────────────────────────────────────────────────────
  mcq('lq6-2-1', 'dpg', 'Where is 2,3-DPG made?', 'In red cells during glycolysis', ['In the liver', 'In the lung during quiet breathing', 'In the kidney'], { explanation: 'A by-product.' }),
  mcq('lq6-2-2', 'dpg', 'Where does 2,3-DPG bind haemoglobin?', 'Between the β chains of deoxyhaemoglobin', ['On the α chains', 'On the haem iron', 'On the surface only during quiet breathing'], { explanation: 'Stabilises the deoxy form.' }),
  mcq('lq6-2-3', 'dpg', 'What does more 2,3-DPG do?', 'Shifts the curve right so more O₂ is released', ['Shifts it left under normal resting conditions', 'No effect', 'Raises affinity'], { explanation: 'Slide 58.' }),
  mcq('lq6-2-4', 'dpg', 'Which raises 2,3-DPG?', 'Anaemia, altitude and chronic hypoxia', ['Alkalosis alone only in the liver', 'Hyperoxia under normal resting conditions', 'Sleep'], { explanation: 'Slide 63.' }),
  mcq('lq6-2-5', 'dpg', 'Which hormones raise 2,3-DPG?', 'Thyroid hormone, growth hormone and androgens', ['Insulin', 'Cortisol only', 'Oxytocin in the majority of normal healthy adults at rest'], { explanation: 'Slide 63.' }),
  // ─── S3 Bohr and Haldane ───────────────────────────────────────────
  mcq('lq6-3-1', 'bohr-haldane', 'What is the Bohr effect?', 'CO₂ and acid lower haemoglobin’s affinity for O₂', ['O₂ lowers CO₂ affinity under normal resting conditions', 'CO raises O₂ affinity', 'Temperature lowers pH'], { explanation: 'Helps unload O₂ in the tissues.' }),
  mcq('lq6-3-2', 'bohr-haldane', 'What is the Haldane effect?', 'Oxygenation of haemoglobin displaces CO₂', ['CO₂ displaces O₂', 'Acid binds haemoglobin during quiet breathing', 'DPG releases O₂'], { explanation: 'Helps unload CO₂ in the lungs.' }),
  mcq('lq6-3-3', 'bohr-haldane', 'Where does the Bohr effect mainly help?', 'In the tissues', ['In the lungs', 'In the kidney', 'In the liver at rest'], { explanation: 'CO₂ is produced there.' }),
  mcq('lq6-3-4', 'bohr-haldane', 'Where does the Haldane effect mainly help?', 'In the lungs', ['In the tissues', 'In the brain', 'In the muscle'], { explanation: 'Slide 60.' }),
  mcq('lq6-3-5', 'bohr-haldane', 'Why does oxyhaemoglobin release CO₂ in the lungs?', 'It is a stronger acid and gives up H⁺, which forms CO₂ from bicarbonate', ['It is a weaker acid in the majority of normal healthy adults at rest at rest', 'It binds more H⁺', 'It binds more CO₂'], { explanation: 'Slide text.' }),
  // ─── S4 Fetal haemoglobin and myoglobin ────────────────────────────
  mcq('lq6-4-1', 'fetal-hb-myoglobin', 'Which chains does fetal haemoglobin have?', 'γ chains in place of β', ['More α chains', 'δ chains only in adults', 'No globin'], { explanation: 'Slide 64.' }),
  mcq('lq6-4-2', 'fetal-hb-myoglobin', 'Why does fetal Hb have a higher affinity?', 'It binds 2,3-DPG poorly', ['It binds 2,3-DPG strongly', 'It has more iron', 'It lacks haem'], { explanation: 'So it takes O₂ from maternal blood.' }),
  mcq('lq6-4-3', 'fetal-hb-myoglobin', 'How many O₂ does myoglobin bind?', 'One', ['Two', 'Four', 'Eight'], { explanation: 'One chain, one haem.' }),
  mcq('lq6-4-4', 'fetal-hb-myoglobin', 'What shape is the myoglobin curve?', 'A steep hyperbola', ['Sigmoid', 'Linear', 'Flat in most cases'], { explanation: 'No cooperation.' }),
  mcq('lq6-4-5', 'fetal-hb-myoglobin', 'When does myoglobin release O₂?', 'At very low PO₂, as in intense contraction', ['At high PO₂ under normal resting conditions', 'At rest only', 'In the lung'], { explanation: 'It is an O₂ store.' }),
  // ─── S5 Carbon monoxide ────────────────────────────────────────────
  mcq('lq6-5-1', 'carbon-monoxide', 'How strongly does Hb bind CO compared with O₂?', 'About 200 times more strongly', ['About the same', 'About 2 times in healthy adults', 'About 20 times less'], { explanation: 'Slide 66.' }),
  mcq('lq6-5-2', 'carbon-monoxide', 'What does CO do to the curve of the remaining Hb?', 'Shifts it left', ['Shifts it right', 'No effect', 'Flattens it'], { explanation: 'O₂ is held more tightly.' }),
  mcq('lq6-5-3', 'carbon-monoxide', 'What colour is carboxyhaemoglobin?', 'Bright red', ['Blue', 'Brown', 'Green at rest'], { explanation: 'So there is no cyanosis.' }),
  mcq('lq6-5-4', 'carbon-monoxide', 'What is the treatment of CO poisoning?', 'High-concentration oxygen, ideally hyperbaric', ['Bicarbonate in the majority of normal healthy adults at rest', 'Diuretics', 'Bed rest only'], { explanation: 'It competes CO off Hb.' }),
  mcq('lq6-5-5', 'carbon-monoxide', 'Is the PO₂ normal in CO poisoning?', 'Yes, so chemoreceptors are not stimulated', ['No, it is very low', 'It is zero under normal resting conditions', 'It is high'], { explanation: 'Slide text.' }),
  // ─── S6 How CO₂ is carried ─────────────────────────────────────────
  mcq('lq6-6-1', 'co2-transport', 'In what main form is CO₂ carried?', 'As bicarbonate', ['Dissolved', 'As carbaminohaemoglobin', 'As carbon monoxide'], { explanation: 'Slide 67.' }),
  mcq('lq6-6-2', 'co2-transport', 'What enzyme speeds CO₂ + H₂O → H₂CO₃?', 'Carbonic anhydrase', ['Catalase', 'Amylase', 'Lipase in most cases'], { explanation: 'In red cells.' }),
  mcq('lq6-6-3', 'co2-transport', 'What buffers the H⁺ formed in red cells?', 'Haemoglobin', ['Bicarbonate', 'Albumin', 'Chloride'], { explanation: 'Deoxyhaemoglobin is a better buffer.' }),
  mcq('lq6-6-4', 'co2-transport', 'What is the chloride shift?', 'Cl⁻ moves into red cells as HCO₃⁻ leaves', ['HCO₃⁻ enters red cells during quiet breathing', 'Cl⁻ leaves with HCO₃⁻', 'Na⁺ leaves'], { explanation: 'Maintains electrical neutrality.' }),
  mcq('lq6-6-5', 'co2-transport', 'What is carbaminohaemoglobin?', 'CO₂ bound directly to haemoglobin protein', ['CO bound to haem', 'O₂ bound to haem under normal resting conditions', 'Bicarbonate in the cell'], { explanation: 'Slide 69.' }),
  mcq('lq6-6-6', 'co2-transport', 'How much more soluble is CO₂ than O₂?', 'More than 20 times', ['About the same', 'About 2 times', 'Less soluble at rest'], { explanation: 'Slide 67.' }),
  mcq('lq6-6-7', 'co2-transport', 'What are arterial and venous PCO₂?', 'About 40 and 46 mmHg', ['About 100 and 40 at rest', 'About 4 and 6', 'About 60 and 80'], { explanation: 'Slide 67.' }),
];
