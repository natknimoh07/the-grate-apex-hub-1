// Physiology → Respiratory Physiology: more practice questions for lesson 8 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/respiratory-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions8: Q[] = [
  // ─── S1 Voluntary and automatic control ────────────────────────────
  mcq('lq8-1-1', 'respiratory-control', 'Where does voluntary control of breathing come from?', 'The cerebral cortex', ['The medulla', 'The pons only at rest', 'The spinal cord'], { explanation: 'Through the corticospinal tracts.' }),
  mcq('lq8-1-2', 'respiratory-control', 'Where does automatic control arise?', 'The pons and medulla', ['The cortex', 'The cerebellum', 'The thalamus in adults'], { explanation: 'Slide 92.' }),
  mcq('lq8-1-3', 'respiratory-control', 'Which neurons do both pathways finally reach?', 'The respiratory motor neurons in the spinal cord', ['Sensory neurons in the vagus during quiet breathing', 'Neurons of the cerebellum', 'Cranial nerve nuclei only'], { explanation: 'They supply the breathing muscles.' }),
  mcq('lq8-1-4', 'respiratory-control', 'Why can you not hold your breath indefinitely?', 'Rising CO₂ and falling O₂ force a breath', ['The diaphragm fatigues at once', 'The vagus stops under normal resting conditions', 'The cortex switches off'], { explanation: 'Chemical drive takes over.' }),
  mcq('lq8-1-5', 'respiratory-control', 'What is the main control of breathing?', 'Neural, adjusted by chemical factors', ['Purely chemical', 'Purely voluntary', 'Hormonal under normal resting conditions'], { explanation: 'Slide 91.' }),
  // ─── S2 The medullary centres ──────────────────────────────────────
  mcq('lq8-2-1', 'medullary-centres', 'Where is the basic rhythm of breathing generated?', 'The medulla', ['The cortex', 'The pons', 'The spinal cord'], { explanation: 'Slide 93.' }),
  mcq('lq8-2-2', 'medullary-centres', 'Which neurons are active in quiet breathing?', 'Inspiratory neurons only', ['Expiratory neurons only at rest', 'Both equally', 'Neither'], { explanation: 'Quiet expiration is passive.' }),
  mcq('lq8-2-3', 'medullary-centres', 'When do expiratory neurons fire?', 'In forced expiration or increased ventilation', ['In quiet breathing', 'In sleep only in the majority of normal healthy adults at rest', 'Never'], { explanation: 'Active expiration.' }),
  mcq('lq8-2-4', 'medullary-centres', 'Where is the dorsal respiratory group?', 'Near the nucleus of the tractus solitarius', ['Near the nucleus ambiguus', 'In the cerebellum', 'In the spinal cord under normal resting conditions'], { explanation: 'Mainly inspiratory neurons.' }),
  mcq('lq8-2-5', 'medullary-centres', 'Where is the ventral respiratory group?', 'Near the nucleus ambiguus', ['Near the nucleus of the tractus solitarius', 'In the pons', 'In the cortex'], { explanation: 'Inspiratory and expiratory neurons.' }),
  mcq('lq8-2-6', 'medullary-centres', 'Which nerves carry lung and chemoreceptor information to the dorsal group?', 'Vagus and glossopharyngeal', ['Trigeminal and facial at rest', 'Phrenic and intercostal', 'Hypoglossal and accessory'], { explanation: 'Sensory input.' }),
  // ─── S3 Transection experiments and the pons ───────────────────────
  mcq('lq8-3-1', 'pontine-centres', 'What happens if the brainstem is cut below the medulla?', 'Breathing stops', ['Breathing is regular', 'Apneusis', 'Gasping'], { explanation: 'The cord cannot make the rhythm.' }),
  mcq('lq8-3-2', 'pontine-centres', 'What happens if it is cut above the pons?', 'Regular breathing continues', ['Breathing stops', 'Apneusis during quiet breathing', 'Gasping'], { explanation: 'The brainstem suffices.' }),
  mcq('lq8-3-3', 'pontine-centres', 'What is apneusis?', 'Sustained inspiration with brief expirations', ['Rapid shallow breathing', 'Absence of breathing', 'Irregular gasping under normal resting conditions'], { explanation: 'Uncontrolled inspiratory neurons.' }),
  mcq('lq8-3-4', 'pontine-centres', 'What causes apneusis?', 'Lower pontine transection with the vagi cut', ['Cutting above the pons during quiet breathing', 'Cutting below the medulla', 'Cutting the phrenic nerves'], { explanation: 'Slide 96.' }),
  mcq('lq8-3-5', 'pontine-centres', 'Which centre prevents apneusis?', 'The pneumotaxic centre in the upper pons', ['The medullary centre', 'The cortex under normal resting conditions', 'The apneustic centre'], { explanation: 'It switches off inspiration.' }),
  mcq('lq8-3-6', 'pontine-centres', 'What happens if the medulla is separated from the pons?', 'Gasping but some rhythm persists', ['Breathing stops', 'Apneusis', 'Normal breathing in healthy adults'], { explanation: 'The pons smooths breathing.' }),
  // ─── S4 The Hering–Breuer reflex ───────────────────────────────────
  mcq('lq8-4-1', 'hering-breuer', 'What triggers the Hering–Breuer reflex?', 'Stretch of the lungs', ['Fall in oxygen at rest', 'Rise in CO₂', 'Irritants'], { explanation: 'Stretch receptors in the airways.' }),
  mcq('lq8-4-2', 'hering-breuer', 'Which nerve carries the signal?', 'The vagus', ['The phrenic', 'The glossopharyngeal', 'The trigeminal'], { explanation: 'Slide 97.' }),
  mcq('lq8-4-3', 'hering-breuer', 'What is the reflex effect?', 'Inhibition of inspiratory neurons, ending inspiration', ['Stimulation of inspiration', 'Breath holding in the majority of normal healthy adults at rest', 'Cough'], { explanation: 'Protects against overinflation.' }),
  mcq('lq8-4-4', 'hering-breuer', 'How active is the reflex in adults at rest?', 'Weak, as tidal volumes are small', ['Very strong', 'It is the main control', 'Absent under normal resting conditions'], { explanation: 'It needs large tidal volumes.' }),
  mcq('lq8-4-5', 'hering-breuer', 'In whom is the reflex more active?', 'Newborn babies', ['Elderly people', 'Athletes at rest', 'Sleeping adults'], { explanation: 'Slide text.' }),
  // ─── S5 Chemoreceptors ─────────────────────────────────────────────
  mcq('lq8-5-1', 'chemoreceptors', 'Which stimuli increase breathing?', 'Rise in CO₂, fall in pH, fall in O₂', ['Fall in CO₂ under normal resting conditions', 'Rise in pH', 'Rise in O₂'], { explanation: 'Slide 99.' }),
  mcq('lq8-5-2', 'chemoreceptors', 'Where are the peripheral chemoreceptors?', 'Carotid and aortic bodies', ['The pons', 'The lungs in healthy adults', 'The diaphragm'], { explanation: 'Slide 100.' }),
  mcq('lq8-5-3', 'chemoreceptors', 'What do the carotid bodies respond to?', 'Dissolved O₂ (PO₂), CO₂ and H⁺', ['Total oxygen content', 'Haemoglobin amount', 'Blood volume during quiet breathing'], { explanation: 'Not stimulated in anaemia or CO poisoning.' }),
  mcq('lq8-5-4', 'chemoreceptors', 'Which nerves carry the carotid body signal?', 'Glossopharyngeal', ['Hypoglossal at rest', 'Facial', 'Phrenic'], { explanation: 'Aortic bodies use the vagus.' }),
  mcq('lq8-5-5', 'chemoreceptors', 'Where are the central chemoreceptors?', 'On the surface of the medulla', ['In the carotid body', 'In the lung during quiet breathing', 'In the aorta'], { explanation: 'Bathed in CSF.' }),
  mcq('lq8-5-6', 'chemoreceptors', 'What do central chemoreceptors monitor?', 'H⁺ concentration of the CSF', ['PO₂ of blood', 'Blood pressure', 'Lung stretch in healthy adults'], { explanation: 'Slide 101.' }),
  mcq('lq8-5-7', 'chemoreceptors', 'Why does arterial CO₂ change CSF pH?', 'CO₂ crosses the blood–brain barrier readily but H⁺ and HCO₃⁻ do not', ['H⁺ crosses easily in the majority of normal healthy adults at rest at rest', 'The CSF is acid', 'CO₂ is blocked'], { explanation: 'CO₂ + H₂O forms H⁺ + HCO₃⁻ in the CSF.' }),
  // ─── S6 Responses to chemical changes ──────────────────────────────
  mcq('lq8-6-1', 'chemical-responses', 'How does the respiratory system respond to metabolic acidosis?', 'Breathing increases, washing out CO₂', ['Breathing decreases', 'No change under normal resting conditions', 'Breath holding'], { explanation: 'Compensation.' }),
  mcq('lq8-6-2', 'chemical-responses', 'What does alkalosis do to breathing?', 'Depresses it', ['Stimulates it', 'No effect', 'Triggers cough'], { explanation: 'Slide 103.' }),
  mcq('lq8-6-3', 'chemical-responses', 'What happens above about 7% inspired CO₂?', 'Hypercapnia develops despite hyperventilation, depressing the CNS', ['Breathing stops at once', 'CO₂ falls', 'Ventilation reduces in the majority of normal healthy adults at rest'], { explanation: 'Slide 104.' }),
  mcq('lq8-6-4', 'chemical-responses', 'Why does hypoxia raise ventilation only slightly at first?', 'Overbreathing washes out CO₂, removing its drive', ['O₂ has no receptor under normal resting conditions', 'The pons blocks it', 'The diaphragm fails'], { explanation: 'Only very low PO₂ overcomes this.' }),
  mcq('lq8-6-5', 'chemical-responses', 'What is the breaking point of breath-holding?', 'When the drive to breathe becomes irresistible', ['When oxygen reaches zero', 'When the pons switches off during quiet breathing', 'When CO₂ is zero'], { explanation: 'Slide 106.' }),
  mcq('lq8-6-6', 'chemical-responses', 'Why is pre-hyperventilation before breath-holding dangerous?', 'Low CO₂ delays the urge while O₂ keeps falling', ['It raises CO₂ too much', 'It tires the diaphragm', 'It raises O₂ dangerously during quiet breathing'], { explanation: 'Blackout can occur without warning.' }),
  // ─── S7 Cough, sneeze and swallowing ───────────────────────────────
  mcq('lq8-7-1', 'protective-reflexes', 'Which nerve carries the afferent signal for cough?', 'The vagus', ['The trigeminal', 'The facial', 'The phrenic'], { explanation: 'From the trachea and bronchi.' }),
  mcq('lq8-7-2', 'protective-reflexes', 'Which nerve carries the afferent signal for sneeze?', 'The trigeminal', ['The vagus', 'The glossopharyngeal', 'The hypoglossal'], { explanation: 'Slide 109.' }),
  mcq('lq8-7-3', 'protective-reflexes', 'What is the first step of a cough?', 'A deep inspiration', ['Closing the glottis', 'Forceful expiration', 'Opening the epiglottis'], { explanation: 'Slide 108.' }),
  order('lq8-7-4', 'protective-reflexes', 'Put the steps of a cough in order.', ['Deep breath in', 'Glottis and vocal cords close', 'Abdominal and internal intercostal muscles contract', 'Glottis opens and air explodes out'], { explanation: 'Slide 108.' }),
  mcq('lq8-7-5', 'protective-reflexes', 'What directs air through the nose in a sneeze?', 'Depression of the uvula', ['Closure of the nostrils', 'Raising the tongue', 'Closing the epiglottis'], { explanation: 'Slide 109.' }),
  mcq('lq8-7-6', 'protective-reflexes', 'What protects the airway during swallowing?', 'Reflex closure of the glottis by the adductors', ['Opening of the glottis under normal resting conditions', 'Contraction of the diaphragm', 'Closure of the nose only'], { explanation: 'Slide 110.' }),
  mcq('lq8-7-7', 'protective-reflexes', 'Who is at risk of aspiration?', 'Unconscious or anaesthetised patients', ['Awake athletes', 'Sleeping infants only in healthy adults', 'Divers'], { explanation: 'Incomplete closure lets vomitus enter the trachea.' }),
  // ─── S8 Breathing in exercise ──────────────────────────────────────
  mcq('lq8-8-1', 'exercise-ventilation', 'What happens to venous PO₂ in exercise?', 'It falls, from about 40 to as low as 25 mmHg', ['It rises', 'It is unchanged', 'It becomes zero under normal resting conditions'], { explanation: 'Muscles extract more O₂.' }),
  mcq('lq8-8-2', 'exercise-ventilation', 'What does the lower venous PO₂ do?', 'Increases the gradient for O₂ uptake in the lungs', ['Decreases uptake in the majority of normal healthy adults at rest', 'Blocks diffusion', 'Lowers cardiac output'], { explanation: 'Slide 111.' }),
  mcq('lq8-8-3', 'exercise-ventilation', 'What causes the early rise in breathing at the start of exercise?', 'Impulses from proprioceptors in muscles, tendons and joints', ['A rise in CO₂', 'Lactic acid in the majority of normal healthy adults at rest', 'A fall in O₂'], { explanation: 'Before chemical changes occur.' }),
  mcq('lq8-8-4', 'exercise-ventilation', 'What stimulates breathing in severe exercise?', 'Lactic acid, which releases CO₂ from bicarbonate', ['Proprioceptors alone', 'Fall in temperature', 'Higher PO₂ in the majority of normal healthy adults at rest'], { explanation: 'Slide 112.' }),
  tf({ id: 'lq8-8-5', conceptId: 'exercise-ventilation', statement: 'During exercise the muscles produce more CO₂ and use more O₂.', answer: true, explanation: 'So ventilation and blood flow rise.' }),
];
