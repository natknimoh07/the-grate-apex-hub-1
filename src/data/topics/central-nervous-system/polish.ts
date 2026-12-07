// Central Nervous System → easier reading (owner, 2026-12-07). The engine and the rules are in
// src/data/lesson-polish.ts. Keys are "<lesson number>.<section index>"; `hl` is [teaching paragraph,
// sentence]; `teach` replaces a teaching paragraph with a list written out again, fact for fact.
import { makePolish, type SectionPolish } from '@/data/lesson-polish';
import type { Meanings } from '@/data/spell-out';

const MEANINGS: Meanings = [
  ['CSF', 'cerebrospinal fluid'],
  ['BP', 'blood pressure'],
  ['GABA', 'gamma-aminobutyric acid, the brain’s main inhibitory transmitter'],
  ['WDR', 'wide dynamic range'],
  ['NS', 'nociceptive-specific'],
  ['LT', 'low threshold'],
  ['LMN', 'lower motor neuron'],
  ['UMN', 'upper motor neuron'],
  ['EPSP', 'excitatory postsynaptic potential'],
  ['IPSPs', 'inhibitory postsynaptic potentials'],
  ['IPSP', 'inhibitory postsynaptic potential'],
  ['ANS', 'autonomic nervous system'],
  ['TENS', 'transcutaneous electrical nerve stimulation'],
  ['CVS', 'cardiovascular system'],
  ['GI', 'gastrointestinal'],
];

