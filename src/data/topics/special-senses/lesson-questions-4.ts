// Physiology → Special Senses: more practice questions for lesson 4 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/special-senses/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions4: Q[] = [
  // ─── S1 Processing in the retina ───────────────────────────────────
  mcq('lq4-1-1', 'retinal-processing', 'What is convergence in the rod pathway?', 'Many rods connect to one bipolar cell', ['One rod to one bipolar cell', 'One cone to many cells in healthy adults', 'Many cones to one cell'], { explanation: 'Slide 63.' }),
  mcq('lq4-1-2', 'retinal-processing', 'What does convergence give the rod pathway?', 'High sensitivity but poor detail', ['High detail but low sensitivity', 'Both high', 'Both low under normal resting conditions'], { explanation: 'The brain cannot tell which rod caught the light.' }),
  mcq('lq4-1-3', 'retinal-processing', 'How are cones connected at the fovea?', 'One cone to one bipolar cell and one ganglion cell', ['Many cones to one bipolar cell during quiet breathing', 'To amacrine cells only', 'Not connected'], { explanation: 'Sharp detail but needs more light.' }),
  mcq('lq4-1-4', 'retinal-processing', 'Why do we see detail by day and only outlines at night?', 'Cone pathways give acuity; rod pathways give sensitivity', ['Cones are more sensitive', 'Rods give acuity in the majority of normal healthy adults at rest', 'The fovea has only rods'], { explanation: 'A trade-off.' }),
  mcq('lq4-1-5', 'retinal-processing', 'What happens to an on-centre bipolar cell in light?', 'It depolarises, as glutamate falls and releases it from inhibition', ['It hyperpolarises', 'It is unchanged', 'It fires less in the majority of normal healthy adults at rest at rest'], { explanation: 'Glutamate inhibits it.' }),
  mcq('lq4-1-6', 'retinal-processing', 'What do horizontal cells provide?', 'The centre–surround arrangement', ['Colour vision during quiet breathing', 'Pupil control', 'Eye movement'], { explanation: 'Neighbouring photoreceptors are connected.' }),
  mcq('lq4-1-7', 'retinal-processing', 'What does the centre–surround arrangement signal?', 'Edges and contrast rather than overall brightness', ['Overall brightness', 'Colour in the majority of normal healthy adults at rest', 'Movement only'], { explanation: 'Slide text.' }),
  mcq('lq4-1-8', 'retinal-processing', 'Which retinal cells first fire action potentials?', 'Ganglion cells', ['Bipolar cells', 'Photoreceptors', 'Horizontal cells'], { explanation: 'They travel along the optic nerve.' }),
  // ─── S2 The optic pathway ──────────────────────────────────────────
  mcq('lq4-2-1', 'optic-pathway', 'Which retinal fibres cross at the optic chiasm?', 'Fibres from the nasal halves', ['Fibres from the temporal halves', 'All fibres', 'No fibres'], { explanation: 'Slide 68.' }),
  mcq('lq4-2-2', 'optic-pathway', 'Which fibres stay on the same side?', 'Fibres from the temporal halves', ['Nasal fibres', 'All fibres', 'None under normal resting conditions'], { explanation: 'They do not cross.' }),
  mcq('lq4-2-3', 'optic-pathway', 'What does each optic tract carry?', 'Information about the opposite half of the visual world from both eyes', ['All of one eye in the majority of normal healthy adults at rest at rest', 'The same half from one eye', 'Nothing'], { explanation: 'After the chiasm.' }),
  mcq('lq4-2-4', 'optic-pathway', 'Where do the optic tracts end?', 'The lateral geniculate nucleus of the thalamus', ['The superior colliculus', 'The pons in the majority of normal healthy adults at rest', 'The hypothalamus'], { explanation: 'A relay station.' }),
  mcq('lq4-2-5', 'optic-pathway', 'What carries signals from the thalamus to the cortex?', 'The optic radiations', ['The optic tract', 'The optic nerve', 'The chiasm in most cases'], { explanation: 'Through deep white matter.' }),
  mcq('lq4-2-6', 'optic-pathway', 'Where is the primary visual cortex?', 'The occipital lobe', ['The frontal lobe at rest', 'The parietal lobe', 'The temporal lobe'], { explanation: 'Where conscious vision begins.' }),
  mcq('lq4-2-7', 'optic-pathway', 'Light from the left visual field falls on which retinal halves?', 'Nasal half of the left eye and temporal half of the right eye', ['Temporal half of the left eye', 'Nasal half of the right eye in the majority of normal healthy adults at rest', 'Both nasal halves'], { explanation: 'The lens inverts the image.' }),
  // ─── S3 Visual field defects ───────────────────────────────────────
  mcq('lq4-3-1', 'field-defects', 'What does damage to one optic nerve cause?', 'Blindness in that eye', ['Loss of half the field in both eyes', 'Loss of the temporal fields', 'No loss'], { explanation: 'Before the chiasm.' }),
  mcq('lq4-3-2', 'field-defects', 'What does a lesion at the chiasm cause?', 'Bitemporal hemianopia', ['Homonymous hemianopia', 'Monocular blindness', 'Quadrantanopia'], { explanation: 'Crossing nasal fibres are lost.' }),
  mcq('lq4-3-3', 'field-defects', 'What commonly compresses the chiasm?', 'A pituitary tumour from below', ['A cerebellar tumour', 'A frontal tumour', 'A stroke during quiet breathing'], { explanation: 'Slide text.' }),
  mcq('lq4-3-4', 'field-defects', 'What does a right optic tract lesion cause?', 'Left homonymous hemianopia', ['Right homonymous hemianopia', 'Bitemporal hemianopia', 'Right eye blindness'], { explanation: 'The left half is lost in both eyes.' }),
  mcq('lq4-3-5', 'field-defects', 'What does partial optic radiation damage cause?', 'Loss of a quadrant of the field in both eyes', ['Total blindness under normal resting conditions', 'Loss of one eye', 'Tunnel vision'], { explanation: 'Slide text.' }),
  mcq('lq4-3-6', 'field-defects', 'What is bitemporal hemianopia sometimes called?', 'Tunnel vision', ['Night blindness', 'Colour blindness', 'Snow blindness'], { explanation: 'The outer halves are lost.' }),
];
