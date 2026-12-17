// Physiology → Central Nervous System: more practice questions for lesson 5 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/central-nervous-system/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions5: Q[] = [
  // ─── S1 Grey and white matter ──────────────────────────────────────
  mcq('lq5-1-1', 'cord-structure', 'What does grey matter contain?', 'Nerve cell bodies, dendrites and synapses', ['Myelinated fibres', 'Only axons under normal resting conditions', 'Cerebrospinal fluid'], { explanation: 'It is where processing happens.' }),
  mcq('lq5-1-2', 'cord-structure', 'Why is white matter pale?', 'Its fibres are coated with fatty myelin', ['It contains no neurons', 'It has no blood', 'It contains collagen during quiet breathing'], { explanation: 'It carries signals from place to place.' }),
  mcq('lq5-1-3', 'cord-structure', 'How is grey matter arranged in the spinal cord?', 'A butterfly-shaped core surrounded by white matter', ['On the outside in the majority of normal healthy adults at rest', 'In scattered patches', 'Only in the ventral part'], { explanation: 'The reverse of the brain.' }),
  mcq('lq5-1-4', 'cord-structure', 'Where is grey matter mostly found in the brain?', 'On the outside, as the cortex', ['In the centre only', 'Around the ventricles only at rest', 'In the meninges'], { explanation: 'The cerebral cortex.' }),
  mcq('lq5-1-5', 'cord-structure', 'What protects the brain and cord?', 'Three meninges with cerebrospinal fluid between them', ['A single membrane', 'Two meninges', 'Bone only in the majority of normal healthy adults at rest'], { explanation: 'Slide 4.' }),
  mcq('lq5-1-6', 'cord-structure', 'What does the white matter of the cord contain?', 'Ascending and descending tracts', ['Cell bodies of motor neurons at rest', 'Synapses', 'Interneurons only'], { explanation: 'Slide 4.' }),
  // ─── S2 The cord and its connections ───────────────────────────────
  mcq('lq5-2-1', 'cord-structure', 'What are the two roles of the spinal cord?', 'A pathway to and from the brain, and a centre for reflexes', ['Memory and learning', 'Hormone secretion and storage under normal resting conditions', 'Breathing and digestion'], { explanation: 'Slide 4.' }),
  mcq('lq5-2-2', 'cord-structure', 'At what level does the adult cord end?', 'About the second lumbar vertebra', ['The first thoracic vertebra', 'The fifth lumbar vertebra', 'The coccyx during quiet breathing'], { explanation: 'Below that are only nerve roots.' }),
  mcq('lq5-2-3', 'cord-structure', 'Why is a lumbar puncture safe below this level?', 'Only nerve roots lie there, not the cord', ['The cord is thicker during quiet breathing', 'CSF is absent above', 'The meninges are absent'], { explanation: 'CSF can be sampled.' }),
  mcq('lq5-2-4', 'cord-structure', 'Where is the sensory neuron cell body?', 'In the dorsal root ganglion', ['In the ventral horn', 'In the dorsal horn in adults', 'In the brainstem'], { explanation: 'Just outside the cord.' }),
  mcq('lq5-2-5', 'cord-structure', 'Where is the motor neuron cell body?', 'In the ventral horn of the grey matter', ['In the dorsal root ganglion', 'In the dorsal horn', 'In the thalamus under normal resting conditions'], { explanation: 'Its fibre leaves by the ventral root.' }),
  // ─── S3 The spinal nerves ──────────────────────────────────────────
  mcq('lq5-3-1', 'cord-structure', 'How many pairs of spinal nerves are there?', '31', ['12', '24', '43'], { explanation: '8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal.' }),
  mcq('lq5-3-2', 'cord-structure', 'How many cervical nerves are there?', '8', ['7', '12', '5'], { explanation: 'But only 7 cervical vertebrae.' }),
  mcq('lq5-3-3', 'cord-structure', 'How many thoracic nerves are there?', '12', ['8 at rest', '5', '7'], { explanation: 'T1–T12.' }),
  mcq('lq5-3-4', 'cord-structure', 'How many lumbar and sacral nerves are there each?', '5', ['4', '6', '8'], { explanation: 'L1–L5 and S1–S5.' }),
  mcq('lq5-3-5', 'cord-structure', 'Where does C1 leave?', 'Between the skull and the first vertebra (atlas)', ['Below the first vertebra', 'Between C1 and C2 under normal resting conditions', 'Below the coccyx'], { explanation: 'Slide 5.' }),
  mcq('lq5-3-6', 'cord-structure', 'Where does C8 leave?', 'Between the 7th cervical and 1st thoracic vertebrae', ['Above C7', 'Above the skull', 'Below T1 in the majority of normal healthy adults at rest'], { explanation: 'Every nerve from there leaves below its vertebra.' }),
  mcq('lq5-3-7', 'cord-structure', 'What does each spinal nerve carry?', 'Both sensory and motor fibres', ['Sensory fibres only in most cases', 'Motor fibres only', 'Autonomic fibres only'], { explanation: 'It is formed by dorsal and ventral roots.' }),
  // ─── S4 Naming the tracts ──────────────────────────────────────────
  mcq('lq5-4-1', 'cord-tracts', 'What does the first part of a tract’s name show?', 'Its origin', ['Its destination', 'Its function', 'Its size'], { explanation: 'The second part is the destination.' }),
  mcq('lq5-4-2', 'cord-tracts', 'What kind of tract is the spinothalamic tract?', 'Ascending (sensory)', ['Descending (motor)', 'Association in adults', 'Commissural'], { explanation: 'Spinal cord to thalamus.' }),
  mcq('lq5-4-3', 'cord-tracts', 'Where does the corticospinal tract start and end?', 'Cerebral cortex to spinal cord', ['Spinal cord to cortex', 'Thalamus to cortex', 'Cord to thalamus in healthy adults'], { explanation: 'It is descending and motor.' }),
  mcq('lq5-4-4', 'cord-tracts', 'A tract called “spinocerebellar” runs from where to where?', 'Spinal cord to cerebellum', ['Cerebellum to spinal cord', 'Cortex to spinal cord', 'Cord to thalamus'], { explanation: 'It is ascending.' }),
  mcq('lq5-4-5', 'cord-tracts', 'Which tract name suggests a descending motor tract?', 'Vestibulospinal', ['Spinothalamic', 'Spinocerebellar', 'Spinoreticular'], { explanation: 'Begins with a brain part.' }),
  // ─── S5 The plexuses ───────────────────────────────────────────────
  mcq('lq5-5-1', 'plexuses', 'What is a plexus?', 'An interconnection of fibres forming new combinations', ['A single nerve in the majority of normal healthy adults at rest', 'A muscle group', 'A ganglion'], { explanation: 'Named nerves carry fibres from several segments.' }),
  mcq('lq5-5-2', 'plexuses', 'How many main plexuses are there?', 'Four', ['Two', 'Three', 'Six'], { explanation: 'Cervical, brachial, lumbar, sacral.' }),
  mcq('lq5-5-3', 'plexuses', 'Which nerve supplies the diaphragm?', 'The phrenic nerve, from the cervical plexus', ['The radial nerve', 'The femoral nerve under normal resting conditions', 'The vagus'], { explanation: 'High neck injury can stop breathing.' }),
  mcq('lq5-5-4', 'plexuses', 'Which plexus supplies the arm?', 'The brachial plexus', ['The cervical plexus', 'The lumbar plexus', 'The sacral plexus'], { explanation: 'Axillary, musculocutaneous, radial, median, ulnar.' }),
  mcq('lq5-5-5', 'plexuses', 'Which nerve supplies the extensors at the back of the arm?', 'The radial nerve', ['The median nerve', 'The ulnar nerve', 'The musculocutaneous nerve'], { explanation: 'Slide 10.' }),
  mcq('lq5-5-6', 'plexuses', 'Which nerve supplies the quadriceps?', 'The femoral nerve, from the lumbar plexus', ['The sciatic nerve', 'The obturator nerve', 'The tibial nerve under normal resting conditions'], { explanation: 'Slide 11.' }),
  mcq('lq5-5-7', 'plexuses', 'Which is the largest nerve in the body?', 'The sciatic nerve', ['The femoral nerve', 'The radial nerve', 'The phrenic nerve'], { explanation: 'From the sacral plexus.' }),
  mcq('lq5-5-8', 'plexuses', 'Into which nerves does the sciatic nerve divide?', 'Tibial and common peroneal nerves', ['Femoral and obturator nerves at rest', 'Radial and ulnar nerves', 'Median and axillary nerves'], { explanation: 'Slide 11.' }),
  // ─── S6 The laminae of the dorsal horn ─────────────────────────────
  mcq('lq5-6-1', 'dorsal-horn-laminae', 'How many laminae does the dorsal horn have?', 'Six', ['Three', 'Ten', 'Two'], { explanation: 'Numbered from the back.' }),
  mcq('lq5-6-2', 'dorsal-horn-laminae', 'Which laminae receive pain fibres?', 'Laminae I and II', ['Laminae III to VI', 'Lamina V only', 'Lamina VI only'], { explanation: 'Aδ and C fibres.' }),
  mcq('lq5-6-3', 'dorsal-horn-laminae', 'What is lamina II called?', 'The substantia gelatinosa', ['The nucleus proprius', 'The substantia nigra at rest', 'The clarke column'], { explanation: 'Small inhibitory interneurons.' }),
  mcq('lq5-6-4', 'dorsal-horn-laminae', 'Which fibres end in the deeper laminae III to VI?', 'Large Aβ touch fibres', ['C fibres', 'Aδ fibres', 'γ efferents in most cases'], { explanation: 'Ordinary touch.' }),
  mcq('lq5-6-5', 'dorsal-horn-laminae', 'Which neurons respond to both painful and harmless stimuli?', 'Wide dynamic range neurons', ['Nociceptive-specific neurons', 'Low-threshold neurons', 'Motor neurons'], { explanation: 'Especially in lamina V.' }),
  mcq('lq5-6-6', 'dorsal-horn-laminae', 'Why is the dorsal horn not a simple relay?', 'Interneurons, touch fibres and descending signals modify pain transmission', ['It is only a conduction pathway in the majority of normal healthy adults at rest', 'It contains no neurons', 'It does not receive input'], { explanation: 'Basis of gate control.' }),
];
