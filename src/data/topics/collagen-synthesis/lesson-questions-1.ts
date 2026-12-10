// Biochemistry → Collagen Synthesis: 50 more practice questions for lesson 1 (owner, 2026-12-07), written
// from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/collagen-synthesis/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions1: Q[] = [
  // ─── S1 Proteins and structural proteins ───────────────────────────
  mcq('lq1-1-1', 'protein-functions', 'Which is a structural protein?', 'Keratin', ['Insulin', 'Haemoglobin', 'Actin'], { explanation: 'Hair, skin and nails.' }),
  mcq('lq1-1-2', 'protein-functions', 'Which protein carries oxygen in the blood?', 'Haemoglobin', ['Albumin', 'Keratin', 'Collagen under normal conditions'], { explanation: 'A transport protein.' }),
  mcq('lq1-1-3', 'protein-functions', 'Which protein carries many small molecules in the blood?', 'Albumin', ['Keratin', 'Insulin', 'Actin'], { explanation: 'Slide 2.' }),
  mcq('lq1-1-4', 'protein-functions', 'Which proteins produce movement?', 'Actin and myosin', ['Keratin and collagen', 'Insulin and glucagon', 'Albumin and globulin'], { explanation: 'In muscle.' }),
  mcq('lq1-1-5', 'protein-functions', 'How do structural proteins usually differ from enzymes?', 'They tend to be long and fibrous rather than compact and globular', ['They tend to be tiny and spherical', 'They tend to be soluble and mobile', 'They tend to be coloured and metallic in the fed state at the same time'], { explanation: 'Regular repeating structures.' }),
  mcq('lq1-1-6', 'protein-functions', 'Which is the most important structural protein in the body?', 'Collagen', ['Keratin', 'Elastin', 'Fibronectin'], { explanation: 'Slide 3.' }),
  tf({ id: 'lq1-1-7', conceptId: 'protein-functions', statement: 'Insulin is a protein hormone.', answer: true, explanation: 'A regulatory protein.' }),
  tf({ id: 'lq1-1-8', conceptId: 'protein-functions', statement: 'Keratin is found in fur, hooves, claws and scales.', answer: true, explanation: 'Slide 3.' }),
  // ─── S2 Cellular and extracellular structural proteins ─────────────
  mcq('lq1-2-1', 'structural-proteins', 'What is the cytoskeleton?', 'A network of protein filaments that shapes cells and lets them move', ['A shell of calcium around cells in the liver in most tissues in the cell', 'A membrane around the nucleus', 'A gel between cells'], { explanation: 'Slide 4.' }),
  mcq('lq1-2-2', 'structural-proteins', 'What do integrins do?', 'Connect a cell’s interior to its surroundings across the membrane', ['Make collagen inside the cell as part of the pathway during the first step', 'Pump ions out of the cell', 'Digest the matrix'], { explanation: 'Membrane-crossing proteins.' }),
  mcq('lq1-2-3', 'structural-proteins', 'What is the extracellular matrix?', 'Material filling the spaces between cells and holding tissues together', ['The inside of the nucleus at the same time in healthy people under normal conditions', 'The cell membrane', 'The cytoplasm'], { explanation: 'Slide 4.' }),
  mcq('lq1-2-4', 'structural-proteins', 'What does collagen provide?', 'Strength and resistance to stretching', ['Elasticity and recoil', 'Transport of oxygen', 'Catalysis of reactions in most tissues in the cell'], { explanation: 'Main fibrous protein.' }),
  mcq('lq1-2-5', 'structural-proteins', 'What does elastin provide?', 'Elasticity, so tissues stretch and spring back', ['Strength against stretching during the first step', 'Hardness of bone', 'Colour of skin'], { explanation: 'Slide 4.' }),
  tf({ id: 'lq1-2-6', conceptId: 'structural-proteins', statement: 'Collagen and elastin are the two main fibrous proteins of the matrix.', answer: true, explanation: 'Slide 4.' }),
  // ─── S3 Cells and the extracellular matrix ─────────────────────────
  mcq('lq1-3-1', 'matrix-adhesion', 'What is connective tissue?', 'Tissue that supports and binds the body’s organs', ['Tissue that lines the gut', 'Tissue that contracts', 'Tissue that conducts impulses in healthy people under normal conditions'], { explanation: 'Cells in a large matrix.' }),
  mcq('lq1-3-2', 'matrix-adhesion', 'Which cells make the matrix?', 'Fibroblasts', ['Macrophages', 'Mast cells', 'Neutrophils'], { explanation: 'Slide 5.' }),
  mcq('lq1-3-3', 'matrix-adhesion', 'What do mast cells release?', 'Histamine', ['Collagen', 'Elastin', 'Fibronectin'], { explanation: 'Slide 5.' }),
  mcq('lq1-3-4', 'matrix-adhesion', 'What is the ground substance made of?', 'Hyaluronan, proteoglycans and glycoproteins', ['Collagen and elastin only in the cell in the fed state', 'Calcium and phosphate', 'Water only'], { explanation: 'A gel that holds water.' }),
  mcq('lq1-3-5', 'matrix-adhesion', 'What does fibronectin do?', 'Helps cells attach to the matrix', ['Makes collagen', 'Digests collagen in most cells in the liver', 'Carries oxygen'], { explanation: 'Slide 7.' }),
  mcq('lq1-3-6', 'matrix-adhesion', 'What does fibronectin’s cell-binding region contain?', 'The RGD sequence (Arg–Gly–Asp)', ['The KDEL sequence', 'The TATA box', 'The Gly–X–Y repeat under normal conditions'], { explanation: 'Recognised by cell-surface receptors.' }),
  mcq('lq1-3-7', 'matrix-adhesion', 'What are the receptors for RGD?', 'Integrins', ['Cadherins', 'Selectins', 'Aquaporins'], { explanation: 'Two subunits, α and β.' }),
  mcq('lq1-3-8', 'matrix-adhesion', 'To what do integrins connect inside the cell?', 'Actin filaments of the cytoskeleton', ['Microtubules of the spindle in the fed state', 'Mitochondria', 'The nucleus'], { explanation: 'Via talin, α-actinin, vinculin.' }),
  tf({ id: 'lq1-3-9', conceptId: 'matrix-adhesion', statement: 'Integrins pass through the cell membrane.', answer: true, explanation: 'Slide 8.' }),
  tf({ id: 'lq1-3-10', conceptId: 'matrix-adhesion', statement: 'Fibronectin has a binding region for collagen.', answer: true, explanation: 'Slide 7.' }),
  fill('lq1-3-11', 'matrix-adhesion', 'The cell-binding sequence of fibronectin is abbreviated ____.', ['RGD'], { explanation: 'Arg–Gly–Asp.' }),
  // ─── S4 Cells of connective tissue ─────────────────────────────────
  mcq('lq1-4-1', 'connective-tissue-cells', 'Which is the most common cell of connective tissue?', 'The fibroblast', ['The macrophage', 'The mast cell', 'The osteocyte'], { explanation: 'The builder.' }),
  mcq('lq1-4-2', 'connective-tissue-cells', 'What do fibroblasts secrete?', 'Ground substance, collagen and elastin', ['Insulin and glucagon', 'Haemoglobin and albumin in the liver in most tissues', 'Histamine and heparin'], { explanation: 'Slide text.' }),
  mcq('lq1-4-3', 'connective-tissue-cells', 'Which specialised cells make cartilage?', 'Chondrocytes', ['Osteocytes as part of the pathway', 'Adipocytes', 'Myoblasts'], { explanation: 'Fibroblast relatives.' }),
  mcq('lq1-4-4', 'connective-tissue-cells', 'Which are the stem cells of connective tissue?', 'Mesenchymal cells', ['Fibroblasts at the same time', 'Macrophages', 'Mast cells'], { explanation: 'They replace lost cells.' }),
  mcq('lq1-4-5', 'connective-tissue-cells', 'What are myofibroblasts?', 'Fibroblasts with contractile α-smooth muscle actin', ['Muscle cells that make collagen in the heart', 'Fat cells that store lipid', 'Blood cells that clot'], { explanation: 'They pull wound edges together.' }),
  mcq('lq1-4-6', 'connective-tissue-cells', 'What happens if myofibroblasts are overactive?', 'Excess collagen, causing keloids and fibrotic diseases', ['Too little collagen, causing bruising during the first step', 'No collagen, causing bleeding', 'Excess elastin, causing stretch'], { explanation: 'Slide 18.' }),
  tf({ id: 'lq1-4-7', conceptId: 'connective-tissue-cells', statement: 'Scleroderma is a fibrotic disease.', answer: true, explanation: 'Slide text.' }),
  // ─── S5 The four phases of wound healing ───────────────────────────
  mcq('lq1-5-1', 'wound-healing', 'What is the first phase of wound healing?', 'Haemostasis', ['Inflammation', 'Proliferation', 'Remodelling'], { explanation: 'Within seconds.' }),
  mcq('lq1-5-2', 'wound-healing', 'Which factor do platelets release to call cells to the wound?', 'TGF-β', ['Insulin', 'Heparin', 'Histamine'], { explanation: 'A growth factor.' }),
  mcq('lq1-5-3', 'wound-healing', 'Which cells arrive first in inflammation?', 'Neutrophils', ['Macrophages', 'Fibroblasts', 'Platelets'], { explanation: 'To kill bacteria.' }),
  mcq('lq1-5-4', 'wound-healing', 'What do macrophages do?', 'Engulf debris and bacteria and release growth factors', ['Make collagen in healthy people under normal conditions', 'Form scar', 'Carry oxygen'], { explanation: 'Slide 11.' }),
  mcq('lq1-5-5', 'wound-healing', 'What is granulation tissue?', 'Red granular new tissue with new blood vessels', ['Pale scar tissue in the cell in the fed state at the same time', 'Fat tissue', 'Dead tissue'], { explanation: 'Proliferation.' }),
  mcq('lq1-5-6', 'wound-healing', 'What is angiogenesis?', 'Growth of new blood vessels', ['Growth of new nerves in most cells', 'Growth of new bone', 'Growth of new skin'], { explanation: 'Proliferation phase.' }),
  mcq('lq1-5-7', 'wound-healing', 'What happens in remodelling?', 'Collagen is reorganised and cross-linked as the scar matures', ['A clot forms', 'Neutrophils arrive under normal conditions as part of the pathway', 'Vessels constrict'], { explanation: 'Weeks to months.' }),
  mcq('lq1-5-8', 'wound-healing', 'How strong does a scar become?', 'Never quite as strong as the original skin', ['Stronger than the original skin in the fed state', 'Exactly as strong', 'Weaker than a blood clot'], { explanation: 'Slide text.' }),
  tf({ id: 'lq1-5-9', conceptId: 'wound-healing', statement: 'The phases of wound healing overlap.', answer: true, explanation: 'Slide 11.' }),
  order('lq1-5-10', 'wound-healing', 'Put the phases of wound healing in order.', ['Haemostasis', 'Inflammation', 'Proliferation', 'Remodelling'], { explanation: 'Slide 11.' }),
  // ─── S6 Types of scars ─────────────────────────────────────────────
  mcq('lq1-6-1', 'scar-types', 'What is a normal scar like?', 'Flat and pale with balanced collagen', ['Raised and red', 'Sunken and dark', 'Spreading and hard in the liver in most tissues'], { explanation: 'Slide 12.' }),
  mcq('lq1-6-2', 'scar-types', 'What is an atrophic scar?', 'A sunken scar from too little new tissue', ['A raised scar from too much collagen', 'A spreading scar from too much elastin', 'A normal flat scar'], { explanation: 'As in some acne scars.' }),
  mcq('lq1-6-3', 'scar-types', 'What is a hypertrophic scar?', 'A raised scar that stays within the wound edges', ['A raised scar that extends beyond the wound at the same time', 'A sunken scar', 'A pale flat scar'], { explanation: 'May flatten over time.' }),
  mcq('lq1-6-4', 'scar-types', 'What is a keloid?', 'A raised firm growth that extends beyond the original wound', ['A flat pale scar', 'A sunken scar', 'A scar that fades quickly in most tissues in the cell in the fed state'], { explanation: 'Does not regress.' }),
  mcq('lq1-6-5', 'scar-types', 'What causes hypertrophic scars and keloids?', 'Overactive myofibroblasts making excess collagen', ['Too few fibroblasts', 'Too little vitamin C during the first step in most cells', 'Too much elastin'], { explanation: 'Slide 18.' }),
  tf({ id: 'lq1-6-6', conceptId: 'scar-types', statement: 'A keloid stays within the boundaries of the original wound.', answer: false, explanation: 'It extends beyond it.' }),
  tf({ id: 'lq1-6-7', conceptId: 'scar-types', statement: 'Four types of scar are listed in the lecture.', answer: true, explanation: 'Slide 12.' }),
];
