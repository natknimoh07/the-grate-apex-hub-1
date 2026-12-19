// Special Senses → easier reading (owner, 2026-12-07). The engine and the rules are in
// src/data/lesson-polish.ts. Keys are "<lesson number>.<section index>"; `hl` is [teaching paragraph,
// sentence]; `teach` replaces a teaching paragraph with a list written out again, fact for fact.
import { makePolish, type SectionPolish } from '@/data/lesson-polish';
import type { Meanings } from '@/data/spell-out';

const MEANINGS: Meanings = [
  ['cGMP', 'cyclic guanosine monophosphate'],
  ['GMP', 'guanosine monophosphate'],
  ['CNG', 'cyclic nucleotide–gated'],
  ['GCAP', 'guanylyl cyclase–activating protein'],
  ['LGN', 'lateral geniculate nucleus'],
  ['MET', 'mechanoelectrical transduction'],
  ['TRPM5', 'transient receptor potential channel M5'],
  ['GPCR', 'G-protein-coupled receptor'],
  ['GPCRs', 'G-protein-coupled receptors'],
  ['PLC', 'phospholipase C'],
  ['IP₃', 'inositol trisphosphate'],
  ['DAG', 'diacylglycerol'],
  ['UV', 'ultraviolet'],
  ['CaCO₃', 'calcium carbonate'],
  ['T1R1', 'taste receptor type 1, member 1'],
  ['T1R2', 'taste receptor type 1, member 2'],
  ['T1R3', 'taste receptor type 1, member 3'],
  ['T2R', 'taste receptor type 2'],
  ['PKD2L1', 'polycystic kidney disease 2–like 1 channel'],
  ['TRP', 'transient receptor potential'],
  ['dB', 'decibels'],
  ['Hz', 'hertz'],
];

