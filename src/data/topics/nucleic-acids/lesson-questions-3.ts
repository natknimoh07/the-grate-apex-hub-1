// Biochemistry → Nucleic Acids: more practice questions for lesson 3 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/nucleic-acids/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions3: Q[] = [
  // ─── S1 Salvage ────────────────────────────────────────────────────
  mcq('lq3-1-1', 'purine-salvage', 'What does salvage recycle?', 'Free purine bases from nucleic acid breakdown', ['Amino acids in most tissues in the cell in the fed state', 'Fatty acids', 'Glucose'], { explanation: 'Back into nucleotides.' }),
  mcq('lq3-1-2', 'purine-salvage', 'What does salvage need to attach a base?', 'PRPP', ['ATP only', 'NADH', 'Glutamine'], { explanation: 'Cheaper than de novo.' }),
  mcq('lq3-1-3', 'purine-salvage', 'Which enzyme salvages adenine?', 'APRT', ['HGPRT', 'Xanthine oxidase', 'ADA'], { explanation: 'Gives AMP.' }),
  mcq('lq3-1-4', 'purine-salvage', 'Which enzyme salvages hypoxanthine and guanine?', 'HGPRT', ['APRT', 'PRPP synthetase', 'Adenosine deaminase'], { explanation: 'Gives IMP and GMP.' }),
  mcq('lq3-1-5', 'purine-salvage', 'Which tissues depend on salvage?', 'White blood cells, brain and bone marrow', ['Liver and kidney during the first step in most cells', 'Muscle and fat', 'Skin and bone'], { explanation: 'Limited de novo ability.' }),
  mcq('lq3-1-6', 'purine-salvage', 'How many de novo steps use ATP compared with salvage?', 'Five versus one', ['One versus five', 'Two versus two', 'Ten versus none'], { explanation: 'NM slide 22.' }),
  tf({ id: 'lq3-1-7', conceptId: 'purine-salvage', statement: 'Salvage costs less energy than de novo synthesis.', answer: true, explanation: 'Saves fuel.' }),
  // ─── S2 Breaking purines down ──────────────────────────────────────
  mcq('lq3-2-1', 'purine-degradation', 'Where are dietary nucleic acids digested?', 'The small intestine', ['The stomach in healthy people', 'The mouth', 'The colon'], { explanation: 'Pancreatic nucleases.' }),
  mcq('lq3-2-2', 'purine-degradation', 'What is the final product of purine breakdown in humans?', 'Uric acid', ['Urea', 'Allantoin', 'Ammonia'], { explanation: 'Excreted in urine.' }),
  mcq('lq3-2-3', 'purine-degradation', 'Which enzyme deaminates adenosine?', 'Adenosine deaminase', ['Guanine deaminase in the cell', 'Xanthine oxidase', 'AMP deaminase'], { explanation: 'Gives inosine.' }),
  mcq('lq3-2-4', 'purine-degradation', 'Where do AMP and GMP pathways converge?', 'Xanthine', ['Hypoxanthine', 'Uric acid', 'Guanine'], { explanation: 'Slide 34.' }),
  mcq('lq3-2-5', 'purine-degradation', 'How many reactions does xanthine oxidase catalyse?', 'Two', ['One', 'Three', 'Four'], { explanation: 'Hypoxanthine→xanthine→uric acid.' }),
  mcq('lq3-2-6', 'purine-degradation', 'Which enzyme converts guanine to xanthine?', 'Guanine deaminase', ['Xanthine oxidase in most cells', 'ADA', 'PNP'], { explanation: 'GMP route.' }),
  mcq('lq3-2-7', 'purine-degradation', 'How do birds excrete uric acid?', 'As a paste, saving water', ['As a solution under normal conditions', 'As urea', 'As ammonia'], { explanation: 'Slide 38.' }),
  mcq('lq3-2-8', 'purine-degradation', 'Which product do most other mammals make from uric acid?', 'Allantoin', ['Urea only', 'Xanthine', 'Guanine'], { explanation: 'More soluble.' }),
  mcq('lq3-2-9', 'purine-degradation', 'What does the purine nucleotide cycle produce in muscle?', 'Fumarate and ammonia', ['Uric acid and urea', 'Glucose and lactate in the fed state', 'ATP and NADH'], { explanation: 'Useful in exercise.' }),
  mcq('lq3-2-10', 'purine-degradation', 'What happens to the ribose released?', 'It can be reused to make PRPP', ['It is excreted', 'It becomes urea in the liver in most tissues', 'It is destroyed'], { explanation: 'Via ribose 5-phosphate.' }),
  tf({ id: 'lq3-2-11', conceptId: 'purine-degradation', statement: 'Most ingested nucleic acid is built into our own nucleic acids.', answer: false, explanation: 'It is degraded and excreted.' }),
  // ─── S3 Gout ───────────────────────────────────────────────────────
  mcq('lq3-3-1', 'gout', 'What causes gout?', 'Too much uric acid in the blood', ['Too little uric acid as part of the pathway', 'Too much urea', 'Too much calcium'], { explanation: 'Crystals form.' }),
  mcq('lq3-3-2', 'gout', 'What are the crystals?', 'Sodium urate', ['Calcium oxalate', 'Uric acid esters', 'Cholesterol'], { explanation: 'In cool joints.' }),
  mcq('lq3-3-3', 'gout', 'What is the more common cause of high uric acid?', 'Reduced kidney excretion', ['Overproduction', 'Lack of xanthine oxidase', 'Low purine intake'], { explanation: 'E.g. lead poisoning.' }),
  mcq('lq3-3-4', 'gout', 'Which foods raise uric acid?', 'Liver and other organ meats', ['Fruit at the same time in healthy people', 'Rice', 'Milk'], { explanation: 'Purine-rich.' }),
  mcq('lq3-3-5', 'gout', 'What is the normal serum uric acid limit in the case?', 'Below 7.0 mg/dl', ['Below 0.7 mg/dl', 'Below 70 mg/dl', 'Below 700 mg/dl'], { explanation: 'Patient had 8.0.' }),
  mcq('lq3-3-6', 'gout', 'How does allopurinol work?', 'Xanthine oxidase converts it into an inhibitor of the enzyme', ['It dissolves crystals', 'It blocks renal reabsorption in most tissues in the cell in the fed state', 'It reduces inflammation only'], { explanation: 'A suicide inhibitor.' }),
  mcq('lq3-3-7', 'gout', 'What does colchicine do?', 'Reduces inflammation in acute attacks', ['Lowers uric acid production during the first step', 'Raises uric acid excretion', 'Cures gout permanently'], { explanation: 'Slide 42.' }),
  tf({ id: 'lq3-3-8', conceptId: 'gout', statement: 'Allopurinol resembles hypoxanthine.', answer: true, explanation: 'An analogue.' }),
  tf({ id: 'lq3-3-9', conceptId: 'gout', statement: 'Gout can also form kidney stones.', answer: true, explanation: 'Crystals in ureters.' }),
  // ─── S4 Lesch–Nyhan syndrome and ADA deficiency ────────────────────
  mcq('lq3-4-1', 'lesch-nyhan-ada', 'Which enzyme is missing in Lesch–Nyhan syndrome?', 'HGPRT', ['APRT', 'ADA', 'Xanthine oxidase'], { explanation: 'X-linked.' }),
  mcq('lq3-4-2', 'lesch-nyhan-ada', 'How is Lesch–Nyhan inherited?', 'X-linked recessive', ['Autosomal dominant', 'Autosomal recessive', 'Mitochondrial'], { explanation: 'Mostly boys.' }),
  mcq('lq3-4-3', 'lesch-nyhan-ada', 'Why does uric acid rise?', 'Bases are not salvaged and PRPP drives de novo synthesis', ['Xanthine oxidase is overactive in healthy people under normal conditions', 'Kidneys fail', 'Diet is rich'], { explanation: '200-fold increase.' }),
  mcq('lq3-4-4', 'lesch-nyhan-ada', 'Which behaviour is striking?', 'Compulsive self-injury', ['Hyperactivity only in the cell', 'Sleep disorder', 'Memory loss only'], { explanation: 'Lip and finger biting.' }),
  mcq('lq3-4-5', 'lesch-nyhan-ada', 'Why is the brain so affected?', 'It depends on purine salvage', ['It has too much uric acid in most cells', 'It lacks oxygen', 'It lacks glucose'], { explanation: 'Slide text.' }),
  mcq('lq3-4-6', 'lesch-nyhan-ada', 'What does ADA deficiency cause?', 'Severe combined immunodeficiency', ['Gout', 'Self-injury under normal conditions', 'Anaemia'], { explanation: 'B and T cells fail.' }),
  mcq('lq3-4-7', 'lesch-nyhan-ada', 'What builds up in ADA deficiency?', 'Deoxyadenosine and dATP', ['Uric acid', 'Xanthine', 'Hypoxanthine in the fed state'], { explanation: 'Toxic to lymphocytes.' }),
  mcq('lq3-4-8', 'lesch-nyhan-ada', 'What does dATP block?', 'The enzyme making DNA building blocks', ['Salvage', 'PRPP synthetase', 'Xanthine oxidase in the liver in most tissues'], { explanation: 'Ribonucleotide reductase.' }),
  tf({ id: 'lq3-4-9', conceptId: 'lesch-nyhan-ada', statement: 'Lesch–Nyhan was the first behaviour disorder linked to one enzyme.', answer: true, explanation: 'Slide 45–46.' }),
];
