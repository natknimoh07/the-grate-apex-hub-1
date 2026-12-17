// Physiology → Respiratory Physiology: more practice questions for lesson 9 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/respiratory-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions9: Q[] = [
  // ─── S1 The four types of hypoxia ──────────────────────────────────
  mcq('lq9-1-1', 'hypoxia-types', 'What is hypoxic hypoxia?', 'Low arterial PO₂ because too little oxygen reaches the blood', ['Normal PO₂ but too little haemoglobin', 'Slow blood flow in the majority of normal healthy adults at rest', 'Cells unable to use oxygen'], { explanation: 'Altitude or lung disease.' }),
  mcq('lq9-1-2', 'hypoxia-types', 'What is anaemic hypoxia?', 'Normal PO₂ but too little working haemoglobin', ['Low arterial PO₂', 'Slow blood flow', 'Poisoned cell enzymes under normal resting conditions'], { explanation: 'Anaemia or CO poisoning.' }),
  mcq('lq9-1-3', 'hypoxia-types', 'What is stagnant hypoxia?', 'Adequate oxygen content but blood flows too slowly to deliver it', ['Low PO₂ in the majority of normal healthy adults at rest in adults', 'Low haemoglobin', 'Cyanide poisoning'], { explanation: 'Shock, heart failure or a blocked artery.' }),
  mcq('lq9-1-4', 'hypoxia-types', 'What is histotoxic hypoxia?', 'Tissues cannot use oxygen that reaches them', ['Oxygen does not reach the blood', 'Blood flow is slow under normal resting conditions', 'Haemoglobin is low'], { explanation: 'Cyanide blocks the mitochondria.' }),
  mcq('lq9-1-5', 'hypoxia-types', 'Which type is caused by cyanide poisoning?', 'Histotoxic', ['Hypoxic', 'Anaemic at rest', 'Stagnant'], { explanation: 'Slide 113.' }),
  mcq('lq9-1-6', 'hypoxia-types', 'Which type occurs in shock?', 'Stagnant', ['Hypoxic', 'Histotoxic', 'Anaemic'], { explanation: 'Flow is too slow.' }),
  mcq('lq9-1-7', 'hypoxia-types', 'Why is anoxia an impossible state?', 'Total absence of oxygen in the tissues is not compatible with life', ['It is only seen in infants in the majority of normal healthy adults at rest', 'It is treatable with air', 'It is the same as anaemia'], { explanation: 'We deal with degrees of hypoxia.' }),
  // ─── S2 Effects of hypoxia ─────────────────────────────────────────
  mcq('lq9-2-1', 'hypoxia-effects', 'Which organ is most sensitive to lack of oxygen?', 'The brain', ['The skin', 'The liver', 'The muscle'], { explanation: 'Mental effects appear first.' }),
  mcq('lq9-2-2', 'hypoxia-effects', 'Which resembles mild hypoxia?', 'Drunkenness', ['Fever', 'Paralysis at rest', 'Deep sleep'], { explanation: 'Poor judgement, euphoria, drowsiness.' }),
  mcq('lq9-2-3', 'hypoxia-effects', 'What is dyspnoea?', 'Difficult or laboured breathing', ['Rapid shallow breathing', 'Deep fast breathing', 'Absent breathing in healthy adults'], { explanation: 'Slide 115.' }),
  mcq('lq9-2-4', 'hypoxia-effects', 'What is tachypnoea?', 'Rapid, shallow breathing', ['Difficult breathing', 'Increased rate and depth', 'Slow breathing'], { explanation: 'Slide 115.' }),
  mcq('lq9-2-5', 'hypoxia-effects', 'What is hyperpnoea?', 'Increased rate and depth of breathing', ['Shortness of breath during quiet breathing', 'Rapid shallow breathing', 'No breathing'], { explanation: 'As in exercise.' }),
  mcq('lq9-2-6', 'hypoxia-effects', 'Which is a serious effect of severe hypoxia?', 'Loss of consciousness', ['Increased appetite', 'Sharper pain sense', 'Slower heart rate only'], { explanation: 'Slide 114.' }),
  // ─── S3 Cyanosis ───────────────────────────────────────────────────
  mcq('lq9-3-1', 'cyanosis', 'What causes cyanosis?', 'Reduced (deoxygenated) haemoglobin', ['Excess oxygen', 'Carboxyhaemoglobin in healthy adults', 'Low iron'], { explanation: 'It is darker and bluer.' }),
  mcq('lq9-3-2', 'cyanosis', 'How much deoxygenated haemoglobin is needed to see cyanosis?', 'About 5 g/dl', ['About 0.5 g/dl', 'About 15 g/dl', 'About 50 g/dl'], { explanation: 'Slide 118.' }),
  mcq('lq9-3-3', 'cyanosis', 'Where is central cyanosis seen?', 'On the tongue', ['Only on the fingertips', 'Only in the toes', 'Only in the sclera'], { explanation: 'It means poorly oxygenated arterial blood.' }),
  mcq('lq9-3-4', 'cyanosis', 'What causes peripheral cyanosis in moderate cold?', 'Slow skin blood flow, so more O₂ is removed from each cell', ['Low arterial PO₂', 'Anaemia', 'CO in the blood in the majority of normal healthy adults at rest'], { explanation: 'Vasoconstriction.' }),
  mcq('lq9-3-5', 'cyanosis', 'Why is there no cyanosis in severe cold?', 'Cold shifts the curve left, so haemoglobin keeps its oxygen', ['Cold raises haemoglobin in the majority of normal healthy adults at rest', 'Cold raises PO₂', 'Cold dilates skin vessels'], { explanation: 'Slide 118.' }),
  mcq('lq9-3-6', 'cyanosis', 'In which condition is cyanosis absent despite hypoxia?', 'Anaemic hypoxia', ['Hypoxic hypoxia', 'Lung collapse', 'Congenital right-to-left shunt'], { explanation: 'Too little haemoglobin to reach 5 g/dl reduced.' }),
  mcq('lq9-3-7', 'cyanosis', 'What colour is CO poisoning?', 'Cherry red', ['Blue', 'Yellow', 'Pale green'], { explanation: 'No cyanosis.' }),
  mcq('lq9-3-8', 'cyanosis', 'What does methaemoglobin (Fe³⁺) give?', 'A bluish colour', ['A cherry red colour', 'A yellow colour', 'No colour change'], { explanation: 'Slide 118.' }),
  // ─── S4 High altitude ──────────────────────────────────────────────
  mcq('lq9-4-1', 'altitude', 'What falls at altitude?', 'Barometric pressure, and so PO₂', ['The percentage of oxygen in air', 'The percentage of nitrogen', 'Temperature only'], { explanation: 'Oxygen stays at 21%.' }),
  mcq('lq9-4-2', 'altitude', 'At what height does PO₂ fall to about 60 mmHg?', 'Above about 3000 m', ['About 300 m', 'About 30 m in adults', 'About 30,000 m'], { explanation: 'Slide 119.' }),
  mcq('lq9-4-3', 'altitude', 'What is the first response to altitude?', 'Hyperventilation by peripheral chemoreceptors', ['Increased haemoglobin', 'Decreased heart rate', 'Sleep in the majority of normal healthy adults at rest'], { explanation: 'Slide 120.' }),
  mcq('lq9-4-4', 'altitude', 'When does mountain sickness start?', 'About 8–24 hours after arrival', ['Immediately during quiet breathing', 'After a week', 'After a month'], { explanation: 'Slide 121.' }),
  mcq('lq9-4-5', 'altitude', 'Which is a symptom of mountain sickness?', 'Headache, insomnia, nausea', ['Weight gain', 'Fever during quiet breathing', 'Increased hunger'], { explanation: 'Slide 121.' }),
  mcq('lq9-4-6', 'altitude', 'What causes the cerebral and pulmonary oedema of altitude?', 'Hypoxic dilatation of arterioles raises capillary pressure', ['Low blood pressure', 'Cold', 'Fluid loss in the majority of normal healthy adults at rest'], { explanation: 'Fluid transudes.' }),
  // ─── S5 Acclimatisation ────────────────────────────────────────────
  mcq('lq9-5-1', 'altitude', 'What hormone rises in acclimatisation?', 'Erythropoietin', ['Insulin at rest', 'Aldosterone', 'Oxytocin'], { explanation: 'It increases red cell production.' }),
  mcq('lq9-5-2', 'altitude', 'What happens to haemoglobin over days at altitude?', 'It increases', ['It decreases', 'It is unchanged', 'It disappears'], { explanation: 'Within 2–3 days and stays raised.' }),
  mcq('lq9-5-3', 'altitude', 'What increases in the tissues in acclimatisation?', 'Myoglobin and mitochondria', ['Fat only', 'Glycogen only in most cases', 'Connective tissue'], { explanation: 'Slide 123.' }),
  mcq('lq9-5-4', 'altitude', 'What does hyperventilation at altitude cause?', 'Alkalosis, which initially shifts the curve left', ['Acidosis', 'Hypercapnia', 'Higher PCO₂ in the majority of normal healthy adults at rest'], { explanation: 'CO₂ is washed out.' }),
  mcq('lq9-5-5', 'altitude', 'What raises 2,3-DPG at altitude?', 'The alkalosis, shifting the curve right again', ['The cold in the majority of normal healthy adults at rest', 'Fall in haemoglobin', 'Rise in CO₂'], { explanation: 'More O₂ available to tissues.' }),
  // ─── S6 Failure of the exchange apparatus ──────────────────────────
  mcq('lq9-6-1', 'hypoxic-hypoxia-causes', 'What is the commonest cause of hypoxic hypoxia in lung disease?', 'Ventilation–perfusion mismatch', ['Anaemia', 'Cyanide under normal resting conditions', 'Heart failure'], { explanation: 'Slide 124.' }),
  mcq('lq9-6-2', 'hypoxic-hypoxia-causes', 'What is a right-to-left shunt?', 'Blood passing from the right heart to the left without going through the lungs', ['Blood moving from left to right', 'Fluid in the lungs', 'Collapsed alveoli in the majority of normal healthy adults at rest in most cases'], { explanation: 'It gives cyanotic congenital heart disease.' }),
  mcq('lq9-6-3', 'hypoxic-hypoxia-causes', 'What is atelectasis?', 'Collapse of part of the lung', ['Overinflation in healthy adults', 'Excess mucus', 'Pleural thickening'], { explanation: 'No gas exchange occurs there.' }),
  mcq('lq9-6-4', 'hypoxic-hypoxia-causes', 'Which causes atelectasis?', 'Lack of surfactant or a blocked bronchus', ['Deep breathing', 'High surfactant under normal resting conditions', 'Strong recoil'], { explanation: 'Slide 125.' }),
  mcq('lq9-6-5', 'hypoxic-hypoxia-causes', 'Which pleural problem collapses the lung?', 'Pneumothorax, hydrothorax or haemothorax', ['Pleural friction rub', 'Normal pleural fluid', 'Deep inspiration under normal resting conditions'], { explanation: 'The negative pressure is lost.' }),
  mcq('lq9-6-6', 'hypoxic-hypoxia-causes', 'What kind of hypoxia is CO poisoning?', 'Anaemic', ['Hypoxic', 'Stagnant', 'Histotoxic'], { explanation: 'Haemoglobin is occupied.' }),
  // ─── S7 Oxygen treatment ───────────────────────────────────────────
  mcq('lq9-7-1', 'oxygen-therapy', 'Why can 100% oxygen be dangerous in chronic hypercapnia?', 'Breathing is driven by low O₂ and removing it depresses the respiratory centre', ['It raises CO₂ drive in the majority of normal healthy adults at rest in most cases', 'It causes alkalosis', 'It dilates the airways'], { explanation: 'Give air instead.' }),
  mcq('lq9-7-2', 'oxygen-therapy', 'What does high-concentration oxygen form?', 'Superoxide and hydrogen peroxide', ['Carbon monoxide', 'Nitrogen under normal resting conditions', 'Surfactant'], { explanation: 'They damage cells.' }),
  mcq('lq9-7-3', 'oxygen-therapy', 'What happens after 8 hours of breathing 100% O₂?', 'Airway irritation, less surfactant and loss of macrophages', ['Improved oxygenation', 'More surfactant', 'Cyanosis in the majority of normal healthy adults at rest at rest'], { explanation: 'Slide 127.' }),
  mcq('lq9-7-4', 'oxygen-therapy', 'What lung condition can oxygen cause in premature infants?', 'Bronchopulmonary dysplasia', ['Emphysema in healthy adults', 'Asthma', 'Pleurisy'], { explanation: 'Lung cysts.' }),
  mcq('lq9-7-5', 'oxygen-therapy', 'What eye condition can oxygen cause in premature infants?', 'Retinopathy of prematurity', ['Glaucoma', 'Cataract during quiet breathing', 'Conjunctivitis'], { explanation: 'Abnormal retinal vessels.' }),
  // ─── S8 CO₂ disorders and asphyxia ─────────────────────────────────
  mcq('lq9-8-1', 'co2-disorders', 'What is hypercapnia?', 'Too much CO₂ in the blood', ['Too little CO₂', 'Too much O₂', 'Too little O₂ in most cases'], { explanation: 'Caused by inadequate ventilation.' }),
  mcq('lq9-8-2', 'co2-disorders', 'What acid–base change does CO₂ retention cause?', 'Respiratory acidosis', ['Respiratory alkalosis', 'Metabolic alkalosis', 'None'], { explanation: 'The kidneys compensate with bicarbonate.' }),
  mcq('lq9-8-3', 'co2-disorders', 'What does prolonged hypercapnia do to the CNS?', 'Depresses it, causing confusion and coma', ['Excites it only under normal resting conditions', 'No effect', 'Improves alertness'], { explanation: 'Slide 129.' }),
  mcq('lq9-8-4', 'co2-disorders', 'What is hypocapnia?', 'Too little CO₂, from hyperventilation', ['Too much CO₂', 'Too little O₂ under normal resting conditions', 'Too much O₂'], { explanation: 'Slide 130.' }),
  mcq('lq9-8-5', 'co2-disorders', 'What does hypocapnia cause in the brain?', 'Vasoconstriction and ischaemia', ['Vasodilatation', 'Oedema only', 'Nothing under normal resting conditions'], { explanation: 'Dizziness and tingling.' }),
  mcq('lq9-8-6', 'co2-disorders', 'What causes tetany in hyperventilation?', 'Low ionised calcium in the alkaline blood', ['High calcium under normal resting conditions', 'Low sodium', 'High potassium'], { explanation: 'Slide 130.' }),
  mcq('lq9-8-7', 'co2-disorders', 'What is asphyxia?', 'Low oxygen with high CO₂ from airway blockage', ['Low CO₂ only', 'High oxygen in the majority of normal healthy adults at rest', 'Anaemia'], { explanation: 'Slide 131.' }),
  // ─── S9 Diving and drowning ────────────────────────────────────────
  mcq('lq9-9-1', 'pressure-and-drowning', 'How much pressure is added per 10 m of depth?', 'One atmosphere', ['Half an atmosphere', 'Ten atmospheres', 'None'], { explanation: 'Slide 132.' }),
  mcq('lq9-9-2', 'pressure-and-drowning', 'What is nitrogen narcosis?', 'Euphoria and impaired judgement from high nitrogen pressure', ['Joint pain', 'Collapse of the lung', 'Poisoning by oxygen in the majority of normal healthy adults at rest'], { explanation: 'Rapture of the deep.' }),
  mcq('lq9-9-3', 'pressure-and-drowning', 'What causes decompression sickness?', 'Nitrogen bubbles forming after a rapid ascent', ['A slow ascent in the majority of normal healthy adults at rest', 'Low oxygen', 'High CO₂'], { explanation: 'Slide 133.' }),
  mcq('lq9-9-4', 'pressure-and-drowning', 'What is another name for decompression sickness?', 'The bends', ['The staggers', 'Mountain sickness', 'Caisson cough'], { explanation: 'Joint pain is typical.' }),
  mcq('lq9-9-5', 'pressure-and-drowning', 'What does fresh water do in drowning?', 'It is absorbed and lyses red cells', ['It draws fluid into the lungs', 'It is harmless', 'It dilates vessels in healthy adults'], { explanation: 'It is hypotonic.' }),
  mcq('lq9-9-6', 'pressure-and-drowning', 'What does sea water do in drowning?', 'It draws plasma into the lungs, reducing plasma volume', ['It lyses red cells', 'It is absorbed', 'It raises plasma volume under normal resting conditions'], { explanation: 'It is hypertonic.' }),
  // ─── S10 Life-saving procedures and pH ─────────────────────────────
  mcq('lq9-10-1', 'respiratory-ph', 'What is the first step of mouth-to-mouth resuscitation?', 'Extend the neck to lift the tongue from the airway', ['Compress the abdomen under normal resting conditions', 'Pinch the ears', 'Turn the head down'], { explanation: 'Slide 136.' }),
  mcq('lq9-10-2', 'respiratory-ph', 'What does the Heimlich manoeuvre do?', 'Forces air out like a cough to expel an obstruction', ['Forces air into the lungs', 'Compresses the heart under normal resting conditions', 'Opens the vocal cords wide'], { explanation: 'Slide 137.' }),
  mcq('lq9-10-3', 'respiratory-ph', 'What is the main blood buffer system?', 'Bicarbonate–carbonic acid', ['Phosphate only', 'Albumin only', 'Haemoglobin only in adults'], { explanation: 'Slide 138.' }),
  mcq('lq9-10-4', 'respiratory-ph', 'Which organ regulates bicarbonate?', 'The kidneys', ['The lungs', 'The liver', 'The stomach'], { explanation: 'HCO₃⁻: kidneys. CO₂: lungs.' }),
  mcq('lq9-10-5', 'respiratory-ph', 'Which system regulates CO₂?', 'The respiratory system', ['The renal system at rest', 'The digestive system', 'The skin'], { explanation: 'Henderson–Hasselbalch.' }),
  fill('lq9-10-6', 'respiratory-ph', 'In the Henderson–Hasselbalch equation, pH = 6.1 + log [HCO₃⁻] / [___].', ['CO₂', 'carbon dioxide', 'acid'], { explanation: 'Slide 138.' }),
];
