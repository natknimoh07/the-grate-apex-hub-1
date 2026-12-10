// Biochemistry → Inborn Errors of Metabolism: 50 more practice questions for lesson 2 (owner, 2026-12-07),
// written from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/inborn-errors-of-metabolism/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions2: Q[] = [
  // ─── S1 Detecting inborn errors ────────────────────────────────────
  mcq('lq2-1-1', 'detection-methods', 'How are inborn errors mainly detected?', 'By chemical tests for accumulated substances, abnormal products or the faulty enzyme', ['By X-ray of the bones', 'By counting blood cells only in the cell in the fed state at the same time in healthy people', 'By measuring blood pressure'], { explanation: 'Page 7.' }),
  mcq('lq2-1-2', 'detection-methods', 'What does chromatography do?', 'Separates substances as they move through a medium at different rates', ['Separates substances in an electric field in most cells in the liver in most tissues', 'Counts cells in a sample', 'Measures enzyme activity directly'], { explanation: 'Separation technique.' }),
  mcq('lq2-1-3', 'detection-methods', 'What does electrophoresis do?', 'Separates substances in an electric field', ['Separates substances by boiling point under normal conditions', 'Separates substances by colour', 'Separates substances by smell'], { explanation: 'Page 7.' }),
  mcq('lq2-1-4', 'detection-methods', 'Which samples are examined first?', 'Urine and blood', ['Bone and hair', 'Saliva and sweat', 'Brain and spinal fluid'], { explanation: 'Accumulated substances spill into them.' }),
  mcq('lq2-1-5', 'detection-methods', 'Which samples measure an enzyme in the tissue where it works?', 'White cells, red cells and biopsies of skin or liver', ['Urine only', 'Saliva only in the fed state at the same time in healthy people', 'Plasma only'], { explanation: 'Specialised samples.' }),
  mcq('lq2-1-6', 'detection-methods', 'Which tissue may be biopsied for thyroid defects?', 'Thyroid', ['Bone', 'Muscle', 'Fat'], { explanation: 'Page 7.' }),
  tf({ id: 'lq2-1-7', conceptId: 'detection-methods', statement: 'Leucocyte concentrates can be used to measure enzymes.', answer: true, explanation: 'Page 7.' }),
  tf({ id: 'lq2-1-8', conceptId: 'detection-methods', statement: 'Inborn errors are detected mainly by imaging.', answer: false, explanation: 'By chemical tests.' }),
  // ─── S2 Diagnosis before birth ─────────────────────────────────────
  mcq('lq2-2-1', 'prenatal-diagnosis', 'Why diagnose before birth?', 'Parents can prepare or make decisions about the pregnancy', ['The baby can be treated in the womb with surgery in the liver', 'The baby can be given blood from the mother', 'The doctor can avoid screening after birth'], { explanation: 'Page 8.' }),
  mcq('lq2-2-2', 'prenatal-diagnosis', 'What does amniotic fluid contain?', 'Cells shed from the fetus', ['Cells from the mother’s blood only', 'Only water and salts', 'Only antibodies'], { explanation: 'Cultured fibroblasts.' }),
  mcq('lq2-2-3', 'prenatal-diagnosis', 'How are these cells tested?', 'They are cultured and tested for the enzyme or the genetic defect', ['They are frozen and counted as part of the pathway during the first step', 'They are stained and dried', 'They are boiled and weighed'], { explanation: 'Cultured fibroblasts.' }),
  mcq('lq2-2-4', 'prenatal-diagnosis', 'What is chorionic villus sampling?', 'Taking a small sample of the placenta', ['Taking blood from the umbilical cord at the same time', 'Taking fluid from the fetal lung', 'Taking skin from the fetus'], { explanation: 'Same genes as the fetus.' }),
  mcq('lq2-2-5', 'prenatal-diagnosis', 'When is chorionic villus sampling done?', 'In the first trimester', ['In the third trimester', 'After birth', 'Before conception'], { explanation: 'Earlier than amniocentesis.' }),
  tf({ id: 'lq2-2-6', conceptId: 'prenatal-diagnosis', statement: 'Placental tissue has the same genes as the fetus.', answer: true, explanation: 'Slide text.' }),
  tf({ id: 'lq2-2-7', conceptId: 'prenatal-diagnosis', statement: 'Prenatal tests are only possible after birth.', answer: false, explanation: 'Before birth.' }),
  // ─── S3 Criteria for neonatal screening ────────────────────────────
  mcq('lq2-3-1', 'screening-criteria', 'What is newborn screening?', 'Testing all babies for certain diseases even though they look healthy', ['Testing only sick babies', 'Testing only premature babies', 'Testing only babies with a family history in most tissues in the cell'], { explanation: 'Page 9.' }),
  mcq('lq2-3-2', 'screening-criteria', 'Why should the disease not be obvious at the time of testing?', 'Otherwise screening would add nothing', ['Otherwise the test would be dangerous', 'Otherwise the test would be expensive', 'Otherwise the disease would be infectious'], { explanation: 'Screening finds hidden disease.' }),
  mcq('lq2-3-3', 'screening-criteria', 'Why should the disease be common enough?', 'To justify testing every baby', ['To make it easy to teach', 'To make the test painless during the first step', 'To make it untreatable'], { explanation: 'Cost-effectiveness.' }),
  mcq('lq2-3-4', 'screening-criteria', 'Why must it be treatable?', 'There is little point finding it early if nothing can be done', ['Treatable diseases are always rare', 'Untreatable diseases cannot be tested in healthy people under normal conditions', 'Only treatable diseases are inherited'], { explanation: 'Early treatment should improve outcome.' }),
  mcq('lq2-3-5', 'screening-criteria', 'Why must results be available in time?', 'To start treatment before permanent damage occurs', ['To tell parents the baby’s sex in the cell in the fed state', 'To decide the baby’s feeding', 'To schedule vaccines'], { explanation: 'Page 9.' }),
  mcq('lq2-3-6', 'screening-criteria', 'What must the test be like?', 'Simple, cheap and reliable with few false results', ['Complex, costly and slow in most cells in the liver', 'Painful and rare', 'Invasive and long'], { explanation: 'For large numbers of babies.' }),
  mcq('lq2-3-7', 'screening-criteria', 'Which disease is the classic example?', 'Phenylketonuria', ['Gout', 'Haemophilia under normal conditions', 'Tay–Sachs'], { explanation: 'Blood test and diet.' }),
  tf({ id: 'lq2-3-8', conceptId: 'screening-criteria', statement: 'An early diet in PKU prevents brain damage.', answer: true, explanation: 'Page 9.' }),
  tf({ id: 'lq2-3-9', conceptId: 'screening-criteria', statement: 'Any disease is suitable for newborn screening.', answer: false, explanation: 'Criteria must be met.' }),
  // ─── S4 The UK newborn screen ──────────────────────────────────────
  mcq('lq2-4-1', 'uk-screening', 'When are UK babies screened?', 'Between the 5th and 8th day after birth', ['At the moment of birth in the fed state', 'At one month of age', 'At one year of age'], { explanation: 'Page 10.' }),
  mcq('lq2-4-2', 'uk-screening', 'Why wait until day 5?', 'The baby has been feeding, so substances from food build up', ['The baby needs time to grow', 'The mother needs time to recover', 'The test needs a large volume of blood in the liver in most tissues'], { explanation: 'Detects diet-linked build-up.' }),
  mcq('lq2-4-3', 'uk-screening', 'How is the sample taken?', 'A heel-prick blood spot dried on a card', ['A urine bag', 'A swab of the mouth as part of the pathway', 'A skin biopsy'], { explanation: 'Page 10.' }),
  mcq('lq2-4-4', 'uk-screening', 'Which disease is treated with thyroid hormone?', 'Congenital hypothyroidism', ['Galactosaemia', 'PKU', 'Sickle cell disease at the same time'], { explanation: 'Prevents poor growth and learning disability.' }),
  mcq('lq2-4-5', 'uk-screening', 'Which disease is treated by removing galactose from the diet?', 'Galactosaemia', ['PKU', 'CAH', 'Thalassaemia in most tissues'], { explanation: 'Page 10.' }),
  mcq('lq2-4-6', 'uk-screening', 'Which disease is treated with replacement hormones?', 'Congenital adrenal hyperplasia', ['PKU', 'Galactosaemia', 'Sickle cell disease during the first step'], { explanation: 'Cortisol replacement.' }),
  mcq('lq2-4-7', 'uk-screening', 'Why are sickle cell disease and thalassaemia screened?', 'Early care prevents infections and crises', ['They can be cured by diet', 'They cause jaundice at birth in healthy people', 'They are always lethal'], { explanation: 'Page 10.' }),
  tf({ id: 'lq2-4-8', conceptId: 'uk-screening', statement: 'PKU is treated with a special diet.', answer: true, explanation: 'Low in phenylalanine.' }),
  tf({ id: 'lq2-4-9', conceptId: 'uk-screening', statement: 'Screening conditions are mild and obvious at birth.', answer: false, explanation: 'Serious and may not be obvious.' }),
  fill('lq2-4-10', 'uk-screening', 'UK babies are screened with a blood spot taken from the ____.', ['heel'], { explanation: 'Page 10.' }),
];
