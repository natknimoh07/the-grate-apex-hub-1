// Biochemistry → Nucleic Acids: more practice questions for lesson 12 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/nucleic-acids/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions12: Q[] = [
  // ─── S1 What cancer is ─────────────────────────────────────────────
  mcq('lq12-1-1', 'cancer-basics', 'What is cancer?', 'Uncontrolled cell multiplication ignoring growth limits', ['Failure of cell division', 'Excess cell death', 'Overgrowth by controlled division during the first step'], { explanation: 'Slide 85.' }),
  mcq('lq12-1-2', 'cancer-basics', 'What usually happens to cancer cells’ specialisation?', 'They become less specialised', ['They become more specialised', 'They stay the same', 'They become neurons'], { explanation: 'De-differentiated.' }),
  mcq('lq12-1-3', 'cancer-basics', 'What are benign tumours?', 'Ones that stay in place and are usually curable by surgery', ['Ones that spread', 'Ones that invade', 'Ones that metastasise in healthy people under normal conditions'], { explanation: 'Often encapsulated.' }),
  mcq('lq12-1-4', 'cancer-basics', 'What is metastasis?', 'Spread of cancer to distant parts of the body', ['Growth in place', 'Cell death', 'Cell differentiation in the cell in the fed state'], { explanation: 'Malignant tumours.' }),
  mcq('lq12-1-5', 'cancer-basics', 'What is contact inhibition?', 'Cells stop dividing when they touch neighbours', ['Cells divide when touching in most cells in the liver', 'Cells die when touching', 'Cells fuse'], { explanation: 'Lost in cancer cells.' }),
  mcq('lq12-1-6', 'cancer-basics', 'What are carcinomas?', 'Cancers of epithelial tissue', ['Cancers of bone', 'Cancers of blood', 'Cancers of muscle under normal conditions'], { explanation: 'The most common.' }),
  mcq('lq12-1-7', 'cancer-basics', 'What are sarcomas?', 'Cancers of connective tissue such as bone and muscle', ['Cancers of epithelium', 'Cancers of white cells in the fed state at the same time', 'Cancers of nerves only'], { explanation: 'Mesoderm.' }),
  mcq('lq12-1-8', 'cancer-basics', 'What are lymphomas?', 'Cancers of white cells in lymph nodes', ['Cancers of bone marrow white cells in the liver', 'Cancers of epithelium', 'Cancers of muscle'], { explanation: 'Slide 87.' }),
  mcq('lq12-1-9', 'cancer-basics', 'What limits tumour growth beyond about 2 mm?', 'Lack of its own blood supply', ['Lack of oxygen in air as part of the pathway', 'Lack of nerves', 'Lack of lymph'], { explanation: 'Needs angiogenesis.' }),
  mcq('lq12-1-10', 'cancer-basics', 'Which factors stimulate angiogenesis?', 'VEGF and FGF', ['Insulin and glucagon', 'IL-2 and IL-4', 'ATP and GTP'], { explanation: 'Slide 98.' }),
  mcq('lq12-1-11', 'cancer-basics', 'About what fraction of escaping cells succeed in metastasis?', 'About 1 in a million', ['About 1 in 2', 'About 1 in 10', 'About 1 in 1000 at the same time'], { explanation: 'Slide 96.' }),
  tf({ id: 'lq12-1-12', conceptId: 'cancer-basics', statement: 'A tumour usually arises from a single transformed cell.', answer: true, explanation: 'Slide text.' }),
  // ─── S2 Causes and stages ──────────────────────────────────────────
  mcq('lq12-2-1', 'cancer-basics', 'What causes most cancers?', 'Somatic mutations accumulated over life', ['Inherited mutations only in most tissues', 'Infections only', 'Poor diet only'], { explanation: 'Why older people get more cancers.' }),
  mcq('lq12-2-2', 'cancer-basics', 'Which virus causes liver cancer?', 'Hepatitis B', ['HPV', 'Epstein–Barr', 'HTLV'], { explanation: 'Slide 91.' }),
  mcq('lq12-2-3', 'cancer-basics', 'Which virus causes cervical cancer?', 'Human papillomavirus', ['Hepatitis B', 'Epstein–Barr during the first step', 'HTLV'], { explanation: 'Slide 91.' }),
  mcq('lq12-2-4', 'cancer-basics', 'Which virus is linked to Burkitt’s lymphoma?', 'Epstein–Barr virus', ['HPV', 'Hepatitis B in healthy people', 'HIV'], { explanation: 'Slide 91.' }),
  mcq('lq12-2-5', 'cancer-basics', 'What is initiation?', 'A mutation making the cell capable of uncontrolled growth', ['Spread of the tumour', 'Growth of blood vessels in the cell in the fed state at the same time', 'Cell death'], { explanation: 'First stage.' }),
  mcq('lq12-2-6', 'cancer-basics', 'What is promotion?', 'Stimulation of the initiated cell to divide', ['DNA mutation in most cells in the liver in most tissues', 'Metastasis', 'Angiogenesis'], { explanation: 'Pushes the cell into S phase.' }),
  mcq('lq12-2-7', 'cancer-basics', 'What is progression?', 'Angiogenesis, invasion and metastasis', ['The first mutation under normal conditions', 'Cell division', 'Cell repair'], { explanation: 'Slide 93.' }),
  mcq('lq12-2-8', 'cancer-basics', 'What do promoters not do?', 'Cause cancer on their own', ['Stimulate growth', 'Block differentiation', 'Act on initiated cells in the fed state'], { explanation: 'Slide 109.' }),
  tf({ id: 'lq12-2-9', conceptId: 'cancer-basics', statement: 'Initiators are carcinogens that mutate DNA.', answer: true, explanation: 'Slide 109.' }),
  // ─── S3 Oncogenes and tumour suppressors ───────────────────────────
  mcq('lq12-3-1', 'oncogenes-suppressors', 'What is a proto-oncogene?', 'A normal gene promoting growth', ['A mutated gene in the liver in most tissues', 'A virus gene', 'A repair gene'], { explanation: 'Becomes an oncogene when overactive.' }),
  mcq('lq12-3-2', 'oncogenes-suppressors', 'How do oncogenes act genetically?', 'Dominantly', ['Recessively', 'X-linked only', 'Mitochondrially'], { explanation: 'One mutated copy is enough.' }),
  mcq('lq12-3-3', 'oncogenes-suppressors', 'Which is an example of an oncogene?', 'Myc', ['p53', 'Rb', 'APC'], { explanation: 'Slide text.' }),
  mcq('lq12-3-4', 'oncogenes-suppressors', 'How do tumour suppressor mutations act?', 'Recessively, both copies must be lost', ['Dominantly', 'On the X only', 'Mitochondrially as part of the pathway during the first step'], { explanation: 'One working copy suffices.' }),
  mcq('lq12-3-5', 'oncogenes-suppressors', 'Which are tumour suppressors?', 'APC, Rb and p53', ['Myc, Ras and Src', 'Hox and Pax', 'Lac and trp'], { explanation: 'Slide text.' }),
  mcq('lq12-3-6', 'oncogenes-suppressors', 'What is the car analogy for an oncogene?', 'An accelerator stuck down', ['Failed brakes at the same time', 'A flat tyre', 'A full tank'], { explanation: 'And tumour suppressor loss is failed brakes.' }),
  mcq('lq12-3-7', 'oncogenes-suppressors', 'What keeps p53 low normally?', 'Ubiquitin tagging and destruction', ['Methylation', 'Splicing', 'Glycosylation in most tissues in the cell'], { explanation: 'Slide 104.' }),
  mcq('lq12-3-8', 'oncogenes-suppressors', 'What stabilises p53 after DNA damage?', 'Phosphorylation', ['Ubiquitination during the first step', 'Methylation', 'Glycosylation'], { explanation: 'It accumulates.' }),
  mcq('lq12-3-9', 'oncogenes-suppressors', 'What does p53 do if damage is too great?', 'Triggers apoptosis', ['Starts replication', 'Silences itself', 'Makes more DNA'], { explanation: 'Slide 105.' }),
  tf({ id: 'lq12-3-10', conceptId: 'oncogenes-suppressors', statement: 'TP53 mutations are among the commonest in human cancers.', answer: true, explanation: 'Slide 105.' }),
  // ─── S4 Hallmarks, cell death and treatment ────────────────────────
  mcq('lq12-4-1', 'cancer-hallmarks-death', 'Which is a hallmark of cancer?', 'Resisting cell death', ['Accepting growth limits', 'Dying quickly', 'Stopping division'], { explanation: 'Slide 100.' }),
  mcq('lq12-4-2', 'cancer-hallmarks-death', 'How can cancer cells become immortal?', 'By reactivating telomerase', ['By losing telomeres', 'By losing p53 only', 'By dying'], { explanation: 'Replicative immortality.' }),
  mcq('lq12-4-3', 'cancer-hallmarks-death', 'What underlies the hallmarks?', 'Genome instability and inflammation', ['Excess oxygen', 'Excess vitamins in the cell in the fed state', 'Excess sugar'], { explanation: 'Slide 100.' }),
  mcq('lq12-4-4', 'cancer-hallmarks-death', 'What is apoptosis?', 'Programmed, orderly cell death', ['Uncontrolled bursting in most cells', 'Cell division', 'Cell repair'], { explanation: 'Carried out by caspases.' }),
  mcq('lq12-4-5', 'cancer-hallmarks-death', 'What happens to DNA in apoptosis?', 'It is cut into 180–200 bp pieces', ['It is replicated under normal conditions', 'It is methylated', 'It is untouched'], { explanation: 'Slide 111.' }),
  mcq('lq12-4-6', 'cancer-hallmarks-death', 'What is necrosis?', 'Uncontrolled death from injury with swelling and bursting', ['Orderly death in the fed state at the same time in healthy people', 'Cell division', 'Cell repair'], { explanation: 'Causes inflammation.' }),
  mcq('lq12-4-7', 'cancer-hallmarks-death', 'Which drug targets ER-positive breast cancer?', 'Tamoxifen', ['Herceptin', 'Gleevec', 'Methotrexate'], { explanation: 'Slide 115.' }),
  mcq('lq12-4-8', 'cancer-hallmarks-death', 'Which drug targets HER2?', 'Trastuzumab (Herceptin)', ['Tamoxifen', 'Imatinib', 'Cyclophosphamide in the liver'], { explanation: 'Slide 115.' }),
  mcq('lq12-4-9', 'cancer-hallmarks-death', 'Which drug targets BCR–ABL?', 'Imatinib (Gleevec)', ['Tamoxifen', 'Herceptin', 'Rifampicin as part of the pathway'], { explanation: 'Leukaemia.' }),
  mcq('lq12-4-10', 'cancer-hallmarks-death', 'What does CRISPR–Cas9 use to find its target?', 'A guide RNA', ['A protein antibody', 'A histone', 'A ribosome'], { explanation: 'Cuts DNA at a precise location.' }),
  tf({ id: 'lq12-4-11', conceptId: 'cancer-hallmarks-death', statement: 'Editing the germ line remains highly controversial.', answer: true, explanation: 'Slide 118.' }),
];
