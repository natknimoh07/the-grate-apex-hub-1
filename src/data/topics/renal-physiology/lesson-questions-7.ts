// Physiology → Renal Physiology: more practice questions for lesson 7 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/renal-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions7: Q[] = [
  // ─── S1 pH and acids ───────────────────────────────────────────────
  mcq('lq7-1-1', 'acid-base-basics', 'What is the arterial blood pH range?', '7.36–7.44', ['6.8–7.0', '7.8–8.2 at rest', '7.0–7.8'], { explanation: 'Slide 118.' }),
  mcq('lq7-1-2', 'acid-base-basics', 'What is the hydrogen ion concentration of arterial blood?', 'About 40 nmol/L', ['About 40 mmol/L', 'About 140 mmol/L', 'About 4 mol/L'], { explanation: 'Tiny but vital.' }),
  mcq('lq7-1-3', 'acid-base-basics', 'What is acidosis?', 'Blood pH below the normal range', ['Blood pH above the range', 'Normal pH', 'High bicarbonate in healthy adults'], { explanation: 'Too many hydrogen ions.' }),
  mcq('lq7-1-4', 'acid-base-basics', 'What is volatile acid?', 'Carbon dioxide', ['Sulphuric acid', 'Phosphoric acid', 'Lactic acid'], { explanation: 'The lungs remove it.' }),
  mcq('lq7-1-5', 'acid-base-basics', 'Which organs excrete non-volatile acids?', 'The kidneys only', ['The lungs at rest', 'The liver', 'The gut'], { explanation: 'Sulphuric and phosphoric acids.' }),
  mcq('lq7-1-6', 'acid-base-basics', 'What are the three lines of defence in order of speed?', 'Chemical buffers, respiratory system, kidneys', ['Kidneys, lungs, buffers', 'Lungs, buffers, kidneys during quiet breathing', 'Buffers, kidneys, lungs'], { explanation: 'Instant, minutes, hours to days.' }),
  mcq('lq7-1-7', 'acid-base-basics', 'What is the pH of intracellular fluid?', 'About 7.0', ['About 7.4', 'About 6.0', 'About 8.0'], { explanation: 'Slide 119.' }),
  // ─── S2 Chemical buffers ───────────────────────────────────────────
  mcq('lq7-2-1', 'buffers', 'What is a buffer?', 'A chemical pair that minimises pH change when acid or base is added', ['An enzyme', 'A hormone', 'A transport protein in the majority of normal healthy adults at rest'], { explanation: 'Usually a weak acid and its base.' }),
  mcq('lq7-2-2', 'buffers', 'Which is the most important buffer in blood?', 'The bicarbonate buffer', ['The phosphate buffer at rest', 'Ammonia', 'Albumin only'], { explanation: 'Its acid part is removed by breathing.' }),
  mcq('lq7-2-3', 'buffers', 'Where does the phosphate buffer matter most?', 'Inside cells and in urine', ['In plasma', 'In the lungs in most cases', 'In the gut'], { explanation: 'Where phosphate is concentrated.' }),
  mcq('lq7-2-4', 'buffers', 'Which are the most plentiful buffers?', 'Proteins', ['Phosphates', 'Bicarbonate', 'Ammonia'], { explanation: 'They carry acid and amino groups.' }),
  mcq('lq7-2-5', 'buffers', 'What does carbonic anhydrase do in red cells?', 'Converts CO₂ and water to carbonic acid', ['Converts carbonic acid to glucose', 'Pumps H⁺', 'Binds oxygen under normal resting conditions'], { explanation: 'Slide 122.' }),
  mcq('lq7-2-6', 'buffers', 'What buffers H⁺ in red cells?', 'Haemoglobin, especially deoxygenated', ['Chloride under normal resting conditions', 'Albumin', 'Bicarbonate'], { explanation: 'Bicarbonate leaves in the chloride shift.' }),
  mcq('lq7-2-7', 'buffers', 'How fast do buffers act?', 'Immediately', ['Within hours', 'Within days', 'Within weeks'], { explanation: 'But only temporarily.' }),
  // ─── S3 The lungs ──────────────────────────────────────────────────
  mcq('lq7-3-1', 'respiratory-regulation', 'How do the lungs control acid–base balance?', 'By controlling carbon dioxide', ['By excreting sulphate', 'By making bicarbonate in adults', 'By making ammonia'], { explanation: 'CO₂ forms carbonic acid.' }),
  mcq('lq7-3-2', 'respiratory-regulation', 'What happens when CO₂ accumulates?', 'The blood becomes acidic', ['The blood becomes alkaline', 'No change', 'Bicarbonate rises only'], { explanation: 'Slide 133.' }),
  mcq('lq7-3-3', 'respiratory-regulation', 'What do chemoreceptors do when CO₂ or H⁺ rises?', 'Stimulate faster and deeper breathing', ['Slow breathing', 'Stop breathing', 'Have no effect under normal resting conditions'], { explanation: 'CO₂ is blown off.' }),
  mcq('lq7-3-4', 'respiratory-regulation', 'How fast do the lungs act?', 'Within minutes', ['Instantly at rest', 'Within days', 'Within weeks'], { explanation: 'Slide 132.' }),
  mcq('lq7-3-5', 'respiratory-regulation', 'Which causes under-breathing and so respiratory acidosis?', 'Morphine and alcohol', ['Anxiety', 'Fever in healthy adults', 'Aspirin overdose'], { explanation: 'They depress the respiratory centre.' }),
  mcq('lq7-3-6', 'respiratory-regulation', 'Which causes over-breathing?', 'Anxiety, fever or aspirin overdose', ['Pneumonia', 'Morphine', 'Heart failure during quiet breathing'], { explanation: 'CO₂ is blown off.' }),
  mcq('lq7-3-7', 'respiratory-regulation', 'Why is lung correction of metabolic problems incomplete?', 'The lungs cannot remove non-volatile acids', ['They are too slow under normal resting conditions', 'They make bicarbonate', 'They are too fast'], { explanation: 'Slide text.' }),
  // ─── S4 The kidneys ────────────────────────────────────────────────
  mcq('lq7-4-1', 'renal-acid-base', 'What do the kidneys control to regulate pH?', 'Bicarbonate', ['Carbon dioxide', 'Oxygen', 'Chloride'], { explanation: 'Keeping bicarbonate equals losing H⁺.' }),
  mcq('lq7-4-2', 'renal-acid-base', 'What is equivalent to gaining H⁺?', 'Losing bicarbonate', ['Reabsorbing bicarbonate', 'Retaining CO₂ only', 'Losing chloride'], { explanation: 'Slide 137.' }),
  mcq('lq7-4-3', 'renal-acid-base', 'How are filtered bicarbonate ions reclaimed?', 'H⁺ is secreted, forming CO₂ and water, which re-form bicarbonate in the cell', ['Bicarbonate is directly absorbed', 'Bicarbonate is filtered again in the majority of normal healthy adults at rest', 'Chloride replaces it'], { explanation: 'Via carbonic anhydrase.' }),
  mcq('lq7-4-4', 'renal-acid-base', 'Which cells make new bicarbonate and secrete H⁺ in the collecting duct?', 'Intercalated cells', ['Principal cells', 'Podocytes', 'Mesangial cells at rest'], { explanation: 'Slide 150.' }),
  mcq('lq7-4-5', 'renal-acid-base', 'How are free hydrogen ions carried in urine?', 'Bound to phosphate and ammonia', ['As free H⁺ only in healthy adults', 'Bound to sodium', 'Bound to glucose'], { explanation: 'Free H⁺ would make urine too acidic.' }),
  mcq('lq7-4-6', 'renal-acid-base', 'Which amino acid yields ammonium for urine?', 'Glutamine', ['Glycine', 'Alanine at rest', 'Lysine'], { explanation: 'Each gives two ammonium and two bicarbonate.' }),
  mcq('lq7-4-7', 'renal-acid-base', 'What does the kidney do in alkalosis?', 'Secretes bicarbonate into the urine', ['Reabsorbs more bicarbonate', 'Retains H⁺', 'Retains CO₂ under normal resting conditions'], { explanation: 'A different type of intercalated cell.' }),
  // ─── S5 Disorders and compensation ─────────────────────────────────
  mcq('lq7-5-1', 'acid-base-disorders', 'What causes respiratory acidosis?', 'Under-breathing with CO₂ retention', ['Over-breathing during quiet breathing', 'Diarrhoea', 'Vomiting'], { explanation: 'Lung disease or depressed breathing.' }),
  mcq('lq7-5-2', 'acid-base-disorders', 'What causes respiratory alkalosis?', 'Over-breathing, often from anxiety', ['Under-breathing', 'Diabetic ketoacidosis in most cases', 'Vomiting'], { explanation: 'CO₂ is blown off.' }),
  mcq('lq7-5-3', 'acid-base-disorders', 'What causes metabolic acidosis?', 'Diabetic ketoacidosis, lactic acid or loss of bicarbonate in diarrhoea', ['Repeated vomiting', 'Hyperventilation', 'Hypoventilation in the majority of normal healthy adults at rest at rest'], { explanation: 'Slide text.' }),
  mcq('lq7-5-4', 'acid-base-disorders', 'What causes metabolic alkalosis?', 'Loss of stomach acid by repeated vomiting', ['Diarrhoea in the majority of normal healthy adults at rest', 'Ketoacidosis', 'Lung disease'], { explanation: 'Or gaining base.' }),
  mcq('lq7-5-5', 'acid-base-disorders', 'How does a respiratory disorder appear in tests?', 'As an abnormal CO₂ level', ['As an abnormal bicarbonate level', 'As an abnormal sodium', 'As an abnormal glucose'], { explanation: 'Metabolic disorders show in bicarbonate.' }),
  mcq('lq7-5-6', 'acid-base-disorders', 'How does the body compensate for metabolic acidosis?', 'Faster breathing to blow off CO₂', ['Slower breathing', 'Retaining CO₂ during quiet breathing', 'Excreting bicarbonate'], { explanation: 'Restores the 20:1 ratio.' }),
  mcq('lq7-5-7', 'acid-base-disorders', 'How does the body compensate for respiratory acidosis?', 'The kidneys retain more bicarbonate', ['The lungs breathe faster', 'The kidneys excrete bicarbonate', 'The liver makes acid in healthy adults'], { explanation: 'Slowly.' }),
  mcq('lq7-5-8', 'acid-base-disorders', 'What is the normal ratio of bicarbonate to carbonic acid?', '20 to 1', ['1 to 1', '2 to 1', '100 to 1'], { explanation: 'Slide 159.' }),
  mcq('lq7-5-9', 'acid-base-disorders', 'What happens below pH 7.0?', 'The nervous system is depressed, leading to coma and death', ['Nerves become overexcitable under normal resting conditions', 'Tetany occurs', 'Muscles spasm'], { explanation: 'Slide 157.' }),
  mcq('lq7-5-10', 'acid-base-disorders', 'What happens above pH 7.8?', 'Nerves become overexcitable: tetany and convulsions', ['Coma', 'Sleep in the majority of normal healthy adults at rest', 'Muscle relaxation'], { explanation: 'Slide 158.' }),
];
