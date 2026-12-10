// Biochemistry → Nucleic Acids: more practice questions for lesson 2 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/nucleic-acids/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions2: Q[] = [
  // ─── S1 Building on ribose phosphate ───────────────────────────────
  mcq('lq2-1-1', 'purine-de-novo', 'On what is the purine ring assembled?', 'Ribose-5-phosphate', ['A free base in healthy people', 'Deoxyribose', 'Glucose'], { explanation: 'Built directly on the sugar.' }),
  mcq('lq2-1-2', 'purine-de-novo', 'Where does ribose-5-phosphate come from?', 'The pentose phosphate pathway', ['Glycolysis only', 'The Krebs cycle', 'Fatty acid oxidation in the cell'], { explanation: 'NM slides 11–13.' }),
  mcq('lq2-1-3', 'purine-de-novo', 'Where does purine synthesis mainly occur?', 'The liver', ['The brain', 'The red cell', 'The muscle'], { explanation: 'Slide text.' }),
  mcq('lq2-1-4', 'purine-de-novo', 'What is the first purine nucleotide formed?', 'IMP', ['AMP', 'GMP', 'XMP'], { explanation: 'Base is hypoxanthine.' }),
  mcq('lq2-1-5', 'purine-de-novo', 'What does PRPP synthetase do?', 'Transfers pyrophosphate from ATP to ribose-5-phosphate', ['Adds an amino group to PRPP in most cells in the liver in most tissues', 'Closes the purine ring', 'Oxidises IMP'], { explanation: 'Makes PRPP.' }),
  mcq('lq2-1-6', 'purine-de-novo', 'Which other compounds need PRPP?', 'Pyrimidines, histidine and tryptophan', ['Glucose and glycogen under normal conditions', 'Cholesterol and bile', 'Urea and creatine'], { explanation: 'Slide 17.' }),
  mcq('lq2-1-7', 'purine-de-novo', 'What is the committed step?', 'Glutamine phosphoribosyl amidotransferase making 5-phosphoribosylamine', ['PRPP synthetase making PRPP', 'IMP dehydrogenase making XMP', 'Adenylosuccinate lyase making AMP in the fed state at the same time in healthy people'], { explanation: 'Slides 17, 20.' }),
  mcq('lq2-1-8', 'purine-de-novo', 'Why is the committed step irreversible?', 'Pyrophosphate released is hydrolysed', ['It releases ATP in the liver in most tissues', 'It needs oxygen', 'It binds iron'], { explanation: 'Slide 20.' }),
  mcq('lq2-1-9', 'purine-de-novo', 'Which glutamine analogues block it?', 'Azaserine and acivicin', ['Methotrexate and aminopterin', 'Allopurinol and colchicine', 'Zidovudine and lamivudine'], { explanation: 'NM slide 20.' }),
  mcq('lq2-1-10', 'purine-de-novo', 'How many steps lead from ribose-5-phosphate to IMP?', 'Eleven', ['Three', 'Six', 'Twenty'], { explanation: 'Slide 11.' }),
  mcq('lq2-1-11', 'purine-de-novo', 'Why do methotrexate and sulphonamides block purine synthesis?', 'Two steps depend on tetrahydrofolate', ['They remove ribose as part of the pathway', 'They block PRPP', 'They destroy IMP'], { explanation: 'Slide 19.' }),
  tf({ id: 'lq2-1-12', conceptId: 'purine-de-novo', statement: 'Purines are first made as free bases and then attached to a sugar.', answer: false, explanation: 'The ring is built on the sugar.' }),
  order('lq2-1-13', 'purine-de-novo', 'Put the early steps in order.', ['Ribose-5-phosphate', 'PRPP', '5-Phosphoribosylamine', 'IMP'], { explanation: 'Slides 13, 17.' }),
  // ─── S2 Where the ring atoms come from ─────────────────────────────
  mcq('lq2-2-1', 'purine-de-novo', 'Which amino acid gives C4, C5 and N7?', 'Glycine', ['Aspartate', 'Glutamine', 'Serine'], { explanation: 'A whole chunk.' }),
  mcq('lq2-2-2', 'purine-de-novo', 'Which amino acid gives N1?', 'Aspartate', ['Glycine', 'Glutamine', 'Glutamate'], { explanation: 'Slide text.' }),
  mcq('lq2-2-3', 'purine-de-novo', 'Which gives N3 and N9?', 'Glutamine amide groups', ['Glycine', 'Aspartate at the same time', 'Alanine'], { explanation: 'Two nitrogens.' }),
  mcq('lq2-2-4', 'purine-de-novo', 'Which gives C6?', 'Carbon dioxide', ['Glycine', 'Formate', 'Aspartate in most tissues'], { explanation: 'Slide text.' }),
  mcq('lq2-2-5', 'purine-de-novo', 'Which carbons come from tetrahydrofolate?', 'C2 and C8', ['C4 and C5', 'C6 only', 'C1 and C3'], { explanation: 'Formyl groups.' }),
  mcq('lq2-2-6', 'purine-de-novo', 'Why does folate deficiency cause anaemia?', 'It impairs DNA synthesis', ['It blocks iron', 'It blocks oxygen', 'It blocks glucose during the first step'], { explanation: 'Slide text.' }),
  tf({ id: 'lq2-2-7', conceptId: 'purine-de-novo', statement: 'Three amino acids contribute atoms to the purine ring.', answer: true, explanation: 'Glycine, glutamine, aspartate.' }),
  // ─── S3 IMP to AMP and GMP ─────────────────────────────────────────
  mcq('lq2-3-1', 'amp-gmp', 'What does IMP become in two steps towards AMP?', 'Adenylosuccinate then AMP', ['Xanthosine then AMP', 'Guanosine then AMP', 'Hypoxanthine then AMP in healthy people'], { explanation: 'Aspartate adds.' }),
  mcq('lq2-3-2', 'amp-gmp', 'Which energy source drives AMP formation?', 'GTP', ['ATP', 'NADH', 'FAD'], { explanation: 'Cross-over.' }),
  mcq('lq2-3-3', 'amp-gmp', 'Which byproduct leaves in AMP synthesis?', 'Fumarate', ['Succinate', 'Pyruvate', 'Lactate'], { explanation: 'From aspartate.' }),
  mcq('lq2-3-4', 'amp-gmp', 'What converts IMP to XMP?', 'IMP dehydrogenase using NAD⁺', ['GMP synthetase using ATP in the cell', 'Adenylosuccinate lyase', 'Xanthine oxidase'], { explanation: 'First step to GMP.' }),
  mcq('lq2-3-5', 'amp-gmp', 'Which energy source drives GMP formation?', 'ATP', ['GTP', 'NADH', 'FAD'], { explanation: 'GMP synthetase.' }),
  mcq('lq2-3-6', 'amp-gmp', 'Why is the GTP/ATP cross-over useful?', 'It keeps the two purines in balance', ['It makes more ATP', 'It stops DNA synthesis', 'It blocks IMP formation in most cells'], { explanation: 'Each uses the other’s triphosphate.' }),
  mcq('lq2-3-7', 'amp-gmp', 'Which drug blocks IMP to AMP and XMP?', '6-Mercaptopurine', ['Mycophenolic acid', 'Allopurinol', 'Methotrexate'], { explanation: 'Treats leukaemia.' }),
  mcq('lq2-3-8', 'amp-gmp', 'Which drug blocks IMP dehydrogenase?', 'Mycophenolic acid', ['6-Mercaptopurine under normal conditions', 'Azaserine', 'Colchicine'], { explanation: 'Immunosuppressant.' }),
  mcq('lq2-3-9', 'amp-gmp', 'Why does mycophenolic acid suppress the immune system?', 'Lymphocytes depend heavily on this route to GMP', ['It destroys antibodies in the fed state at the same time', 'It blocks iron', 'It kills red cells'], { explanation: 'Used after transplants.' }),
  mcq('lq2-3-10', 'amp-gmp', 'Which enzyme converts AMP and ATP to two ADP?', 'Adenylate kinase', ['Nucleoside diphosphate kinase', 'AMP deaminase', 'Hexokinase'], { explanation: 'Slide 28.' }),
  mcq('lq2-3-11', 'amp-gmp', 'Which enzyme makes triphosphates and is not base-specific?', 'Nucleoside diphosphate kinase', ['Adenylate kinase in the liver', 'GMP reductase', 'PRPP synthetase'], { explanation: 'Slide 28.' }),
  tf({ id: 'lq2-3-12', conceptId: 'amp-gmp', statement: 'AMP and GMP can be converted back to IMP.', answer: true, explanation: 'AMP deaminase and GMP reductase.' }),
  // ─── S4 Regulation ─────────────────────────────────────────────────
  mcq('lq2-4-1', 'purine-regulation', 'At how many levels is purine synthesis controlled?', 'Two', ['One', 'Three', 'Five'], { explanation: 'IMP synthesis and IMP branching.' }),
  mcq('lq2-4-2', 'purine-regulation', 'What inhibits PRPP synthetase?', 'ADP and GDP', ['AMP and ATP', 'IMP and NAD', 'Glucose and fructose'], { explanation: 'Plus phosphate.' }),
  mcq('lq2-4-3', 'purine-regulation', 'What inhibits the committed step?', 'IMP, AMP and GMP', ['PRPP and glutamine', 'Phosphate only', 'ATP only'], { explanation: 'Cumulative feedback.' }),
  mcq('lq2-4-4', 'purine-regulation', 'Why are AMP and GMP effects additive?', 'They bind at different sites on the enzyme', ['They bind the same site', 'They are the same molecule', 'They are not enzyme inhibitors as part of the pathway'], { explanation: 'Both together shut it down.' }),
  mcq('lq2-4-5', 'purine-regulation', 'What does AMP inhibit?', 'Adenylosuccinate synthetase', ['IMP dehydrogenase', 'PRPP synthetase only at the same time', 'GMP synthetase'], { explanation: 'Own branch.' }),
  mcq('lq2-4-6', 'purine-regulation', 'What does GMP inhibit?', 'IMP dehydrogenase', ['Adenylosuccinate synthetase', 'Adenylosuccinate lyase', 'PRPP synthetase only'], { explanation: 'Own branch.' }),
  mcq('lq2-4-7', 'purine-regulation', 'If AMP is in excess, where does IMP go?', 'Towards GMP', ['Towards more AMP', 'Out of the cell', 'To PRPP'], { explanation: 'Balances the two.' }),
  tf({ id: 'lq2-4-8', conceptId: 'purine-regulation', statement: 'Each branch from IMP is inhibited by its own product.', answer: true, explanation: 'NM slide 29.' }),
];
