// Physiology → Central Nervous System: more practice questions for lesson 8 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/central-nervous-system/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions8: Q[] = [
  // ─── S1 What the basal ganglia are ─────────────────────────────────
  mcq('lq8-1-1', 'bg-structure', 'What are the basal ganglia?', 'Interconnected nuclei of grey matter deep in each cerebral hemisphere', ['Nerve ganglia outside the CNS', 'Parts of the cerebellum in the majority of normal healthy adults at rest', 'Parts of the spinal cord'], { explanation: 'Lateral to the thalamus.' }),
  mcq('lq8-1-2', 'bg-structure', 'What is their main role?', 'Controlling movement', ['Hearing', 'Vision', 'Hormone release at rest'], { explanation: 'Also learning, habits and emotions.' }),
  mcq('lq8-1-3', 'bg-structure', 'Which is NOT one of the five main basal ganglia structures?', 'The dentate nucleus', ['The caudate nucleus', 'The globus pallidus', 'The substantia nigra'], { explanation: 'The dentate nucleus is in the cerebellum.' }),
  mcq('lq8-1-4', 'bg-structure', 'Where is the substantia nigra?', 'In the midbrain', ['In the pons', 'In the medulla', 'In the thalamus'], { explanation: 'Slide 3.' }),
  mcq('lq8-1-5', 'bg-structure', 'What forms the striatum?', 'The caudate nucleus and putamen', ['The putamen and globus pallidus', 'The caudate and thalamus', 'The substantia nigra and subthalamus'], { explanation: 'Striped appearance.' }),
  mcq('lq8-1-6', 'bg-structure', 'What forms the lentiform nucleus?', 'The putamen and globus pallidus', ['The caudate and putamen', 'The caudate and globus pallidus', 'The thalamus and putamen'], { explanation: 'Slide text.' }),
  mcq('lq8-1-7', 'bg-structure', 'What is the path of the basal ganglia loop?', 'Cortex → basal ganglia → thalamus → cortex', ['Cortex → cerebellum → cord in healthy adults', 'Thalamus → cord → muscle', 'Cortex → cord → muscle'], { explanation: 'Via the ventrolateral and ventroanterior thalamic nuclei.' }),
  mcq('lq8-1-8', 'bg-structure', 'Why was it called the extrapyramidal system?', 'It influences movement without being part of the corticospinal tract', ['It is outside the brain', 'It has no cortex connections in the majority of normal healthy adults at rest', 'It is pyramidal'], { explanation: 'Historical name.' }),
  // ─── S2 Two circuits ───────────────────────────────────────────────
  mcq('lq8-2-1', 'bg-circuits', 'What does the putamen circuit control?', 'Learned, skilled patterns of movement', ['Cognitive decisions about movement', 'Reflexes', 'Pain in the majority of normal healthy adults at rest'], { explanation: 'Writing, throwing, cutting with scissors.' }),
  mcq('lq8-2-2', 'bg-circuits', 'What does the caudate circuit control?', 'The cognitive control of movement', ['Writing letters during quiet breathing', 'Playing instruments', 'Reflexes'], { explanation: 'Deciding what movement to make.' }),
  mcq('lq8-2-3', 'bg-circuits', 'Which example uses the caudate circuit?', 'Turning to run on seeing a snake', ['Writing the alphabet', 'Passing a ball during quiet breathing', 'Using scissors'], { explanation: 'Chooses and starts the pattern.' }),
  mcq('lq8-2-4', 'bg-circuits', 'What do both circuits help with?', 'Learning and memory of movements', ['Hearing', 'Pain', 'Digestion under normal resting conditions'], { explanation: 'So practised movements become automatic.' }),
  // ─── S3 Neurotransmitters ──────────────────────────────────────────
  mcq('lq8-3-1', 'bg-transmitters', 'Which neurons form the nigrostriatal pathway?', 'Dopamine neurons from the substantia nigra to the caudate and putamen', ['GABA neurons to the cortex in the majority of normal healthy adults at rest', 'Acetylcholine neurons from the cortex', 'Serotonin neurons from the raphe'], { explanation: 'Slide text.' }),
  mcq('lq8-3-2', 'bg-transmitters', 'How is dopamine taught to act on the striatum in this course?', 'Inhibitory', ['Excitatory', 'Neutral', 'Modulating only'], { explanation: 'Stated in the lesson.' }),
  mcq('lq8-3-3', 'bg-transmitters', 'Which transmitter is released from the caudate and putamen to the globus pallidus and substantia nigra?', 'GABA', ['Dopamine', 'Acetylcholine', 'Noradrenaline'], { explanation: 'The brain’s main inhibitory transmitter.' }),
  mcq('lq8-3-4', 'bg-transmitters', 'How does acetylcholine act in the striatum?', 'It is excitatory', ['It is inhibitory', 'It has no effect', 'It is a hormone'], { explanation: 'Released within the striatum and by cortical fibres.' }),
  mcq('lq8-3-5', 'bg-transmitters', 'What balance keeps movement normal?', 'Dopamine and acetylcholine in the striatum', ['Glucose and insulin', 'Sodium and potassium during quiet breathing', 'GABA and glycine in the cord'], { explanation: 'Disease arises when it is upset.' }),
  // ─── S4 The brake ──────────────────────────────────────────────────
  mcq('lq8-4-1', 'bg-circuits', 'What is the overall function of the basal ganglia?', 'To act as a brake on unwanted movements', ['To initiate all movements', 'To sense pain', 'To store memories only in healthy adults'], { explanation: 'They release the brake on wanted movement.' }),
  mcq('lq8-4-2', 'bg-circuits', 'What happens when you decide to move?', 'The brake is released on the wanted movement and applied to some postural reflexes', ['All brakes are released in the majority of normal healthy adults at rest in most cases', 'All brakes are applied', 'The cerebellum takes over'], { explanation: 'Slide 7.' }),
  mcq('lq8-4-3', 'bg-disorders', 'What are hypokinetic disorders?', 'Movements are sparse and slow', ['Unwanted movements break through', 'Muscles are weak', 'Reflexes are lost'], { explanation: 'Akinesia and bradykinesia.' }),
  mcq('lq8-4-4', 'bg-disorders', 'What are hyperkinetic disorders?', 'Unwanted involuntary movements break through', ['Movements are slow', 'Movements are absent under normal resting conditions', 'Reflexes are lost'], { explanation: 'The brake fails.' }),
  // ─── S5 Parkinson's disease ────────────────────────────────────────
  mcq('lq8-5-1', 'bg-disorders', 'What is lost in Parkinson’s disease?', 'Dopamine neurons of the substantia nigra', ['Cerebellar Purkinje cells', 'Motor neurons of the cord', 'GABA neurons of the cortex in healthy adults'], { explanation: 'The nigrostriatal system degenerates.' }),
  mcq('lq8-5-2', 'bg-disorders', 'When do symptoms appear?', 'Only after most of the neurons are lost', ['Immediately after the first neuron is lost', 'Before any loss', 'Only after surgery'], { explanation: 'Slide text.' }),
  mcq('lq8-5-3', 'bg-disorders', 'How does the tremor of Parkinson’s disease behave?', 'It is present at rest and lessens on movement', ['Absent at rest and worse on movement in adults', 'Present only in sleep', 'Always the same'], { explanation: 'Pill-rolling.' }),
  mcq('lq8-5-4', 'bg-disorders', 'What is lead-pipe rigidity?', 'Smooth, steady stiffness through limb movement', ['Jerky stiffness', 'Floppiness in the majority of normal healthy adults at rest', 'Tremor'], { explanation: 'Cogwheel rigidity is jerky.' }),
  mcq('lq8-5-5', 'bg-disorders', 'What is bradykinesia?', 'Slowness of movement with difficulty starting it', ['Excess movement', 'Weakness', 'Loss of sensation under normal resting conditions'], { explanation: 'Shuffling walk, mask-like face.' }),
  mcq('lq8-5-6', 'bg-disorders', 'What is the main drug treatment?', 'Levodopa', ['Insulin', 'Atropine', 'Morphine'], { explanation: 'Converted to dopamine.' }),
  mcq('lq8-5-7', 'bg-disorders', 'Which drugs can help the tremor?', 'Anticholinergics that block acetylcholine', ['Dopamine blockers under normal resting conditions', 'Opioids', 'Cholinesterase inhibitors'], { explanation: 'Restores the balance.' }),
  tf({ id: 'lq8-5-8', conceptId: 'bg-disorders', statement: 'In Parkinson’s disease, loss of dopamine leaves the excitatory influence on the caudate and putamen dominant.', answer: true, explanation: 'Gives overactivity and rigidity.' }),
  // ─── S6 Hyperkinetic disorders ─────────────────────────────────────
  mcq('lq8-6-1', 'bg-disorders', 'What is chorea?', 'Rapid, irregular, jerky movements that flow between body parts', ['Slow writhing movements', 'Violent flinging of a limb in the majority of normal healthy adults at rest', 'A resting tremor'], { explanation: 'Linked to the caudate nucleus.' }),
  mcq('lq8-6-2', 'bg-disorders', 'What is the main cause of chorea?', 'Huntington’s disease', ['Parkinson’s disease', 'Stroke only', 'Stress in healthy adults'], { explanation: 'An inherited dominant disorder.' }),
  mcq('lq8-6-3', 'bg-disorders', 'When does Huntington’s disease usually appear?', 'Between 30 and 50 years', ['In infancy in most cases', 'In teenagers', 'After 80 years'], { explanation: 'Slide text.' }),
  mcq('lq8-6-4', 'bg-disorders', 'Which neurons die in Huntington’s disease?', 'GABA and acetylcholine neurons of the caudate and putamen', ['Dopamine neurons of the substantia nigra', 'Purkinje cells in the majority of normal healthy adults at rest', 'Motor neurons'], { explanation: 'The brake on movement is lost.' }),
  mcq('lq8-6-5', 'bg-disorders', 'What else occurs in Huntington’s disease?', 'Progressive dementia', ['Blindness', 'Deafness', 'Loss of pain in adults'], { explanation: 'Slide text.' }),
  mcq('lq8-6-6', 'bg-disorders', 'What is athetosis?', 'Slow, writhing, continuous movements, especially of the hands', ['Rapid jerks in the majority of normal healthy adults at rest at rest', 'Violent flinging', 'Tremor at rest'], { explanation: 'Linked to the lentiform nucleus.' }),
  mcq('lq8-6-7', 'bg-disorders', 'What is hemiballismus?', 'Sudden, violent flinging of an arm and leg on one side', ['Slow writhing', 'Jerky dance-like movements under normal resting conditions', 'A resting tremor'], { explanation: 'Damage to the opposite subthalamic nucleus.' }),
  mcq('lq8-6-8', 'bg-disorders', 'What commonly causes hemiballismus?', 'A small stroke of the contralateral subthalamic nucleus', ['A cerebellar tumour', 'Loss of dopamine', 'A cord injury in the majority of normal healthy adults at rest'], { explanation: 'The nucleus normally restrains movement.' }),
];
