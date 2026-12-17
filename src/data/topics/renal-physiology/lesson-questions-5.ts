// Physiology → Renal Physiology: more practice questions for lesson 5 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/renal-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions5: Q[] = [
  // ─── S1 Clearance ──────────────────────────────────────────────────
  mcq('lq5-1-1', 'clearance', 'What is renal clearance?', 'The volume of plasma completely cleared of a substance per minute', ['The volume of urine per minute', 'The amount of a substance filtered under normal resting conditions', 'The plasma concentration'], { explanation: 'Slide 83.' }),
  mcq('lq5-1-2', 'clearance', 'What is the formula for clearance?', '(U × V) / P', ['(P × V) / U', 'U / (V × P)', 'U + V + P'], { explanation: 'U urine conc., V urine flow, P plasma conc.' }),
  mcq('lq5-1-3', 'clearance', 'What is U × V?', 'The amount excreted per minute', ['The amount filtered per minute', 'The plasma concentration', 'The GFR'], { explanation: 'Slide 84.' }),
  mcq('lq5-1-4', 'clearance', 'A substance is at 1 mg/mL in plasma and 100 mg is excreted per minute. What is its clearance?', '100 mL/min', ['1 mL/min', '10 mL/min', '1000 mL/min'], { explanation: '100 mg ÷ 1 mg/mL.' }),
  mcq('lq5-1-5', 'clearance', 'What does clearance reflect?', 'Filtration, reabsorption and secretion together', ['Filtration only', 'Secretion only', 'Reabsorption only under normal resting conditions'], { explanation: 'The net handling by the kidney.' }),
  // ─── S2 Measuring GFR ──────────────────────────────────────────────
  mcq('lq5-2-1', 'gfr-measurement', 'Which property must a substance have to measure GFR?', 'Freely filtered and neither reabsorbed nor secreted', ['Reabsorbed completely under normal resting conditions', 'Secreted completely', 'Bound to protein'], { explanation: 'Then clearance equals GFR.' }),
  mcq('lq5-2-2', 'gfr-measurement', 'Which substance does this?', 'Inulin', ['Glucose', 'PAH', 'Urea'], { explanation: 'A plant sugar.' }),
  mcq('lq5-2-3', 'gfr-measurement', 'What is inulin’s clearance?', 'About 125 mL/min', ['About 650 mL/min', 'About 0 mL/min', 'About 1250 mL/min'], { explanation: 'Equal to normal GFR.' }),
  mcq('lq5-2-4', 'gfr-measurement', 'What does a clearance below inulin’s mean?', 'Some of the substance was reabsorbed', ['Some was secreted', 'None was filtered during quiet breathing', 'None was reabsorbed'], { explanation: 'Slide 85.' }),
  mcq('lq5-2-5', 'gfr-measurement', 'What does a clearance above inulin’s mean?', 'Some of the substance was secreted', ['Some was reabsorbed', 'It was not filtered', 'It was stored during quiet breathing'], { explanation: 'The tubules added some.' }),
  mcq('lq5-2-6', 'gfr-measurement', 'What is the clearance of glucose normally?', 'Zero', ['125 mL/min', '650 mL/min', '140 mL/min'], { explanation: 'It is all reabsorbed.' }),
  mcq('lq5-2-7', 'gfr-measurement', 'Why is creatinine used in practice?', 'It is made by muscle, so no infusion is needed', ['It is not filtered under normal resting conditions', 'It is fully secreted', 'It is perfectly accurate'], { explanation: 'It overestimates GFR by about 10%.' }),
  mcq('lq5-2-8', 'gfr-measurement', 'What is creatinine’s clearance?', 'About 140 mL/min', ['About 125 mL/min', 'About 650 mL/min', 'About 0 mL/min'], { explanation: 'A little is also secreted.' }),
  // ─── S3 Renal plasma and blood flow ────────────────────────────────
  mcq('lq5-3-1', 'rpf', 'Which substance measures renal plasma flow?', 'Para-aminohippuric acid (PAH)', ['Inulin', 'Creatinine during quiet breathing', 'Glucose'], { explanation: 'Nearly all is removed in one pass.' }),
  mcq('lq5-3-2', 'rpf', 'What proportion of PAH is filtered and secreted?', 'About 20% filtered and 80% secreted', ['About 80% filtered and 20% secreted', 'All filtered', 'All reabsorbed'], { explanation: 'Slide 88.' }),
  mcq('lq5-3-3', 'rpf', 'Is PAH reabsorbed?', 'No', ['Yes, fully', 'Yes, partly', 'Only in the loop'], { explanation: 'Its clearance approaches plasma flow.' }),
  mcq('lq5-3-4', 'rpf', 'What proportion of PAH does the kidney clear in one pass?', 'About 90%', ['About 20%', 'About 50%', 'About 100%'], { explanation: 'Hence the 0.9 in the formula.' }),
  mcq('lq5-3-5', 'rpf', 'How is renal blood flow found from plasma flow?', 'RPF ÷ (1 − haematocrit)', ['RPF × haematocrit', 'RPF + haematocrit', 'RPF ÷ haematocrit at rest'], { explanation: 'Slide 89.' }),
  mcq('lq5-3-6', 'rpf', 'What is the renal blood flow with RPF 650 mL/min and haematocrit 0.45?', 'About 1180 mL/min', ['About 290 mL/min', 'About 650 mL/min', 'About 2000 mL/min'], { explanation: '650 ÷ 0.55.' }),
  mcq('lq5-3-7', 'rpf', 'What fraction of cardiac output do the kidneys receive?', 'About a fifth', ['About a hundredth', 'About a half', 'About a tenth'], { explanation: 'Slide text.' }),
  // ─── S4 Normal urine ───────────────────────────────────────────────
  mcq('lq5-4-1', 'urine', 'What is urine mostly made of?', 'Water, about 95%', ['Urea in most cases', 'Protein', 'Glucose'], { explanation: 'Slide 96.' }),
  mcq('lq5-4-2', 'urine', 'What is the most abundant solute?', 'Urea', ['Chloride', 'Sodium', 'Creatinine'], { explanation: 'From protein breakdown.' }),
  mcq('lq5-4-3', 'urine', 'What gives urine its yellow colour?', 'Pigments from haemoglobin breakdown', ['Bilirubin only', 'Urea under normal resting conditions', 'Creatinine'], { explanation: 'Darker when more concentrated.' }),
  mcq('lq5-4-4', 'urine', 'What is the specific gravity range?', 'About 1.001 to 1.035', ['About 0.5 to 0.9', 'About 2.0 to 3.0', 'About 1.5 to 2.0 at rest'], { explanation: 'It reflects the kidney’s concentrating ability.' }),
  mcq('lq5-4-5', 'urine', 'What is the usual urine pH?', 'About 6, slightly acidic', ['About 8, alkaline at rest', 'About 10', 'About 3'], { explanation: 'It excretes the daily acid load.' }),
  mcq('lq5-4-6', 'urine', 'Which diet makes urine more alkaline?', 'Vegetarian', ['High protein', 'Fasting', 'High fat'], { explanation: 'Protein makes it more acidic.' }),
  mcq('lq5-4-7', 'urine', 'What does a fruity smell suggest?', 'Ketones, as in uncontrolled diabetes', ['Infection', 'Bleeding under normal resting conditions', 'Dehydration'], { explanation: 'Slide text.' }),
  mcq('lq5-4-8', 'urine', 'What does protein in the urine suggest?', 'A damaged filtration barrier', ['Diabetes mellitus', 'Bile duct disease', 'Normal function in most cases'], { explanation: 'Slide 97.' }),
  mcq('lq5-4-9', 'urine', 'What do bile pigments in the urine suggest?', 'Liver or bile duct disease', ['Infection in healthy adults', 'Diabetes', 'Dehydration'], { explanation: 'Slide text.' }),
];
