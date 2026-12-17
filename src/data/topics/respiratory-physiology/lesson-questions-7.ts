// Physiology → Respiratory Physiology: more practice questions for lesson 7 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/respiratory-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions7: Q[] = [
  // ─── S1 Diffusion and blood gases ──────────────────────────────────
  mcq('lq7-1-1', 'gas-exchange', 'What drives gas exchange in the lungs?', 'Differences in partial pressure', ['Active transport', 'Carrier proteins in healthy adults', 'Muscle contraction'], { explanation: 'Diffusion needs no energy.' }),
  mcq('lq7-1-2', 'gas-exchange', 'In which direction does oxygen diffuse at the lungs?', 'From the alveoli into the blood', ['From the blood into the alveoli', 'Not at all', 'Only into the pleura'], { explanation: 'Alveolar PO₂ is higher than venous.' }),
  mcq('lq7-1-3', 'gas-exchange', 'Why does CO₂ still cross easily despite a small gradient?', 'It diffuses much faster than oxygen', ['It is actively pumped', 'It is smaller than O₂', 'The membrane is thinner for it at rest'], { explanation: 'It is far more soluble.' }),
  mcq('lq7-1-4', 'gas-exchange', 'How is the diffusion rate of a gas related to its partial pressure?', 'It is proportional to it', ['It is inversely proportional', 'It is unrelated', 'It depends on temperature only'], { explanation: 'Slide 72.' }),
  tf({ id: 'lq7-1-5', conceptId: 'gas-exchange', statement: 'Mixed venous blood has a low PO₂ and a high PCO₂.', answer: true, explanation: 'It has given up oxygen and collected CO₂ in the tissues.' }),
  // ─── S2 Alveolar air ───────────────────────────────────────────────
  mcq('lq7-2-1', 'alveolar-air', 'Why does alveolar air stay constant in composition?', 'Each breath mixes with a large volume already in the lungs', ['Alveoli are sealed in the majority of normal healthy adults at rest', 'The blood adds gas', 'Breathing is very fast'], { explanation: 'The functional residual capacity buffers it.' }),
  mcq('lq7-2-2', 'alveolar-air', 'What is the highest alveolar PO₂ possible at normal pressure?', 'About 149 mmHg', ['About 760 mmHg', 'About 40 mmHg', 'About 104 mmHg'], { explanation: 'Moist inspired air sets the limit.' }),
  mcq('lq7-2-3', 'alveolar-air', 'What does faster breathing do to alveolar PO₂?', 'Raises it', ['Lowers it', 'No effect', 'Abolishes it'], { explanation: 'More fresh air arrives.' }),
  mcq('lq7-2-4', 'alveolar-air', 'What does increased oxygen consumption do to alveolar PO₂?', 'Lowers it', ['Raises it', 'No effect', 'Doubles it'], { explanation: 'The blood removes more oxygen.' }),
  mcq('lq7-2-5', 'alveolar-air', 'On what does alveolar PCO₂ depend?', 'CO₂ production divided by ventilation', ['Ventilation divided by production', 'Oxygen intake only during quiet breathing', 'Blood pressure'], { explanation: 'Slide 76.' }),
  mcq('lq7-2-6', 'alveolar-air', 'What happens to alveolar PCO₂ if ventilation doubles?', 'It falls', ['It rises', 'It doubles', 'It is unchanged'], { explanation: 'More washout.' }),
  // ─── S3 The respiratory membrane ───────────────────────────────────
  mcq('lq7-3-1', 'respiratory-membrane', 'What forms the respiratory membrane?', 'The alveolar wall and the capillary wall together', ['The pleura', 'The bronchial wall', 'The trachea in the majority of normal healthy adults at rest'], { explanation: 'Slide 77.' }),
  mcq('lq7-3-2', 'respiratory-membrane', 'Why is diffusion across it so rapid?', 'It is very thin and has a huge area', ['It is thick and small in healthy adults', 'It has carriers', 'It has no cells'], { explanation: 'Roughly the area of a tennis court.' }),
  mcq('lq7-3-3', 'respiratory-membrane', 'Which would reduce diffusion?', 'Pulmonary oedema', ['Exercise', 'Deep breathing', 'A rise in capillary opening'], { explanation: 'It thickens the barrier.' }),
  mcq('lq7-3-4', 'respiratory-membrane', 'Which reduces the surface area for diffusion?', 'Emphysema', ['Pneumonia only in the apex', 'Exercise', 'Standing up'], { explanation: 'Alveolar walls are destroyed.' }),
  mcq('lq7-3-5', 'respiratory-membrane', 'How is diffusion related to membrane thickness?', 'Inversely proportional', ['Directly proportional', 'Unrelated', 'Proportional to its square'], { explanation: 'Slide 79.' }),
  mcq('lq7-3-6', 'respiratory-membrane', 'Why can O₂ and CO₂ cross cell membranes readily?', 'They are fat-soluble', ['They are charged', 'They use channels at rest', 'They are large'], { explanation: 'Slide 78.' }),
  mcq('lq7-3-7', 'respiratory-membrane', 'What is the rate-limiting medium for diffusion across the membrane?', 'Water', ['Fat', 'Protein', 'Air'], { explanation: 'So diffusion is about as in water.' }),
  // ─── S4 Diffusing capacity ─────────────────────────────────────────
  mcq('lq7-4-1', 'diffusing-capacity', 'What is the diffusing capacity?', 'The volume of gas that diffuses per minute per 1 mmHg pressure difference', ['The total lung volume', 'Flow per second', 'Gas dissolved in plasma in the majority of normal healthy adults at rest at rest'], { explanation: 'Slide 81.' }),
  mcq('lq7-4-2', 'diffusing-capacity', 'Which gas has the greater diffusing capacity?', 'CO₂', ['O₂', 'They are equal', 'Nitrogen'], { explanation: 'About twenty times greater.' }),
  mcq('lq7-4-3', 'diffusing-capacity', 'When the membrane is damaged, which fails first?', 'Oxygen uptake', ['CO₂ removal', 'Both together', 'Neither'], { explanation: 'O₂ fails to get in before CO₂ fails to get out.' }),
  mcq('lq7-4-4', 'diffusing-capacity', 'What happens to diffusing capacity in strenuous exercise?', 'It rises several-fold', ['It falls in most cases', 'It is unchanged', 'It stops'], { explanation: 'More capillaries open.' }),
  mcq('lq7-4-5', 'diffusing-capacity', 'What causes the rise in exercise?', 'Opening of dormant capillaries and dilatation of open ones', ['Thicker membrane', 'Fewer alveoli in the majority of normal healthy adults at rest', 'Lower flow'], { explanation: 'Larger exchange area.' }),
  // ─── S5 The ventilation–perfusion ratio ────────────────────────────
  mcq('lq7-5-1', 'ventilation-perfusion', 'What does V/Q compare?', 'Ventilation with perfusion of an alveolus', ['Volume with flow of air', 'Pressure with volume', 'Oxygen with CO₂ under normal resting conditions'], { explanation: 'Slides 83–84.' }),
  mcq('lq7-5-2', 'ventilation-perfusion', 'What is V/Q when an alveolus is perfused but not ventilated?', 'Zero', ['One', 'Infinity', 'Ten'], { explanation: 'It acts as a shunt.' }),
  mcq('lq7-5-3', 'ventilation-perfusion', 'What gases do alveoli with V/Q = 0 equilibrate with?', 'Venous blood: PO₂ 40 and PCO₂ 46 mmHg', ['Inspired air under normal resting conditions', 'Arterial blood', 'Room air only'], { explanation: 'Slide 84.' }),
  mcq('lq7-5-4', 'ventilation-perfusion', 'What is V/Q when an alveolus is ventilated but not perfused?', 'Infinity', ['Zero', 'One at rest', 'Half'], { explanation: 'It is pure dead space.' }),
  mcq('lq7-5-5', 'ventilation-perfusion', 'What is the alveolar gas like at V/Q = infinity?', 'Humidified inspired air: PO₂ 149 and PCO₂ 0', ['PO₂ 40 and PCO₂ 46', 'PO₂ 0 and PCO₂ 149', 'Equal to arterial blood during quiet breathing'], { explanation: 'Slide 85.' }),
  mcq('lq7-5-6', 'ventilation-perfusion', 'What does V/Q below 1 behave like?', 'A physiological shunt', ['Physiological dead space', 'A normal alveolus', 'A closed airway'], { explanation: 'Blood is not fully oxygenated.' }),
  mcq('lq7-5-7', 'ventilation-perfusion', 'What does V/Q above 1 behave like?', 'Physiological dead space', ['A shunt in healthy adults', 'A normal alveolus', 'A collapsed alveolus'], { explanation: 'Wasted ventilation.' }),
  mcq('lq7-5-8', 'ventilation-perfusion', 'Why does extra air to good alveoli not correct a shunt?', 'Haemoglobin there is already almost fully saturated', ['It adds CO₂', 'It closes capillaries under normal resting conditions', 'It lowers pressure'], { explanation: 'It cannot carry much more O₂.' }),
  // ─── S6 The lung apex ──────────────────────────────────────────────
  mcq('lq7-6-1', 'regional-vq', 'In the upright lung, which falls more steeply towards the apex?', 'Blood flow', ['Ventilation', 'Both equally', 'Neither'], { explanation: 'Gravity and low pulmonary pressure.' }),
  mcq('lq7-6-2', 'regional-vq', 'What is V/Q at the apex?', 'High', ['Low', 'Zero', 'Equal to the base'], { explanation: 'Relatively more air than blood.' }),
  mcq('lq7-6-3', 'regional-vq', 'What is the alveolar PO₂ at the apex like?', 'Higher than elsewhere', ['Lower than elsewhere', 'Zero', 'The same in most cases'], { explanation: 'Little blood removes O₂.' }),
  mcq('lq7-6-4', 'regional-vq', 'Which infection favours the apex?', 'Tuberculosis', ['Pneumococcal pneumonia', 'Influenza', 'Bronchiolitis'], { explanation: 'The bacterium thrives where oxygen is plentiful.' }),
  fill('lq7-6-5', 'regional-vq', 'The lung apex has a ___ ventilation–perfusion ratio.', ['high'], { explanation: 'Slide 88.' }),
];
