// Physiology → Special Senses: more practice questions for lesson 9 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/special-senses/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions9: Q[] = [
  // ─── S1 The chemical senses ────────────────────────────────────────
  mcq('lq9-1-1', 'chemical-senses', 'Which are the chemical senses?', 'Taste and smell', ['Touch and hearing', 'Vision and balance', 'Pain and temperature'], { explanation: 'They detect molecules.' }),
  mcq('lq9-1-2', 'chemical-senses', 'What does smell detect?', 'Chemicals carried in the air', ['Chemicals dissolved in liquid', 'Light', 'Pressure'], { explanation: 'Taste detects dissolved chemicals.' }),
  mcq('lq9-1-3', 'chemical-senses', 'Why does food seem tasteless with a blocked nose?', 'Much of flavour is actually smell', ['The tongue is blocked', 'Saliva is reduced in healthy adults', 'The taste nerve fails'], { explanation: 'Slide text.' }),
  mcq('lq9-1-4', 'chemical-senses', 'Why can a smell trigger memories?', 'Strong connections to brain areas for emotion and memory', ['Smells are stored in the nose', 'Smell is carried by the vagus', 'The cortex smells directly under normal resting conditions'], { explanation: 'Also hunger, thirst and sex.' }),
  // ─── S2 Five tastes ────────────────────────────────────────────────
  mcq('lq9-2-1', 'taste-modalities', 'How many basic tastes are there?', 'Five', ['Three', 'Four', 'Seven'], { explanation: 'Sweet, umami, salty, sour, bitter.' }),
  mcq('lq9-2-2', 'taste-modalities', 'What does umami signal?', 'Protein, from the amino acid glutamate', ['Sugar in the majority of normal healthy adults at rest', 'Acid', 'Poison'], { explanation: 'A savoury taste.' }),
  mcq('lq9-2-3', 'taste-modalities', 'What does sweet signal?', 'Energy-rich food', ['Protein', 'Spoiled food at rest', 'Poison'], { explanation: 'Produced by sugars.' }),
  mcq('lq9-2-4', 'taste-modalities', 'What does bitter warn of?', 'Possible poisons such as plant alkaloids', ['Energy', 'Protein', 'Salt in the majority of normal healthy adults at rest'], { explanation: 'E.g. quinine.' }),
  mcq('lq9-2-5', 'taste-modalities', 'What does sour warn of?', 'Unripe or spoiled food', ['Poison in healthy adults', 'Protein', 'Energy'], { explanation: 'Produced by acids.' }),
  mcq('lq9-2-6', 'taste-modalities', 'Which ion produces salty taste?', 'Sodium', ['Potassium', 'Hydrogen', 'Calcium'], { explanation: 'Slide text.' }),
  // ─── S3 Taste buds and papillae ────────────────────────────────────
  mcq('lq9-3-1', 'taste-buds', 'How many cells are in a taste bud?', 'About 50 to 100', ['About 5', 'About 5000', 'About 1 million'], { explanation: 'An onion-shaped cluster.' }),
  mcq('lq9-3-2', 'taste-buds', 'What is the taste pore?', 'The opening where microvilli meet dissolved chemicals', ['A nerve', 'A gland in the majority of normal healthy adults at rest', 'A muscle'], { explanation: 'At the top of the bud.' }),
  mcq('lq9-3-3', 'taste-buds', 'Which taste cells detect sweet, bitter and umami?', 'Type II cells', ['Type I cells', 'Type III cells', 'Type IV cells'], { explanation: 'They release ATP.' }),
  mcq('lq9-3-4', 'taste-buds', 'Which taste cells detect sour and form true synapses?', 'Type III cells', ['Type I cells', 'Type II cells', 'Type IV cells at rest'], { explanation: 'Slide text.' }),
  mcq('lq9-3-5', 'taste-buds', 'What are type IV (basal) cells?', 'Stem cells that make new taste cells', ['Support cells under normal resting conditions', 'Receptor cells', 'Nerve cells'], { explanation: 'Taste cells live about ten days.' }),
  mcq('lq9-3-6', 'taste-buds', 'Which papillae have no taste buds?', 'Filiform papillae', ['Fungiform papillae', 'Foliate papillae', 'Circumvallate papillae'], { explanation: 'They give the tongue its rough texture.' }),
  mcq('lq9-3-7', 'taste-buds', 'Where are circumvallate papillae?', 'At the back of the tongue', ['At the tip', 'At the sides in most cases', 'Under the tongue'], { explanation: 'Fungiform are on the front two-thirds.' }),
  mcq('lq9-3-8', 'taste-buds', 'Is there a tongue map of tastes?', 'No; all five tastes are sensed wherever there are taste buds', ['Yes, sweet at the tip', 'Yes, bitter at the front', 'Yes, sour at the back in the majority of normal healthy adults at rest'], { explanation: 'Slide 12.' }),
  // ─── S4 Transduction ───────────────────────────────────────────────
  mcq('lq9-4-1', 'taste-transduction', 'How does salty taste work?', 'Sodium enters through sodium channels', ['Via a G protein receptor in most cases', 'Via potassium channels', 'Via chloride channels'], { explanation: 'It depolarises the cell.' }),
  mcq('lq9-4-2', 'taste-transduction', 'How does sour taste work?', 'Hydrogen ions enter and block potassium channels', ['Via a G protein receptor', 'Via sodium channels under normal resting conditions', 'Via T2R receptors'], { explanation: 'Slide text.' }),
  mcq('lq9-4-3', 'taste-transduction', 'Which G protein is used by sweet, bitter and umami?', 'Gustducin', ['Transducin', 'Gs', 'Gi'], { explanation: 'Slide 16.' }),
  mcq('lq9-4-4', 'taste-transduction', 'Which receptor detects sweet?', 'T1R2 with T1R3', ['T1R1 with T1R3', 'T2R', 'TRPM5'], { explanation: 'Umami uses T1R1 with T1R3.' }),
  mcq('lq9-4-5', 'taste-transduction', 'Which receptors detect bitter?', 'The T2R family', ['T1R2', 'T1R3', 'TRPM5 in adults'], { explanation: 'Many kinds, to detect many poisons.' }),
  mcq('lq9-4-6', 'taste-transduction', 'What channel depolarises the cell in sweet, bitter and umami?', 'TRPM5', ['Voltage-gated sodium channel', 'CNG channel', 'ENaC'], { explanation: 'After calcium release inside the cell.' }),
  mcq('lq9-4-7', 'taste-transduction', 'What happens to the nerve when the stimulus is stronger?', 'More transmitter is released and it fires faster', ['It fires slower in the majority of normal healthy adults at rest', 'No change', 'It stops firing'], { explanation: 'Slide text.' }),
  // ─── S5 Central pathway ────────────────────────────────────────────
  mcq('lq9-5-1', 'taste-pathway', 'Which nerve carries taste from the front two-thirds of the tongue?', 'The facial nerve (VII)', ['The glossopharyngeal nerve', 'The vagus', 'The hypoglossal nerve'], { explanation: 'Slide text.' }),
  mcq('lq9-5-2', 'taste-pathway', 'Which nerve carries taste from the back third?', 'The glossopharyngeal nerve (IX)', ['The facial nerve', 'The vagus during quiet breathing', 'The trigeminal nerve'], { explanation: 'Slide text.' }),
  mcq('lq9-5-3', 'taste-pathway', 'Which nerve carries taste from the throat and epiglottis?', 'The vagus (X)', ['The facial nerve', 'The glossopharyngeal nerve', 'The accessory nerve'], { explanation: 'Slide text.' }),
  mcq('lq9-5-4', 'taste-pathway', 'Where do all taste fibres end in the brainstem?', 'The nucleus of the solitary tract', ['The nucleus ambiguus', 'The red nucleus', 'The inferior olive in healthy adults'], { explanation: 'Then thalamus and cortex.' }),
  mcq('lq9-5-5', 'taste-pathway', 'Where is the taste cortex?', 'The lower end of the postcentral gyrus and the insula', ['The occipital lobe in the majority of normal healthy adults at rest', 'The precentral gyrus', 'The cerebellum'], { explanation: 'Near the area for touch from the tongue.' }),
  mcq('lq9-5-6', 'taste-pathway', 'Why are some tastes rewarding or disgusting?', 'Taste connects to the limbic system', ['The tongue holds memories', 'The nerve is emotional in most cases', 'The thalamus controls appetite'], { explanation: 'Hypothalamus, amygdala and hippocampus.' }),
];
