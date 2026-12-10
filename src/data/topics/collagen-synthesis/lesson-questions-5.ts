// Biochemistry → Collagen Synthesis: 50 more practice questions for lesson 5 (owner, 2026-12-07), written
// from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/collagen-synthesis/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions5: Q[] = [
  // ─── S1 Scurvy ─────────────────────────────────────────────────────
  mcq('lq5-1-1', 'prolyl-hydroxylase', 'What causes scurvy?', 'Dietary lack of vitamin C', ['Dietary lack of vitamin A', 'Lack of vitamin K', 'Lack of copper'], { explanation: 'Ascorbic acid.' }),
  mcq('lq5-1-2', 'prolyl-hydroxylase', 'Why does vitamin C lack affect collagen?', 'Prolyl hydroxylase’s iron is not kept reduced', ['Lysyl oxidase loses its copper in the cell in the fed state', 'Procollagen peptidase is lost', 'Glycine is not made'], { explanation: 'Slide 61.' }),
  mcq('lq5-1-3', 'prolyl-hydroxylase', 'What is wrong with the collagen made in scurvy?', 'It is under-hydroxylated and melts at a lower temperature', ['It is over-glycosylated and too stiff in most cells in the liver', 'It has too many cross-links', 'It has no glycine'], { explanation: 'Unstable at body temperature.' }),
  mcq('lq5-1-4', 'prolyl-hydroxylase', 'Which are signs of scurvy?', 'Bleeding gums, easy bruising and poor wound healing', ['Joint hypermobility and stretchy skin under normal conditions', 'Brittle bones and blue sclerae', 'Kinky hair and seizures'], { explanation: 'Fragile vessels.' }),
  mcq('lq5-1-5', 'prolyl-hydroxylase', 'Who were classically affected by scurvy?', 'Sailors on long voyages without fresh fruit', ['Farmers in winter', 'Soldiers in deserts in the fed state at the same time', 'Miners underground'], { explanation: 'No vitamin C in their diet.' }),
  mcq('lq5-1-6', 'prolyl-hydroxylase', 'What is a laboratory clue to scurvy?', 'Low ascorbic acid in white blood cells', ['High ascorbic acid in white cells in the liver', 'Low iron in red cells', 'High copper in plasma'], { explanation: 'Slide 64.' }),
  mcq('lq5-1-7', 'prolyl-hydroxylase', 'What is the cure?', 'Giving vitamin C', ['Giving iron', 'Giving copper', 'Giving vitamin D'], { explanation: 'Restores hydroxylation.' }),
  mcq('lq5-1-8', 'prolyl-hydroxylase', 'What happens to bone in infants with scurvy?', 'Bone formation is disturbed and the limbs are tender', ['Bones become overgrown', 'Bones become fully normal as part of the pathway during the first step', 'Bones turn to cartilage'], { explanation: 'Painful limbs.' }),
  tf({ id: 'lq5-1-9', conceptId: 'prolyl-hydroxylase', statement: 'There is a completely reliable test for scurvy.', answer: false, explanation: 'No test is completely satisfactory.' }),
  tf({ id: 'lq5-1-10', conceptId: 'prolyl-hydroxylase', statement: 'Old scars may reopen in scurvy.', answer: true, explanation: 'Collagen in them is replaced by weak collagen.' }),
  // ─── S2 Ehlers-Danlos syndrome ─────────────────────────────────────
  mcq('lq5-2-1', 'ehlers-danlos', 'What is Ehlers-Danlos syndrome?', 'A group of inherited disorders of collagen synthesis', ['A dietary deficiency disease', 'A viral infection of skin', 'A cancer of connective tissue at the same time in healthy people'], { explanation: 'Slide 65.' }),
  mcq('lq5-2-2', 'ehlers-danlos', 'Which of these is a known cause?', 'Deficiency of procollagen peptidase', ['Deficiency of vitamin C in most tissues', 'Excess of lysyl oxidase', 'Lack of iron'], { explanation: 'Slide 65.' }),
  mcq('lq5-2-3', 'ehlers-danlos', 'Which other defects are known?', 'Defective type III collagen, defective lysine hydroxylation, lysyl oxidase deficiency', ['Defective type IV collagen only', 'Defective prolyl hydroxylase only during the first step in most cells in the liver in most tissues', 'Defective elastin only'], { explanation: 'Slide 65.' }),
  mcq('lq5-2-4', 'ehlers-danlos', 'What is the typical joint feature?', 'Hyperextensible joints', ['Stiff fused joints', 'Swollen painful joints only', 'Joints with no cartilage'], { explanation: 'Slide 66.' }),
  mcq('lq5-2-5', 'ehlers-danlos', 'What is the skin like?', 'Stretchy, bruises easily and tears readily', ['Thick and leathery', 'Thin and transparent only in healthy people', 'Hard and scaly'], { explanation: 'Slide 66.' }),
  mcq('lq5-2-6', 'ehlers-danlos', 'Which other feature is listed?', 'Short stature', ['Tall stature in the cell', 'Blindness', 'Deafness'], { explanation: 'Slide 66.' }),
  mcq('lq5-2-7', 'ehlers-danlos', 'What do gels of type VII skin collagen show?', 'Pro-α1 and pro-α2 chains as well as α1 and α2', ['Only α1 and α2 chains', 'Only pro-α chains and nothing else in most cells', 'No collagen chains'], { explanation: 'Slide 67.' }),
  mcq('lq5-2-8', 'ehlers-danlos', 'What do the pro-α chains show?', 'The propeptides have not been removed', ['The chains are over-hydroxylated under normal conditions', 'The chains are cross-linked', 'The chains are glycosylated'], { explanation: 'Peptidase lacking.' }),
  tf({ id: 'lq5-2-9', conceptId: 'ehlers-danlos', statement: 'All forms of Ehlers-Danlos syndrome have the same cause.', answer: false, explanation: 'Many different defects.' }),
  // ─── S3 Dermatosparaxis ────────────────────────────────────────────
  mcq('lq5-3-1', 'procollagen-processing', 'In which animals does dermatosparaxis occur?', 'Cattle', ['Fish', 'Birds', 'Guinea pigs'], { explanation: 'Slide 68.' }),
  mcq('lq5-3-2', 'procollagen-processing', 'How is it inherited?', 'Recessively', ['Dominantly', 'X-linked dominantly', 'Through the mitochondria'], { explanation: 'Slide 68.' }),
  mcq('lq5-3-3', 'procollagen-processing', 'What enzyme is missing?', 'A procollagen peptidase', ['Lysyl oxidase', 'Prolyl hydroxylase in the fed state', 'Collagenase'], { explanation: 'Amino-terminal propeptides retained.' }),
  mcq('lq5-3-4', 'procollagen-processing', 'What is the skin like?', 'Very fragile with disorganised collagen bundles', ['Very thick and tough', 'Very stretchy and elastic in the liver in most tissues', 'Very pale and thin only'], { explanation: 'Tears easily.' }),
  mcq('lq5-3-5', 'procollagen-processing', 'Which human disease does it resemble?', 'One form of Ehlers-Danlos syndrome', ['Scurvy', 'Osteogenesis imperfecta as part of the pathway', 'Lathyrism'], { explanation: 'Type VII.' }),
  tf({ id: 'lq5-3-6', conceptId: 'procollagen-processing', statement: 'Dermatosparaxis shows that removing the extensions is essential for normal fibres.', answer: true, explanation: 'Natural example.' }),
  // ─── S4 Lathyrism ──────────────────────────────────────────────────
  mcq('lq5-4-1', 'collagen-crosslinks', 'What causes lathyrism?', 'Eating seeds of certain peas such as the sweet pea', ['Eating too little vitamin C at the same time in healthy people', 'Eating too much copper', 'Eating raw eggs'], { explanation: 'Lathyrus species.' }),
  mcq('lq5-4-2', 'collagen-crosslinks', 'What is the toxin?', 'β-aminopropionitrile', ['Ascorbic acid', 'α,α′-bipyridyl in most tissues', 'Hydroxylysine'], { explanation: 'Slides 69–70.' }),
  mcq('lq5-4-3', 'collagen-crosslinks', 'What does the toxin inhibit?', 'Lysyl oxidase', ['Prolyl hydroxylase', 'Procollagen peptidase', 'Galactosyl transferase'], { explanation: 'Blocks aldehyde formation.' }),
  mcq('lq5-4-4', 'collagen-crosslinks', 'What is the result for collagen?', 'It is extremely fragile because cross-links cannot form', ['It cannot form a triple helix during the first step in most cells', 'It cannot be secreted', 'It cannot be made at all'], { explanation: 'Fibres still form but are weak.' }),
  mcq('lq5-4-5', 'collagen-crosslinks', 'Which problems occur in affected animals?', 'Weak vessels that may rupture and skeletal deformities', ['Excess clotting and thick skin in healthy people under normal conditions', 'Overgrown bone and tough skin', 'Bleeding gums only'], { explanation: 'Fragile connective tissue.' }),
  mcq('lq5-4-6', 'collagen-crosslinks', 'What does lathyrism show?', 'Cross-linking is essential for collagen’s strength', ['Hydroxylation is essential for secretion in the cell', 'Glycosylation is essential for fibres', 'Elastin is essential for strength'], { explanation: 'Slide 28.' }),
  tf({ id: 'lq5-4-7', conceptId: 'collagen-crosslinks', statement: 'In lathyrism collagen molecules can still line up into fibres.', answer: true, explanation: 'But the fibres are weak.' }),
  // ─── S5 Osteogenesis imperfecta ────────────────────────────────────
  mcq('lq5-5-1', 'osteogenesis-imperfecta', 'Which collagen is defective in osteogenesis imperfecta?', 'Type I', ['Type II', 'Type IV', 'Type VII'], { explanation: 'Main protein of bone.' }),
  mcq('lq5-5-2', 'osteogenesis-imperfecta', 'What are the main features?', 'Brittle bones, multiple fractures and deformities', ['Stretchy skin and loose joints in most cells in the liver', 'Bleeding gums and bruising', 'Kinky hair and seizures'], { explanation: 'Slide 71.' }),
  mcq('lq5-5-3', 'osteogenesis-imperfecta', 'What is often the change in the chain?', 'One glycine is replaced by another residue', ['One proline is deleted', 'One lysine is hydroxylated under normal conditions', 'The chain is doubled'], { explanation: 'Gly is needed at every third position.' }),
  mcq('lq5-5-4', 'osteogenesis-imperfecta', 'In the example, which residue replaces glycine 988?', 'Cysteine', ['Alanine', 'Serine', 'Proline'], { explanation: 'Slide 72.' }),
  mcq('lq5-5-5', 'osteogenesis-imperfecta', 'Why does the bulky residue disrupt the helix?', 'It cannot fit into the crowded centre', ['It binds iron too tightly in the fed state', 'It removes sugars', 'It blocks secretion'], { explanation: 'Only glycine fits.' }),
  mcq('lq5-5-6', 'osteogenesis-imperfecta', 'Why is the abnormal collagen over-modified?', 'The disturbed helix folds slowly, exposing chains longer to enzymes', ['The enzymes are overactive in all cells in the liver in most tissues', 'The sugars are not removed', 'The cells make too much vitamin C'], { explanation: 'Excess hydroxylation and glycosylation.' }),
  mcq('lq5-5-7', 'osteogenesis-imperfecta', 'Why is the mutant allele dominant?', 'Its chain is built into helices and spoils them', ['It makes too much collagen as part of the pathway', 'It blocks the normal gene', 'It is on the X chromosome'], { explanation: 'Dominant negative effect.' }),
  mcq('lq5-5-8', 'osteogenesis-imperfecta', 'What if the mutant allele made no chain at all?', 'Normal collagen would be made, just less of it', ['No collagen would be made', 'Only gelatin would be made', 'Fatal disease would be certain at the same time'], { explanation: 'Slide 73.' }),
  mcq('lq5-5-9', 'osteogenesis-imperfecta', 'How large is the genome in which one base change can cause this?', 'About 3 × 10⁹ base pairs', ['About 3 × 10⁶ base pairs', 'About 3 × 10³ base pairs', 'About 3 × 10¹² base pairs'], { explanation: 'Slide 73.' }),
  tf({ id: 'lq5-5-10', conceptId: 'osteogenesis-imperfecta', statement: 'Osteogenesis imperfecta can range from mild to fatal.', answer: true, explanation: 'Varies enormously.' }),
  tf({ id: 'lq5-5-11', conceptId: 'osteogenesis-imperfecta', statement: 'A mutant chain that is not made at all causes the worst form.', answer: false, explanation: 'A faulty chain built into helices is worse.' }),
];
