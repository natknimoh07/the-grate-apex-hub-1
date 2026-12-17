// Physiology → Respiratory Physiology: more practice questions for lesson 2 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/respiratory-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions2: Q[] = [
  // ─── S1 Volumes and capacities ─────────────────────────────────────
  mcq('lq2-1-1', 'lung-volumes', 'What is tidal volume?', 'Air moved in a normal quiet breath', ['Air left after maximal expiration', 'Air in a maximal breath in most cases', 'Air breathed per minute'], { explanation: 'About half a litre.' }),
  mcq('lq2-1-2', 'lung-volumes', 'What is the tidal volume at rest?', 'About 500 mL', ['About 50 mL', 'About 5 L', 'About 1.2 L at rest'], { explanation: 'Slide 17.' }),
  mcq('lq2-1-3', 'lung-volumes', 'What is the inspiratory reserve volume?', 'Extra air that can be inspired after a normal breath in', ['Air expired after a normal breath during quiet breathing', 'Air left in the lungs', 'Air in the dead space'], { explanation: 'Maximal effort.' }),
  mcq('lq2-1-4', 'lung-volumes', 'What is the expiratory reserve volume?', 'Extra air that can be expelled after a normal breath out', ['Extra air that can be inspired', 'Air left after maximal expiration under normal resting conditions', 'Air in one breath'], { explanation: 'An active effort.' }),
  mcq('lq2-1-5', 'lung-volumes', 'What is the residual volume?', 'Air left in the lungs after maximal expiration', ['Air in a quiet breath', 'Extra inspired air', 'Air in the airways only under normal resting conditions'], { explanation: 'It cannot be emptied.' }),
  mcq('lq2-1-6', 'lung-volumes', 'Why is the residual volume important?', 'It keeps alveoli open and gas exchange going between breaths', ['It stores oxygen for exercise only under normal resting conditions', 'It is wasted air', 'It is blood'], { explanation: 'Constant aeration.' }),
  mcq('lq2-1-7', 'lung-volumes', 'How do volumes differ from capacities?', 'Capacities are combinations of two or more volumes', ['Volumes are combinations', 'They are the same in the majority of normal healthy adults at rest', 'Capacities are measured directly only'], { explanation: 'Slide 17.' }),
  // ─── S2 The capacities ─────────────────────────────────────────────
  mcq('lq2-2-1', 'lung-capacities', 'What is the vital capacity?', 'IRV + TV + ERV', ['TV + IRV', 'ERV + RV', 'TV × rate at rest'], { explanation: 'The most air breathed out after a deepest breath in.' }),
  mcq('lq2-2-2', 'lung-capacities', 'What is the inspiratory capacity?', 'TV + IRV', ['TV + ERV', 'ERV + RV', 'IRV + ERV'], { explanation: 'From the resting position.' }),
  mcq('lq2-2-3', 'lung-capacities', 'What is the functional residual capacity?', 'ERV + RV', ['TV + IRV', 'IRV + TV + ERV', 'RV only'], { explanation: 'Air at the end of a normal expiration.' }),
  mcq('lq2-2-4', 'lung-capacities', 'What is the total lung capacity?', 'Vital capacity + residual volume', ['Vital capacity − residual volume', 'TV + ERV', 'FRC + IC only'], { explanation: 'All the air the lungs can hold.' }),
  mcq('lq2-2-5', 'lung-capacities', 'What is the minute volume?', 'Respiratory rate × tidal volume', ['Tidal volume ÷ rate in most cases', 'Vital capacity × rate', 'TV + IRV'], { explanation: 'About 6 L/min at rest.' }),
  mcq('lq2-2-6', 'lung-capacities', 'What is the FRC where?', 'Where lung recoil balances outward chest wall spring', ['Where the diaphragm is flat', 'Where airway pressure is zero and the chest is empty', 'Where the lungs are full'], { explanation: 'The lungs’ resting volume.' }),
  mcq('lq2-2-7', 'lung-capacities', 'What is the minute volume with 12 breaths of 500 mL?', 'About 6 L', ['About 600 mL', 'About 60 L', 'About 12 L'], { explanation: '12 × 0.5.' }),
  // ─── S3 Spirometry and FEV1 ────────────────────────────────────────
  mcq('lq2-3-1', 'spirometry-fev1', 'Which volume can a spirometer not measure?', 'The residual volume', ['Tidal volume', 'IRV in healthy adults', 'ERV'], { explanation: 'It never leaves the lungs.' }),
  mcq('lq2-3-2', 'spirometry-fev1', 'What is FEV1?', 'Volume forcibly exhaled in the first second', ['Volume in one minute', 'Tidal volume', 'Total lung capacity under normal resting conditions'], { explanation: 'Timed vital capacity.' }),
  mcq('lq2-3-3', 'spirometry-fev1', 'What is the normal FEV1/VC ratio?', 'About 83%', ['About 50%', 'About 20%', 'About 100%'], { explanation: 'Slide 20.' }),
  mcq('lq2-3-4', 'spirometry-fev1', 'What happens to FEV1/VC in obstructive disease?', 'It falls below normal', ['It rises in most cases', 'It is normal', 'It is 100%'], { explanation: 'Air cannot be blown out quickly.' }),
  mcq('lq2-3-5', 'spirometry-fev1', 'What is the ratio in pulmonary fibrosis?', 'Normal or high, with both values reduced', ['Very low', 'Zero in the majority of normal healthy adults at rest', 'Unrelated'], { explanation: 'Stiff lungs with clear airways.' }),
  mcq('lq2-3-6', 'spirometry-fev1', 'What does the vital capacity reflect?', 'Muscle strength and ease of stretching lungs and chest wall', ['Heart rate', 'Airway resistance only', 'Oxygen content in the majority of normal healthy adults at rest'], { explanation: 'Slide 21.' }),
  mcq('lq2-3-7', 'spirometry-fev1', 'What does the residual volume provide?', 'Steady aeration, limiting O₂ and CO₂ swings', ['A reserve of blood under normal resting conditions', 'Extra inspiration', 'Mucus clearance'], { explanation: 'Slide 21.' }),
  // ─── S4 What changes the vital capacity ────────────────────────────
  mcq('lq2-4-1', 'vital-capacity-factors', 'Who has a larger vital capacity?', 'Athletes', ['Smokers', 'Patients with fibrosis', 'People lying down'], { explanation: 'Trained muscles, larger chest.' }),
  mcq('lq2-4-2', 'vital-capacity-factors', 'Which reduces vital capacity?', 'Pulmonary fibrosis or tuberculosis', ['Athletic training', 'Standing up under normal resting conditions', 'Being male'], { explanation: 'Stiffening of lung tissue.' }),
  mcq('lq2-4-3', 'vital-capacity-factors', 'Why is vital capacity lower lying down?', 'Abdominal contents push the diaphragm up', ['The airways narrow', 'The ribs fuse', 'Blood pools in the lungs only in most cases'], { explanation: 'Slide 25.' }),
  mcq('lq2-4-4', 'vital-capacity-factors', 'Which also reduces vital capacity?', 'Pulmonary congestion in cardiac failure', ['Deep breathing under normal resting conditions', 'Exercise', 'Standing'], { explanation: 'Fluid in the lungs.' }),
  mcq('lq2-4-5', 'vital-capacity-factors', 'How do lung volumes differ by sex?', 'Larger in men than in women', ['Larger in women', 'The same during quiet breathing', 'Absent in women'], { explanation: 'Also with body size.' }),
  tf({ id: 'lq2-4-6', conceptId: 'vital-capacity-factors', statement: 'Paralysis of chest muscles reduces vital capacity.', answer: true, explanation: 'Slide 23.' }),
];
