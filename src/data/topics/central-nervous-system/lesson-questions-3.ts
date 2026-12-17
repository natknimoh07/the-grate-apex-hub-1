// Physiology → Central Nervous System: more practice questions for lesson 3 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/central-nervous-system/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions3: Q[] = [
  // ─── S1 Cutaneous, deep and visceral sensation ─────────────────────
  mcq('lq3-1-1', 'sensation-types', 'Which sensations come from the skin?', 'Cutaneous: touch, pressure, vibration, warmth, cold and pain', ['Deep: joint position', 'Visceral: bladder fullness in the majority of normal healthy adults at rest', 'Special: vision'], { explanation: 'Three groups of somatic sensation.' }),
  mcq('lq3-1-2', 'sensation-types', 'Which sensations come from muscles, tendons and joints?', 'Deep sensations', ['Cutaneous sensations', 'Visceral sensations', 'Special senses'], { explanation: 'Position, movement and deep pain.' }),
  mcq('lq3-1-3', 'sensation-types', 'Which sensation is visceral?', 'Fullness of the stomach or bladder', ['Touch on the finger', 'Position of the knee', 'Cold on the skin during quiet breathing'], { explanation: 'From internal organs.' }),
  mcq('lq3-1-4', 'sensation-types', 'Where do all these sensations enter the cord?', 'Through the dorsal roots and dorsal horn', ['Through the ventral roots in healthy adults', 'Through the lateral horn', 'Through the cranial nerves'], { explanation: 'Slide 30.' }),
  mcq('lq3-1-5', 'sensation-types', 'Which fibres conduct fastest and carry touch and pressure?', 'Large myelinated Aβ fibres', ['Small myelinated Aδ fibres', 'Unmyelinated C fibres', 'γ fibres'], { explanation: 'Thickest and most myelinated.' }),
  mcq('lq3-1-6', 'sensation-types', 'Which fibres carry slow pain?', 'Unmyelinated C fibres', ['Aβ fibres', 'Aδ fibres in most cases', 'Ia fibres'], { explanation: 'The slowest conduction.' }),
  mcq('lq3-1-7', 'sensation-types', 'Why does a stubbed toe give sharp pain, then aching?', 'Aδ fibres conduct faster than C fibres', ['C fibres conduct faster', 'Pain is felt twice by the cortex', 'Aβ fibres switch off during quiet breathing'], { explanation: 'Fast and slow pain.' }),
  // ─── S2 The dorsal column pathway ──────────────────────────────────
  mcq('lq3-2-1', 'dorsal-columns', 'Which sensations travel in the dorsal columns?', 'Fine touch, vibration and proprioception', ['Pain and temperature during quiet breathing', 'Itch and tickle', 'Crude touch only'], { explanation: 'Precise information.' }),
  mcq('lq3-2-2', 'dorsal-columns', 'Where do the first-order fibres ascend?', 'Dorsal columns on the same side as entry', ['The opposite side', 'The anterolateral cord during quiet breathing', 'The ventral horn'], { explanation: 'No crossing in the cord.' }),
  mcq('lq3-2-3', 'dorsal-columns', 'Where does the dorsal column pathway cross?', 'In the medulla', ['In the spinal cord', 'In the thalamus', 'In the cortex'], { explanation: 'The second neurons cross.' }),
  mcq('lq3-2-4', 'dorsal-columns', 'What is the tract after the crossing called?', 'The medial lemniscus', ['The lateral spinothalamic tract', 'The corticospinal tract', 'The ventral spinothalamic tract'], { explanation: 'It reaches the thalamus.' }),
  mcq('lq3-2-5', 'dorsal-columns', 'Where do third-order neurons project?', 'To the somatic sensory cortex', ['To the cerebellum', 'To the spinal cord', 'To the medulla in healthy adults'], { explanation: 'From the thalamus.' }),
  mcq('lq3-2-6', 'dorsal-columns', 'What does damage to the dorsal columns cause?', 'Sensory ataxia, worse in the dark', ['Loss of pain only in healthy adults', 'Paralysis', 'Spasticity'], { explanation: 'Loss of position sense.' }),
  mcq('lq3-2-7', 'dorsal-columns', 'Where does much proprioceptive information also go?', 'To the cerebellum', ['To the hypothalamus', 'To the amygdala', 'To the pituitary'], { explanation: 'For coordinating movement.' }),
  // ─── S3 The spinothalamic pathway ──────────────────────────────────
  mcq('lq3-3-1', 'spinothalamic', 'Which sensations travel in the spinothalamic pathway?', 'Pain, temperature, crude touch, itch and tickle', ['Fine touch and vibration', 'Proprioception in the majority of normal healthy adults at rest', 'Vision'], { explanation: 'Less precise information.' }),
  mcq('lq3-3-2', 'spinothalamic', 'Where do spinothalamic second neurons cross?', 'In the spinal cord, within a segment or two of entry', ['In the medulla', 'In the thalamus', 'In the pons in the majority of normal healthy adults at rest'], { explanation: 'Unlike the dorsal columns.' }),
  mcq('lq3-3-3', 'spinothalamic', 'Which tract carries pain and temperature?', 'The lateral spinothalamic tract', ['The ventral spinothalamic tract', 'The medial lemniscus', 'The dorsal columns'], { explanation: 'Slide 9.' }),
  mcq('lq3-3-4', 'spinothalamic', 'Which tract carries crude touch?', 'The ventral (anterior) spinothalamic tract', ['The lateral spinothalamic tract in most cases', 'The dorsal columns', 'The corticospinal tract'], { explanation: 'Slide 9.' }),
  mcq('lq3-3-5', 'spinothalamic', 'Why does touch survive damage to one pathway?', 'It travels in both systems', ['It is only in the dorsal columns', 'It is only in the spinothalamic tract', 'It travels through the cerebellum'], { explanation: 'Fine touch dorsal, crude touch spinothalamic.' }),
  mcq('lq3-3-6', 'spinothalamic', 'Where do spinothalamic fibres relay?', 'In the thalamus, then to the cortex', ['In the cerebellum', 'In the medulla during quiet breathing', 'In the pons'], { explanation: 'Slide text.' }),
  // ─── S4 Where the pathways cross ───────────────────────────────────
  mcq('lq3-4-1', 'spinothalamic', 'What does a right half-cord lesion do to fine touch?', 'Loses it on the right side below the lesion', ['Loses it on the left', 'Loses it on both sides', 'No loss in the majority of normal healthy adults at rest'], { explanation: 'Dorsal columns not yet crossed.' }),
  mcq('lq3-4-2', 'spinothalamic', 'What does a right half-cord lesion do to pain and temperature?', 'Loses them on the left side below the lesion', ['Loses them on the right during quiet breathing', 'No loss', 'Loses them on both sides'], { explanation: 'Spinothalamic fibres crossed soon after entry.' }),
  mcq('lq3-4-3', 'spinothalamic', 'What is this syndrome called?', 'Brown-Séquard syndrome', ['Horner’s syndrome', 'Guillain–Barré syndrome', 'Cauda equina syndrome'], { explanation: 'Slide 14.' }),
  mcq('lq3-4-4', 'spinothalamic', 'On which side is movement lost in Brown-Séquard?', 'The same side as the lesion', ['The opposite side', 'Both sides in healthy adults', 'Neither'], { explanation: 'Motor pathways crossed in the brainstem.' }),
  mcq('lq3-4-5', 'spinothalamic', 'Why can sensory loss help locate a cord lesion?', 'The two pathways cross at different levels', ['Both cross at the same level', 'They never cross', 'Both cross in the cortex during quiet breathing'], { explanation: 'Dorsal columns high, spinothalamic low.' }),
  // ─── S5 The somatic sensory cortex ─────────────────────────────────
  mcq('lq3-5-1', 'sensory-cortex', 'Where is the somatic sensory cortex?', 'The postcentral gyrus of the parietal lobe', ['The precentral gyrus during quiet breathing', 'The occipital lobe', 'The temporal lobe'], { explanation: 'Just behind the central sulcus.' }),
  mcq('lq3-5-2', 'sensory-cortex', 'Which side of the body does each cortex receive from?', 'The opposite side', ['The same side', 'Both sides equally', 'Only the face'], { explanation: 'Slide 3.' }),
  mcq('lq3-5-3', 'sensory-cortex', 'How is the body mapped on the cortex?', 'Upside down, with the feet at the top', ['Head at the top', 'In proportion to size in healthy adults', 'Randomly'], { explanation: 'The sensory homunculus.' }),
  mcq('lq3-5-4', 'sensory-cortex', 'What decides the size of a body part’s cortical area?', 'The number of its receptors', ['The size of the body part', 'Its weight', 'Its blood supply in most cases'], { explanation: 'Slide 5.' }),
  mcq('lq3-5-5', 'sensory-cortex', 'Which parts take up large cortical areas?', 'Lips, tongue and fingers', ['Back and trunk in most cases', 'Thigh', 'Shoulder'], { explanation: 'Fine discrimination.' }),
  mcq('lq3-5-6', 'sensory-cortex', 'What is astereognosis?', 'Inability to recognise objects by touch', ['Loss of pain', 'Loss of vision under normal resting conditions', 'Loss of hearing'], { explanation: 'Damage to the sensory cortex.' }),
  mcq('lq3-5-7', 'sensory-cortex', 'What is amorphosynthesis?', 'Loss of awareness of the opposite side of the body', ['Loss of fine touch only', 'Loss of balance', 'Loss of speech in the majority of normal healthy adults at rest'], { explanation: 'Damage to somatic association areas.' }),
  // ─── S6 Temperature ────────────────────────────────────────────────
  mcq('lq3-6-1', 'temperature', 'How many types of temperature receptor are there?', 'Two: cold and warm', ['One in healthy adults', 'Three', 'Four'], { explanation: 'Below and above skin temperature.' }),
  mcq('lq3-6-2', 'temperature', 'How is temperature judged?', 'By comparing cold and warm receptor activity', ['By cold receptors only', 'By pain receptors under normal resting conditions', 'By the cortex alone'], { explanation: 'The balance tells the brain.' }),
  mcq('lq3-6-3', 'temperature', 'Which tract carries temperature signals?', 'The lateral spinothalamic tract', ['The dorsal columns', 'The corticospinal tract', 'The medial lemniscus in most cases'], { explanation: 'Slide 15.' }),
  mcq('lq3-6-4', 'temperature', 'Above what temperature does pain replace heat sensation?', 'About 45 °C', ['About 25 °C', 'About 10 °C', 'About 60 °C'], { explanation: 'Tissue is damaged.' }),
  mcq('lq3-6-5', 'temperature', 'Over what range do temperature receptors adapt?', 'Above 20 °C and below 40 °C only', ['At all temperatures in most cases', 'Never', 'Only below 0 °C'], { explanation: 'Extremes are still felt.' }),
];
