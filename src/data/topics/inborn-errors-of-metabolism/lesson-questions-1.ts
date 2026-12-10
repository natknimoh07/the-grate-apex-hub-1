// Biochemistry → Inborn Errors of Metabolism: 50 more practice questions for lesson 1 (owner, 2026-12-07),
// written from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/inborn-errors-of-metabolism/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions1: Q[] = [
  // ─── S1 Garrod’s hypothesis ────────────────────────────────────────
  mcq('lq1-1-1', 'garrod-hypothesis', 'What is an inborn error of metabolism?', 'An inherited disease caused by a faulty enzyme or other protein that disrupts a chemical pathway', ['An acquired disease caused by infection of the liver under normal conditions as part of the pathway', 'A dietary disease caused by lack of vitamins', 'A cancer caused by damage to DNA'], { explanation: 'Page 3.' }),
  mcq('lq1-1-2', 'garrod-hypothesis', 'Who first proposed the idea?', 'Archibald Garrod', ['Gregor Mendel in the fed state', 'Louis Pasteur', 'Hans Krebs'], { explanation: 'Early 1900s.' }),
  mcq('lq1-1-3', 'garrod-hypothesis', 'Which disease did Garrod study?', 'Alkaptonuria', ['Phenylketonuria', 'Gout', 'Galactosaemia'], { explanation: 'Urine turns black on standing.' }),
  mcq('lq1-1-4', 'garrod-hypothesis', 'What did Garrod notice about alkaptonuria?', 'It ran in families', ['It was caused by an infection', 'It was caused by a toxin', 'It affected only adults'], { explanation: 'So it was inherited.' }),
  mcq('lq1-1-5', 'garrod-hypothesis', 'What did he propose the patients lacked?', 'A single enzyme', ['A vitamin in the liver', 'A hormone', 'A mineral'], { explanation: 'The substance was excreted instead of broken down.' }),
  mcq('lq1-1-6', 'garrod-hypothesis', 'What later principle did this foreshadow?', 'One gene, one enzyme', ['One gene, one cell', 'One enzyme, one vitamin', 'One gene, one tissue'], { explanation: 'More precisely, one polypeptide.' }),
  mcq('lq1-1-7', 'garrod-hypothesis', 'In A → B → C, what happens if the B → C enzyme is missing?', 'B piles up and C is lacking', ['A piles up and B is lacking', 'C piles up and B is lacking', 'Nothing changes'], { explanation: 'Substrate excess, product deficiency.' }),
  mcq('lq1-1-8', 'garrod-hypothesis', 'What may happen to the accumulated B?', 'It may go down a minor side route to a toxic product D', ['It may be converted back into A', 'It may be converted directly into C as part of the pathway', 'It may be burnt for energy only'], { explanation: 'Page 3 figure.' }),
  tf({ id: 'lq1-1-9', conceptId: 'garrod-hypothesis', statement: 'Garrod’s work was the first link between an inherited trait and an enzyme.', answer: true, explanation: 'Slide text.' }),
  tf({ id: 'lq1-1-10', conceptId: 'garrod-hypothesis', statement: 'Garrod studied PKU.', answer: false, explanation: 'Alkaptonuria.' }),
  fill('lq1-1-11', 'garrod-hypothesis', 'Garrod’s idea is summed up as one gene → one ____.', ['enzyme'], { explanation: 'Page 3.' }),
  // ─── S2 When inborn errors show themselves ─────────────────────────
  mcq('lq1-2-1', 'age-of-onset', 'When is an inborn error present?', 'From conception, because it is in the genes', ['From the first meal only at the same time in healthy people', 'From puberty only', 'From infection only'], { explanation: 'Page 4.' }),
  mcq('lq1-2-2', 'age-of-onset', 'Do effects always appear at birth?', 'No, the timing varies', ['Yes, always', 'No, never', 'Yes, but only in males'], { explanation: 'Depends on pathway and exposure.' }),
  mcq('lq1-2-3', 'age-of-onset', 'Why does PKU show early in life?', 'Phenylalanine builds up once milk feeding starts and damages the brain', ['Tyrosine builds up once sunlight begins in most tissues in the cell in the fed state', 'Glucose builds up once walking begins', 'Iron builds up once weaning begins'], { explanation: 'Within months.' }),
  mcq('lq1-2-4', 'age-of-onset', 'Which disorder shows only in middle age?', 'Gout', ['PKU', 'MSUD', 'Tay–Sachs'], { explanation: 'Uric acid slowly accumulates.' }),
  mcq('lq1-2-5', 'age-of-onset', 'What forms in the joints in gout?', 'Uric acid crystals', ['Calcium crystals', 'Cholesterol crystals', 'Glucose crystals'], { explanation: 'After many years.' }),
  mcq('lq1-2-6', 'age-of-onset', 'Which deficiency shows only with an external trigger?', 'G6PD deficiency', ['PKU', 'Alkaptonuria', 'Cystic fibrosis'], { explanation: 'Fava beans, drugs, infections.' }),
  mcq('lq1-2-7', 'age-of-onset', 'Which triggers cause red cell breakdown in G6PD deficiency?', 'Fava beans, some antimalarials and sulphonamides', ['Milk and eggs', 'Rice and bread during the first step in most cells', 'Water and salt'], { explanation: 'Or infections.' }),
  tf({ id: 'lq1-2-8', conceptId: 'age-of-onset', statement: 'People with G6PD deficiency are usually well without triggers.', answer: true, explanation: 'Page 4.' }),
  tf({ id: 'lq1-2-9', conceptId: 'age-of-onset', statement: 'All inborn errors cause symptoms at birth.', answer: false, explanation: 'Timing varies.' }),
  // ─── S3 Consequences of a metabolic block ──────────────────────────
  mcq('lq1-3-1', 'metabolic-block', 'What is the first consequence of a block?', 'The substrate accumulates, with substances upstream', ['The product accumulates', 'The enzyme accumulates', 'The cofactor accumulates in healthy people under normal conditions'], { explanation: 'Page 5.' }),
  mcq('lq1-3-2', 'metabolic-block', 'What is the second?', 'Less product is formed', ['More product is formed', 'The product is oxidised', 'The product is stored'], { explanation: 'Product deficiency.' }),
  mcq('lq1-3-3', 'metabolic-block', 'What is the third?', 'The substrate goes down alternative pathways making abnormal metabolites', ['The substrate is destroyed at once', 'The substrate is stored in bone', 'The substrate is converted to glucose only in the cell in the fed state at the same time'], { explanation: 'Helpful for diagnosis.' }),
  mcq('lq1-3-4', 'metabolic-block', 'What is the fourth?', 'Accumulated substances interfere with unrelated reactions', ['Accumulated substances speed unrelated reactions in most cells', 'Accumulated substances are exhaled', 'Accumulated substances are used for DNA'], { explanation: 'For example by inhibiting other enzymes.' }),
  mcq('lq1-3-5', 'metabolic-block', 'Why may abnormal metabolites help diagnosis?', 'They may appear in the urine', ['They are always coloured', 'They are always fluorescent under normal conditions', 'They never change'], { explanation: 'Slide text.' }),
  tf({ id: 'lq1-3-6', conceptId: 'metabolic-block', statement: 'A defect in one pathway can cause wide-ranging problems.', answer: true, explanation: 'Through interference.' }),
  tf({ id: 'lq1-3-7', conceptId: 'metabolic-block', statement: 'Substrates upstream of a block are always harmless.', answer: false, explanation: 'In high concentrations they may be toxic.' }),
  multi('lq1-3-8', 'metabolic-block', 'Which are consequences of a block? Select all that apply.', ['Substrate accumulates', 'Product is deficient', 'Abnormal metabolites form'], ['Product accumulates', 'The enzyme is made faster'], { explanation: 'Page 5.' }),
  // ─── S4 Remote products and feedback ───────────────────────────────
  mcq('lq1-4-1', 'remote-effects', 'What is a remote product?', 'A substance made several steps beyond the block', ['A substance made just before the block', 'A substance made in another organ', 'A substance made from the enzyme itself in the fed state'], { explanation: 'Page 6.' }),
  mcq('lq1-4-2', 'remote-effects', 'Why is the remote product lacking?', 'Its own enzymes work but receive no substrate', ['Its own enzymes are also missing', 'Its own enzymes are inhibited by food', 'Its own enzymes are destroyed by the product in the liver'], { explanation: 'Substrate is blocked.' }),
  mcq('lq1-4-3', 'remote-effects', 'Which disease shows a lacking remote product?', 'Congenital adrenal hyperplasia due to 21-hydroxylase deficiency', ['Gout', 'Cystic fibrosis', 'Tay–Sachs disease as part of the pathway during the first step in most cells'], { explanation: 'Cortisol is lacking.' }),
  mcq('lq1-4-4', 'remote-effects', 'What is the second consequence discussed?', 'Interference with feedback control', ['Excess of cofactor', 'Increased enzyme synthesis at the same time', 'Reduced absorption'], { explanation: 'Page 6.' }),
  mcq('lq1-4-5', 'remote-effects', 'What happens to TSH in hypothyroidism?', 'It rises because the brake from thyroid hormone is removed', ['It falls because the brake is increased in most tissues in the cell', 'It is unchanged', 'It is converted to ACTH'], { explanation: 'Feedback failure.' }),
  mcq('lq1-4-6', 'remote-effects', 'What happens to ACTH in congenital adrenal hyperplasia?', 'It rises because cortisol is lacking', ['It falls because cortisol is high during the first step', 'It is unchanged', 'It is converted to TSH'], { explanation: 'Over-stimulates the adrenals.' }),
  mcq('lq1-4-7', 'remote-effects', 'What happens to the adrenal glands in CAH?', 'They enlarge and push precursors into other pathways', ['They shrink and stop working', 'They turn into thyroid tissue in healthy people under normal conditions', 'They stay normal'], { explanation: 'Hyperplasia.' }),
  tf({ id: 'lq1-4-8', conceptId: 'remote-effects', statement: 'Feedback control depends on the final product of a pathway.', answer: true, explanation: 'It switches off earlier steps.' }),
  tf({ id: 'lq1-4-9', conceptId: 'remote-effects', statement: 'In CAH, cortisol is raised.', answer: false, explanation: 'Cortisol is lacking.' }),
  fill('lq1-4-10', 'remote-effects', 'In congenital adrenal hyperplasia, the lack of cortisol makes ____ rise.', ['ACTH'], { explanation: 'Loss of feedback.' }),
];
