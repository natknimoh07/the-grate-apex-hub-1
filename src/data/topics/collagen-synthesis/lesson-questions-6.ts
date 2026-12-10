// Biochemistry → Collagen Synthesis: 50 more practice questions for lesson 6 (owner, 2026-12-07), written
// from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/collagen-synthesis/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions6: Q[] = [
  // ─── S1 Where elastin is and what it does ──────────────────────────
  mcq('lq6-1-1', 'elastin-distribution', 'What does elastin give tissues?', 'The ability to stretch and spring back', ['Resistance to stretching in most tissues', 'Hardness', 'Transparency'], { explanation: 'Slide 74.' }),
  mcq('lq6-1-2', 'elastin-distribution', 'Which structure is elastin the main component of?', 'Elastic fibres', ['Basement membranes', 'Collagen fibrils', 'Cartilage matrix'], { explanation: 'They can stretch several times their length.' }),
  mcq('lq6-1-3', 'elastin-distribution', 'Where is elastin abundant?', 'Walls of large arteries, elastic ligaments and lungs', ['Tendon and loose connective tissue during the first step', 'Skin only', 'Bone matrix'], { explanation: 'Slide 75.' }),
  mcq('lq6-1-4', 'elastin-distribution', 'Which part of the aorta has particularly much elastin?', 'The arch near the heart', ['The abdominal part in healthy people', 'The femoral part', 'The small branches'], { explanation: 'Stretches with each beat.' }),
  mcq('lq6-1-5', 'elastin-distribution', 'Which tissues have relatively little elastin?', 'Skin, tendon and loose connective tissue', ['Aorta and lung', 'Ligament and artery', 'Aortic arch and vertebral ligament in the cell'], { explanation: 'Slide 75.' }),
  mcq('lq6-1-6', 'elastin-distribution', 'What shape is each elastin molecule between cross-links?', 'A flexible random coil', ['A rigid triple helix', 'A flat sheet', 'A straight rod'], { explanation: 'Slide 6.' }),
  mcq('lq6-1-7', 'elastin-distribution', 'What happens to the coils on stretching?', 'They are pulled straight and spring back on release', ['They break apart permanently under normal conditions', 'They form new cross-links', 'They dissolve'], { explanation: 'Recoil.' }),
  tf({ id: 'lq6-1-8', conceptId: 'elastin-distribution', statement: 'Elastin is found together with collagen in most connective tissues.', answer: true, explanation: 'Slide 74.' }),
  tf({ id: 'lq6-1-9', conceptId: 'elastin-distribution', statement: 'The cross-links ensure the network returns to its original shape.', answer: true, explanation: 'Slide 6.' }),
  // ─── S2 Composition: elastin vs collagen ───────────────────────────
  mcq('lq6-2-1', 'elastin-composition', 'What fraction of elastin is glycine?', 'About a third', ['About 1%', 'About 80% in the fed state', 'None'], { explanation: 'Like collagen.' }),
  mcq('lq6-2-2', 'elastin-composition', 'How does hydroxyproline in elastin compare with collagen?', 'Very little in elastin', ['Much more in elastin in the liver', 'Exactly the same', 'None in collagen'], { explanation: 'Slide 77.' }),
  mcq('lq6-2-3', 'elastin-composition', 'Which modified amino acid is absent from elastin?', 'Hydroxylysine', ['Hydroxyproline', 'Proline', 'Lysine'], { explanation: 'So no sugar attachments.' }),
  mcq('lq6-2-4', 'elastin-composition', 'Which amino acids are common in elastin?', 'Non-polar ones such as alanine, valine, leucine and isoleucine', ['Charged ones such as aspartate and glutamate as part of the pathway', 'Sulphur ones such as cysteine', 'Aromatic ones only'], { explanation: 'Water-avoiding side chains.' }),
  mcq('lq6-2-5', 'elastin-composition', 'Why do the non-polar residues make elastin recoil?', 'They push chains to collapse into disordered coils', ['They form a rigid helix at the same time in healthy people', 'They bind calcium', 'They carry sugars'], { explanation: 'The return to coil drives recoil.' }),
  mcq('lq6-2-6', 'elastin-composition', 'Does elastin form a triple helix?', 'No', ['Yes, like collagen', 'Yes, but left-handed only', 'Only in the aorta'], { explanation: 'It stays flexible.' }),
  mcq('lq6-2-7', 'elastin-composition', 'Why is mature elastin hard to study?', 'It is heavily cross-linked and highly insoluble', ['It is too small to see', 'It is destroyed in cells at once in most tissues in the cell', 'It is found only in rare tissues'], { explanation: 'Slide 77.' }),
  mcq('lq6-2-8', 'elastin-composition', 'How long does elastin last?', 'Often a lifetime', ['A few days', 'A few weeks during the first step', 'One year'], { explanation: 'Resistant to breakdown.' }),
  tf({ id: 'lq6-2-9', conceptId: 'elastin-composition', statement: 'Elastin is rich in proline.', answer: true, explanation: 'Like collagen.' }),
  tf({ id: 'lq6-2-10', conceptId: 'elastin-composition', statement: 'Elastin is glycosylated like collagen.', answer: false, explanation: 'It has no hydroxylysine.' }),
  // ─── S3 Cross-links in elastin ─────────────────────────────────────
  mcq('lq6-3-1', 'elastin-crosslinks', 'From which amino acid are elastin cross-links made?', 'Lysine', ['Cysteine', 'Glycine', 'Tyrosine'], { explanation: 'As in collagen.' }),
  mcq('lq6-3-2', 'elastin-crosslinks', 'Which repeat places lysines for cross-linking?', 'Lys-Ala-Ala-Lys', ['Gly-X-Y', 'Arg-Gly-Asp', 'Pro-Pro-Gly'], { explanation: 'Slide 78.' }),
  mcq('lq6-3-3', 'elastin-crosslinks', 'What do the alanine-rich stretches do?', 'Form helices that bring lysines on neighbouring chains together', ['Form sheets that bind calcium in the cell in the fed state at the same time', 'Form loops that bind iron', 'Form pores in the membrane'], { explanation: 'So they can be joined.' }),
  mcq('lq6-3-4', 'elastin-crosslinks', 'Which cross-link is unique to elastin?', 'Desmosine', ['Aldol cross-link', 'Lysinonorleucine', 'Disulphide bond'], { explanation: 'Four lysine side chains.' }),
  mcq('lq6-3-5', 'elastin-crosslinks', 'How many lysine side chains form desmosine?', 'Four', ['Two', 'Three', 'Six'], { explanation: 'A ring structure.' }),
  mcq('lq6-3-6', 'elastin-crosslinks', 'Which cross-link is shared with collagen?', 'The aldol cross-link', ['Desmosine', 'Isodesmosine only in most cells', 'Disulphide'], { explanation: 'Two lysine-derived aldehydes.' }),
  mcq('lq6-3-7', 'elastin-crosslinks', 'What is lysinonorleucine formed from?', 'An aldehyde joined to an unmodified lysine', ['Two aldehydes joined under normal conditions', 'Two cysteines', 'Two prolines'], { explanation: 'Schiff base then reduced.' }),
  mcq('lq6-3-8', 'elastin-crosslinks', 'Which residues are rich between cross-links?', 'Glycine, proline and valine', ['Cysteine, serine and aspartate', 'Lysine, arginine and histidine', 'Tryptophan and tyrosine'], { explanation: 'Slide 79.' }),
  tf({ id: 'lq6-3-9', conceptId: 'elastin-crosslinks', statement: 'Elastin cross-linking also uses lysyl oxidase.', answer: true, explanation: 'Same first step as collagen.' }),
  tf({ id: 'lq6-3-10', conceptId: 'elastin-crosslinks', statement: 'Desmosine can join up to four chains at one point.', answer: true, explanation: 'Multiple cross-links tie the network.' }),
  fill('lq6-3-11', 'elastin-crosslinks', 'The ring-shaped cross-link unique to elastin is called ____.', ['desmosine'], { explanation: 'Four lysine side chains.' }),
];
