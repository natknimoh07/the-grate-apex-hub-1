// Biochemistry → Immunology: more practice questions for lesson 5 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/immunology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions5: Q[] = [
  // ─── S1 Blood and haematopoiesis ───────────────────────────────────
  mcq('lq5-1-1', 'blood-haematopoiesis', 'About what fraction of blood volume is plasma?', 'About 55%', ['About 25%', 'About 45%', 'About 90%'], { explanation: 'The cells make up the rest.' }),
  mcq('lq5-1-2', 'blood-haematopoiesis', 'What is plasma mostly made of?', 'Water with dissolved proteins, salts and nutrients', ['Red cells in most tissues in the cell in the fed state', 'Platelets', 'Lipids'], { explanation: 'About 90% water.' }),
  mcq('lq5-1-3', 'blood-haematopoiesis', 'What do platelets do?', 'Help blood clot', ['Carry oxygen', 'Make antibodies', 'Engulf microbes'], { explanation: 'Red cells carry oxygen.' }),
  mcq('lq5-1-4', 'blood-haematopoiesis', 'What is haematopoiesis?', 'The making of blood cells from stem cells', ['The destruction of red cells', 'Blood clotting', 'The making of plasma proteins during the first step'], { explanation: 'Mostly in bone marrow.' }),
  mcq('lq5-1-5', 'blood-haematopoiesis', 'What controls haematopoiesis?', 'Cytokines and growth factors', ['Antibodies in healthy people under normal conditions', 'Complement', 'Platelets'], { explanation: 'They direct stem-cell fate.' }),
  mcq('lq5-1-6', 'blood-haematopoiesis', 'Which cells come from the myeloid lineage?', 'Granulocytes, monocytes and dendritic cells', ['T cells, B cells and NK cells in the cell in the fed state', 'Plasma cells only', 'Red cells only'], { explanation: 'Slide 10.' }),
  mcq('lq5-1-7', 'blood-haematopoiesis', 'Which cells come from the lymphoid lineage?', 'T cells, B cells and NK cells', ['Neutrophils in most cells in the liver', 'Monocytes', 'Eosinophils'], { explanation: 'The lymphocytes.' }),
  mcq('lq5-1-8', 'blood-haematopoiesis', 'Which cells belong to the adaptive system?', 'B and T lymphocytes', ['NK cells', 'Dendritic cells under normal conditions', 'Granulocytes'], { explanation: 'The rest are innate.' }),
  mcq('lq5-1-9', 'blood-haematopoiesis', 'Which cells are granulocytes?', 'Neutrophils, eosinophils and basophils', ['Monocytes and macrophages in the fed state', 'T cells and B cells', 'NK cells and NKT cells'], { explanation: 'Named for their granules.' }),
  tf({ id: 'lq5-1-10', conceptId: 'blood-haematopoiesis', statement: 'Monocytes become macrophages when they enter the tissues.', answer: true, explanation: 'Slide text.' }),
  // ─── S2 CD markers ─────────────────────────────────────────────────
  mcq('lq5-2-1', 'cd-markers', 'What does CD stand for?', 'Cluster of differentiation', ['Cell division', 'Complement domain in the liver', 'Cytokine detector'], { explanation: 'Introduced in 1982.' }),
  mcq('lq5-2-2', 'cd-markers', 'How is a CD molecule defined?', 'A surface molecule recognised by a group of monoclonal antibodies', ['A secreted cytokine', 'A nuclear protein', 'A lipid on the membrane as part of the pathway during the first step'], { explanation: 'More than 300 are known.' }),
  mcq('lq5-2-3', 'cd-markers', 'Which marker is found on all white blood cells?', 'CD45', ['CD3', 'CD19', 'CD14'], { explanation: 'The common leukocyte antigen.' }),
  mcq('lq5-2-4', 'cd-markers', 'Which marker is part of the T-cell receptor complex?', 'CD3', ['CD19', 'CD56', 'CD14'], { explanation: 'Found on all T cells.' }),
  mcq('lq5-2-5', 'cd-markers', 'Which marker identifies helper T cells?', 'CD4', ['CD8', 'CD19', 'CD16'], { explanation: 'CD8 marks cytotoxic T cells.' }),
  mcq('lq5-2-6', 'cd-markers', 'Which marker identifies cytotoxic T cells?', 'CD8', ['CD4', 'CD19', 'CD56'], { explanation: 'Slide text.' }),
  mcq('lq5-2-7', 'cd-markers', 'Which marker identifies B cells?', 'CD19', ['CD3', 'CD56', 'CD15'], { explanation: 'Slide text.' }),
  mcq('lq5-2-8', 'cd-markers', 'Which markers identify NK cells (without CD3)?', 'CD16 and CD56', ['CD3 and CD4', 'CD19 and CD14', 'CD8 and CD15'], { explanation: 'Slide text.' }),
  mcq('lq5-2-9', 'cd-markers', 'Which marker is found on monocytes and macrophages?', 'CD14', ['CD15', 'CD19', 'CD3'], { explanation: 'It also helps TLR4 detect LPS.' }),
  mcq('lq5-2-10', 'cd-markers', 'Which marker is found on granulocytes?', 'CD15', ['CD14', 'CD19', 'CD4'], { explanation: 'Slide text.' }),
  mcq('lq5-2-11', 'cd-markers', 'Why is counting CD4⁺ cells important?', 'It monitors HIV infection, which destroys them', ['It diagnoses allergy at the same time in healthy people', 'It measures anaemia', 'It tracks clotting'], { explanation: 'Done by flow cytometry.' }),
  // ─── S3 Macrophages and neutrophils ────────────────────────────────
  mcq('lq5-3-1', 'phagocytes', 'How long do monocytes circulate before entering tissues?', 'A short time (half-life about 8 hours)', ['Several months in most tissues in the cell', 'Several years', 'A few weeks'], { explanation: 'They then mature into macrophages.' }),
  mcq('lq5-3-2', 'phagocytes', 'How do macrophages differ from monocytes?', 'They are larger with more organelles and greater phagocytic power', ['They are smaller', 'They cannot engulf', 'They live in the blood only during the first step in most cells in the liver'], { explanation: '5–10 times larger.' }),
  mcq('lq5-3-3', 'phagocytes', 'Which is a main job of macrophages?', 'Presenting antigen to T cells', ['Making antibodies', 'Making red cells', 'Releasing histamine in healthy people'], { explanation: 'Linking innate and adaptive immunity.' }),
  mcq('lq5-3-4', 'phagocytes', 'What enzyme drives the respiratory burst?', 'NADPH oxidase', ['Lysozyme in the cell', 'Catalase', 'Perforin'], { explanation: 'Converts oxygen to superoxide.' }),
  mcq('lq5-3-5', 'phagocytes', 'Which products does the respiratory burst make?', 'Superoxide, hydrogen peroxide and hydroxyl radicals', ['Nitric oxide only in most cells in the liver in most tissues', 'Defensins', 'Perforin'], { explanation: 'Oxygen-dependent killing.' }),
  mcq('lq5-3-6', 'phagocytes', 'What forms when nitric oxide combines with superoxide?', 'Peroxynitrite', ['Hydrogen peroxide', 'Hypochlorous acid', 'Lysozyme'], { explanation: 'A powerful killer.' }),
  mcq('lq5-3-7', 'phagocytes', 'Which is oxygen-independent killing?', 'Lysozyme, defensins and digestive enzymes', ['NADPH oxidase under normal conditions as part of the pathway', 'Superoxide', 'Peroxynitrite'], { explanation: 'Slide 38.' }),
  mcq('lq5-3-8', 'phagocytes', 'What percentage of white cells are neutrophils?', '50–70%', ['1–3%', 'Less than 1%', '20–30%'], { explanation: 'The most numerous.' }),
  mcq('lq5-3-9', 'phagocytes', 'How long do neutrophils live?', 'A few days', ['Several months', 'Many years', 'A few hours only'], { explanation: 'Two to three days.' }),
  mcq('lq5-3-10', 'phagocytes', 'What does lactoferrin do?', 'Binds iron that bacteria need', ['Digests the cell wall', 'Makes holes in membranes', 'Releases histamine'], { explanation: 'A neutrophil granule protein.' }),
  mcq('lq5-3-11', 'phagocytes', 'What is pus mainly made of?', 'Dead neutrophils', ['Dead macrophages', 'Plasma cells', 'Platelets'], { explanation: 'Slide text.' }),
  tf({ id: 'lq5-3-12', conceptId: 'phagocytes', statement: 'Neutrophils have a stronger respiratory burst than macrophages.', answer: true, explanation: 'Slide 44.' }),
  // ─── S4 Other innate cells ─────────────────────────────────────────
  mcq('lq5-4-1', 'other-innate-cells', 'What percentage of white cells are eosinophils?', '1–3%', ['50–70%', '20–40%', 'More than 10%'], { explanation: 'A small proportion.' }),
  mcq('lq5-4-2', 'other-innate-cells', 'What do eosinophils attack?', 'Parasites such as worms that are too large to engulf', ['Viruses', 'Gram-positive bacteria in the liver in most tissues in the cell', 'Tumour cells only'], { explanation: 'They damage outer membranes.' }),
  mcq('lq5-4-3', 'other-innate-cells', 'What are eosinophils also involved in?', 'Allergic reactions', ['Blood clotting', 'Antibody production', 'Antigen presentation'], { explanation: 'Slide text.' }),
  mcq('lq5-4-4', 'other-innate-cells', 'What do basophil granules contain?', 'Histamine', ['Perforin', 'Lysozyme', 'Haemoglobin'], { explanation: 'They also make leukotrienes.' }),
  mcq('lq5-4-5', 'other-innate-cells', 'Where do mast cells live?', 'In tissues beneath skin and mucous membranes', ['In the blood', 'In the thymus', 'In the bone marrow only as part of the pathway'], { explanation: 'Basophils are in the blood.' }),
  mcq('lq5-4-6', 'other-innate-cells', 'What activates a mast cell in allergy?', 'An allergen binding IgE on its surface', ['Binding of complement at the same time', 'Binding of IgG', 'Viral RNA'], { explanation: 'It then releases histamine.' }),
  mcq('lq5-4-7', 'other-innate-cells', 'What do dendritic cells do?', 'Capture antigen and present it to T cells in lymph nodes', ['Make antibodies', 'Release histamine in most tissues in the cell in the fed state', 'Kill tumour cells'], { explanation: 'The key link between innate and adaptive immunity.' }),
  mcq('lq5-4-8', 'other-innate-cells', 'Why are dendritic cells the best activators of naive T cells?', 'They carry abundant MHC class II and co-stimulatory molecules', ['They make antibody', 'They are very numerous during the first step in most cells in the liver', 'They live for years'], { explanation: 'Slide text.' }),
  // ─── S5 NK and NKT cells ───────────────────────────────────────────
  mcq('lq5-5-1', 'nk-cells', 'What are NK cells?', 'Large granular lymphocytes without antigen-specific receptors', ['Small B cells', 'Granulocytes', 'Antigen-presenting cells in healthy people under normal conditions'], { explanation: 'Slide 50.' }),
  mcq('lq5-5-2', 'nk-cells', 'Do NK cells need the thymus to develop?', 'No', ['Yes', 'Only partly', 'Only in children'], { explanation: 'Nude mice still have NK cells.' }),
  mcq('lq5-5-3', 'nk-cells', 'What does CD16 bind?', 'The Fc part of IgG', ['MHC class I in the cell', 'Complement', 'IgE'], { explanation: 'It allows ADCC.' }),
  mcq('lq5-5-4', 'nk-cells', 'How do NK cells mainly kill?', 'Perforin and granzymes', ['Antibody release', 'Phagocytosis', 'Respiratory burst'], { explanation: 'Perforin makes holes and granzymes enter.' }),
  mcq('lq5-5-5', 'nk-cells', 'What do granzymes do?', 'Trigger the target cell to die', ['Make holes in membranes under normal conditions', 'Bind iron', 'Bind antibody'], { explanation: 'They enter through perforin pores.' }),
  mcq('lq5-5-6', 'nk-cells', 'What is ADCC?', 'Killing of antibody-coated cells through CD16', ['Killing by complement', 'Phagocytosis of microbes in the fed state at the same time', 'Antigen presentation'], { explanation: 'Antibody-dependent cell-mediated cytotoxicity.' }),
  mcq('lq5-5-7', 'nk-cells', 'What do KIRs recognise?', 'MHC class I molecules', ['MHC class II in the liver', 'Antibodies', 'Complement'], { explanation: 'They send an inhibitory signal.' }),
  mcq('lq5-5-8', 'nk-cells', 'What is the “missing self” principle?', 'A cell lacking MHC class I is killed by NK cells', ['A cell with MHC class I is killed as part of the pathway', 'A cell lacking antibody is killed', 'Cells lacking CD4 are killed'], { explanation: 'Viruses and tumours lower MHC class I.' }),
  mcq('lq5-5-9', 'nk-cells', 'What do NKT cells recognise?', 'Lipid antigens presented by CD1', ['Peptides on MHC class II at the same time', 'Free antigen', 'Complement'], { explanation: 'They have a T-cell receptor and NK markers.' }),
  tf({ id: 'lq5-5-10', conceptId: 'nk-cells', statement: 'NK cells act before antibodies and T cells are produced.', answer: true, explanation: 'An early defence against virus-infected and tumour cells.' }),
];