export const POLISH: Record<string, SectionPolish> = {
  // ── Lesson 1: Structure of the eye
  '1.0': {
    hl: [1, 0],
    bold: ['400 nm', 'three layers', 'sclera', 'choroid', 'retina'],
    teach: {
      2: 'Its wall is built of **three layers**, each with one of these jobs:\n1. An outer protective coat: the **sclera**, with the clear **cornea** in front.\n2. A middle layer that carries blood and absorbs stray light: the **choroid**.\n3. An inner layer that detects light: the **retina**.\nThe next sections take these in turn.',
    },
  },
  '1.1': {
    teach: {
      0: '- ==The **outer coat**, the **sclera**, is the tough white of the eye.== It protects the delicate contents and keeps the eyeball’s shape, so the focusing distances stay fixed. At the front it becomes the **cornea**, which is clear so that light can enter. The cornea is curved, and as we will see, it does most of the eye’s focusing. At the back, the sclera is pierced by the optic nerve.',
      1: '- The **middle coat**, the **choroid**, is full of blood vessels that nourish the eye, especially the outer layers of the retina. It is also rich in the dark pigment melanin, which absorbs light that has passed through the retina so it does not reflect back and blur the image, just as the inside of a camera is painted black. At the front, the middle coat forms the **ciliary body**, which holds the lens by fine suspensory ligaments (zonules) and changes its shape, and the **iris**, the coloured ring whose muscles adjust the size of the pupil.',
      2: '- The **inner coat**, the **retina**, contains the light receptors, rods and cones, and the nerve cells that begin processing the image. It covers the back of the eye except at the **optic disc**, where the nerve fibres leave; there are no receptors there, so it forms a blind spot. Near the centre is a yellowish area, the **macula lutea**, and at its centre a small pit, the **fovea**, packed with cones only. This is where vision is sharpest, which is why we move our eyes to bring whatever we want to see onto the fovea.',
    },
  },
  '1.2': { hl: [1, 1], bold: ['vitreous humour', 'lens', 'conjunctiva', 'lacrimal'] },
  '1.3': { hl: [0, 1], bold: ['aqueous humour', 'ciliary body', 'canal of Schlemm', 'glaucoma'] },
  // ── Lesson 2: Focusing
  '2.0': { hl: [0, 1], bold: ['refraction', 'cornea', 'aqueous humour', 'lens', 'vitreous humour'] },
  '2.1': { hl: [1, 0], bold: ['accommodation', 'ciliary muscle', 'suspensory ligaments', 'presbyopia'] },
  '2.2': {
    hl: [0, 1],
    teach: {
      1: '- **Myopia**, or short-sightedness: the eye focuses too strongly for its length: the eyeball is too long, or the cornea or lens too curved. Light from distant objects comes to a focus in front of the retina and is blurred again by the time it reaches it. Near objects, whose light needs more bending anyway, are seen clearly. It is corrected with **concave (diverging)** lenses, which spread light out a little so that the eye’s too-strong focus lands on the retina.',
      2: '- **Hyperopia**, or long-sightedness: the eye focuses too weakly: the eyeball is too short, or the cornea or lens too flat. Light would come to a focus behind the retina. Young people can make up for this by accommodating, but this is tiring, and near objects become hard to see. It is corrected with **convex (converging)** lenses, which add focusing power.',
      3: '- **Astigmatism**: the cornea or lens is not evenly curved, more like a spoon than a ball, so light in one direction is bent more than light in another, and no single sharp focus forms. It is corrected with lenses curved differently in different directions to cancel out the uneven curvature.',
    },
  },
  '2.3': { hl: [0, 1], bold: ['crystallins', 'cataract'] },
  // ── Lesson 3: The retina and phototransduction
  '3.0': { hl: [1, 0], bold: ['five kinds of nerve cell', 'photoreceptors', 'pigment epithelium', 'ganglion cells', 'fovea'] },
  '3.1': { hl: [0, 0], bold: ['rods', 'cones', 'rhodopsin', '11-cis retinal', 'opsin'] },
  '3.2': { hl: [0, 1], bold: ['cyclic GMP', 'dark current', 'glutamate', '−30 mV'] },
  '3.3': { hl: [0, 0], bold: ['metarhodopsin II', 'transducin', 'phosphodiesterase', 'hyperpolarises'] },
  '3.4': { hl: [1, 0], bold: ['calcium', 'recoverin', 'rhodopsin kinase'] },
  // ── Lesson 4: Visual processing and the optic pathway
  '4.0': { hl: [0, 1], bold: ['convergence', 'on-centre', 'off-centre', 'centre–surround'] },
  '4.1': { hl: [1, 1], bold: ['optic chiasm', 'lateral geniculate nucleus', 'optic radiations', 'visual cortex'] },
  '4.2': {
    hl: [0, 1],
    teach: {
      1: 'Where the damage lies decides what is lost:\n- **Before the chiasm**, each optic nerve carries all the fibres from one eye, so damage to it causes blindness in that eye only.\n- **At the chiasm**, only the crossing fibres from the nasal halves of the retinas are affected. These see the temporal (outer) halves of the visual fields, so a lesion there, typically a pituitary tumour pressing up from below, takes away the outer half of vision in both eyes: **bitemporal hemianopia**, or tunnel vision.',
      2: '- **Behind the chiasm**, each optic tract carries the information about the opposite half of the world from both eyes, so damage to the right optic tract causes loss of the left half of the visual field in both eyes: a **left homonymous hemianopia**.\n- **Further back**, the fibres fan out in the optic radiations, so damage to only part of the radiation removes only part of that half field, typically one quarter (a quadrant) in both eyes.',
    },
  },
  // ── Lesson 5: Colour, adaptation, the pupil and eye movements
  '5.0': {
    hl: [0, 0],
    teach: {
      1: 'If one type of cone pigment is faulty, colour vision is altered:\n- A person with all three pigments but one working abnormally is an **anomalous trichromat**.\n- One who completely lacks one pigment is a **dichromat**, named by the missing cone (**protanopia** for red, **deuteranopia** for green, **tritanopia** for blue).\n- A person with no working cones, or only one type, is a **monochromat**, who sees only shades of grey.',
    },
  },
  '5.1': { hl: [1, 0], bold: ['dark adaptation', 'light adaptation', 'vitamin A', 'night blindness'] },
  '5.2': { hl: [1, 0], bold: ['direct light reflex', 'consensual', 'pretectal nucleus', 'Edinger–Westphal'] },
  '5.3': {
    hl: [0, 1],
    teach: {
      1: 'There are **four main kinds** of eye movement:\n- **Saccades** are rapid jumps that move the gaze from one point to another, as when reading or looking around a room; once started they cannot be changed.\n- **Smooth pursuit** is a slower tracking movement that follows a moving object, keeping it on the fovea.\n- **Vergence** movements turn the two eyes in opposite directions, inwards (convergence) for near objects and outwards for distant ones, so that both foveae point at the same target.\n- **Vestibulo-ocular reflexes** move the eyes equally and opposite to any head movement, using signals from the inner ear, so the image stays still on the retina while we walk or turn our heads.',
    },
  },
  // ── Lesson 6: The ear and transmission of sound
  '6.0': { hl: [0, 1], bold: ['pinna', 'eardrum', 'ossicles', 'Eustachian tube', 'labyrinth', 'perilymph', 'endolymph'] },
  '6.1': { hl: [2, 0], bold: ['scala vestibuli', 'scala tympani', 'cochlear duct', 'basilar membrane'] },
  '6.2': { hl: [0, 0], bold: ['inner hair cells', 'outer hair cells', 'electromotility', 'tectorial membrane'] },
  '6.3': { hl: [1, 1], bold: ['frequency', 'amplitude', 'decibel', 'hertz'] },
  '6.4': { hl: [0, 1], bold: ['impedance matching', 'ossicles', 'stapes', 'oval window', 'stapedius', 'tensor tympani'] },
  // ── Lesson 7: Hearing
  '7.0': { hl: [0, 0], bold: ['tip links', 'endolymph', 'potassium', 'transmitter'] },
  '7.1': { hl: [0, 1], bold: ['place theory', 'frequency theory', 'volley'] },
  '7.2': { hl: [0, 0], bold: ['cochlear nucleus', 'superior olivary', 'lateral lemniscus', 'inferior colliculus', 'medial geniculate', 'auditory cortex'] },
  '7.3': { hl: [0, 0], bold: ['conductive hearing loss', 'sensorineural hearing loss', 'audiogram'] },
  // ── Lesson 8: The vestibular system
  '8.0': { hl: [0, 0], bold: ['semicircular canals', 'otolith organs', 'utricle', 'saccule'] },
  '8.1': { hl: [1, 0], bold: ['cupula', 'crista ampullaris', 'kinocilium', 'inertia'] },
  '8.2': { hl: [0, 0], bold: ['macula', 'otoliths', 'otolithic membrane'] },
  '8.3': { hl: [0, 1], bold: ['vestibular nuclei', 'vestibulospinal', 'medial longitudinal fasciculus', 'vertigo'] },
  // ── Lesson 9: Taste
  '9.0': { hl: [0, 0], bold: ['chemical senses', 'flavour'] },
  '9.1': { hl: [1, 0], bold: ['sweet', 'sour', 'salty', 'bitter', 'umami'] },
  '9.2': { hl: [0, 0], bold: ['taste bud', 'type I', 'type II', 'type III', 'papillae'] },
  '9.3': { hl: [0, 0], bold: ['gustducin', 'sodium channels', 'depolarisation'] },
  '9.4': { hl: [1, 0], bold: ['facial', 'glossopharyngeal', 'vagus', 'nucleus of the solitary tract'] },
  // ── Lesson 10: Smell
  '10.0': { hl: [2, 0], bold: ['volatile', 'olfactory epithelium', 'olfactory receptor neurons'] },
  '10.1': { hl: [1, 0], bold: ['G protein', 'cyclic AMP', 'chloride', 'calcium'] },
  '10.2': { hl: [1, 0], bold: ['olfactory bulb', 'glomeruli', 'mitral cells', 'olfactory tract', 'thalamus'] },
};

/** A reading section polished: lists, highlight, bold key words, short forms spelled out. */
export const polishChunk = makePolish(MEANINGS, POLISH);
