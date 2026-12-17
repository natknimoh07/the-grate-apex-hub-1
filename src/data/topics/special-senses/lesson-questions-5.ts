// Physiology → Special Senses: more practice questions for lesson 5 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/special-senses/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions5: Q[] = [
  // ─── S1 Colour vision ──────────────────────────────────────────────
  mcq('lq5-1-1', 'colour-vision', 'How is colour worked out?', 'By comparing the activity of three cone types', ['By one cone alone', 'By rods in the majority of normal healthy adults at rest', 'By the optic nerve'], { explanation: 'A single cone cannot tell colour.' }),
  mcq('lq5-1-2', 'colour-vision', 'What is trichromatic vision?', 'Colour vision from three cone types: red, green and blue', ['Vision from two cones', 'Vision from rods only', 'Vision from four cones in the majority of normal healthy adults at rest'], { explanation: 'Slide 74.' }),
  mcq('lq5-1-3', 'colour-vision', 'Which cones does yellow light stimulate?', 'Red and green about equally, blue hardly', ['Blue only under normal resting conditions', 'Red only', 'All equally'], { explanation: 'Slide text.' }),
  mcq('lq5-1-4', 'colour-vision', 'What is an anomalous trichromat?', 'Someone with all three pigments but one working abnormally', ['Someone missing one pigment', 'Someone with no cones in the majority of normal healthy adults at rest', 'Someone with a fourth pigment'], { explanation: 'Slide text.' }),
  mcq('lq5-1-5', 'colour-vision', 'What is a dichromat?', 'Someone completely lacking one cone pigment', ['Someone with all pigments', 'Someone with no pigments', 'Someone with two abnormal pigments in adults'], { explanation: 'Protanopia, deuteranopia or tritanopia.' }),
  mcq('lq5-1-6', 'colour-vision', 'What is protanopia?', 'Absence of the red pigment', ['Absence of the green pigment', 'Absence of the blue pigment', 'Absence of all pigments'], { explanation: 'Deuteranopia is green.' }),
  mcq('lq5-1-7', 'colour-vision', 'What is a monochromat?', 'Someone seeing only shades of grey', ['Someone seeing one colour in adults', 'Someone with excellent vision', 'Someone with two cones'], { explanation: 'No working cones or only one type.' }),
  mcq('lq5-1-8', 'colour-vision', 'Why are males more often colour blind?', 'The red and green pigment genes lie on the X chromosome', ['They have more cones', 'The genes are on the Y in the majority of normal healthy adults at rest', 'They have fewer rods'], { explanation: 'About 1 in 12 males.' }),
  mcq('lq5-1-9', 'colour-vision', 'Which test detects colour blindness?', 'Ishihara plates', ['Snellen chart', 'Amsler grid', 'Tonometry at rest'], { explanation: 'Slide 77.' }),
  // ─── S2 Dark and light adaptation ──────────────────────────────────
  mcq('lq5-2-1', 'adaptation', 'What is dark adaptation?', 'Increasing sensitivity after entering darkness', ['Decreasing sensitivity under normal resting conditions', 'Loss of colour', 'Pupil constriction'], { explanation: 'Pigment is rebuilt.' }),
  mcq('lq5-2-2', 'adaptation', 'Which receptors adapt first in the dark?', 'Cones, within minutes', ['Rods', 'Ganglion cells at rest', 'Bipolar cells'], { explanation: 'But they do not become very sensitive.' }),
  mcq('lq5-2-3', 'adaptation', 'How long until most dark adaptation is complete?', 'About 20 minutes', ['About 20 seconds', 'About 2 hours', 'About 5 minutes'], { explanation: 'Rods continue to improve longer.' }),
  mcq('lq5-2-4', 'adaptation', 'What is light adaptation?', 'Reduced sensitivity in bright light', ['Increased sensitivity', 'Pupil dilation', 'Eye closure under normal resting conditions'], { explanation: 'About five minutes.' }),
  mcq('lq5-2-5', 'adaptation', 'Why does vitamin A deficiency cause night blindness?', 'Less rhodopsin can be made', ['Cones are lost in most cases', 'The lens clouds', 'The pupil fails'], { explanation: 'Rhodopsin is made from vitamin A.' }),
  mcq('lq5-2-6', 'adaptation', 'What is nyctalopia?', 'Night blindness', ['Colour blindness', 'Tunnel vision', 'Double vision'], { explanation: 'Slide 83.' }),
  // ─── S3 The pupil ──────────────────────────────────────────────────
  mcq('lq5-3-1', 'pupil', 'What does the circular iris muscle do?', 'Constricts the pupil, under parasympathetic control', ['Dilates the pupil', 'Focuses the lens in the majority of normal healthy adults at rest', 'Moves the eye'], { explanation: 'The constrictor.' }),
  mcq('lq5-3-2', 'pupil', 'What does the radial iris muscle do?', 'Dilates the pupil, under sympathetic control', ['Constricts the pupil', 'Focuses the lens', 'Moves the lid under normal resting conditions'], { explanation: 'The dilator.' }),
  mcq('lq5-3-3', 'pupil', 'Why is atropine used before eye examinations?', 'It blocks parasympathetic supply and dilates the pupil', ['It constricts the pupil under normal resting conditions', 'It numbs the eye', 'It clears the lens'], { explanation: 'Slide 86.' }),
  mcq('lq5-3-4', 'pupil', 'What is the consensual light reflex?', 'The other pupil constricts when light enters one eye', ['The same pupil constricts', 'Both pupils dilate in the majority of normal healthy adults at rest', 'The lid closes'], { explanation: 'Slide 87.' }),
  mcq('lq5-3-5', 'pupil', 'Where do fibres for the light reflex leave the optic tract?', 'To the pretectal nucleus in the midbrain', ['To the lateral geniculate', 'To the pons', 'To the occipital cortex in healthy adults'], { explanation: 'Before the thalamus.' }),
  mcq('lq5-3-6', 'pupil', 'Which nerve carries the efferent pupillary signal?', 'The oculomotor nerve (III)', ['The optic nerve in most cases', 'The trochlear nerve', 'The abducens nerve'], { explanation: 'Via the ciliary ganglion.' }),
  mcq('lq5-3-7', 'pupil', 'What does a pupil that never constricts, whichever eye is lit, suggest?', 'A fault in its oculomotor nerve (outgoing side)', ['A fault in the optic nerve', 'A normal reflex in the majority of normal healthy adults at rest', 'A retinal fault'], { explanation: 'Slide text.' }),
  // ─── S4 Eye movements ──────────────────────────────────────────────
  mcq('lq5-4-1', 'eye-movements', 'What do eye movements aim to do?', 'Bring and keep the target on the fovea', ['Increase light entry', 'Change colour', 'Move the lens under normal resting conditions'], { explanation: 'Slide 92.' }),
  mcq('lq5-4-2', 'eye-movements', 'What are saccades?', 'Rapid jumps of gaze from one point to another', ['Slow tracking in the majority of normal healthy adults at rest', 'Convergence', 'Reflex counter-rotation'], { explanation: 'Once started, they cannot be changed.' }),
  mcq('lq5-4-3', 'eye-movements', 'What is smooth pursuit?', 'Slow tracking of a moving object', ['Rapid jumps', 'Convergence during quiet breathing', 'The vestibulo-ocular reflex'], { explanation: 'Keeps it on the fovea.' }),
  mcq('lq5-4-4', 'eye-movements', 'What are vergence movements?', 'The eyes turning in opposite directions for near and far targets', ['The eyes moving together', 'Rapid jumps', 'Head-evoked movements in the majority of normal healthy adults at rest'], { explanation: 'Convergence for near objects.' }),
  mcq('lq5-4-5', 'eye-movements', 'What does the vestibulo-ocular reflex do?', 'Moves the eyes opposite to head movement to keep the image still', ['Moves the eyes with the head in the majority of normal healthy adults at rest', 'Dilates the pupil', 'Closes the lid'], { explanation: 'Uses inner ear signals.' }),
  mcq('lq5-4-6', 'eye-movements', 'How many muscles move each eye?', 'Six', ['Four', 'Eight', 'Two'], { explanation: 'Four recti and two obliques.' }),
  mcq('lq5-4-7', 'eye-movements', 'What does the medial rectus do?', 'Turns the eye inwards', ['Turns it outwards', 'Raises it in most cases', 'Lowers it'], { explanation: 'Lateral rectus is outwards.' }),
  mcq('lq5-4-8', 'eye-movements', 'What do the oblique muscles mainly do?', 'Rotate the eye around its front-to-back axis', ['Move it inward', 'Move it outward', 'Move it up and down only during quiet breathing'], { explanation: 'Their action depends on eye position.' }),
];