export const POLISH: Record<string, SectionPolish> = {
  // ── Lesson 1: Organisation of the CNS and sensory receptors
  '1.0': {
    bold: ['sensory part', 'integrative part', 'motor part', 'central nervous system', 'peripheral nervous system'],
    hl: [0, 1],
    teach: {
      1: 'Like any communication network, it has **three basic parts**:\n1. A **sensory part** gathers information about the outside world and the inside of the body.\n2. An **integrative part** processes this information, compares it with memories and decides what to do.\n3. A **motor part** carries out the decision by making muscles contract or glands secrete.',
    },
  },
  '1.1': { hl: [3, 0] },
  '1.2': { bold: ['transducers', 'adequate stimulus', 'sensory neuron', 'special senses'], hl: [1, 1] },
  '1.3': {
    hl: [2, 0],
    teach: {
      0: 'Sensory receptors are often classified by the kind of stimulus they detect:\n- **Mechanoreceptors** respond to mechanical deformation: being pressed, stretched or bent. They include receptors for touch and pressure in the skin, stretch receptors in muscles and blood vessels and the hair cells of the ear.',
      1: '- **Thermoreceptors** respond to changes in temperature; some detect cold and others warmth.\n- **Nociceptors**, or pain receptors, respond to damage to tissue, whether caused by physical or chemical agents.\n- **Electromagnetic receptors** respond to light: these are the rods and cones of the retina.\n- **Chemoreceptors** respond to chemicals, as in taste and smell, and inside the body they monitor oxygen, carbon dioxide, acidity, the concentration of body fluids and other aspects of its chemistry.',
    },
  },
  '1.4': { bold: ['generator potential', 'receptor potential', 'summate', 'threshold', 'frequency'], hl: [2, 4] },
  '1.5': { bold: ['adaptation', 'rapidly adapting (phasic)', 'slowly adapting (tonic)'], hl: [1, 0] },
  '1.6': { bold: ['Müller’s doctrine of specific nerve energies', 'labelled-line principle'], hl: [0, 3] },
  // ── Lesson 2: Reflexes
  '2.0': {
    bold: ['reflex arc', 'Bell–Magendie law', 'dorsal (back) root'],
    hl: [0, 0],
    teach: {
      1: 'Every reflex is carried out by a circuit called a **reflex arc**, which has **five parts**:\n1. A **receptor** detects the stimulus.\n2. An **afferent (sensory) neuron** carries the signal to the CNS.\n3. An **integrating centre** in the brain or spinal cord processes it; this may be a single synapse or a network of interneurons.\n4. An **efferent (motor) neuron** carries the command out.\n5. An **effector**, a muscle or gland, carries out the response.',
    },
  },
  '2.1': { bold: ['muscle spindle', 'extrafusal fibres', 'intrafusal fibres', 'nuclear bag', 'nuclear chain', 'Primary (Ia)', 'Secondary (II)', 'γ (gamma) motor neurons'], hl: [0, 4] },
  '2.2': {
    bold: ['stretch reflex', 'knee jerk', 'monosynaptic'],
    hl: [2, 0],
    teach: {
      1: 'What happens next:\n1. The stretch distorts the **primary nerve endings** wrapped around the spindle fibres, which fire a burst of action potentials.\n2. These travel along the **sensory (Ia) fibres** into the spinal cord, where they connect directly with the **α motor neurons** supplying the same muscle.\n3. The motor neurons fire, and the **quadriceps contracts**, kicking the leg forward.',
    },
  },
  '2.3': { bold: ['γ motor neurons', 'intrafusal fibre', 'more sensitive'], hl: [1, 0] },
  '2.4': { bold: ['antagonist', 'reciprocal innervation', 'inhibitory'], hl: [1, 3] },
  '2.5': { bold: ['Golgi tendon organ', 'inverse stretch reflex', 'in series', 'tension'], hl: [2, 0] },
  '2.6': { bold: ['muscle tone', 'withdrawal reflex', 'polysynaptic', 'spasticity'], hl: [0, 2] },
  // ── Lesson 3: Somatic sensation and ascending pathways
  '3.0': {
    bold: ['Somatic sensations'],
    hl: [1, 1],
    teach: {
      0: 'Somatic sensations are the sensations from the body, as opposed to the special senses of the head. They come in **three groups**:\n- **Cutaneous** sensations come from the skin: touch, pressure, vibration, warmth, cold and pain.\n- **Deep** sensations come from muscles, tendons and joints: the position and movement of the body and deep pain.\n- **Visceral** sensations come from the internal organs, such as fullness of the stomach or bladder, and visceral pain.',
      2: 'The nerve fibres carrying them differ in size and myelination, which determines how fast they conduct:\n- Large, myelinated **Aβ fibres** conduct fastest and carry touch and pressure.\n- Small myelinated **Aδ fibres** conduct more slowly and carry some touch, temperature and sharp pain.\n- The thinnest, unmyelinated **C fibres** conduct slowest and carry slow pain and temperature.\nThese differences explain why, when you stub your toe, you feel a sharp pain first and then a slower, aching one.',
    },
  },
  '3.1': {
    bold: ['dorsal column pathway', 'lemniscal pathway', 'fine touch', 'proprioception', 'vibration'],
    hl: [2, 0],
    teach: {
      1: 'The path has **three neurons**:\n1. The large sensory fibres enter the spinal cord and turn upwards, ascending in the **dorsal columns** of the white matter on the *same* side as they entered. They travel all the way to the medulla without crossing.\n2. There they synapse, and the second neurons **cross** to the opposite side and ascend in a tract called the **medial lemniscus** to the thalamus.\n3. From there, third neurons project to the **somatic sensory cortex**.',
    },
  },
  '3.2': {
    bold: ['spinothalamic', 'anterolateral', 'crude touch'],
    hl: [1, 2],
    teach: {
      2: 'It has **two parts**:\n- The **lateral spinothalamic tract** carries pain and temperature.\n- The **ventral (anterior) spinothalamic tract** carries crude touch.',
    },
  },
  '3.3': { bold: ['half of the spinal cord', 'same side', 'opposite side'], hl: [0, 1] },
  '3.4': { bold: ['somatic sensory cortex', 'postcentral gyrus', 'sensory homunculus', 'somatic association areas'], hl: [1, 1] },
  '3.5': { bold: ['cold receptors', 'warm receptors', 'lateral spinothalamic tract', 'adapt'], hl: [0, 1] },
  // ── Lesson 4: Pain
  '4.0': { bold: ['fast pain', 'slow pain', 'Aδ fibres', 'C fibres', 'emotion'], hl: [1, 1] },
  '4.1': { bold: ['free nerve endings', 'adapt very little', 'bradykinin', 'prostaglandins', 'ischaemia'], hl: [1, 0] },
  '4.2': { bold: ['Superficial pain', 'Deep and visceral pain', 'referred pain'], hl: [2, 2] },
  '4.3': { bold: ['Aδ fibre', 'neospinothalamic tract', 'thalamus', 'somatic sensory cortex'], hl: [2, 1] },
  '4.4': { bold: ['paleospinothalamic tract', 'substance P', 'reticular formation', 'C fibres'], hl: [1, 3] },
  '4.5': { bold: ['gate control theory', 'inhibitory interneurons', 'large sensory fibres'], hl: [1, 2] },
  '4.6': { bold: ['periaqueductal grey matter', 'enkephalin', 'endorphins', 'opioid', 'dorsal horn'], hl: [2, 1] },
  '4.7': { bold: ['referred pain', 'dermatome', 'Headache', 'meninges'], hl: [1, 0] },
  // ── Lesson 5: The spinal cord
  '5.0': { bold: ['Grey matter', 'White matter', 'meninges', 'myelin'], hl: [1, 1] },
  '5.1': { bold: ['pathway', 'centre for reflexes', 'dorsal root ganglion', 'ventral horn', 'lumbar puncture'], hl: [1, 2] },
  '5.2': {
    bold: ['dorsal (sensory) root', 'ventral (motor) root', 'C8'],
    hl: [2, 1],
    teach: {
      1: 'There are **31 pairs**, named after the region of the spine where they leave:\n- **8** cervical\n- **12** thoracic\n- **5** lumbar\n- **5** sacral\n- **1** coccygeal\nEach nerve exits through a gap between two vertebrae.',
    },
  },
  '5.3': { bold: ['origin', 'destination', 'spinothalamic tract', 'corticospinal tract'], hl: [2, 2] },
  '5.4': {
    bold: ['plexus'],
    hl: [0, 2],
    teach: {
      1: 'There are **four main plexuses**:\n- The **cervical plexus**, in the neck, gives rise to the **phrenic nerve**, which supplies the diaphragm; that is why injury to the neck high enough to damage the phrenic roots can stop breathing.\n- The **brachial plexus** supplies the arm through five main nerves: the axillary nerve to the shoulder, the musculocutaneous nerve to the elbow flexors, the radial nerve to the extensors at the back of the arm, and the median and ulnar nerves to the flexors of the forearm and hand.',
      2: '- The **lumbar plexus** supplies the front and inside of the thigh through the femoral nerve (to the quadriceps) and the obturator nerve (to the adductors), as well as the genitofemoral nerve.\n- The **sacral plexus** supplies the buttock, through the gluteal nerves, and most of the leg through the **sciatic nerve**, the largest nerve in the body, which divides into the tibial and common peroneal nerves.',
    },
  },
  '5.5': { bold: ['laminae', 'substantia gelatinosa', 'Wide dynamic range'], hl: [3, 0] },
  // ── Lesson 6: Motor cortex and descending control
  '6.0': { bold: ['final common pathway', 'motor neurons', 'posture'], hl: [0, 1] },
  '6.1': { bold: ['primary motor cortex', 'precentral gyrus', 'premotor', 'supplementary motor', 'parietal cortex'], hl: [0, 1] },
  '6.2': { bold: ['Broca’s area', 'voluntary eye movements'], hl: [0, 1] },
  '6.3': { bold: ['cerebellum', 'basal ganglia', 'feedback loop'], hl: [2, 1] },
  '6.4': { bold: ['corticospinal tract', 'pyramidal tract', 'decussation of the pyramids', 'lateral corticospinal tract', 'ventral (medial) corticospinal tract', 'cerebral peduncles'], hl: [1, 2] },
  '6.5': { bold: ['antigravity muscles', 'pontine reticular nuclei', 'medullary reticular nuclei', 'vestibular nuclei', 'reticulospinal tracts'], hl: [1, 1] },
  '6.6': { bold: ['spinal shock', 'Brown-Séquard syndrome', 'stroke', 'spastic'], hl: [1, 1] },
  '6.7': {
    hl: [0, 0],
    teach: {
      1: 'When the **lower motor neurons** are damaged, the muscle loses its nerve supply completely:\n- It becomes **paralysed and floppy (flaccid)**.\n- Its **reflexes are lost**, because the reflex arc is broken.\n- Over time it **wastes away (atrophy)**.\n- Individual muscle fibres may twitch randomly (**fibrillation**), as they become oversensitive to stray acetylcholine.\nPoliomyelitis and nerve injuries are examples.',
      2: 'When the **upper motor neurons** are damaged, the lower motor neurons and reflex arcs are intact, but they lose the brain’s control:\n- The muscles are weak, but they become **stiff (spastic)**.\n- The reflexes become **exaggerated**, because the brain’s inhibition of the reflexes has been lost.\n- The muscles **do not waste much**, because they still receive nerve impulses.\nA stroke is the commonest cause.',
    },
  },
  '6.8': {
    bold: ['myotome'],
    hl: [0, 1],
    teach: {
      1: 'Some myotomes are especially useful to remember:\n- **C3, C4 and C5** supply the diaphragm, which is why an injury to the neck above C3 is so dangerous: the person cannot breathe on their own.\n- In the arm: **C5** bends the elbow, **C6** bends the wrist back, **C7** straightens the elbow, **C8** bends the fingers and **T1** spreads them.\n- The thoracic segments supply the muscles of the chest wall and abdomen.',
      2: '- In the leg: **L2** bends the hip, **L3** straightens the knee, **L4** pulls the foot up, **L5** moves the toes and **S1** pulls the foot down.\n- The lowest sacral segments, **S3 to S5**, control the bladder, bowel and sexual organs.\nTogether, the myotomes and dermatomes let doctors pinpoint the level of a spinal injury precisely.',
    },
  },
  // ── Lesson 7: The cerebellum
  '7.0': { bold: ['cerebellum', 'Purkinje cells', 'vermis', 'intermediate zone', 'lateral zones', 'dentate nucleus', 'flocculonodular'], hl: [1, 0] },
  '7.1': { bold: ['pons', 'inferior olive', 'spinocerebellar tracts', 'vestibular system', 'muscle spindles'], hl: [0, 0] },
  '7.2': { bold: ['vestibular', 'reticular nuclei', 'red nucleus', 'thalamus', 'motor cortex', 'basal ganglia'], hl: [0, 0] },
  '7.3': { bold: ['error-correcting', 'copy', 'feedback', 'predicts'], hl: [1, 0] },
  '7.4': { bold: ['damping', 'intention tremor', 'ballistic movements', 'overshoots'], hl: [0, 1] },
  '7.5': { bold: ['lateral cerebellum', 'premotor', 'predictive role'], hl: [0, 2] },
  '7.6': {
    hl: [0, 1],
    teach: {
      1: '- The person overshoots or undershoots targets (**dysmetria**), so that when asked to touch their nose and then the doctor’s finger, they miss and correct, past-pointing.\n- Their movements are uncoordinated and their walking is unsteady, wide-based and staggering (**ataxia**).\n- They develop a tremor during movement (**intention tremor**), because damping is lost.\n- Their eyes may jerk back and forth involuntarily (**nystagmus**), especially when looking to one side.',
      2: '- They cannot make rapid alternating movements, such as quickly turning the hand over and back (**dysdiadochokinesia**).\n- Their speech becomes slurred and irregular, because the muscles of the lips, tongue, larynx and breathing are poorly coordinated (**dysarthria**), sometimes with words broken into separate syllables (scanning speech).\n- The muscles are floppy (**hypotonia**), and when a tendon reflex is tested, the limb may swing back and forth several times (**pendular reflexes**).\n- Patients may also feel dizzy.',
    },
  },
  // ── Lesson 8: The basal ganglia
  '8.0': {
    bold: ['basal ganglia'],
    hl: [0, 1],
    teach: {
      1: 'There are **five main structures**:\n- the **caudate nucleus**\n- the **putamen**\n- the **globus pallidus**\n- the **subthalamic nucleus**\n- the **substantia nigra**, in the midbrain\nSome are grouped under combined names: the caudate nucleus and putamen together form the **striatum**, so called because of its striped appearance, and the putamen and globus pallidus form the **lentiform nucleus**.',
    },
  },
  '8.1': { bold: ['putamen circuit', 'caudate circuit', 'learning and memory'], hl: [0, 0] },
  '8.2': {
    hl: [2, 1],
    teach: {
      1: '- **Dopamine** is released by neurons that run from the substantia nigra to the caudate and putamen, the nigrostriatal pathway. In this course, it is taught as having an *inhibitory* effect on the striatum.\n- **GABA**, the brain’s main inhibitory transmitter, is released by neurons from the caudate and putamen to the globus pallidus and substantia nigra.\n- **Acetylcholine**, released within the striatum and by fibres from the cortex, is *excitatory*.',
    },
  },
  '8.3': { bold: ['brake', 'hypokinetic', 'hyperkinetic'], hl: [0, 0] },
  '8.4': {
    bold: ['Parkinson’s disease', 'levodopa'],
    hl: [1, 1],
    teach: {
      2: 'The disease has **three classic features**:\n- **Tremor**, a rhythmic shaking, present at rest, typically in the hands, which may look like rolling a pill between finger and thumb; it often lessens during deliberate movement.\n- **Rigidity**, a stiffness of the muscles felt throughout the movement of a limb, sometimes smooth (lead-pipe) and sometimes jerky (cogwheel).\n- **Bradykinesia**, a slowness of movement with great difficulty in starting it, so the person has a mask-like face, a shuffling walk and small handwriting.',
    },
  },
  '8.5': { bold: ['Chorea', 'Huntington’s disease', 'Athetosis', 'Hemiballismus', 'subthalamic nucleus'], hl: [0, 0] },
  // ── Lesson 9: The brain
  '9.0': { bold: ['central nervous system', 'cerebrospinal fluid', 'meninges', 'tentorium', 'cerebrum', 'cerebral hemispheres', 'ventricles'], hl: [2, 1] },
  '9.1': { bold: ['prefrontal cortex', 'perseveration', 'Broca’s area', 'frontal lobe'], hl: [0, 1] },
  '9.2': { bold: ['temporal lobes', 'hippocampus', 'amygdala', 'limbic system'], hl: [0, 1] },
  '9.3': { bold: ['parietal lobes', 'anomia', 'agraphia', 'alexia'], hl: [1, 1] },
  '9.4': { bold: ['primary visual cortex', 'visual association areas', 'agnosias'], hl: [0, 2] },
  '9.5': {
    hl: [0, 1],
    teach: {
      1: 'It has **three parts**:\n- The **midbrain**, the smallest and highest, controls visual reflexes such as the pupil’s response to light, some hearing reflexes and some unconscious control of movement.\n- The **pons**, below it, relays signals from the cerebrum to the cerebellum and contains part of the reticular formation, including the reticular activating system, which controls sleep and wakefulness, consciousness and alertness.\n- The **medulla**, at the bottom, controls the heart, blood pressure, breathing and swallowing, and it is where the major motor pathways cross, so that each side of the brain controls the opposite side of the body.',
    },
  },
  '9.6': { bold: ['corpus callosum', 'left hemisphere', 'Wernicke’s area', 'aphasia', 'split-brain'], hl: [2, 0] },
  '9.7': { bold: ['thalamus', 'hypothalamus', 'limbic system', 'hippocampus', 'homeostasis'], hl: [0, 1] },
};

/** A reading section polished: lists, highlight, bold key words, short forms spelled out. */
export const polishChunk = makePolish(MEANINGS, POLISH);
