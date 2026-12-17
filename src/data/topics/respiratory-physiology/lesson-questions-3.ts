// Physiology → Respiratory Physiology: more practice questions for lesson 3 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/respiratory-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions3: Q[] = [
  // ─── S1 Recoil and compliance ──────────────────────────────────────
  mcq('lq3-1-1', 'lung-compliance', 'What is elastic recoil?', 'The tendency of stretched elastic tissue to return to its size', ['Muscle contraction', 'Airway narrowing in the majority of normal healthy adults at rest', 'Gas diffusion'], { explanation: 'Powers quiet expiration.' }),
  mcq('lq3-1-2', 'lung-compliance', 'How is compliance defined?', 'Change in lung volume per unit change in pressure', ['Pressure per unit volume', 'Airway resistance', 'Flow per second in the majority of normal healthy adults at rest'], { explanation: 'Slide 27.' }),
  mcq('lq3-1-3', 'lung-compliance', 'What does high compliance mean?', 'The lung expands a lot for a small pressure change', ['The lung is stiff in the majority of normal healthy adults at rest', 'The lung needs large pressure', 'The lung collapses'], { explanation: 'Like a thin balloon.' }),
  mcq('lq3-1-4', 'lung-compliance', 'What are the features of a stiff lung?', 'Low compliance and strong recoil', ['High compliance and weak recoil', 'High compliance and strong recoil', 'Low compliance and weak recoil'], { explanation: 'Two sides of one property.' }),
  mcq('lq3-1-5', 'lung-compliance', 'What contributes to overall compliance?', 'Both lung tissue and chest wall', ['Lung tissue only', 'Chest wall only in healthy adults', 'The airway only'], { explanation: 'Slide text.' }),
  // ─── S2 What changes compliance ────────────────────────────────────
  mcq('lq3-2-1', 'compliance-factors', 'When is compliance greater?', 'During deflation than during inflation', ['During inflation', 'At the same level', 'Only at residual volume in healthy adults'], { explanation: 'Slide 28.' }),
  mcq('lq3-2-2', 'compliance-factors', 'Which reduces compliance?', 'Pulmonary fibrosis', ['Emphysema in adults', 'Athletic training', 'Standing up'], { explanation: 'Scar resists stretching.' }),
  mcq('lq3-2-3', 'compliance-factors', 'How does pulmonary oedema affect compliance?', 'It reduces it', ['It raises it', 'No effect', 'It doubles it'], { explanation: 'Fluid makes the lung heavy and stiff.' }),
  mcq('lq3-2-4', 'compliance-factors', 'How does emphysema affect compliance?', 'It increases it', ['It reduces it', 'No effect', 'It abolishes it'], { explanation: 'Elastic fibres are destroyed.' }),
  mcq('lq3-2-5', 'compliance-factors', 'Why is high compliance in emphysema harmful?', 'The lungs do not recoil, so air is trapped', ['They are too stiff', 'They collapse under normal resting conditions', 'They cannot inflate'], { explanation: 'Breathing out is difficult.' }),
  mcq('lq3-2-6', 'compliance-factors', 'Which chest wall disorder reduces compliance?', 'Kyphosis or scoliosis', ['Obesity only', 'Anaemia', 'Hypertension in adults'], { explanation: 'Slide 29.' }),
  // ─── S3 Surfactant ─────────────────────────────────────────────────
  mcq('lq3-3-1', 'surfactant', 'What produces surface tension in an alveolus?', 'Attraction between water molecules at the air–liquid surface', ['Muscle in the majority of normal healthy adults at rest at rest', 'Blood pressure', 'Cilia'], { explanation: 'It tends to collapse the alveolus.' }),
  mcq('lq3-3-2', 'surfactant', 'Which cells secrete surfactant?', 'Type II alveolar cells', ['Type I alveolar cells', 'Goblet cells in most cases', 'Macrophages'], { explanation: 'Slide 30.' }),
  mcq('lq3-3-3', 'surfactant', 'What is the main component of surfactant?', 'Dipalmitoyl phosphatidylcholine', ['Albumin', 'Cholesterol', 'Mucin under normal resting conditions'], { explanation: 'A phospholipid.' }),
  mcq('lq3-3-4', 'surfactant', 'What does surfactant do to surface tension?', 'Lowers it', ['Raises it', 'No effect', 'Abolishes it only in small alveoli'], { explanation: 'It gets between water molecules.' }),
  mcq('lq3-3-5', 'surfactant', 'How does surfactant stabilise small alveoli?', 'It becomes more concentrated as they shrink, lowering tension further', ['It becomes dilute in the majority of normal healthy adults at rest at rest', 'It fixes them to the pleura', 'It makes them rigid'], { explanation: 'So they do not collapse into larger ones.' }),
  mcq('lq3-3-6', 'surfactant', 'How does surfactant keep alveoli dry?', 'It reduces the suction pulling fluid from capillaries', ['It absorbs water', 'It raises tension in the majority of normal healthy adults at rest', 'It dilates vessels'], { explanation: 'Slide 31.' }),
  mcq('lq3-3-7', 'surfactant', 'What does surfactant do to the work of breathing?', 'Reduces it by making inflation easier', ['Raises it', 'No effect', 'Abolishes it under normal resting conditions'], { explanation: 'Slide text.' }),
  // ─── S4 When surfactant is missing ─────────────────────────────────
  mcq('lq3-4-1', 'surfactant-deficiency', 'Who lacks surfactant?', 'Premature babies', ['Elderly people at rest', 'Athletes', 'Smokers'], { explanation: 'Production matures late in pregnancy.' }),
  mcq('lq3-4-2', 'surfactant-deficiency', 'What is the condition called?', 'Respiratory distress syndrome (hyaline membrane disease)', ['Emphysema', 'Asthma in the majority of normal healthy adults at rest at rest', 'Pneumothorax'], { explanation: 'Slide 32.' }),
  mcq('lq3-4-3', 'surfactant-deficiency', 'What happens to the alveoli without surfactant?', 'They collapse (atelectasis)', ['They overinflate', 'They fill with blood', 'They harden in healthy adults'], { explanation: 'High surface tension.' }),
  mcq('lq3-4-4', 'surfactant-deficiency', 'What can be given before premature birth to help?', 'Corticosteroids to the mother', ['Antibiotics during quiet breathing', 'Oxygen to the mother only', 'Insulin'], { explanation: 'Speeds lung maturation.' }),
  mcq('lq3-4-5', 'surfactant-deficiency', 'What can be given to the baby?', 'Bovine (animal) surfactant into the airways', ['Mucolytics', 'Bronchoconstrictors under normal resting conditions', 'Diuretics'], { explanation: 'Slide 32.' }),
  // ─── S5 Resistance and work of breathing ───────────────────────────
  mcq('lq3-5-1', 'work-of-breathing', 'What does most of the work of breathing overcome?', 'Elastic recoil of lungs and chest wall, including surface tension', ['Air viscosity only', 'Blood flow', 'Gravity only in the majority of normal healthy adults at rest at rest'], { explanation: 'Slide 33.' }),
  mcq('lq3-5-2', 'work-of-breathing', 'What happens to resistance if airway radius halves?', 'It rises many times (about 16-fold)', ['It doubles under normal resting conditions', 'It halves', 'It is unchanged'], { explanation: 'Fourth-power relationship.' }),
  mcq('lq3-5-3', 'work-of-breathing', 'Is quiet expiration active?', 'No, it is passive', ['Yes, always', 'Yes, in the supine position', 'Only in children'], { explanation: 'Powered by stored elastic energy.' }),
  mcq('lq3-5-4', 'work-of-breathing', 'Which increases the work of breathing?', 'Pulmonary fibrosis and airway obstruction', ['Low airway resistance', 'High compliance under normal resting conditions', 'Quiet breathing'], { explanation: 'Slide 35.' }),
  mcq('lq3-5-5', 'work-of-breathing', 'Which are components of the work?', 'Elastic work, viscous work and airway resistance work', ['Gas diffusion work', 'Cardiac work', 'Muscle metabolism only under normal resting conditions'], { explanation: 'Slide 34.' }),
];
