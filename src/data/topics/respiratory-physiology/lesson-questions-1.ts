// Physiology → Respiratory Physiology: more practice questions for lesson 1 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/respiratory-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions1: Q[] = [
  // ─── S1 What respiration means ─────────────────────────────────────
  mcq('lq1-1-1', 'respiration-overview', 'What is external respiration?', 'Exchange of oxygen and carbon dioxide between the air and the blood', ['Use of oxygen in mitochondria', 'Movement of blood to the tissues in the majority of normal healthy adults at rest', 'Transport of gases in plasma'], { explanation: 'Slide 2.' }),
  mcq('lq1-1-2', 'respiration-overview', 'What is internal respiration?', 'Use of oxygen by cells to release energy, producing CO₂', ['Gas exchange in the lung', 'Movement of air in the airway', 'Control of breathing in the majority of normal healthy adults at rest'], { explanation: 'Occurs in mitochondria.' }),
  mcq('lq1-1-3', 'respiration-overview', 'Which is a part of the respiratory system?', 'A control centre in the brainstem', ['The kidneys during quiet breathing', 'The liver', 'The spleen'], { explanation: 'Slide 3.' }),
  mcq('lq1-1-4', 'respiration-overview', 'What forms the pump of the respiratory system?', 'The chest wall and respiratory muscles', ['The lungs themselves', 'The heart under normal resting conditions', 'The airways'], { explanation: 'The lungs have no muscle of their own.' }),
  mcq('lq1-1-5', 'respiration-overview', 'Why must carbon dioxide be exchanged continuously?', 'It turns into acid if it builds up', ['It is a fuel', 'It is a hormone', 'It is a vitamin during quiet breathing'], { explanation: 'And oxygen cannot be stored.' }),
  // ─── S2 The respiratory muscles ────────────────────────────────────
  mcq('lq1-2-1', 'respiratory-muscles', 'Which is the most important muscle of quiet inspiration?', 'The diaphragm', ['External intercostals', 'Scalenes', 'Abdominals'], { explanation: 'It flattens and moves down.' }),
  mcq('lq1-2-2', 'respiratory-muscles', 'What do the external intercostals do?', 'Raise the ribs and push the sternum outward', ['Pull the ribs down and in during quiet breathing', 'Compress the abdomen', 'Close the glottis'], { explanation: 'They increase the antero-posterior diameter.' }),
  mcq('lq1-2-3', 'respiratory-muscles', 'Which are accessory muscles of inspiration?', 'Scalenes and sternocleidomastoid', ['Internal intercostals', 'Rectus abdominis in healthy adults', 'Latissimus dorsi'], { explanation: 'They lift upper ribs and sternum.' }),
  mcq('lq1-2-4', 'respiratory-muscles', 'What powers quiet expiration?', 'Elastic recoil, with no muscle work', ['The internal intercostals', 'The abdominal muscles', 'The diaphragm contracting in most cases'], { explanation: 'Like a released balloon.' }),
  mcq('lq1-2-5', 'respiratory-muscles', 'Which muscles are used in forced expiration?', 'Internal intercostals and abdominal muscles', ['External intercostals during quiet breathing', 'Scalenes', 'Diaphragm only'], { explanation: 'Slide 14.' }),
  mcq('lq1-2-6', 'respiratory-muscles', 'What does the diaphragm do when it contracts?', 'Flattens and moves down, lengthening the chest', ['Rises into the chest', 'Compresses the lungs under normal resting conditions', 'Closes the airway'], { explanation: 'Slide text.' }),
  // ─── S3 The airway ─────────────────────────────────────────────────
  mcq('lq1-3-1', 'airway-structure', 'What does the nose do to inspired air?', 'Warms, moistens and filters it', ['Cools and dries it', 'Adds oxygen', 'Removes CO₂ during quiet breathing'], { explanation: 'Protects the lungs.' }),
  mcq('lq1-3-2', 'airway-structure', 'Which airways have cartilage?', 'The trachea and bronchi', ['The bronchioles in adults', 'The alveolar ducts', 'The alveoli'], { explanation: 'Slides 5–6.' }),
  mcq('lq1-3-3', 'airway-structure', 'What lines the trachea and bronchi?', 'Ciliated epithelium', ['Squamous epithelium', 'Cuboidal epithelium only', 'Smooth muscle'], { explanation: 'Sweeps mucus upward.' }),
  mcq('lq1-3-4', 'airway-structure', 'Which airways have no cartilage?', 'Bronchioles', ['Bronchi', 'The trachea', 'The larynx'], { explanation: 'They have only smooth muscle.' }),
  mcq('lq1-3-5', 'airway-structure', 'Where does gas exchange begin to occur?', 'Respiratory bronchioles and alveoli', ['Terminal bronchioles', 'The trachea under normal resting conditions', 'The bronchi'], { explanation: 'Airways to the terminal bronchioles only conduct.' }),
  mcq('lq1-3-6', 'airway-structure', 'Which alveolar cells produce surfactant?', 'Type II cells', ['Type I cells', 'Macrophages', 'Goblet cells at rest'], { explanation: 'Type I cells form the lining.' }),
  // ─── S4 Narrowing and widening the airways ─────────────────────────
  mcq('lq1-4-1', 'airway-receptors', 'What does parasympathetic stimulation do to the airways?', 'Narrows them and increases mucus', ['Widens them during quiet breathing', 'Has no effect', 'Dries mucus'], { explanation: 'Acetylcholine on muscarinic receptors.' }),
  mcq('lq1-4-2', 'airway-receptors', 'Which receptors widen the airways?', 'β2 receptors', ['Muscarinic receptors', 'α1 receptors', 'Nicotinic receptors'], { explanation: 'Adrenaline acts on them.' }),
  mcq('lq1-4-3', 'airway-receptors', 'Which drug is used in an asthma attack?', 'Salbutamol', ['Atropine', 'Propranolol', 'Digoxin'], { explanation: 'A β2 agonist.' }),
  mcq('lq1-4-4', 'airway-receptors', 'What does atropine block?', 'Muscarinic bronchoconstriction', ['β2 receptors', 'Histamine during quiet breathing', 'Surfactant'], { explanation: 'Slide 5.' }),
  mcq('lq1-4-5', 'airway-receptors', 'What can cold air cause?', 'Bronchospasm', ['Bronchodilatation', 'Coughing only', 'Hypoxia'], { explanation: 'Why asthma may worsen in cold weather.' }),
  // ─── S5 Gases and pressure ─────────────────────────────────────────
  mcq('lq1-5-1', 'gases-and-air', 'In which direction do gases move?', 'From high to low pressure', ['From low to high pressure', 'Randomly', 'Only down a concentration gradient of liquid'], { explanation: 'Slide 7.' }),
  mcq('lq1-5-2', 'gases-and-air', 'What does Boyle’s law state?', 'At constant temperature, pressure and volume are inversely related', ['Pressure rises with volume', 'Gas volume equals pressure', 'Temperature controls pressure only in the majority of normal healthy adults at rest'], { explanation: 'Larger chest means lower pressure.' }),
  mcq('lq1-5-3', 'gases-and-air', 'What percentage of air is oxygen?', 'About 21%', ['About 78%', 'About 0.04%', 'About 50%'], { explanation: 'Slide 9.' }),
  mcq('lq1-5-4', 'gases-and-air', 'What percentage of air is nitrogen?', 'About 78%', ['About 21%', 'About 1%', 'About 50%'], { explanation: 'Slide 9.' }),
  mcq('lq1-5-5', 'gases-and-air', 'What is a partial pressure?', 'The part of total pressure contributed by one gas in a mixture', ['The pressure of water vapour only under normal resting conditions', 'The pressure in the lung only', 'A pressure that is half of total'], { explanation: 'Proportional to its share of the mixture.' }),
  // ─── S6 Pressure gradients ─────────────────────────────────────────
  mcq('lq1-6-1', 'breathing-pressures', 'What must happen for air to enter the lungs?', 'Lung pressure must fall below atmospheric pressure', ['Lung pressure must rise above atmospheric', 'Atmospheric pressure must fall during quiet breathing', 'The airway must close'], { explanation: 'Slide 10.' }),
  mcq('lq1-6-2', 'breathing-pressures', 'How does the chest lower lung pressure in inspiration?', 'By enlarging the chest, increasing lung volume', ['By shrinking the lungs', 'By closing the glottis', 'By lowering airway resistance in healthy adults'], { explanation: 'Boyle’s law.' }),
  mcq('lq1-6-3', 'breathing-pressures', 'What happens to lung pressure in expiration?', 'It rises above atmospheric pressure', ['It falls below atmospheric in adults', 'It equals the pleural pressure', 'It becomes zero'], { explanation: 'Slide 15.' }),
  mcq('lq1-6-4', 'breathing-pressures', 'Why are the pressure differences so small?', 'The airways offer little resistance', ['The chest is rigid', 'The lungs are thick in healthy adults', 'The pleura is tight'], { explanation: 'Only a few mmHg.' }),
  mcq('lq1-6-5', 'breathing-pressures', 'What happens to the pressure difference needed in asthma?', 'It must be much larger', ['It is smaller', 'It is unchanged', 'It is zero in most cases'], { explanation: 'Narrowed airways.' }),
  // ─── S7 Intrapleural pressure ──────────────────────────────────────
  mcq('lq1-7-1', 'intrapleural-pressure', 'Why do the lungs tend to collapse?', 'Elastic fibres and surface tension in the alveoli', ['Muscle contraction under normal resting conditions', 'Negative intrapleural pressure', 'Air in the pleura'], { explanation: 'Slide 11.' }),
  mcq('lq1-7-2', 'intrapleural-pressure', 'What keeps the lungs expanded?', 'The negative pressure in the pleural space', ['Positive airway pressure', 'Muscle tone under normal resting conditions', 'Surfactant only'], { explanation: 'Opposing pulls of lungs and chest wall.' }),
  mcq('lq1-7-3', 'intrapleural-pressure', 'What is the resting intrapleural pressure?', 'About −2.5 mmHg', ['About +2.5 mmHg', 'About −25 mmHg', 'About 0 mmHg'], { explanation: 'Slide 12.' }),
  mcq('lq1-7-4', 'intrapleural-pressure', 'What does it become in inspiration?', 'About −6 mmHg', ['About −2.5 mmHg', 'About +6 mmHg', 'About 0 mmHg'], { explanation: 'Slide 14.' }),
  mcq('lq1-7-5', 'intrapleural-pressure', 'What is a pneumothorax?', 'Air in the pleural space causing lung collapse', ['Fluid in the alveoli', 'Blood in the pleura', 'A tumour in the majority of normal healthy adults at rest'], { explanation: 'Suction is lost.' }),
  mcq('lq1-7-6', 'intrapleural-pressure', 'What happens to intrapleural pressure in pneumothorax?', 'It rises to atmospheric', ['It falls further', 'It is unchanged', 'It becomes more negative'], { explanation: 'The lung collapses.' }),
];
