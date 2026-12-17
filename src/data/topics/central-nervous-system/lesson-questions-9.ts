// Physiology → Central Nervous System: more practice questions for lesson 9 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/central-nervous-system/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions9: Q[] = [
  // ─── S1 How the brain is built ─────────────────────────────────────
  mcq('lq9-1-1', 'brain-overview', 'What is the CNS made of?', 'The brain and spinal cord', ['The brain and cranial nerves', 'The cord and spinal nerves', 'All nerves'], { explanation: 'Bathed in CSF.' }),
  mcq('lq9-1-2', 'brain-overview', 'What do glial cells do?', 'Nourish, insulate and protect neurons', ['Carry signals only', 'Make CSF under normal resting conditions', 'Make hormones'], { explanation: 'They outnumber neurons.' }),
  mcq('lq9-1-3', 'brain-overview', 'What is the tentorium?', 'A meningeal fold separating the cerebellum and brainstem from the cerebrum', ['A bone of the skull', 'A ventricle', 'A cranial nerve in the majority of normal healthy adults at rest in most cases'], { explanation: 'Lesions are supra- or infratentorial.' }),
  mcq('lq9-1-4', 'brain-overview', 'What does an infratentorial lesion affect?', 'The cerebellum or brainstem', ['The frontal lobe in most cases', 'The parietal lobe', 'The temporal lobe'], { explanation: 'Below the tentorium.' }),
  mcq('lq9-1-5', 'brain-overview', 'Why does each hemisphere control the opposite body side?', 'Pathways cross as they leave the brain', ['Pathways never cross', 'Hemispheres are swapped in healthy adults', 'The skull rotates'], { explanation: 'Slide 4.' }),
  mcq('lq9-1-6', 'brain-overview', 'Where is CSF made?', 'In the ventricles', ['In the meninges', 'In the skull', 'In the spinal cord'], { explanation: 'It circulates around the CNS.' }),
  mcq('lq9-1-7', 'brain-overview', 'How many meninges cover the brain?', 'Three', ['One', 'Two', 'Five at rest'], { explanation: 'Thin protective sheets.' }),
  // ─── S2 The frontal lobe ───────────────────────────────────────────
  mcq('lq9-2-1', 'brain-lobes', 'What does the prefrontal cortex handle?', 'Complex thought, planning and emotional expression', ['Vision in the majority of normal healthy adults at rest', 'Hearing', 'Touch'], { explanation: 'Slide 7.' }),
  mcq('lq9-2-2', 'brain-lobes', 'What is in the posterior frontal lobe?', 'Motor areas, including speech', ['Visual cortex', 'Auditory cortex in healthy adults', 'Sensory cortex'], { explanation: 'Slide 7.' }),
  mcq('lq9-2-3', 'brain-lobes', 'What is perseveration?', 'Getting stuck repeating one idea or action', ['Loss of memory', 'Loss of speech', 'Loss of vision under normal resting conditions'], { explanation: 'A frontal lobe sign.' }),
  mcq('lq9-2-4', 'brain-lobes', 'What does Broca’s aphasia cause?', 'Difficulty producing words despite understanding', ['Fluent but meaningless speech during quiet breathing', 'Inability to understand speech', 'Inability to read'], { explanation: 'Damage to Broca’s area.' }),
  mcq('lq9-2-5', 'brain-lobes', 'What might frontal damage do to personality?', 'Cause emotional instability and inappropriate social behaviour', ['Make it unchanged', 'Increase planning ability in the majority of normal healthy adults at rest', 'Improve attention'], { explanation: 'Slide 8.' }),
  mcq('lq9-2-6', 'brain-lobes', 'What does damage to the frontal motor areas cause?', 'Paralysis on the opposite side', ['Paralysis on the same side', 'Blindness', 'Deafness during quiet breathing'], { explanation: 'Slide text.' }),
  // ─── S3 The temporal lobe ──────────────────────────────────────────
  mcq('lq9-3-1', 'brain-lobes', 'What are the temporal lobes concerned with?', 'Hearing, memory and language', ['Vision during quiet breathing', 'Touch', 'Movement'], { explanation: 'They distinguish sounds.' }),
  mcq('lq9-3-2', 'brain-lobes', 'What does the left temporal lobe mainly handle?', 'Verbal memory and language comprehension', ['Visual memory and music', 'Spatial awareness under normal resting conditions', 'Movement planning'], { explanation: 'Slide 9.' }),
  mcq('lq9-3-3', 'brain-lobes', 'What does the right temporal lobe mainly handle?', 'Visual memory, music and recognising objects and faces', ['Verbal memory', 'Language comprehension', 'Speech production in the majority of normal healthy adults at rest'], { explanation: 'Slide 9.' }),
  mcq('lq9-3-4', 'brain-lobes', 'Which limbic structures lie in the temporal lobes?', 'Hippocampus and amygdala', ['Thalamus and hypothalamus', 'Caudate and putamen', 'Pons and medulla'], { explanation: 'Emotion and memory.' }),
  mcq('lq9-3-5', 'brain-lobes', 'What is prosopagnosia?', 'Difficulty recognising faces', ['Difficulty speaking in adults', 'Difficulty reading', 'Difficulty hearing'], { explanation: 'A temporal lobe problem.' }),
  mcq('lq9-3-6', 'brain-lobes', 'What is Wernicke’s aphasia?', 'Fluent speech that makes little sense, with poor understanding', ['Non-fluent speech with good understanding', 'Loss of all speech in the majority of normal healthy adults at rest', 'Stuttering'], { explanation: 'Slide 8.' }),
  mcq('lq9-3-7', 'brain-lobes', 'What can abnormal temporal lobe activity cause?', 'Déjà vu', ['Blindness', 'Paralysis', 'Loss of touch'], { explanation: 'Seen in some epilepsy.' }),
  // ─── S4 The parietal lobe ──────────────────────────────────────────
  mcq('lq9-4-1', 'brain-lobes', 'What do the parietal lobes receive and interpret?', 'Sensations from the body', ['Sounds', 'Sights', 'Smells during quiet breathing'], { explanation: 'Behind the central sulcus.' }),
  mcq('lq9-4-2', 'brain-lobes', 'What does the right parietal lobe mainly handle?', 'Spatial awareness and directing attention', ['Reading and writing during quiet breathing', 'Naming objects', 'Speech'], { explanation: 'Slide 11.' }),
  mcq('lq9-4-3', 'brain-lobes', 'What does the left parietal lobe mainly handle?', 'Language skills and well-practised movement sequences', ['Spatial awareness', 'Attention in the majority of normal healthy adults at rest', 'Hearing'], { explanation: 'Slide 11.' }),
  mcq('lq9-4-4', 'brain-lobes', 'What is anomia?', 'Inability to name objects', ['Inability to read', 'Inability to write', 'Inability to calculate at rest'], { explanation: 'Parietal damage.' }),
  mcq('lq9-4-5', 'brain-lobes', 'What is dyscalculia?', 'Difficulty with arithmetic', ['Difficulty reading in adults', 'Difficulty writing', 'Difficulty drawing'], { explanation: 'Parietal damage.' }),
  mcq('lq9-4-6', 'brain-lobes', 'What can right parietal damage cause?', 'Neglect of one side of the body or space', ['Blindness', 'Deafness in the majority of normal healthy adults at rest', 'Loss of speech'], { explanation: 'The person ignores it completely.' }),
  // ─── S5 The occipital lobe ─────────────────────────────────────────
  mcq('lq9-5-1', 'brain-lobes', 'What is the occipital lobe concerned with?', 'Vision', ['Hearing', 'Touch', 'Smell'], { explanation: 'The primary visual cortex.' }),
  mcq('lq9-5-2', 'brain-lobes', 'What if the primary visual cortex is destroyed?', 'Blindness despite normal eyes and optic nerves', ['Normal vision', 'Colour blindness only', 'Loss of recognition only during quiet breathing'], { explanation: 'Slide 13.' }),
  mcq('lq9-5-3', 'brain-lobes', 'What if only the visual association areas are damaged?', 'The person sees but cannot recognise what they see', ['The person is blind under normal resting conditions', 'The person is deaf', 'The person has no memory'], { explanation: 'Visual agnosia.' }),
  mcq('lq9-5-4', 'brain-lobes', 'What is a general term for failure to recognise?', 'Agnosia', ['Aphasia', 'Apraxia', 'Ataxia'], { explanation: 'Slide text.' }),
  // ─── S6 The brainstem ──────────────────────────────────────────────
  mcq('lq9-6-1', 'brainstem', 'What are the three parts of the brainstem?', 'Midbrain, pons and medulla', ['Thalamus, pons and medulla', 'Midbrain, cerebellum and pons', 'Pons, medulla and cord'], { explanation: 'Slide 17.' }),
  mcq('lq9-6-2', 'brainstem', 'Which part controls the pupillary light reflex?', 'The midbrain', ['The pons', 'The medulla', 'The thalamus'], { explanation: 'Visual reflexes.' }),
  mcq('lq9-6-3', 'brainstem', 'Which part contains the reticular activating system?', 'The pons', ['The midbrain', 'The medulla', 'The cerebellum'], { explanation: 'Sleep, wakefulness and alertness.' }),
  mcq('lq9-6-4', 'brainstem', 'Which part controls heart, blood pressure, breathing and swallowing?', 'The medulla', ['The midbrain', 'The pons', 'The hypothalamus'], { explanation: 'Also where motor pathways cross.' }),
  mcq('lq9-6-5', 'brainstem', 'What does brainstem damage often cause?', 'Coma, and disturbed heart rate, blood pressure and breathing', ['Only loss of vision', 'Only loss of smell in the majority of normal healthy adults at rest', 'Only loss of memory'], { explanation: 'Slide 19.' }),
  mcq('lq9-6-6', 'brainstem', 'What is dysphagia?', 'Difficulty swallowing', ['Difficulty speaking', 'Difficulty breathing', 'Difficulty walking at rest'], { explanation: 'A brainstem damage sign.' }),
  // ─── S7 Cerebral dominance and the corpus callosum ─────────────────
  mcq('lq9-7-1', 'cortex-dominance', 'In most people, where is language handled?', 'The left hemisphere', ['The right hemisphere', 'Both equally', 'The cerebellum'], { explanation: 'Spatial perception is on the right.' }),
  mcq('lq9-7-2', 'cortex-dominance', 'What percentage of people are right-handed and left-hemisphere dominant?', 'About 87%', ['About 50%', 'About 12%', 'About 99%'], { explanation: 'Slide 23.' }),
  mcq('lq9-7-3', 'cortex-dominance', 'What does Wernicke’s area do?', 'Understands speech', ['Produces speech at rest', 'Controls the hand', 'Processes vision'], { explanation: 'In the left hemisphere.' }),
  mcq('lq9-7-4', 'cortex-dominance', 'What does a left-hemisphere stroke often cause?', 'Aphasia, apraxia and right-sided weakness', ['Left-sided weakness only', 'Blindness in the majority of normal healthy adults at rest', 'Deafness'], { explanation: 'Slide 23.' }),
  mcq('lq9-7-5', 'cortex-dominance', 'What is the corpus callosum?', 'A thick bundle of fibres linking the two hemispheres', ['A ventricle', 'A cranial nerve', 'A part of the cerebellum under normal resting conditions'], { explanation: 'It lets them share information.' }),
  mcq('lq9-7-6', 'cortex-dominance', 'What happens in a “split-brain” patient?', 'The hemispheres cannot communicate; each hand acts on what its own side sees', ['Both hemispheres share all information in the majority of normal healthy adults at rest', 'The patient is paralysed', 'The patient is blind'], { explanation: 'Slide 24.' }),
  // ─── S8 Thalamus, hypothalamus and limbic system ───────────────────
  mcq('lq9-8-1', 'deep-structures', 'What is the thalamus?', 'A relay station for almost all sensory pathways to the cortex', ['A centre for hunger', 'A centre for breathing in the majority of normal healthy adults at rest', 'A part of the cerebellum'], { explanation: 'All except smell.' }),
  mcq('lq9-8-2', 'deep-structures', 'Which sensory pathway bypasses the thalamus?', 'Smell', ['Vision', 'Hearing', 'Touch'], { explanation: 'Slide text.' }),
  mcq('lq9-8-3', 'deep-structures', 'What is the hypothalamus the main centre for?', 'Homeostasis', ['Vision', 'Speech', 'Movement at rest'], { explanation: 'Temperature, thirst, hunger and circadian rhythms.' }),
  mcq('lq9-8-4', 'deep-structures', 'How does the hypothalamus act?', 'By controlling the autonomic nervous system and the pituitary gland', ['By controlling skeletal muscle in the majority of normal healthy adults at rest', 'By controlling the cerebellum', 'By controlling the skull'], { explanation: 'Slide text.' }),
  mcq('lq9-8-5', 'deep-structures', 'What is the limbic system concerned with?', 'Emotion, drives, motivation, mood and memory', ['Vision', 'Posture in the majority of normal healthy adults at rest', 'Reflexes'], { explanation: 'Also pleasure, pain and smell.' }),
  mcq('lq9-8-6', 'deep-structures', 'What is the hippocampus needed for?', 'Turning new experiences into long-term memories', ['Controlling breathing', 'Producing speech', 'Seeing in the majority of normal healthy adults at rest'], { explanation: 'A temporal lobe structure.' }),
  mcq('lq9-8-7', 'deep-structures', 'What did the patient who lost both hippocampi lose?', 'The ability to form new declarative memories', ['All old memories under normal resting conditions', 'The ability to learn motor skills', 'Short-term memory'], { explanation: 'Old memories, working memory and skill learning remained.' }),
];
