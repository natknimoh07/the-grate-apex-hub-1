// Biochemistry → Inborn Errors of Metabolism: 50 more practice questions for lesson 3 (owner, 2026-12-07),
// written from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/inborn-errors-of-metabolism/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions3: Q[] = [
  // ─── S1 When to suspect an inborn error ────────────────────────────
  mcq('lq3-1-1', 'suspect-features', 'What is the key to diagnosing inborn errors?', 'Thinking of them, since each is rare', ['Waiting for a family history in the cell', 'Treating every baby the same', 'Ordering X-rays first'], { explanation: 'Pages 11–12.' }),
  mcq('lq3-1-2', 'suspect-features', 'When should an inborn error be suspected?', 'A baby is ill in a strange way with no other obvious cause', ['A baby has a mild cold in most cells in the liver in most tissues', 'A baby is born early', 'A baby sleeps a lot'], { explanation: 'Especially after feeding started.' }),
  mcq('lq3-1-3', 'suspect-features', 'Which clinical feature is suggestive?', 'Persistent vomiting and failure to thrive', ['Normal growth and feeding under normal conditions', 'A healthy appetite', 'A mild fever only'], { explanation: 'Page 11.' }),
  mcq('lq3-1-4', 'suspect-features', 'Which organ findings are suggestive?', 'Enlarged liver and spleen or prolonged jaundice', ['Normal liver and spleen in the fed state at the same time', 'Small heart', 'Large lungs'], { explanation: 'Page 11.' }),
  mcq('lq3-1-5', 'suspect-features', 'Why are nervous system problems common?', 'The developing brain is sensitive to toxic metabolites', ['The brain stores the enzyme', 'The brain makes the toxins only', 'The brain is protected from toxins in the liver in most tissues'], { explanation: 'Delayed development, fits, stiffness.' }),
  mcq('lq3-1-6', 'suspect-features', 'What can an unusual smell point to?', 'A specific disorder, from substances in urine or sweat', ['A normal baby', 'A dirty nappy only', 'A food allergy only as part of the pathway during the first step'], { explanation: 'Page 12.' }),
  mcq('lq3-1-7', 'suspect-features', 'Which laboratory findings raise suspicion?', 'Hypoglycaemia, metabolic acidosis and kidney stones', ['High haemoglobin and low white cells at the same time', 'Normal glucose and normal acid–base', 'Low potassium only'], { explanation: 'Page 12.' }),
  tf({ id: 'lq3-1-8', conceptId: 'suspect-features', statement: 'Relatives with a similar illness raise suspicion.', answer: true, explanation: 'Slide text.' }),
  tf({ id: 'lq3-1-9', conceptId: 'suspect-features', statement: 'Inborn errors are individually common.', answer: false, explanation: 'Individually rare.' }),
  // ─── S2 Late clinical findings ─────────────────────────────────────
  mcq('lq3-2-1', 'late-findings', 'Which later findings suggest an inborn error?', 'Intellectual disability, neuropathy and short stature', ['High blood pressure and obesity in most tissues in the cell', 'Hair loss and acne', 'Cough and fever'], { explanation: 'Page 13.' }),
  mcq('lq3-2-2', 'late-findings', 'Why do these signs appear later?', 'The damage is gradual and long term', ['The enzyme appears later during the first step', 'The diet changes later', 'The genes change later'], { explanation: 'Less dramatic.' }),
  mcq('lq3-2-3', 'late-findings', 'What is neuropathy?', 'Damage to the nerves', ['Damage to the bones', 'Damage to the skin', 'Damage to the liver'], { explanation: 'Late finding.' }),
  tf({ id: 'lq3-2-4', conceptId: 'late-findings', statement: 'Some inborn errors are first noticed in adulthood.', answer: true, explanation: 'Slowly developing.' }),
  tf({ id: 'lq3-2-5', conceptId: 'late-findings', statement: 'All inborn errors cause dramatic illness in the first week.', answer: false, explanation: 'Some are slow.' }),
  // ─── S3 Routine laboratory investigations ──────────────────────────
  mcq('lq3-3-1', 'routine-investigations', 'What do electrolytes, bicarbonate and blood gases show?', 'Acid–base disturbance', ['Iron stores', 'Cell counts', 'Hormone levels in the cell'], { explanation: 'Common in organic acid disorders.' }),
  mcq('lq3-3-2', 'routine-investigations', 'Which routine test is important for urea cycle disorders?', 'Plasma ammonia', ['Serum calcium', 'Serum iron', 'Serum ferritin'], { explanation: 'Very toxic to brain.' }),
  mcq('lq3-3-3', 'routine-investigations', 'Which tests help assess carbohydrate and fat metabolism?', 'Blood glucose and urine ketones', ['Uric acid and porphyrins in most cells', 'Thyroid tests and lipids', 'Kidney and liver tests'], { explanation: 'Page 14.' }),
  mcq('lq3-3-4', 'routine-investigations', 'What do porphyrin tests look for?', 'Disorders of haem synthesis', ['Disorders of lipids', 'Disorders of purines under normal conditions', 'Disorders of thyroid'], { explanation: 'Page 15.' }),
  mcq('lq3-3-5', 'routine-investigations', 'What does uric acid reflect?', 'Purine metabolism', ['Amino acid metabolism', 'Glucose metabolism', 'Haem synthesis'], { explanation: 'Gout.' }),
  mcq('lq3-3-6', 'routine-investigations', 'What does a lipid profile look for?', 'Lipid disorders', ['Purine disorders', 'Thyroid disorders', 'Haem disorders'], { explanation: 'Page 15.' }),
  mcq('lq3-3-7', 'routine-investigations', 'What do kidney and liver function tests show?', 'Whether these organs are damaged', ['Whether the blood group is rare in the fed state', 'Whether the enzyme is missing', 'Whether the diet is good'], { explanation: 'Slide text.' }),
  tf({ id: 'lq3-3-8', conceptId: 'routine-investigations', statement: 'The pattern of routine results guides further tests.', answer: true, explanation: 'Page 15.' }),
  tf({ id: 'lq3-3-9', conceptId: 'routine-investigations', statement: 'Routine tests give the exact enzyme defect.', answer: false, explanation: 'Specialised tests do.' }),
  // ─── S4 Specialised tests ──────────────────────────────────────────
  mcq('lq3-4-1', 'specialised-tests', 'How are plasma and urine amino acids measured?', 'By chromatography', ['By microscopy in the liver', 'By X-ray', 'By ultrasound'], { explanation: 'Pages 16–17.' }),
  mcq('lq3-4-2', 'specialised-tests', 'Which disorders do amino acids reveal?', 'Amino acid disorders such as PKU', ['Haem disorders', 'Purine disorders as part of the pathway', 'Lipid disorders'], { explanation: 'Slide text.' }),
  mcq('lq3-4-3', 'specialised-tests', 'Which urinary substance rises in some urea cycle disorders?', 'Orotic acid', ['Uric acid', 'Oxalic acid', 'Citric acid'], { explanation: 'Page 16.' }),
  mcq('lq3-4-4', 'specialised-tests', 'What does plasma carnitine help assess?', 'Fatty acid oxidation disorders', ['Amino acid disorders at the same time', 'Urea cycle disorders', 'Thyroid disorders'], { explanation: 'Page 16.' }),
  mcq('lq3-4-5', 'specialised-tests', 'What can mass spectrometry do?', 'Measure many metabolites at once in a small sample', ['Count blood cells', 'Image the brain', 'Sequence a whole genome in most tissues in the cell'], { explanation: 'Page 17.' }),
  mcq('lq3-4-6', 'specialised-tests', 'How can the diagnosis be confirmed?', 'By enzyme assay, DNA analysis or tissue microscopy', ['By X-ray only', 'By blood pressure only during the first step in most cells', 'By weight only'], { explanation: 'Slide text.' }),
  tf({ id: 'lq3-4-7', conceptId: 'specialised-tests', statement: 'DNA analysis can find the mutation.', answer: true, explanation: 'Of white cells or skin cells.' }),
  tf({ id: 'lq3-4-8', conceptId: 'specialised-tests', statement: 'Organic acids are measured in the urine.', answer: true, explanation: 'Page 16.' }),
  // ─── S5 Principles of management ───────────────────────────────────
  mcq('lq3-5-1', 'metabolic-block', 'What is the first treatment principle?', 'Reduce the substrate by limiting the diet', ['Increase the substrate in healthy people under normal conditions', 'Remove the enzyme', 'Stop all feeding'], { explanation: 'Page 18.' }),
  mcq('lq3-5-2', 'metabolic-block', 'How is PKU managed?', 'A diet low in phenylalanine, just enough for growth', ['A diet high in phenylalanine in the cell in the fed state', 'A diet free of all protein', 'A diet high in tyrosine only'], { explanation: 'Slide text.' }),
  mcq('lq3-5-3', 'metabolic-block', 'How is galactosaemia managed?', 'Removing galactose and milk sugar from the diet', ['Adding galactose to the diet in most cells in the liver', 'Giving glucose by drip', 'Giving vitamin K'], { explanation: 'Page 18.' }),
  mcq('lq3-5-4', 'metabolic-block', 'What is the second treatment principle?', 'Supply the missing product', ['Remove the product', 'Destroy the product under normal conditions', 'Store the product'], { explanation: 'Page 18.' }),
  mcq('lq3-5-5', 'metabolic-block', 'How is CAH due to 21-hydroxylase deficiency treated?', 'With cortisol, which also restores feedback on ACTH', ['With ACTH, which also restores cortisol in the fed state', 'With a low-protein diet', 'With dialysis'], { explanation: 'Slide text.' }),
  mcq('lq3-5-6', 'metabolic-block', 'What is the third treatment principle?', 'Remove the accumulated substance', ['Add more substrate', 'Add more enzyme only in the liver in most tissues', 'Reduce the product'], { explanation: 'Page 18.' }),
  mcq('lq3-5-7', 'metabolic-block', 'How can ammonia be removed in urea cycle disorders?', 'By drugs or dialysis', ['By extra protein', 'By extra sugar', 'By extra salt'], { explanation: 'Slide text.' }),
  tf({ id: 'lq3-5-8', conceptId: 'metabolic-block', statement: 'Many inborn errors can be managed even though they cannot be cured.', answer: true, explanation: 'Slide text.' }),
  tf({ id: 'lq3-5-9', conceptId: 'metabolic-block', statement: 'Treatment of PKU is to increase phenylalanine.', answer: false, explanation: 'Reduce it.' }),
  multi('lq3-5-10', 'metabolic-block', 'Which are treatment principles? Select all that apply.', ['Reduce the substrate', 'Supply the product', 'Remove the accumulated substance'], ['Add more substrate', 'Block the product'], { explanation: 'Page 18.' }),
];
