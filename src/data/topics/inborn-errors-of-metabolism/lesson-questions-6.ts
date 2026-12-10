// Biochemistry → Inborn Errors of Metabolism: 50 more practice questions for lesson 6 (owner, 2026-12-07),
// written from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/inborn-errors-of-metabolism/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions6: Q[] = [
  // ─── S1 Structure of cells and organs ──────────────────────────────
  mcq('lq6-1-1', 'structural-defects', 'Which disease follows defective type I collagen?', 'Osteogenesis imperfecta', ['Hereditary spherocytosis', 'Duchenne dystrophy', 'Zellweger syndrome'], { explanation: 'Page 32.' }),
  mcq('lq6-1-2', 'structural-defects', 'What does spectrin support?', 'The red cell membrane', ['The muscle membrane', 'The nuclear envelope in most tissues', 'The peroxisome'], { explanation: 'Defects cause spherocytosis.' }),
  mcq('lq6-1-3', 'structural-defects', 'Which protein links muscle’s skeleton to its membrane?', 'Dystrophin', ['Spectrin', 'Collagen', 'Actin'], { explanation: 'Duchenne and Becker.' }),
  mcq('lq6-1-4', 'structural-defects', 'Which disease follows a defect in peroxisome building?', 'Zellweger syndrome', ['Cystinosis', 'Menkes syndrome during the first step', 'Haemophilia'], { explanation: 'Slide text.' }),
  tf({ id: 'lq6-1-5', conceptId: 'structural-defects', statement: 'In hereditary spherocytosis, red cells become spherical and fragile.', answer: true, explanation: 'Page 32.' }),
  // ─── S2 Osteogenesis imperfecta ────────────────────────────────────
  mcq('lq6-2-1', 'osteogenesis-imperfecta', 'How many chains form a collagen molecule?', 'Three, in a triple helix', ['Two, in a double helix in healthy people', 'Four, in a bundle', 'One, in a coil'], { explanation: 'Wound tightly.' }),
  mcq('lq6-2-2', 'osteogenesis-imperfecta', 'Which amino acid is every third residue?', 'Glycine', ['Proline', 'Alanine', 'Lysine'], { explanation: 'Only glycine fits the centre.' }),
  mcq('lq6-2-3', 'osteogenesis-imperfecta', 'What mutation is common in OI?', 'A glycine replaced by a larger residue', ['A proline replaced by glycine in the cell', 'A lysine deleted', 'A stop codon in the middle'], { explanation: 'COL1A1.' }),
  mcq('lq6-2-4', 'osteogenesis-imperfecta', 'Why is OI autosomal dominant?', 'One faulty chain spoils the whole triple-helix molecule', ['Both chains must be faulty', 'The gene is on the X chromosome in most cells in the liver', 'The gene is mitochondrial'], { explanation: 'Three chains per molecule.' }),
  mcq('lq6-2-5', 'osteogenesis-imperfecta', 'Why may the whites of the eyes look blue?', 'The sclerae are thin so dark tissue shows through', ['The sclerae are full of blood under normal conditions', 'The retina is damaged', 'Melanin is excessive'], { explanation: 'Page 33.' }),
  mcq('lq6-2-6', 'osteogenesis-imperfecta', 'What is OI also called?', 'Brittle bone disease', ['Soft bone disease', 'Bone marrow disease', 'Bone cancer'], { explanation: 'Frequent fractures.' }),
  tf({ id: 'lq6-2-7', conceptId: 'osteogenesis-imperfecta', statement: 'OI has an incidence of about 1 in 20,000.', answer: true, explanation: 'Page 33.' }),
  tf({ id: 'lq6-2-8', conceptId: 'osteogenesis-imperfecta', statement: 'OI is autosomal recessive.', answer: false, explanation: 'Autosomal dominant.' }),
  // ─── S3 Zellweger syndrome ─────────────────────────────────────────
  mcq('lq6-3-1', 'structural-defects', 'What do peroxisomes break down?', 'Very-long-chain fatty acids', ['Glucose', 'Amino acids in the liver in most tissues', 'Nucleotides'], { explanation: 'Too long for mitochondria.' }),
  mcq('lq6-3-2', 'structural-defects', 'Where do peroxisomes form?', 'By budding from the endoplasmic reticulum', ['From the nucleus', 'From the mitochondria as part of the pathway', 'From the Golgi only'], { explanation: 'Page 34.' }),
  mcq('lq6-3-3', 'structural-defects', 'What accumulates in Zellweger syndrome?', 'Very-long-chain fatty acids', ['Cholesterol at the same time', 'Glycogen', 'Ammonia'], { explanation: 'No peroxisomes.' }),
  mcq('lq6-3-4', 'structural-defects', 'What is Zellweger also called?', 'Cerebro-hepato-renal syndrome', ['Cystic fibrosis', 'Kinky hair disease', 'Brittle bone disease in most tissues'], { explanation: 'Brain, liver, kidney.' }),
  mcq('lq6-3-5', 'structural-defects', 'What is the usual outlook?', 'Death in the first year of life', ['Normal life span', 'Death in adulthood during the first step', 'Full recovery'], { explanation: 'Profound weakness.' }),
  tf({ id: 'lq6-3-6', conceptId: 'structural-defects', statement: 'Zellweger syndrome is autosomal recessive.', answer: true, explanation: 'Page 34.' }),
  // ─── S4 Extracellular homeostasis ──────────────────────────────────
  mcq('lq6-4-1', 'homeostasis-defects', 'Deficiency of which complement protein leaves people prone to bacterial infection?', 'C3', ['Factor VIII', 'α1-antitrypsin', 'Albumin'], { explanation: 'Page 35.' }),
  mcq('lq6-4-2', 'homeostasis-defects', 'Which deficiency causes haemophilia A?', 'Factor VIII', ['Factor IX in healthy people', 'Factor XI', 'C3'], { explanation: 'Haemostasis.' }),
  mcq('lq6-4-3', 'homeostasis-defects', 'What does α1-antitrypsin do?', 'Blocks enzymes released by white blood cells', ['Carries oxygen', 'Clots blood', 'Makes surfactant in the cell in the fed state'], { explanation: 'A protease inhibitor.' }),
  mcq('lq6-4-4', 'homeostasis-defects', 'What results from α1-antitrypsin deficiency?', 'Emphysema at an early age, especially in smokers', ['Haemophilia', 'Immune deficiency in most cells in the liver in most tissues', 'Brittle bones'], { explanation: 'Elastic lung tissue is digested.' }),
  tf({ id: 'lq6-4-5', conceptId: 'homeostasis-defects', statement: 'Extracellular homeostasis proteins work outside cells.', answer: true, explanation: 'Slide text.' }),
  // ─── S5 Haemophilia A ──────────────────────────────────────────────
  mcq('lq6-5-1', 'haemophilia-a', 'What does factor VIII do?', 'Greatly speeds the activation of factor X', ['Cuts fibrinogen under normal conditions as part of the pathway', 'Dissolves clots', 'Binds calcium'], { explanation: 'Page 36.' }),
  mcq('lq6-5-2', 'haemophilia-a', 'What happens without factor VIII?', 'Fibrin forms too slowly and the clot is weak', ['Fibrin forms too fast', 'Platelets are missing', 'Vessels do not constrict in the fed state at the same time'], { explanation: 'Bleeding continues.' }),
  mcq('lq6-5-3', 'haemophilia-a', 'Where do patients bleed spontaneously?', 'Into joints and muscles', ['Into the skin only', 'Into the gut only', 'Into the lungs only in the liver'], { explanation: 'Deep tissues.' }),
  mcq('lq6-5-4', 'haemophilia-a', 'What is the incidence?', 'About 1 in 5,000', ['About 1 in 50', 'About 1 in 500,000', 'About 1 in 5 million'], { explanation: 'Page 36.' }),
  mcq('lq6-5-5', 'haemophilia-a', 'What is the treatment?', 'Replacing factor VIII', ['Giving vitamin K as part of the pathway', 'Giving warfarin', 'Giving aspirin'], { explanation: 'Slide text.' }),
  tf({ id: 'lq6-5-6', conceptId: 'haemophilia-a', statement: 'Haemophilia A is X-linked and mainly affects males.', answer: true, explanation: 'Slide text.' }),
  // ─── S6 Growth control, receptors and hormones ─────────────────────
  mcq('lq6-6-1', 'growth-control-defects', 'What does the Rb protein do?', 'Acts as a brake on cell division', ['Drives cell division at the same time', 'Makes DNA', 'Repairs proteins'], { explanation: 'A tumour suppressor.' }),
  mcq('lq6-6-2', 'growth-control-defects', 'What is caused by loss of Rb?', 'Retinoblastoma and osteosarcoma', ['Haemophilia', 'Cystic fibrosis in most tissues in the cell', 'Diabetes'], { explanation: 'Page 37.' }),
  mcq('lq6-6-3', 'growth-control-defects', 'What drives chronic myelogenous leukaemia?', 'The bcr-abl fusion gene', ['The CFTR gene during the first step', 'The Rb gene', 'The HEXA gene'], { explanation: 'Overactive protein.' }),
  mcq('lq6-6-4', 'receptor-hormone-defects', 'Which receptor is defective in retinitis pigmentosa?', 'Rhodopsin', ['The androgen receptor', 'The LDL receptor', 'The vitamin D receptor'], { explanation: 'Page 38.' }),
  mcq('lq6-6-5', 'receptor-hormone-defects', 'Which genes are on the X chromosome and cause colour blindness?', 'The red and green opsins', ['Rhodopsin and the blue opsin', 'HEXA and CFTR', 'Rb and bcr-abl'], { explanation: 'Slide text.' }),
  mcq('lq6-6-6', 'receptor-hormone-defects', 'What does a defective LDL receptor cause?', 'Familial hypercholesterolaemia and early heart disease', ['Rickets', 'Dwarfism', 'Colour blindness in healthy people under normal conditions'], { explanation: 'Cholesterol is not taken up.' }),
  mcq('lq6-6-7', 'receptor-hormone-defects', 'What does lack of growth hormone cause?', 'Dwarfism', ['Gigantism', 'Diabetes', 'Rickets'], { explanation: 'Slide text.' }),
  mcq('lq6-6-8', 'receptor-hormone-defects', 'What does a defective vitamin D receptor cause?', 'Rickets that does not respond to vitamin D', ['Rickets that responds to vitamin D in the cell', 'Scurvy', 'Osteoporosis'], { explanation: 'Resistance.' }),
  mcq('lq6-6-9', 'receptor-hormone-defects', 'What does a defective androgen receptor cause?', 'Testicular feminisation', ['Precocious puberty in most cells', 'Dwarfism', 'Colour blindness'], { explanation: 'The body cannot respond to testosterone.' }),
  tf({ id: 'lq6-6-10', conceptId: 'receptor-hormone-defects', statement: 'In testicular feminisation a genetically male person develops a female appearance.', answer: true, explanation: 'Slide text.' }),
  tf({ id: 'lq6-6-11', conceptId: 'growth-control-defects', statement: 'Loss of a tumour suppressor makes cells divide uncontrollably.', answer: true, explanation: 'Page 37.' }),
];
