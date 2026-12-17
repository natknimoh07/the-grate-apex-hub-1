// Physiology → Special Senses: more practice questions for lesson 10 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/special-senses/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions10: Q[] = [
  // ─── S1 Odours and the olfactory epithelium ────────────────────────
  mcq('lq10-1-1', 'olfactory-epithelium', 'What can be smelled?', 'Molecules small and light enough to vaporise', ['Any solid', 'Only water-soluble molecules in healthy adults', 'Only large molecules'], { explanation: 'Slide 26.' }),
  mcq('lq10-1-2', 'olfactory-epithelium', 'Where is the olfactory epithelium?', 'In the roof of the nasal cavity', ['In the pharynx', 'In the tongue', 'In the lungs during quiet breathing'], { explanation: 'About 4.8 cm².' }),
  mcq('lq10-1-3', 'olfactory-epithelium', 'What are olfactory receptor neurons?', 'True nerve cells directly exposed to the outside world', ['Specialised glia in the majority of normal healthy adults at rest', 'Muscle cells', 'Hair cells'], { explanation: 'Replaced by basal stem cells.' }),
  mcq('lq10-1-4', 'olfactory-epithelium', 'What must odour molecules do before reaching receptors?', 'Dissolve in the mucus', ['Cross the cribriform plate', 'Enter the blood', 'Bind albumin'], { explanation: 'Dry or blocked noses smell poorly.' }),
  mcq('lq10-1-5', 'olfactory-epithelium', 'What do basal cells do?', 'Generate new olfactory neurons', ['Detect odours', 'Make mucus during quiet breathing', 'Support the nerve'], { explanation: 'Slide text.' }),
  mcq('lq10-1-6', 'olfactory-epithelium', 'Which is one of the ten primary odours?', 'Minty', ['Salty', 'Sweet-sour', 'Bitter'], { explanation: 'Also fragrant, fruity, citrus and others.' }),
  // ─── S2 Olfactory transduction ─────────────────────────────────────
  mcq('lq10-2-1', 'olfactory-transduction', 'How many carbon atoms do typical odorants have?', 'About 3 to 20', ['About 30 to 40', 'About 1', 'About 100'], { explanation: 'Slide 29.' }),
  mcq('lq10-2-2', 'olfactory-transduction', 'What two solubilities do odorants need?', 'Both water and lipid solubility', ['Water only', 'Lipid only', 'Neither under normal resting conditions'], { explanation: 'To reach and interact with the receptor.' }),
  mcq('lq10-2-3', 'olfactory-transduction', 'How many receptor types does each olfactory neuron carry?', 'One', ['Several', 'All of them', 'None'], { explanation: 'Chosen from several hundred types.' }),
  mcq('lq10-2-4', 'olfactory-transduction', 'What does the olfactory G protein activate?', 'Adenylate cyclase', ['Phospholipase C', 'Guanylate cyclase', 'Phosphodiesterase'], { explanation: 'It makes cyclic AMP.' }),
  mcq('lq10-2-5', 'olfactory-transduction', 'What opens in response to cyclic AMP?', 'Channels letting sodium and calcium in', ['Potassium channels during quiet breathing', 'Chloride channels only', 'Water channels'], { explanation: 'Slide text.' }),
  mcq('lq10-2-6', 'olfactory-transduction', 'What does calcium then open?', 'Chloride channels, so chloride flows out and depolarisation grows', ['Potassium channels', 'Sodium channels in the majority of normal healthy adults at rest at rest', 'Water channels'], { explanation: 'A two-step amplification.' }),
  mcq('lq10-2-7', 'olfactory-transduction', 'How is a stronger odour signalled?', 'More receptors fire, and faster', ['Larger action potentials', 'Different nerves', 'Longer axons during quiet breathing'], { explanation: 'Slide 31.' }),
  // ─── S3 The olfactory pathway ──────────────────────────────────────
  mcq('lq10-3-1', 'olfactory-pathway', 'Which cranial nerve carries smell?', 'The olfactory nerve (I)', ['The optic nerve in adults', 'The facial nerve', 'The vagus'], { explanation: 'Axons of receptor neurons.' }),
  mcq('lq10-3-2', 'olfactory-pathway', 'Through what do the olfactory axons enter the skull?', 'The cribriform plate of the ethmoid bone', ['The foramen magnum', 'The optic canal under normal resting conditions', 'The jugular foramen'], { explanation: 'A fracture can cause loss of smell.' }),
  mcq('lq10-3-3', 'olfactory-pathway', 'Where do they end?', 'The olfactory bulb', ['The thalamus', 'The amygdala', 'The hippocampus at rest'], { explanation: 'On the underside of the frontal lobe.' }),
  mcq('lq10-3-4', 'olfactory-pathway', 'What are glomeruli?', 'Round clusters where receptor axons synapse with mitral cells', ['Hair cell bundles in the majority of normal healthy adults at rest', 'Taste buds', 'Nerve plexuses'], { explanation: 'Each collects one receptor type.' }),
  mcq('lq10-3-5', 'olfactory-pathway', 'What forms the olfactory tract?', 'Mitral cell axons', ['Receptor axons', 'Basal cell axons at rest', 'Supporting cells'], { explanation: 'It runs to the olfactory cortex.' }),
  mcq('lq10-3-6', 'olfactory-pathway', 'What is unique about the smell pathway?', 'It reaches the cortex without passing through the thalamus', ['It is entirely crossed', 'It uses the vagus nerve', 'It has no synapses in the majority of normal healthy adults at rest'], { explanation: 'Slide text.' }),
  mcq('lq10-3-7', 'olfactory-pathway', 'Why are smells tied to emotion and memory?', 'Connections to the limbic system, hypothalamus, hippocampus and amygdala', ['The nose stores memory in the majority of normal healthy adults at rest at rest', 'The cortex smells first', 'The tract is long'], { explanation: 'Slide text.' }),
];
