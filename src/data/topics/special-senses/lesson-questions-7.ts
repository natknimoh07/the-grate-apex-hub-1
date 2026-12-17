// Physiology → Special Senses: more practice questions for lesson 7 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/special-senses/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions7: Q[] = [
  // ─── S1 Transduction ───────────────────────────────────────────────
  mcq('lq7-1-1', 'auditory-transduction', 'What bends the stereocilia in the cochlea?', 'Shearing between the basilar and tectorial membranes', ['Direct sound pressure', 'Blood flow in the majority of normal healthy adults at rest', 'Muscle contraction'], { explanation: 'The two membranes move differently.' }),
  mcq('lq7-1-2', 'auditory-transduction', 'What opens the mechanically gated channels?', 'Tip links stretched when the bundle bends toward the tallest stereocilia', ['Voltage', 'Acetylcholine', 'Calcium in the majority of normal healthy adults at rest in healthy adults'], { explanation: 'Slide text.' }),
  mcq('lq7-1-3', 'auditory-transduction', 'Which ion mainly enters the hair cell?', 'Potassium, from the potassium-rich endolymph', ['Sodium in the majority of normal healthy adults at rest', 'Chloride', 'Magnesium'], { explanation: 'Unusual: potassium usually flows out.' }),
  mcq('lq7-1-4', 'auditory-transduction', 'What happens when the bundle bends away from the tallest stereocilia?', 'The cell hyperpolarises', ['The cell depolarises', 'No change in healthy adults', 'The cell dies'], { explanation: 'Tip links slacken.' }),
  mcq('lq7-1-5', 'auditory-transduction', 'What does depolarisation open at the base of the hair cell?', 'Voltage-gated calcium channels', ['Sodium channels', 'Chloride channels', 'Potassium channels in most cases'], { explanation: 'Calcium triggers transmitter release.' }),
  mcq('lq7-1-6', 'auditory-transduction', 'Where does the transmitter act?', 'On the auditory nerve fibre', ['On the basilar membrane at rest', 'On the stapes', 'On the tectorial membrane'], { explanation: 'It produces a generator potential.' }),
  // ─── S2 Pitch ──────────────────────────────────────────────────────
  mcq('lq7-2-1', 'pitch', 'What does the place theory say?', 'Pitch is coded by which part of the basilar membrane vibrates most', ['Pitch is coded by firing rate', 'Pitch is coded by loudness in the majority of normal healthy adults at rest', 'Pitch is coded by the cortex'], { explanation: 'Proposed by von Helmholtz.' }),
  mcq('lq7-2-2', 'pitch', 'What does the frequency theory say?', 'Pitch is coded by the timing of nerve impulses', ['Pitch is coded by place', 'Pitch is coded by amplitude', 'Pitch is coded by the ossicles in healthy adults'], { explanation: 'Fibres fire in step with each wave.' }),
  mcq('lq7-2-3', 'pitch', 'What is the limitation of the frequency theory?', 'A nerve cannot fire more than a few hundred times per second', ['It only applies to loud sounds under normal resting conditions', 'It requires the cortex', 'It ignores low pitch'], { explanation: 'It fails for high pitches.' }),
  mcq('lq7-2-4', 'pitch', 'Which theory explains most pitch perception today?', 'The place principle', ['The frequency principle only', 'Neither', 'The volley principle only'], { explanation: 'With timing adding information at low frequencies.' }),
  mcq('lq7-2-5', 'pitch', 'Where does the base of the cochlea respond best?', 'High frequencies', ['Low frequencies', 'All frequencies', 'Loud sounds only'], { explanation: 'The membrane is stiff and narrow there.' }),
  // ─── S3 Central pathway ────────────────────────────────────────────
  mcq('lq7-3-1', 'auditory-pathway', 'Where do cochlear nerve fibres first end?', 'The cochlear nucleus on the same side', ['The inferior colliculus', 'The thalamus under normal resting conditions', 'The cortex'], { explanation: 'In the brainstem.' }),
  mcq('lq7-3-2', 'auditory-pathway', 'Where do signals from both ears first meet?', 'The superior olive', ['The cochlear nucleus', 'The thalamus', 'The cortex'], { explanation: 'It compares time and loudness at each ear.' }),
  mcq('lq7-3-3', 'auditory-pathway', 'What is the superior olive’s role?', 'Localising sound', ['Understanding speech', 'Detecting pitch', 'Hearing music'], { explanation: 'Slide 47.' }),
  order('lq7-3-4', 'auditory-pathway', 'Put the auditory pathway in order.', ['Cochlear nucleus', 'Lateral lemniscus', 'Inferior colliculus', 'Medial geniculate body', 'Auditory cortex'], { explanation: 'Slide text.' }),
  mcq('lq7-3-5', 'auditory-pathway', 'Where is the primary auditory cortex?', 'The temporal lobe', ['The occipital lobe', 'The frontal lobe', 'The parietal lobe'], { explanation: 'Slide text.' }),
  mcq('lq7-3-6', 'auditory-pathway', 'Why does a unilateral temporal lobe stroke not cause deafness in one ear?', 'The pathway is bilateral above the cochlear nuclei', ['The pathway is unilateral', 'The cochlea compensates', 'The other ear takes over completely in healthy adults'], { explanation: 'Slide 44.' }),
  mcq('lq7-3-7', 'auditory-pathway', 'What does a lesion of the cochlear nuclei cause?', 'Deafness in the same ear', ['Deafness in the opposite ear', 'No deafness', 'Bilateral deafness'], { explanation: 'Slide 44.' }),
  // ─── S4 Deafness ───────────────────────────────────────────────────
  mcq('lq7-4-1', 'deafness', 'What is conductive hearing loss?', 'Sound fails to reach the inner ear', ['Hair cells are damaged in most cases', 'The nerve is damaged', 'The cortex is damaged'], { explanation: 'Wax, fluid, perforated drum or fixed ossicles.' }),
  mcq('lq7-4-2', 'deafness', 'Is conductive loss often curable?', 'Yes, as the cause is mechanical', ['No, it is permanent', 'Only with implants in most cases', 'Only in children'], { explanation: 'Remove wax, treat infection or operate.' }),
  mcq('lq7-4-3', 'deafness', 'What is heard normally in conductive loss?', 'Sound conducted through the skull bone', ['Sound through air', 'Nothing', 'Low tones only under normal resting conditions'], { explanation: 'The inner ear is healthy.' }),
  mcq('lq7-4-4', 'deafness', 'What is sensorineural hearing loss?', 'Hair cells or the auditory nerve fail to respond', ['Sound is blocked in the canal during quiet breathing', 'Ossicles are fixed', 'The drum is perforated'], { explanation: 'Usually permanent.' }),
  mcq('lq7-4-5', 'deafness', 'What is presbycusis?', 'Age-related hearing loss, mainly of high frequencies', ['Conductive loss', 'Noise damage only in the majority of normal healthy adults at rest', 'Sudden loss'], { explanation: 'Affects the base of the cochlea.' }),
  mcq('lq7-4-6', 'deafness', 'Why is sensorineural loss usually permanent?', 'Human hair cells do not regrow', ['The nerve regrows slowly', 'The ossicles stiffen', 'Wax builds up in healthy adults'], { explanation: 'Hearing aids and implants can help.' }),
  mcq('lq7-4-7', 'deafness', 'What does an audiogram show?', 'The quietest sound heard at each frequency', ['Blood flow to the ear during quiet breathing', 'Pressure in the middle ear', 'Hair cell number'], { explanation: 'For air and bone conduction.' }),
];
