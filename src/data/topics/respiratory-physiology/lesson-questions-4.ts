// Physiology → Respiratory Physiology: more practice questions for lesson 4 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/respiratory-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions4: Q[] = [
  // ─── S1 Ventilation and gravity ────────────────────────────────────
  mcq('lq4-1-1', 'ventilation-gravity', 'Which part of the upright lung is better ventilated?', 'The base', ['The apex', 'Both equally', 'The hilum only'], { explanation: 'Slide 36.' }),
  mcq('lq4-1-2', 'ventilation-gravity', 'Why are the lung bases more expandable?', 'Their intrapleural pressure is less negative, so they start less inflated', ['They are heavier and fully inflated', 'They have more surfactant in the majority of normal healthy adults at rest', 'They have fewer alveoli'], { explanation: 'More room to expand.' }),
  mcq('lq4-1-3', 'ventilation-gravity', 'Which side should a patient with one diseased lung lie on?', 'The side of the healthy lung', ['The side of the diseased lung', 'The back', 'Either side'], { explanation: 'It then gets more ventilation and blood flow.' }),
  mcq('lq4-1-4', 'ventilation-gravity', 'What is ventilation?', 'Movement of air between the environment and the lungs', ['Movement of blood through the lungs', 'Diffusion of gases', 'Gas transport in blood under normal resting conditions'], { explanation: 'Slide 36.' }),
  // ─── S2 Dead space ─────────────────────────────────────────────────
  mcq('lq4-2-1', 'dead-space', 'What is anatomical dead space?', 'The volume of the conducting airways', ['Alveoli without blood flow in most cases', 'Air in the alveoli', 'Air in the pleura'], { explanation: 'About 150 mL.' }),
  mcq('lq4-2-2', 'dead-space', 'What is alveolar dead space?', 'Alveoli that are ventilated but poorly or not perfused', ['The conducting airways', 'Alveoli that are not ventilated under normal resting conditions', 'The pleural cavity'], { explanation: 'Wasted ventilation.' }),
  mcq('lq4-2-3', 'dead-space', 'What is physiological dead space?', 'Anatomical plus alveolar dead space', ['Anatomical only', 'Alveolar only', 'Residual volume during quiet breathing'], { explanation: 'Slide 38.' }),
  mcq('lq4-2-4', 'dead-space', 'What is the anatomical dead space in an adult?', 'About 150 mL', ['About 15 mL', 'About 500 mL', 'About 1.5 L'], { explanation: 'A fixed amount.' }),
  mcq('lq4-2-5', 'dead-space', 'Where does gas exchange take place?', 'Only at the alveolar surface', ['In the trachea in healthy adults', 'In the bronchi', 'In the nose'], { explanation: 'Slide 37.' }),
  // ─── S3 Alveolar ventilation ───────────────────────────────────────
  mcq('lq4-3-1', 'alveolar-ventilation', 'How much of a 500 mL breath reaches the alveoli?', 'About 350 mL', ['About 500 mL', 'About 150 mL', 'About 650 mL'], { explanation: 'Slide 39.' }),
  mcq('lq4-3-2', 'alveolar-ventilation', 'How is alveolar ventilation calculated?', '(Tidal volume − dead space) × respiratory rate', ['Tidal volume × rate', 'Dead space × rate under normal resting conditions', 'Tidal volume ÷ rate'], { explanation: 'Fresh air reaching alveoli per minute.' }),
  mcq('lq4-3-3', 'alveolar-ventilation', 'Why is deep breathing more effective than shallow breathing?', 'Dead space is a fixed amount taken from every breath', ['Dead space falls with depth', 'It uses fewer muscles', 'Surfactant increases in the majority of normal healthy adults at rest'], { explanation: 'Shallow breaths waste more.' }),
  mcq('lq4-3-4', 'alveolar-ventilation', 'Who risks poor gas exchange through shallow breathing?', 'Patients with pain or weak breathing', ['Athletes under normal resting conditions', 'Sleeping infants only', 'Divers only'], { explanation: 'Slide text.' }),
  // ─── S4 Pulmonary circulation ──────────────────────────────────────
  mcq('lq4-4-1', 'pulmonary-circulation', 'What is the pulmonary blood flow?', 'About 5.5 L/min, equal to cardiac output', ['About 0.5 L/min', 'About 55 L/min under normal resting conditions', 'About 2 L/min'], { explanation: 'Slide 40.' }),
  mcq('lq4-4-2', 'pulmonary-circulation', 'What is the pulmonary artery pressure?', 'About 24/9 mmHg', ['About 120/80 mmHg', 'About 60/40 mmHg', 'About 5/0 mmHg'], { explanation: 'A low-pressure system.' }),
  mcq('lq4-4-3', 'pulmonary-circulation', 'Why are pulmonary vessels low in resistance?', 'They are wide, short and distensible', ['They are narrow and muscular', 'They are long', 'They are rigid during quiet breathing'], { explanation: 'Slide text.' }),
  mcq('lq4-4-4', 'pulmonary-circulation', 'Why is pulmonary oedema rare normally?', 'Capillary hydrostatic pressure is low and oncotic pressure high', ['Capillary pressure is high in the majority of normal healthy adults at rest', 'The capillaries are leaky', 'Lymph is absent'], { explanation: 'Slide 40.' }),
  mcq('lq4-4-5', 'pulmonary-circulation', 'What dilutes oxygenated blood by about 2%?', 'Bronchial artery blood returning via the pulmonary veins', ['Coronary blood', 'Hepatic blood in the majority of normal healthy adults at rest', 'Renal blood'], { explanation: 'Slide 40.' }),
  mcq('lq4-4-6', 'pulmonary-circulation', 'How much extra blood do the lungs hold when lying down?', 'About 400 mL', ['About 40 mL', 'About 4 L', 'None in adults'], { explanation: 'A pulmonary reservoir.' }),
  // ─── S5 Hypoxic pulmonary vasoconstriction ─────────────────────────
  mcq('lq4-5-1', 'hypoxic-vasoconstriction', 'What do pulmonary arteries do in low alveolar oxygen?', 'Constrict', ['Dilate', 'Stay unchanged', 'Collapse'], { explanation: 'Slide 42.' }),
  mcq('lq4-5-2', 'hypoxic-vasoconstriction', 'What is the benefit?', 'Blood is diverted to well-ventilated alveoli', ['More blood to poorly ventilated areas at rest', 'Lower pulmonary pressure', 'More dead space'], { explanation: 'Improves gas exchange.' }),
  mcq('lq4-5-3', 'hypoxic-vasoconstriction', 'How does this differ from systemic vessels?', 'Systemic vessels dilate in hypoxia', ['Both constrict', 'Both dilate under normal resting conditions', 'Systemic vessels are unaffected'], { explanation: 'Opposite response.' }),
  mcq('lq4-5-4', 'hypoxic-vasoconstriction', 'When is it harmful?', 'When the whole lung is hypoxic, as at altitude, raising pulmonary pressure', ['In a single blocked bronchus', 'At sea level', 'During sleep only in the majority of normal healthy adults at rest in adults'], { explanation: 'The right ventricle works harder.' }),
  mcq('lq4-5-5', 'hypoxic-vasoconstriction', 'What can chronic widespread constriction lead to?', 'Right heart failure', ['Left heart failure at rest', 'Anaemia', 'Emphysema'], { explanation: 'Cor pulmonale.' }),
];
