// Physiology → Respiratory Physiology: more practice questions for lesson 5 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/respiratory-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions5: Q[] = [
  // ─── S1 Getting oxygen to the tissues ──────────────────────────────
  mcq('lq5-1-1', 'oxygen-delivery', 'Where is the PO₂ highest?', 'In the inspired air', ['In the tissues', 'In venous blood', 'In the alveoli more than air'], { explanation: 'Oxygen follows its gradient.' }),
  mcq('lq5-1-2', 'oxygen-delivery', 'What fraction of blood O₂ is dissolved?', 'About 1%', ['About 50%', 'About 99%', 'About 20%'], { explanation: 'Slide 45.' }),
  mcq('lq5-1-3', 'oxygen-delivery', 'What fraction is bound to haemoglobin?', 'About 99%', ['About 1%', 'About 50%', 'About 10%'], { explanation: 'Slide 45.' }),
  mcq('lq5-1-4', 'oxygen-delivery', 'Which is NOT a step in oxygen delivery?', 'Digestion of food', ['Ventilation', 'Ventilation–perfusion matching', 'Cardiac output'], { explanation: 'Slide 44.' }),
  mcq('lq5-1-5', 'oxygen-delivery', 'Why can plasma alone not carry enough oxygen?', 'Oxygen is poorly soluble in water', ['Plasma lacks iron', 'Plasma is acid during quiet breathing', 'Plasma is too viscous'], { explanation: 'Haemoglobin increases capacity.' }),
  // ─── S2 Haemoglobin ────────────────────────────────────────────────
  mcq('lq5-2-1', 'haemoglobin-oxygen', 'How many chains does haemoglobin have?', 'Four: two α and two β', ['Two α only', 'Three', 'Four β in healthy adults'], { explanation: 'Slide 46.' }),
  mcq('lq5-2-2', 'haemoglobin-oxygen', 'What is at the centre of each haem?', 'A ferrous (Fe²⁺) iron', ['A ferric (Fe³⁺) iron at rest', 'Copper', 'Zinc'], { explanation: 'It must stay ferrous.' }),
  mcq('lq5-2-3', 'haemoglobin-oxygen', 'How many O₂ molecules can one haemoglobin bind?', 'Four', ['One', 'Two', 'Eight'], { explanation: 'One per haem.' }),
  mcq('lq5-2-4', 'haemoglobin-oxygen', 'What type of reaction is oxygen binding?', 'Oxygenation, not oxidation', ['Oxidation', 'Reduction in healthy adults', 'Hydrolysis'], { explanation: 'The iron’s charge does not change.' }),
  mcq('lq5-2-5', 'haemoglobin-oxygen', 'How fast is oxygen binding?', 'About 0.01 s', ['About 1 minute', 'About 10 s', 'About 1 hour'], { explanation: 'Red cells spend under a second in lung capillaries.' }),
  // ─── S3 The dissociation curve ─────────────────────────────────────
  mcq('lq5-3-1', 'dissociation-curve', 'What does the dissociation curve plot?', '% haemoglobin saturation against PO₂', ['PO₂ against time', 'Oxygen content against pH', 'Flow against pressure in healthy adults'], { explanation: 'Slide 47.' }),
  mcq('lq5-3-2', 'dissociation-curve', 'What shape is the curve?', 'Sigmoid (S-shaped)', ['Linear in most cases', 'Hyperbolic', 'Parabolic'], { explanation: 'Slides 50–51.' }),
  mcq('lq5-3-3', 'dissociation-curve', 'What explains the S shape?', 'Cooperation between the four subunits', ['Four independent sites', 'Single-site binding during quiet breathing', 'Enzyme saturation'], { explanation: 'Binding the first O₂ eases the next.' }),
  mcq('lq5-3-4', 'dissociation-curve', 'What happens to affinity as O₂ binds successively?', 'It rises', ['It falls', 'It is unchanged', 'It reverses'], { explanation: 'Slide 50.' }),
  mcq('lq5-3-5', 'dissociation-curve', 'What does the curve describe?', 'Haemoglobin’s affinity for oxygen', ['Blood flow', 'Ventilation', 'Diffusion capacity in healthy adults'], { explanation: 'Slide 49.' }),
  // ─── S4 The flat and steep parts ───────────────────────────────────
  mcq('lq5-4-1', 'dissociation-curve', 'Above what PO₂ is the curve relatively flat?', 'About 60 mmHg', ['About 10 mmHg', 'About 27 mmHg', 'About 160 mmHg'], { explanation: 'Slide 51.' }),
  mcq('lq5-4-2', 'dissociation-curve', 'What is the benefit of the flat upper part?', 'Loading in the lungs is protected from falls in PO₂', ['Unloading is easy in the majority of normal healthy adults at rest', 'Affinity is low', 'Saturation is low'], { explanation: 'Little change in content.' }),
  mcq('lq5-4-3', 'dissociation-curve', 'What is the benefit of the steep lower part?', 'A small fall in PO₂ releases a lot of oxygen', ['Loading is protected', 'No release in the majority of normal healthy adults at rest', 'Saturation is constant'], { explanation: 'Active tissue gets more O₂.' }),
  mcq('lq5-4-4', 'dissociation-curve', 'What does the curve’s shape allow haemoglobin to do?', 'Load oxygen in the lungs and unload it in the tissues', ['Only load', 'Only unload', 'Bind CO₂ only in the majority of normal healthy adults at rest'], { explanation: 'A simple curve could not do both.' }),
  // ─── S5 P50 and shifts of the curve ────────────────────────────────
  mcq('lq5-5-1', 'p50-affinity', 'What is the P50?', 'The PO₂ at which haemoglobin is 50% saturated', ['The PO₂ at full saturation during quiet breathing', 'The PO₂ at 50 mmHg', 'The saturation at 50 mmHg'], { explanation: 'Slide 52.' }),
  mcq('lq5-5-2', 'p50-affinity', 'What is the normal P50?', 'About 27 mmHg', ['About 2.7 mmHg', 'About 60 mmHg', 'About 100 mmHg'], { explanation: 'About 26.6 mmHg.' }),
  mcq('lq5-5-3', 'p50-affinity', 'What does a right shift mean?', 'Higher P50 and lower affinity', ['Lower P50 and higher affinity', 'No change', 'Higher saturation at the same PO₂'], { explanation: 'O₂ is released more readily.' }),
  mcq('lq5-5-4', 'p50-affinity', 'What does a left shift mean?', 'Lower P50 and higher affinity', ['Higher P50', 'Lower affinity in healthy adults', 'Faster unloading'], { explanation: 'Haemoglobin holds O₂ more tightly.' }),
  mcq('lq5-5-5', 'p50-affinity', 'When is a right shift useful?', 'In exercise or haemorrhagic shock', ['In the lungs at rest', 'During sleep', 'In the fetus during quiet breathing'], { explanation: 'Slides 53–55.' }),
  mcq('lq5-5-6', 'p50-affinity', 'What is the mnemonic?', 'Right shift, release; left shift, latch on', ['Right shift, hold under normal resting conditions', 'Left shift, release', 'Left shift, speed'], { explanation: 'Slide text.' }),
];
