// Biochemistry → Inborn Errors of Metabolism: 50 more practice questions for lesson 4 (owner, 2026-12-07),
// written from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/inborn-errors-of-metabolism/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions4: Q[] = [
  // ─── S1 Mutations in different classes of enzymes ──────────────────
  mcq('lq4-1-1', 'enzyme-defects', 'Which enzyme is deficient in PKU?', 'Phenylalanine hydroxylase', ['Galactose-1-phosphate uridyl transferase', 'Hexosaminidase A', 'Adenosine deaminase'], { explanation: 'Page 19.' }),
  mcq('lq4-1-2', 'enzyme-defects', 'Which enzyme is deficient in galactosaemia?', 'Galactose-1-phosphate uridyl transferase', ['Phenylalanine hydroxylase at the same time', 'Methylmalonyl-CoA mutase', 'Porphobilinogen deaminase'], { explanation: 'GALT.' }),
  mcq('lq4-1-3', 'enzyme-defects', 'Which enzyme is deficient in methylmalonic aciduria?', 'Methylmalonyl-CoA mutase', ['Hexosaminidase A', 'Adenosine deaminase', 'Phenylalanine hydroxylase'], { explanation: 'Organic acid metabolism.' }),
  mcq('lq4-1-4', 'enzyme-defects', 'Which enzyme is deficient in Tay–Sachs disease?', 'Hexosaminidase A', ['Adenosine deaminase', 'Methylmalonyl-CoA mutase', 'GALT'], { explanation: 'Complex lipid breakdown.' }),
  mcq('lq4-1-5', 'enzyme-defects', 'Which enzyme is deficient in SCID (one form)?', 'Adenosine deaminase', ['Hexosaminidase A', 'Phenylalanine hydroxylase', 'Porphobilinogen deaminase'], { explanation: 'Purine metabolism.' }),
  mcq('lq4-1-6', 'enzyme-defects', 'Which enzyme is deficient in acute intermittent porphyria?', 'Porphobilinogen deaminase', ['Adenosine deaminase in most tissues', 'GALT', 'Hexosaminidase A'], { explanation: 'Haem synthesis.' }),
  tf({ id: 'lq4-1-7', conceptId: 'enzyme-defects', statement: 'Enzyme defects can affect every area of metabolism.', answer: true, explanation: 'Page 19.' }),
  // ─── S2 PKU ────────────────────────────────────────────────────────
  mcq('lq4-2-1', 'enzyme-defects', 'On which chromosome is the PAH gene?', 'Chromosome 12', ['Chromosome 1', 'Chromosome 7', 'Chromosome 21'], { explanation: 'Page 20.' }),
  mcq('lq4-2-2', 'enzyme-defects', 'What gives the urine and sweat a mousy smell in PKU?', 'Phenylacetate', ['Isovaleric acid', 'Homogentisic acid', 'Methylmalonic acid'], { explanation: 'A side product.' }),
  mcq('lq4-2-3', 'enzyme-defects', 'Why do people with PKU tend to have fair hair and light eyes?', 'Tyrosine for melanin is partly lacking', ['Melanin is destroyed by sunlight during the first step', 'Melanin is blocked by iron', 'Melanocytes are absent'], { explanation: 'Product deficiency.' }),
  mcq('lq4-2-4', 'enzyme-defects', 'What is the incidence of PKU?', 'About 1 in 10,000', ['About 1 in 100', 'About 1 in 1,000,000', 'About 1 in 10'], { explanation: 'Page 20.' }),
  mcq('lq4-2-5', 'enzyme-defects', 'Two carriers have a child. What is the chance of being a carrier like the parents?', 'One in two', ['One in four', 'One in eight', 'Certain'], { explanation: '25% affected, 50% carriers, 25% unaffected.' }),
  mcq('lq4-2-6', 'enzyme-defects', 'What prevents the brain damage of PKU?', 'Early newborn screening and a low-phenylalanine diet', ['High-protein diet in healthy people under normal conditions', 'Vitamin C', 'Iron'], { explanation: 'Largely prevented.' }),
  tf({ id: 'lq4-2-7', conceptId: 'enzyme-defects', statement: 'PKU is autosomal recessive.', answer: true, explanation: 'Page 20.' }),
  tf({ id: 'lq4-2-8', conceptId: 'enzyme-defects', statement: 'In PKU, tyrosine accumulates to high levels.', answer: false, explanation: 'Phenylalanine does.' }),
  // ─── S3 Galactosaemia ──────────────────────────────────────────────
  mcq('lq4-3-1', 'enzyme-defects', 'Where does galactose mainly come from?', 'Lactose, the sugar in milk', ['Starch in bread', 'Sucrose in sugar cane in the cell', 'Glycogen in meat'], { explanation: 'Lactase splits it.' }),
  mcq('lq4-3-2', 'enzyme-defects', 'What does galactokinase make?', 'Galactose-1-phosphate', ['Glucose-1-phosphate in most cells', 'UDP-galactose', 'Galactitol'], { explanation: 'Adds a phosphate.' }),
  mcq('lq4-3-3', 'enzyme-defects', 'What does GALT produce with UDP-glucose?', 'Glucose-1-phosphate and UDP-galactose', ['Galactose-1-phosphate and UDP-glucose', 'Lactose and glucose', 'Glycogen and galactitol'], { explanation: 'Page 21.' }),
  mcq('lq4-3-4', 'enzyme-defects', 'What causes cataracts in galactosaemia?', 'Galactitol collecting in the lens', ['Lactose collecting in the cornea under normal conditions', 'Glucose collecting in the retina', 'Calcium collecting in the lens'], { explanation: 'Diverted galactose.' }),
  mcq('lq4-3-5', 'enzyme-defects', 'When do babies become ill?', 'After they start drinking milk', ['At birth, before feeding', 'At school age', 'In adulthood'], { explanation: 'Jaundice and liver damage.' }),
  mcq('lq4-3-6', 'enzyme-defects', 'What is the treatment?', 'A lactose-free formula', ['A high-protein formula', 'A high-lactose formula', 'Vitamin K'], { explanation: 'Removing galactose.' }),
  tf({ id: 'lq4-3-7', conceptId: 'enzyme-defects', statement: 'Galactosaemia is autosomal recessive.', answer: true, explanation: 'Page 21.' }),
  // ─── S4 Methylmalonic aciduria ─────────────────────────────────────
  mcq('lq4-4-1', 'methylmalonic-aciduria', 'Which compounds feed into propionyl-CoA?', 'Isoleucine, valine, methionine, threonine and odd-chain fatty acids', ['Glucose, fructose and galactose', 'Tyrosine, phenylalanine and tryptophan in the liver in most tissues', 'Cholesterol and bile acids'], { explanation: 'Page 22.' }),
  mcq('lq4-4-2', 'methylmalonic-aciduria', 'What does the mutase convert methylmalonyl-CoA to?', 'Succinyl-CoA', ['Propionyl-CoA', 'Acetyl-CoA', 'Oxaloacetate'], { explanation: 'To the citric acid cycle.' }),
  mcq('lq4-4-3', 'methylmalonic-aciduria', 'Which vitamin does the mutase need?', 'Vitamin B₁₂ (cobalamin)', ['Vitamin B₆ as part of the pathway', 'Vitamin B₁', 'Vitamin C'], { explanation: 'Some forms respond to large doses.' }),
  mcq('lq4-4-4', 'methylmalonic-aciduria', 'What does methylmalonic acid cause?', 'Severe metabolic acidosis', ['Alkalosis', 'Low ammonia', 'High glucose at the same time'], { explanation: 'Floods blood and urine.' }),
  mcq('lq4-4-5', 'methylmalonic-aciduria', 'Why does ammonia rise?', 'Propionyl-CoA interferes with the urea cycle', ['Methylmalonate makes more protein in most tissues', 'Mutase makes ammonia', 'B₁₂ is lost'], { explanation: 'Page 22.' }),
  mcq('lq4-4-6', 'methylmalonic-aciduria', 'Why do affected babies breathe rapidly?', 'The body tries to blow off acid', ['The lungs are infected during the first step', 'The heart is weak', 'The baby is hungry'], { explanation: 'Slide text.' }),
  tf({ id: 'lq4-4-7', conceptId: 'methylmalonic-aciduria', statement: 'Methylmalonic aciduria is autosomal recessive.', answer: true, explanation: 'Page 22.' }),
  // ─── S5 Tay–Sachs disease ──────────────────────────────────────────
  mcq('lq4-5-1', 'tay-sachs', 'What are lysosomes?', 'The cell’s recycling centres with digestive enzymes', ['The cell’s power stations', 'The cell’s protein factories in healthy people under normal conditions', 'The cell’s DNA stores'], { explanation: 'Slide text.' }),
  mcq('lq4-5-2', 'tay-sachs', 'Which lipid accumulates in Tay–Sachs?', 'Ganglioside GM2', ['Cholesterol', 'Triglyceride', 'Glucocerebroside'], { explanation: 'In nerve cells.' }),
  mcq('lq4-5-3', 'tay-sachs', 'Which gene is mutated?', 'HEXA', ['HEXB', 'CFTR', 'COL1A1'], { explanation: 'Encodes hexosaminidase A.' }),
  mcq('lq4-5-4', 'tay-sachs', 'What kind of disease is it?', 'A lysosomal storage disease', ['A peroxisomal disease', 'A mitochondrial disease in the cell', 'A nuclear disease'], { explanation: 'GM2 stored in lysosomes.' }),
  mcq('lq4-5-5', 'tay-sachs', 'What is seen at the back of the eye?', 'A cherry-red spot', ['A blue spot', 'A yellow ring', 'A white cataract'], { explanation: 'Pages 23–24.' }),
  mcq('lq4-5-6', 'tay-sachs', 'What happens to affected babies after a few normal months?', 'They lose skills, with seizures and weakness', ['They gain skills quickly under normal conditions', 'They recover fully', 'They grow taller'], { explanation: 'Neurodegeneration.' }),
  tf({ id: 'lq4-5-7', conceptId: 'tay-sachs', statement: 'There is no cure for Tay–Sachs disease.', answer: true, explanation: 'Slide text.' }),
  // ─── S6 SCID ───────────────────────────────────────────────────────
  mcq('lq4-6-1', 'enzyme-defects', 'What does ADA convert?', 'Deoxyadenosine to deoxyinosine', ['Adenine to guanine', 'Uric acid to urea', 'Inosine to hypoxanthine in the fed state'], { explanation: 'Page 25.' }),
  mcq('lq4-6-2', 'enzyme-defects', 'What builds up without ADA?', 'Deoxyadenosine, ending as dATP', ['Uric acid', 'Orotic acid in the liver in most tissues', 'Xanthine'], { explanation: 'Toxic to lymphocytes.' }),
  mcq('lq4-6-3', 'enzyme-defects', 'How does dATP harm lymphocytes?', 'It inhibits the enzyme making building blocks for DNA', ['It destroys their membranes as part of the pathway during the first step', 'It blocks their nuclei', 'It binds their antibodies'], { explanation: 'They cannot divide.' }),
  mcq('lq4-6-4', 'enzyme-defects', 'Which cells fail in SCID?', 'Both T and B lymphocytes', ['Red cells', 'Platelets', 'Neutrophils at the same time'], { explanation: 'Combined deficiency.' }),
  mcq('lq4-6-5', 'enzyme-defects', 'Why can live vaccines be dangerous?', 'The immune system cannot control even weak organisms', ['They contain toxins', 'They raise ammonia', 'They block the enzyme in most tissues in the cell in the fed state'], { explanation: 'Page 26.' }),
  mcq('lq4-6-6', 'enzyme-defects', 'How is SCID treated?', 'Bone marrow transplant, enzyme replacement or gene therapy', ['Diet alone during the first step in most cells in the liver in most tissues', 'Vitamin C', 'Iron'], { explanation: 'Slide text.' }),
  tf({ id: 'lq4-6-7', conceptId: 'enzyme-defects', statement: 'SCID can be X-linked in some forms.', answer: true, explanation: 'Page 25.' }),
  tf({ id: 'lq4-6-8', conceptId: 'enzyme-defects', statement: 'The “bubble boy” lived in a sterile bubble to avoid infection.', answer: true, explanation: 'Page 26.' }),
];
