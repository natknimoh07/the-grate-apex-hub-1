// Biochemistry → Blood Coagulation and Fibrinolysis: 50 more practice questions for lesson 2 (owner,
// 2026-12-07), written from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/blood-coagulation-and-fibrinolysis/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions2: Q[] = [
  // ─── S1 Platelets ──────────────────────────────────────────────────
  mcq('lq2-1-1', 'platelets', 'What are platelets?', 'Small cell fragments pinched off from megakaryocytes', ['Small white cells made in the thymus', 'Small red cells made in the spleen', 'Small protein crystals made in the liver'], { explanation: 'Slide 14.' }),
  mcq('lq2-1-2', 'platelets', 'Do platelets have a nucleus?', 'No, but they have mitochondria', ['Yes, a small nucleus', 'No, and no organelles at all at the same time', 'Yes, but no mitochondria'], { explanation: 'So they are metabolically active.' }),
  mcq('lq2-1-3', 'platelets', 'About how many platelets are there for each red cell?', 'One platelet for every twenty red cells', ['One platelet for every two red cells', 'One platelet for every two hundred red cells', 'Equal numbers'], { explanation: 'Slide 14.' }),
  mcq('lq2-1-4', 'platelets', 'Which store is in platelet dense granules?', 'ADP, ATP, calcium and serotonin', ['Fibrinogen and von Willebrand factor', 'Platelet factor 4 and β-thromboglobulin', 'Haemoglobin and iron'], { explanation: 'α-granules hold proteins.' }),
  mcq('lq2-1-5', 'platelets', 'What does ADP from dense granules do?', 'Attracts and activates more platelets', ['Constricts the vessel in most tissues', 'Dissolves the clot', 'Makes more fibrinogen'], { explanation: 'Positive feedback.' }),
  mcq('lq2-1-6', 'platelets', 'What does serotonin from platelets do?', 'Constricts blood vessels', ['Dilates blood vessels during the first step', 'Dissolves fibrin', 'Binds calcium'], { explanation: 'Slows bleeding.' }),
  mcq('lq2-1-7', 'platelets', 'Which α-granule protein helps heal the wound?', 'Platelet-derived growth factor', ['Platelet factor 4 in healthy people', 'ADP', 'Serotonin'], { explanation: 'Slide 14.' }),
  mcq('lq2-1-8', 'platelets', 'What helps platelets stick to collagen?', 'Von Willebrand factor', ['Fibrin', 'Factor XIII in the cell', 'Heparin'], { explanation: 'Made by endothelium.' }),
  mcq('lq2-1-9', 'platelets', 'What does the platelet membrane provide for the cascade?', 'A phospholipid surface on which factors assemble', ['A source of calcium-free water in most cells in the liver', 'A pump to move fibrinogen', 'A gate that blocks thrombin'], { explanation: 'Needed for tenase and prothrombinase.' }),
  tf({ id: 'lq2-1-10', conceptId: 'platelets', statement: 'Platelets change shape and release their granules when activated.', answer: true, explanation: 'Then stick to each other.' }),
  tf({ id: 'lq2-1-11', conceptId: 'platelets', statement: 'Platelets have a nucleus.', answer: false, explanation: 'They lack nuclei.' }),
  fill('lq2-1-12', 'platelets', 'Platelets descend from large bone marrow cells called ____.', ['megakaryocytes'], { explanation: 'Slide 14.' }),
  // ─── S2 Fibrinogen ─────────────────────────────────────────────────
  mcq('lq2-2-1', 'fibrinogen-structure', 'How many chains does fibrinogen have?', 'Six', ['Two', 'Three', 'Four'], { explanation: 'Two each of Aα, Bβ and γ.' }),
  mcq('lq2-2-2', 'fibrinogen-structure', 'Which chains make fibrinogen?', 'Aα, Bβ and γ, two of each', ['α, β and δ, two of each', 'Aα and Bβ only, three of each', 'γ and δ only, three of each'], { explanation: 'Slide 18.' }),
  mcq('lq2-2-3', 'fibrinogen-structure', 'What does fibrinogen look like in the electron microscope?', 'Three knobs joined by two rods', ['A single sphere under normal conditions', 'A coiled helix', 'A flat sheet'], { explanation: 'Slides 19.' }),
  mcq('lq2-2-4', 'fibrinogen-structure', 'What is the approximate mass of fibrinogen?', '340 kDa', ['34 kDa', '3.4 kDa', '3,400 kDa'], { explanation: 'About 460 Å long.' }),
  mcq('lq2-2-5', 'fibrinogen-structure', 'What does thrombin cut in fibrinogen?', 'Four Arg–Gly peptide bonds', ['Two Cys–Cys bonds', 'Six Lys–Glu bonds', 'Eight Ser–Thr bonds'], { explanation: 'Near the middle.' }),
  mcq('lq2-2-6', 'fibrinogen-structure', 'Why does intact fibrinogen stay dissolved?', 'It remains intact and does not clump', ['It is bound to albumin', 'It is hidden inside platelets in the liver', 'It is held in the liver'], { explanation: 'Until cut by thrombin.' }),
  tf({ id: 'lq2-2-7', conceptId: 'fibrinogen-structure', statement: 'Fibrinogen is a symmetrical molecule.', answer: true, explanation: 'Two halves joined in the middle.' }),
  tf({ id: 'lq2-2-8', conceptId: 'fibrinogen-structure', statement: 'Thrombin cuts fibrinogen at four Arg–Gly bonds.', answer: true, explanation: 'Slide 18.' }),
  fill('lq2-2-9', 'fibrinogen-structure', 'Fibrinogen is clotting factor number ____.', ['I', '1', 'one'], { explanation: 'Factor I.' }),
  // ─── S3 Fibrinopeptides and the fibrin monomer ─────────────────────
  mcq('lq2-3-1', 'fibrinopeptides', 'What do thrombin’s cuts release?', 'Two A peptides and two B peptides', ['Two α-chains and two β-chains as part of the pathway', 'Four γ-chains', 'Six small amino acids'], { explanation: 'The fibrinopeptides.' }),
  mcq('lq2-3-2', 'fibrinopeptides', 'How many residues are in each A peptide?', '18', ['8', '28', '48'], { explanation: 'B peptides have 20.' }),
  mcq('lq2-3-3', 'fibrinopeptides', 'What remains after the peptides are released?', 'The fibrin monomer', ['The fibrinogen dimer', 'The prothrombin fragment', 'The thrombin precursor'], { explanation: '(αβγ)₂.' }),
  mcq('lq2-3-4', 'fibrinopeptides', 'What share of fibrinogen’s residues does the fibrin monomer keep?', '97%', ['47%', '67%', '7%'], { explanation: 'Slide 24.' }),
  mcq('lq2-3-5', 'fibrinopeptides', 'Why do fibrinopeptides keep fibrinogen apart?', 'They carry large negative charges that repel each other', ['They carry large positive charges that repel each other', 'They bind calcium that blocks sticking', 'They form disulphide bonds that lock fibrinogen'], { explanation: 'Rich in Asp and Glu.' }),
  mcq('lq2-3-6', 'fibrinopeptides', 'What unusual residue is in fibrinopeptide B?', 'Sulphated tyrosine', ['Phosphorylated serine', 'Methylated lysine', 'Hydroxylated proline'], { explanation: 'Tyrosine-O-sulphate.' }),
  mcq('lq2-3-7', 'fibrinopeptides', 'What happens once the fibrinopeptides are gone?', 'Monomers stick end to middle and form long strands', ['Monomers repel and dissolve', 'Monomers bind calcium and crystallise', 'Monomers join platelets and form granules at the same time'], { explanation: 'Binding sites are exposed.' }),
  mcq('lq2-3-8', 'fibrinopeptides', 'What forms when the strands branch and join?', 'A mesh of fibrin fibres that traps blood cells', ['A sheet of collagen that lines the vessel in most tissues', 'A shell of calcium that hardens the clot', 'A coat of albumin that seals the vessel'], { explanation: 'The clot.' }),
  tf({ id: 'lq2-3-9', conceptId: 'fibrinopeptides', statement: 'Fibrin monomers assemble spontaneously once the fibrinopeptides are removed.', answer: true, explanation: 'Slides 20, 22.' }),
  tf({ id: 'lq2-3-10', conceptId: 'fibrinopeptides', statement: 'Fibrinopeptides carry a net positive charge.', answer: false, explanation: 'Net negative.' }),
  // ─── S4 Cross-linking the clot ─────────────────────────────────────
  mcq('lq2-4-1', 'fibrin-cross-linking', 'Why is the first fibrin mesh soft?', 'It is held only by weak non-covalent forces', ['It is held by too many covalent bonds during the first step', 'It contains too much calcium', 'It lacks platelets'], { explanation: 'It breaks easily.' }),
  mcq('lq2-4-2', 'fibrin-cross-linking', 'What activates factor XIII?', 'Thrombin', ['Plasmin', 'Factor VIIa', 'Heparin'], { explanation: 'To XIIIa.' }),
  mcq('lq2-4-3', 'fibrin-cross-linking', 'What kind of enzyme is XIIIa?', 'A transglutaminase', ['A serine protease in healthy people', 'A kinase', 'A phosphatase'], { explanation: 'Slide 43.' }),
  mcq('lq2-4-4', 'fibrin-cross-linking', 'Which residues does XIIIa link?', 'A glutamine of one fibrin and a lysine of the next', ['A cysteine of one fibrin and a cysteine of the next', 'A serine of one fibrin and a threonine of the next', 'An arginine of one fibrin and a glycine of the next'], { explanation: 'Slide 44.' }),
  mcq('lq2-4-5', 'fibrin-cross-linking', 'What is released in the cross-linking reaction?', 'Ammonia', ['Water', 'Carbon dioxide', 'Phosphate'], { explanation: 'NH₄⁺.' }),
  mcq('lq2-4-6', 'fibrin-cross-linking', 'What happens in factor XIII deficiency?', 'Clots are too weak, so bleeding follows and wounds heal poorly', ['Clots are too strong, so vessels are blocked in the cell in the fed state', 'Clots never form at all', 'Clots dissolve at once'], { explanation: 'Delayed bleeding.' }),
  tf({ id: 'lq2-4-7', conceptId: 'fibrin-cross-linking', statement: 'Cross-links make the clot rigid.', answer: true, explanation: 'Covalent bonds.' }),
  tf({ id: 'lq2-4-8', conceptId: 'fibrin-cross-linking', statement: 'Factor XIII is called fibrin-stabilising factor.', answer: true, explanation: 'Slide 43.' }),
  fill('lq2-4-9', 'fibrin-cross-linking', 'Factor XIIIa links the side chains of glutamine and ____.', ['lysine'], { explanation: 'Slide 44.' }),
];
