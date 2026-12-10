// Biochemistry → Immunology: more practice questions for lesson 7 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/immunology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions7: Q[] = [
  // ─── S1 Making monoclonals ─────────────────────────────────────────
  mcq('lq7-1-1', 'mab-basics', 'What is a polyclonal antibody?', 'A mixture of antibodies from many B-cell clones', ['A single pure antibody from one clone during the first step', 'An antibody to one epitope', 'A hybrid antibody'], { explanation: 'Each recognises a different epitope.' }),
  mcq('lq7-1-2', 'mab-basics', 'What is a monoclonal antibody?', 'A pure antibody from one clone recognising one epitope', ['A mixture from many clones', 'An antibody to many epitopes in healthy people under normal conditions', 'A fragment of IgM'], { explanation: 'Slides 19–20.' }),
  mcq('lq7-1-3', 'mab-basics', 'What problem does the hybridoma solve?', 'B cells do not survive long in culture', ['B cells make no antibody', 'Myeloma cells make no antibody in the cell', 'Antibodies are too large'], { explanation: 'Developed in 1975.' }),
  mcq('lq7-1-4', 'mab-basics', 'Where are B cells taken from in making a hybridoma?', 'The spleen of an immunised mouse', ['The thymus of a human', 'Bone marrow of a rabbit in most cells', 'Blood of a patient'], { explanation: 'After repeated immunisation.' }),
  mcq('lq7-1-5', 'mab-basics', 'What do B cells fuse with?', 'Myeloma cells', ['T cells', 'Macrophages under normal conditions', 'Red cells'], { explanation: 'Cancerous plasma cells that divide indefinitely.' }),
  mcq('lq7-1-6', 'mab-basics', 'What does a hybridoma combine?', 'The B cell’s specific antibody with the myeloma’s immortality', ['The T cell’s receptor with a B cell', 'The macrophage’s digestion with antibody in the fed state at the same time', 'Two antibodies'], { explanation: 'Slide text.' }),
  mcq('lq7-1-7', 'mab-basics', 'What does HAT stand for?', 'Hypoxanthine–aminopterin–thymidine', ['Haemoglobin–antibody–toxin in the liver', 'Human antibody transfer', 'Hybridoma antigen test'], { explanation: 'A selective medium.' }),
  mcq('lq7-1-8', 'mab-basics', 'What does aminopterin do?', 'Blocks the main pathway for making nucleotides', ['Kills B cells directly', 'Stimulates myeloma cells as part of the pathway', 'Makes antibody'], { explanation: 'Cells must use the salvage pathway.' }),
  mcq('lq7-1-9', 'mab-basics', 'Which enzyme do myeloma cells lack?', 'HGPRT', ['DNA ligase', 'Telomerase', 'Amylase'], { explanation: 'So unfused myeloma cells die in HAT.' }),
  mcq('lq7-1-10', 'mab-basics', 'Why do unfused B cells not survive in HAT?', 'They die naturally in culture', ['They lack HGPRT', 'They are killed by aminopterin only', 'They fuse with each other'], { explanation: 'They are not immortal.' }),
  order('lq7-1-11', 'mab-basics', 'Put the steps of making monoclonal antibodies in order.', ['Immunise a mouse', 'Fuse spleen B cells with myeloma cells', 'Select hybridomas in HAT medium', 'Screen and grow the right clone'], { explanation: 'Slides 19, 34–35.' }),
  // ─── S2 Kinds by origin ────────────────────────────────────────────
  mcq('lq7-2-1', 'mab-types', 'Why were the first mouse monoclonals a problem in patients?', 'They were recognised as foreign and destroyed', ['They could not bind antigen at the same time in healthy people', 'They were too small', 'They were not specific'], { explanation: 'They could also cause reactions.' }),
  mcq('lq7-2-2', 'mab-types', 'What suffix marks a murine antibody?', '-omab', ['-ximab', '-zumab', '-umab'], { explanation: 'Entirely mouse.' }),
  mcq('lq7-2-3', 'mab-types', 'What suffix marks a chimeric antibody?', '-ximab', ['-omab', '-zumab', '-umab'], { explanation: 'E.g. rituximab.' }),
  mcq('lq7-2-4', 'mab-types', 'What is a chimeric antibody?', 'Mouse variable regions with human constant regions', ['All mouse', 'Human except for the CDRs in most tissues in the cell', 'All human'], { explanation: 'The variable regions bind antigen.' }),
  mcq('lq7-2-5', 'mab-types', 'What suffix marks a humanised antibody?', '-zumab', ['-omab', '-ximab', '-umab'], { explanation: 'E.g. trastuzumab.' }),
  mcq('lq7-2-6', 'mab-types', 'What is a humanised antibody?', 'Human except for mouse CDRs', ['Mouse except for human CDRs', 'Mouse variable with human constant regions', 'Entirely mouse'], { explanation: 'Slide 24.' }),
  mcq('lq7-2-7', 'mab-types', 'What suffix marks a fully human antibody?', '-umab', ['-omab', '-ximab', '-zumab'], { explanation: 'E.g. adalimumab.' }),
  mcq('lq7-2-8', 'mab-types', 'How are fully human antibodies made?', 'Using genetically modified mice or other technologies', ['By immunising humans', 'By fusing human B cells with myeloma during the first step', 'By chemical synthesis'], { explanation: 'Slide text.' }),
  mcq('lq7-2-9', 'mab-types', 'What does making antibodies more human achieve?', 'Lower immunogenicity and longer half-life', ['Lower specificity in healthy people under normal conditions', 'Higher toxicity', 'Shorter half-life'], { explanation: 'While keeping specificity.' }),
  // ─── S3 Kinds by function ──────────────────────────────────────────
  mcq('lq7-3-1', 'mab-types', 'What is a naked monoclonal antibody?', 'One with no drug or radioisotope attached', ['One linked to a toxin', 'One linked to a radioisotope in the cell in the fed state', 'One made of two antibodies'], { explanation: 'The most common type in cancer.' }),
  mcq('lq7-3-2', 'mab-types', 'How does alemtuzumab act in CLL?', 'Marks cancer cells for destruction by the immune system', ['Blocks HER2', 'Delivers radiation', 'Joins T cells to B cells in most cells in the liver in most tissues'], { explanation: 'A naked antibody.' }),
  mcq('lq7-3-3', 'mab-types', 'What does trastuzumab (Herceptin) block?', 'The HER2 receptor', ['CD20 under normal conditions', 'CD30', 'CD19'], { explanation: 'Breast and stomach cancers.' }),
  mcq('lq7-3-4', 'mab-types', 'What is a conjugated antibody?', 'One carrying a drug or radioactive substance', ['One with no payload', 'One with two binding sites in the fed state at the same time', 'One made in mice'], { explanation: 'Delivers it to cancer cells while sparing normal ones.' }),
  mcq('lq7-3-5', 'mab-types', 'What does ibritumomab tiuxetan carry?', 'Radioactive yttrium-90 to CD20-bearing cells', ['A chemotherapy drug to CD30 cells in the liver', 'DM1 to HER2 cells', 'A T-cell binder'], { explanation: 'Radioimmunotherapy.' }),
  mcq('lq7-3-6', 'mab-types', 'What does brentuximab vedotin target?', 'CD30', ['CD20', 'HER2', 'CD19'], { explanation: 'An antibody–drug conjugate.' }),
  mcq('lq7-3-7', 'mab-types', 'What does ado-trastuzumab emtansine target?', 'HER2', ['CD30', 'CD20', 'CD3'], { explanation: 'It carries the drug DM1.' }),
  mcq('lq7-3-8', 'mab-types', 'What is a bispecific antibody?', 'One made from parts of two antibodies binding two targets', ['One with two identical sites as part of the pathway during the first step', 'One with a drug attached', 'One made only in mice'], { explanation: 'Slide 32.' }),
  mcq('lq7-3-9', 'mab-types', 'What does blinatumomab bind?', 'CD19 on leukaemia cells and CD3 on T cells', ['CD20 and CD30 at the same time in healthy people', 'HER2 and CD3', 'CD4 and CD8'], { explanation: 'It brings T cells to the cancer cells.' }),
  // ─── S4 Uses and limits ────────────────────────────────────────────
  mcq('lq7-4-1', 'mab-uses', 'Which is a use of monoclonal antibodies besides cancer?', 'Treating rheumatoid arthritis and psoriasis', ['Treating malaria', 'Treating anaemia', 'Treating fractures in most tissues in the cell'], { explanation: 'Also MS, lupus, Crohn’s and colitis.' }),
  mcq('lq7-4-2', 'mab-uses', 'Which is a diagnostic use?', 'Immunoassays that measure hormones and drugs', ['Making vaccines', 'Replacing clotting factors during the first step', 'Fusing cells'], { explanation: 'Also identifying tumour origin.' }),
  mcq('lq7-4-3', 'mab-uses', 'What is HAMA?', 'Human anti-mouse antibodies', ['Human anti-microbial antigen', 'Hybridoma antibody marker', 'Host antibody mutation'], { explanation: 'Patients may make them against mouse antibodies.' }),
  mcq('lq7-4-4', 'mab-uses', 'What can HAMA do?', 'Neutralise the drug, clear it and cause serum sickness', ['Make the drug stronger', 'Make the drug last longer in healthy people under normal conditions', 'Prevent all side effects'], { explanation: 'Humanised antibodies rarely cause it.' }),
  mcq('lq7-4-5', 'mab-uses', 'What is cytokine release syndrome?', 'A sudden cytokine release causing fever, low blood pressure and breathing difficulty', ['A lack of cytokines', 'An allergic skin rash in the cell in the fed state at the same time in healthy people', 'A type of tolerance'], { explanation: 'A side effect of some antibodies.' }),
  tf({ id: 'lq7-4-6', conceptId: 'mab-uses', statement: 'Monoclonal antibodies are also used to prevent transplant rejection.', answer: true, explanation: 'Slide 36.' }),
];
