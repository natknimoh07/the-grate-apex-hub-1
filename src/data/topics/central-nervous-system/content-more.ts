// Physiology → Central Nervous System (HB2), lesson 10: the hypothalamus, the limbic system and the blood–brain
// barrier. Written from Guyton and Hall because the lecture decks do not cover them (owner, 2026-12-20: "build
// them from the textbooks in the folder"). Turned into a lesson by compact.ts.
import type { CLesson } from '@/data/topics/compact';

const G = 'guyton-hall-14e';

export const lessons: CLesson[] = [
  {
    title: 'The Hypothalamus, the Limbic System and the Blood–Brain Barrier',
    description: 'The nuclei of the hypothalamus and what each controls, the limbic system with the amygdala and hippocampus, and the barrier that protects the brain.',
    objectives: [
      'List the main hypothalamic nuclei and their functions',
      'Describe the functions of the amygdala and the hippocampus',
      'Describe the blood–brain barrier and what builds it',
    ],
    highYield: [
      'Suprachiasmatic nucleus: circadian rhythm; supraoptic and paraventricular: ADH and oxytocin; preoptic and posterior: temperature; lateral: hunger, ventromedial: satiety.',
      'Amygdala: fear and emotion; its lesion causes loss of fear and emotional response (docility).',
      'Hippocampus: forming new long-term memories.',
      'Blood–brain barrier: tight junctions of the capillary endothelium, supported by astrocyte foot processes.',
    ],
    confusions: [{ confusion: 'The whole brain is protected by the blood–brain barrier.', clarification: 'The circumventricular organs, such as the area postrema and the posterior pituitary, have leaky capillaries so that they can sense or release substances.' }],
    recall: ['List the nuclei of the hypothalamus with their roles.', ['Suprachiasmatic: circadian rhythm; supraoptic and paraventricular: ADH and oxytocin.', 'Preoptic area: heat loss; posterior hypothalamus: heat conservation; lateral: feeding; ventromedial: satiety.', 'Arcuate: releasing hormones and appetite; mammillary: memory pathways.']],
    sections: [
      {
        title: 'The hypothalamic nuclei and their functions',
        kind: 'classification',
        facts: [
          'Suprachiasmatic nucleus: the biological clock; lesions cause loss of circadian rhythm.',
          'Supraoptic and paraventricular nuclei make ADH and oxytocin; preoptic and posterior areas control body temperature.',
          'Lateral hypothalamus is the feeding centre; ventromedial nucleus is the satiety centre.',
        ],
        teach: [
          'The hypothalamus is a small region at the base of the brain that regulates the internal environment through the pituitary and the autonomic nervous system. Its nuclei have distinct functions. The suprachiasmatic nucleus, above the optic chiasm, receives information about light from the retina and acts as the biological clock: lesions of the suprachiasmatic nuclei cause loss of circadian rhythm. The supraoptic and paraventricular nuclei make the hormones ADH and oxytocin, which pass down axons to the posterior pituitary.',
          'The preoptic area and anterior hypothalamus contain temperature-sensitive neurons that trigger heat loss, and the posterior hypothalamus integrates the responses and conserves heat. The lateral hypothalamus is the feeding centre, so that its destruction leads to loss of appetite, and the ventromedial nucleus is the satiety centre, so that its destruction leads to overeating. The arcuate nucleus makes releasing hormones for the anterior pituitary and takes part in appetite control; the mammillary bodies belong to the memory circuit (the Papez circuit).',
        ],
        table: {
          columns: ['Nucleus or area', 'Function'],
          rows: [
            ['Suprachiasmatic', 'Circadian rhythm'],
            ['Supraoptic and paraventricular', 'ADH and oxytocin'],
            ['Preoptic / anterior', 'Heat loss'],
            ['Posterior', 'Heat conservation'],
            ['Lateral', 'Feeding centre'],
            ['Ventromedial', 'Satiety centre'],
          ],
        },
        terms: [['Suprachiasmatic nucleus', 'The hypothalamic clock that sets the circadian rhythm.'], ['Hypothalamus', 'The brain region that regulates the internal environment.']],
        pages: [[G, [747, 751, 919]]],
        note: 'Guyton describes the hypothalamus as the control centre of the internal environment and lists its functions by region, from the control of temperature, thirst and appetite to the control of the pituitary and the circadian rhythm, which makes it a useful summary for matching a nucleus with what it controls.',
        questions: [
          ['Lesions of which hypothalamic nucleus cause loss of circadian rhythm?', 'The suprachiasmatic nucleus', ['The ventromedial nucleus', 'The supraoptic nucleus', 'The mammillary bodies'], 'The biological clock.'],
          ['The satiety centre of the hypothalamus is the', 'Ventromedial nucleus', ['Lateral hypothalamus', 'Preoptic area', 'Posterior hypothalamus'], 'Its destruction causes overeating.'],
          ['ADH and oxytocin are made in the', 'Supraoptic and paraventricular nuclei', ['Arcuate nucleus of the tuberal region', 'Suprachiasmatic nucleus above the chiasm', 'Mammillary bodies of the posterior region'], 'They are released from the posterior pituitary.'],
          ['The set point for body temperature is regulated in the', 'Preoptic area and posterior hypothalamus', ['Cerebellum and the brain stem tegmentum', 'Medulla oblongata and the pons', 'Thalamus and the internal capsule'], 'Heat-sensitive neurons.'],
        ],
      },
      {
        title: 'The limbic system: amygdala and hippocampus',
        kind: 'overview',
        facts: [
          'The limbic system includes the amygdala, hippocampus, cingulate gyrus and parts of the hypothalamus; it controls emotion, behaviour and memory.',
          'The amygdala gives fear and emotional responses; a lesion causes loss of fear and emotion (taming).',
          'The hippocampus is needed to form new long-term memories.',
        ],
        teach: [
          'The limbic system is a ring of structures round the brain stem that deals with emotion, drives and memory. Its main parts are the amygdala in the temporal lobe, the hippocampus, the cingulate gyrus, the septal area and the hypothalamus. The amygdala links the sensory input with an emotional response, especially fear and aggression, and it connects to the hypothalamus and brain stem to produce the bodily response. Loss of fear and emotion is often observed in a lesion of the amygdaloid nuclei: an animal that was wild becomes docile and placid.',
          'The hippocampus is needed for the transfer of short-term memory to long-term memory. A person whose hippocampi have been destroyed, as in Alzheimer’s disease, can remember old events but cannot form new memories. The hypothalamus, as part of the limbic system, produces the autonomic and hormonal effects of emotion, such as a fast heart rate in fear.',
        ],
        pages: [[G, [725, 744, 749]]],
        note: 'Guyton describes the limbic system as the group of structures that controls behaviour and emotion and shows that damage of the amygdala changes the animal’s behaviour, with a loss of fear and aggression, while damage of the hippocampus prevents the formation of new memory, in this way giving the functional role of each structure.',
        questions: [
          ['Loss of fear and emotion is often observed in a lesion of the', 'Amygdaloid nuclei', ['Hippocampus', 'Cerebellum', 'Occipital cortex'], 'The amygdala processes fear.'],
          ['The hippocampus is needed for', 'Forming new long-term memories', ['Controlling body temperature', 'Controlling balance', 'Producing speech'], 'Not for old memories.'],
          { tf: 'The amygdala is part of the limbic system.', a: true, e: 'With the hippocampus and cingulate gyrus.' },
          ['Which structure links sensory input to fear and aggression?', 'Amygdala', ['Cerebellum', 'Occipital cortex', 'Basal ganglia'], 'In the temporal lobe.'],
          ['A person who cannot form new memories but remembers old ones has lost function of the', 'Hippocampus', ['Amygdala', 'Cerebellum', 'Pons'], 'Short-term to long-term transfer.'],
        ],
      },
      {
        title: 'The blood–brain barrier',
        kind: 'structure',
        facts: [
          'The barrier is formed by capillary endothelial cells joined by tight junctions, with a basement membrane and astrocyte foot processes.',
          'Lipid-soluble substances, oxygen and CO₂ cross easily; most ions and large molecules do not.',
          'Circumventricular organs lack the barrier.',
        ],
        teach: [
          'The brain needs a very stable chemical environment, so its capillaries are very different from those elsewhere. The endothelial cells are joined by tight junctions, they have few pinocytotic vesicles and no gaps, and they have specific transporters, for glucose for example. Outside the endothelium lie a basement membrane and the end-feet of astrocytes, which wrap round the capillaries and are believed to induce and maintain the barrier. The blood–brain barrier is therefore made up of the capillary endothelium with astrocytes.',
          'Oxygen, carbon dioxide, water and lipid-soluble drugs and anaesthetics cross the barrier freely, whereas most ions, proteins and many drugs do not. This protects the neurons from changes in plasma potassium or from toxins, but it also keeps out many drugs, for example some antibiotics. In the circumventricular organs (the area postrema, the posterior pituitary, the organum vasculosum of the lamina terminalis and the pineal gland) the capillaries are fenestrated, so that the neurons can sense the blood, as in vomiting and thirst, and the neurohormones can enter the blood.',
        ],
        pages: [[G, [378, 783]]],
        note: 'Guyton explains that the blood–brain barrier restricts the diffusion of many substances between the blood and the cerebrospinal fluid and the brain tissue, and that it is made of the tight junctions between the capillary endothelial cells, with the astrocyte end-feet over the capillary, which gives a stable fluid in which the neurons work.',
        questions: [
          ['The blood–brain barrier is made up of', 'Capillary endothelium with tight junctions and astrocytes', ['Neurons and oligodendrocytes with myelin', 'Ependymal cells of the choroid plexus only', 'Microglia and the pia mater of the surface only'], 'Astrocytes help to form it.'],
          ['Which substances cross the blood–brain barrier most easily?', 'Oxygen, carbon dioxide and lipid-soluble substances', ['Proteins and large ions from the plasma', 'Bile salts and bilirubin bound to albumin', 'Antibodies and the plasma complement proteins'], 'Others need transporters.'],
          { tf: 'Astrocyte foot processes help to induce and maintain the blood–brain barrier.', a: true, e: 'They wrap the capillaries.' },
          ['A region of the brain that lacks a blood–brain barrier is the', 'Area postrema', ['Cerebral cortex', 'Cerebellum', 'Hippocampus'], 'It senses blood-borne toxins.'],
        ],
      },
    ],
  },
];
