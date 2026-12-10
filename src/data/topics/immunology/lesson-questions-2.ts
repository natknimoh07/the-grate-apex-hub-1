// Biochemistry → Immunology: more practice questions for lesson 2 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/immunology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions2: Q[] = [
  // ─── S1 Acquiring immunity ─────────────────────────────────────────
  mcq('lq2-1-1', 'acquired-immunity', 'What is infection?', 'A microbe entering, multiplying and provoking an immune response', ['Signs and symptoms of illness in most tissues in the cell in the fed state', 'A toxin in the blood', 'An allergy'], { explanation: 'IN slide 26.' }),
  mcq('lq2-1-2', 'acquired-immunity', 'What is disease?', 'The clinical signs and symptoms caused by infection', ['Entry of a microbe during the first step in most cells', 'An immune response', 'A vaccine'], { explanation: 'Slide text.' }),
  mcq('lq2-1-3', 'acquired-immunity', 'What is active immunity?', 'The person’s own immune system makes antibodies and memory cells', ['Ready-made antibodies are given in healthy people under normal conditions', 'Antibodies cross the placenta', 'Antitoxin is injected'], { explanation: 'Slow but lasting.' }),
  mcq('lq2-1-4', 'acquired-immunity', 'How is active immunity acquired artificially?', 'By vaccination', ['By infection', 'By breast milk', 'By placental transfer'], { explanation: 'Naturally: infection.' }),
  mcq('lq2-1-5', 'acquired-immunity', 'What is passive immunity?', 'A person receives ready-made antibodies', ['The person makes antibodies', 'The person makes memory cells in the cell', 'The person is vaccinated'], { explanation: 'Immediate but short.' }),
  mcq('lq2-1-6', 'acquired-immunity', 'How long does passive immunity last?', 'Weeks to months', ['Years', 'A lifetime in most cells', 'Days only'], { explanation: 'No memory cells.' }),
  mcq('lq2-1-7', 'acquired-immunity', 'How is passive immunity acquired naturally?', 'Antibodies crossing the placenta or in breast milk', ['Infection', 'Vaccination', 'Injection of antitoxin under normal conditions as part of the pathway'], { explanation: 'Slide text.' }),
  mcq('lq2-1-8', 'acquired-immunity', 'Which is artificial passive immunity?', 'Tetanus antitoxin injection', ['MMR vaccine', 'Having measles in the fed state', 'Breast milk'], { explanation: 'Also snake bite antivenom.' }),
  tf({ id: 'lq2-1-9', conceptId: 'acquired-immunity', statement: 'Many infections never cause disease.', answer: true, explanation: 'The immune system controls them.' }),
  // ─── S2 Innate immunity ────────────────────────────────────────────
  mcq('lq2-2-1', 'innate-barriers', 'When does innate immunity act?', 'Within minutes to hours', ['After days to weeks', 'Only after vaccination in the liver', 'Only at birth'], { explanation: 'Rapid.' }),
  mcq('lq2-2-2', 'innate-barriers', 'Does innate immunity have memory?', 'No', ['Yes', 'Only in the skin', 'Only in blood'], { explanation: 'Same response each time.' }),
  mcq('lq2-2-3', 'innate-barriers', 'What does innate immunity recognise?', 'Broad classes of microbes through shared features (PAMPs)', ['Individual antigens exactly as part of the pathway during the first step', 'Only viruses', 'Only toxins'], { explanation: 'Slide 32.' }),
  mcq('lq2-2-4', 'innate-barriers', 'Which is an anatomical barrier?', 'The skin', ['Lysozyme', 'Defensins', 'Complement'], { explanation: 'Sheds its outer layer.' }),
  mcq('lq2-2-5', 'innate-barriers', 'What do cilia do in mucous membranes?', 'Sweep microbes away', ['Make mucus', 'Kill microbes', 'Digest microbes at the same time'], { explanation: 'Slide text.' }),
  mcq('lq2-2-6', 'innate-barriers', 'Which is a physiological barrier?', 'Stomach acidity and body temperature', ['Lysozyme in most tissues in the cell in the fed state', 'Cilia', 'Skin'], { explanation: 'Slide text.' }),
  mcq('lq2-2-7', 'innate-barriers', 'What does lysozyme do?', 'Breaks down bacterial walls', ['Makes antibodies', 'Coats microbes in lung during the first step', 'Kills viruses'], { explanation: 'In tears.' }),
  mcq('lq2-2-8', 'innate-barriers', 'What are defensins?', 'Antimicrobial peptides', ['Antibodies in healthy people', 'Cells', 'Hormones'], { explanation: 'Chemical barrier.' }),
  mcq('lq2-2-9', 'innate-barriers', 'What do lung surfactant proteins do?', 'Coat microbes for phagocytes', ['Kill microbes directly in the cell', 'Make mucus', 'Make antibodies'], { explanation: 'Slide text.' }),
  mcq('lq2-2-10', 'innate-barriers', 'Which innate cells show antigen to the adaptive system?', 'Dendritic cells', ['Neutrophils in most cells', 'NK cells', 'Mast cells'], { explanation: 'Slide text.' }),
  mcq('lq2-2-11', 'innate-barriers', 'What do NK cells do?', 'Kill infected cells', ['Make antibodies', 'Release histamine', 'Engulf bacteria only'], { explanation: 'Slide text.' }),
  mcq('lq2-2-12', 'innate-barriers', 'What does complement consist of?', 'More than thirty blood proteins made mainly in the liver', ['A group of white cells under normal conditions as part of the pathway', 'A type of antibody', 'A set of hormones'], { explanation: 'IN slide 53.' }),
  tf({ id: 'lq2-2-13', conceptId: 'innate-barriers', statement: 'The immune system is linked to the nervous and endocrine systems.', answer: true, explanation: 'NEI network.' }),
  // ─── S3 Adaptive immunity ──────────────────────────────────────────
  mcq('lq2-3-1', 'adaptive-immunity', 'How long does the first adaptive response take?', 'Days to weeks', ['Minutes in the fed state', 'Hours', 'Seconds'], { explanation: 'Slide 54.' }),
  mcq('lq2-3-2', 'adaptive-immunity', 'Which is a feature of adaptive immunity?', 'Memory', ['Lack of specificity', 'Fixed speed', 'No diversity'], { explanation: 'Faster the second time.' }),
  mcq('lq2-3-3', 'adaptive-immunity', 'How many different antigens can it recognise?', 'At least a billion', ['About a hundred', 'About a thousand in the liver', 'About a million'], { explanation: 'Diversity.' }),
  mcq('lq2-3-4', 'adaptive-immunity', 'Where do B cells mature?', 'Bone marrow', ['Thymus as part of the pathway', 'Spleen', 'Liver'], { explanation: 'Slide 57.' }),
  mcq('lq2-3-5', 'adaptive-immunity', 'Where do T cells mature?', 'Thymus', ['Bone marrow', 'Spleen', 'Liver'], { explanation: 'Helper or cytotoxic.' }),
  mcq('lq2-3-6', 'adaptive-immunity', 'What are naive lymphocytes?', 'Ones that have not yet met their antigen', ['Ones that have killed microbes at the same time', 'Ones that make antibody', 'Ones that are dead'], { explanation: 'Wait in lymphoid tissue.' }),
  mcq('lq2-3-7', 'adaptive-immunity', 'What is clonal expansion?', 'Rapid multiplication of a lymphocyte that met its antigen', ['Death of lymphocytes', 'Migration to the thymus in most tissues in the cell in the fed state', 'Loss of receptors'], { explanation: 'Gives effector and memory cells.' }),
  mcq('lq2-3-8', 'adaptive-immunity', 'What do plasma cells secrete?', 'Antibodies', ['Cytokines only', 'Histamine', 'Complement'], { explanation: 'Humoral immunity.' }),
  mcq('lq2-3-9', 'adaptive-immunity', 'What is opsonisation?', 'Coating microbes with antibody so phagocytes eat them', ['Killing microbes with complement during the first step', 'Making antibody', 'Activating T cells'], { explanation: 'Slide text.' }),
  mcq('lq2-3-10', 'adaptive-immunity', 'What do CD8⁺ T cells do?', 'Kill infected cells', ['Make antibody', 'Help B cells', 'Present antigen in healthy people'], { explanation: 'Cytotoxic.' }),
  mcq('lq2-3-11', 'adaptive-immunity', 'What do CD4⁺ T cells do?', 'Help and direct other immune cells', ['Kill infected cells in the cell in the fed state', 'Make antibody', 'Engulf bacteria'], { explanation: 'Helper cells.' }),
  mcq('lq2-3-12', 'adaptive-immunity', 'On what do T cells see antigen?', 'MHC molecules', ['Antibodies', 'Complement', 'Cytokines'], { explanation: 'Slide 62.' }),
  tf({ id: 'lq2-3-13', conceptId: 'adaptive-immunity', statement: 'Memory cells can persist for years.', answer: true, explanation: 'Slide text.' }),
];
