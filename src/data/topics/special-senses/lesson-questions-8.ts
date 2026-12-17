// Physiology → Special Senses: more practice questions for lesson 8 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/special-senses/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions8: Q[] = [
  // ─── S1 Overview ───────────────────────────────────────────────────
  mcq('lq8-1-1', 'vestibular-overview', 'What does the vestibular system detect?', 'The position and motion of the head', ['Sound', 'Light under normal resting conditions', 'Smell'], { explanation: 'Balance and motion.' }),
  mcq('lq8-1-2', 'vestibular-overview', 'Where is it located?', 'In the inner ear next to the cochlea', ['In the middle ear', 'In the outer ear', 'In the brainstem during quiet breathing'], { explanation: 'It uses hair cells like the cochlea.' }),
  mcq('lq8-1-3', 'vestibular-overview', 'What do the semicircular canals detect?', 'Angular acceleration (rotation)', ['Linear acceleration in most cases', 'Sound', 'Gravity only'], { explanation: 'Nodding, shaking or turning.' }),
  mcq('lq8-1-4', 'vestibular-overview', 'What do the otolith organs detect?', 'Linear acceleration and head tilt', ['Rotation', 'Sound under normal resting conditions', 'Light'], { explanation: 'The utricle and saccule.' }),
  mcq('lq8-1-5', 'vestibular-overview', 'What stimulates vestibular hair cells?', 'Head movement', ['Sound', 'Light', 'Chemicals at rest'], { explanation: 'Not sound.' }),
  // ─── S2 Semicircular canals ────────────────────────────────────────
  mcq('lq8-2-1', 'semicircular-canals', 'How are the three canals arranged?', 'At roughly right angles to each other', ['In parallel under normal resting conditions', 'In a single plane', 'In a spiral'], { explanation: 'They detect rotation in any direction.' }),
  mcq('lq8-2-2', 'semicircular-canals', 'What is the ampulla?', 'A swelling at one end of each canal', ['A hair cell', 'A membrane under normal resting conditions', 'A nerve'], { explanation: 'It holds the crista ampullaris.' }),
  mcq('lq8-2-3', 'semicircular-canals', 'What is the crista ampullaris?', 'A ridge of hair cells in the ampulla', ['A membrane', 'A fluid', 'A bone under normal resting conditions'], { explanation: 'Its stereocilia are in the cupula.' }),
  mcq('lq8-2-4', 'semicircular-canals', 'What is the cupula?', 'A jelly-like flap that blocks the ampulla', ['A fluid in the majority of normal healthy adults at rest', 'A bone', 'A nerve'], { explanation: 'Like a swing door.' }),
  mcq('lq8-2-5', 'semicircular-canals', 'Why does the fluid lag when the head turns?', 'Inertia', ['Gravity', 'Pressure', 'Heat'], { explanation: 'Like water in a turned glass.' }),
  mcq('lq8-2-6', 'semicircular-canals', 'What does bending towards the kinocilium do?', 'Depolarises the hair cell', ['Hyperpolarises it', 'No effect in healthy adults', 'Kills it'], { explanation: 'Bending away hyperpolarises.' }),
  mcq('lq8-2-7', 'semicircular-canals', 'How can a single canal signal both directions?', 'The nerve fires steadily at rest and changes up or down', ['It has two nerves', 'It fires only one way', 'It uses two cupulae in the majority of normal healthy adults at rest'], { explanation: 'Hair cells release transmitter all the time.' }),
  mcq('lq8-2-8', 'semicircular-canals', 'Why do you feel dizzy after spinning then stopping?', 'Moving fluid bends the cupula the other way, giving the opposite sense of spin', ['The cupula breaks in the majority of normal healthy adults at rest in most cases', 'The cochlea over-responds', 'Blood pressure falls'], { explanation: 'Slide text.' }),
  // ─── S3 Otolith organs ─────────────────────────────────────────────
  mcq('lq8-3-1', 'otolith-organs', 'What is the macula?', 'A patch of hair cells in the utricle or saccule', ['A ridge in the canals', 'The cochlear duct under normal resting conditions', 'The oval window'], { explanation: 'Slide text.' }),
  mcq('lq8-3-2', 'otolith-organs', 'What are otoconia?', 'Calcium carbonate crystals on the otolith membrane', ['Hair cells', 'Nerve fibres', 'Fluid droplets in the majority of normal healthy adults at rest'], { explanation: 'They make the membrane heavy.' }),
  mcq('lq8-3-3', 'otolith-organs', 'Why do they respond to gravity and acceleration?', 'They are denser than the surrounding fluid', ['They are lighter under normal resting conditions', 'They are magnetic', 'They are muscular'], { explanation: 'The membrane lags or is pulled sideways.' }),
  mcq('lq8-3-4', 'otolith-organs', 'What does the utricle sense?', 'Horizontal movements and head tilt', ['Vertical movements', 'Sound under normal resting conditions', 'Rotation'], { explanation: 'Its macula lies roughly horizontally.' }),
  mcq('lq8-3-5', 'otolith-organs', 'What does the saccule sense?', 'Vertical movements, as in a lift', ['Horizontal movements', 'Rotation', 'Sound under normal resting conditions'], { explanation: 'Its macula lies roughly vertically.' }),
  mcq('lq8-3-6', 'otolith-organs', 'How do the two organs signal any direction?', 'Hair cells point in many different directions', ['They rotate in the majority of normal healthy adults at rest', 'They use three nerves', 'They use the cochlea'], { explanation: 'Slide text.' }),
  // ─── S4 Central connections ────────────────────────────────────────
  mcq('lq8-4-1', 'vestibular-pathway', 'Which nerve carries vestibular signals?', 'The vestibular part of cranial nerve VIII', ['The facial nerve', 'The trigeminal nerve during quiet breathing', 'The vagus'], { explanation: 'To the vestibular nuclei.' }),
  mcq('lq8-4-2', 'vestibular-pathway', 'What do the vestibulospinal tracts do?', 'Adjust neck, trunk and limb muscles to correct posture', ['Move the eyes', 'Carry sound', 'Control the heart in the majority of normal healthy adults at rest'], { explanation: 'When we start to fall.' }),
  mcq('lq8-4-3', 'vestibular-pathway', 'What does the medial longitudinal fasciculus link?', 'The vestibular nuclei with the eye muscle nuclei', ['The cochlea with the cortex during quiet breathing', 'The spinal cord with the thalamus', 'The pons with the cerebellum'], { explanation: 'It produces the vestibulo-ocular reflex.' }),
  mcq('lq8-4-4', 'vestibular-pathway', 'What does the vestibulo-ocular reflex do?', 'Turns the eyes equally and opposite to head movement', ['Turns the eyes with the head', 'Dilates the pupil in the majority of normal healthy adults at rest', 'Closes the eyes'], { explanation: 'Our view stays steady.' }),
  mcq('lq8-4-5', 'vestibular-pathway', 'What is vertigo?', 'A false sense of movement or spinning', ['Loss of hearing', 'Blurred vision', 'Loss of balance only in healthy adults'], { explanation: 'From disturbed signals.' }),
  mcq('lq8-4-6', 'vestibular-pathway', 'What is nystagmus?', 'Rhythmic jerking movement of the eyes', ['Double vision under normal resting conditions', 'A droopy eyelid', 'Blindness'], { explanation: 'Slide 72.' }),
];
