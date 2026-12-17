// Physiology → Special Senses: more practice questions for lesson 6 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/special-senses/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions6: Q[] = [
  // ─── S1 Three parts of the ear ─────────────────────────────────────
  mcq('lq6-1-1', 'ear-structure', 'What range of frequencies can the ear hear?', 'About 20–20,000 Hz', ['About 2–200 Hz', 'About 200–2000 Hz', 'About 20,000–200,000 Hz'], { explanation: 'Slide 1.' }),
  mcq('lq6-1-2', 'ear-structure', 'What does the outer ear do?', 'Collects sound', ['Transfers sound', 'Converts it to signals', 'Balances'], { explanation: 'The pinna and canal.' }),
  mcq('lq6-1-3', 'ear-structure', 'About how long is the ear canal?', 'About 3 cm', ['About 0.3 cm', 'About 30 cm', 'About 1 cm'], { explanation: 'It leads to the eardrum.' }),
  mcq('lq6-1-4', 'ear-structure', 'What does the Eustachian tube do?', 'Equalises air pressure across the eardrum', ['Makes wax', 'Carries sound under normal resting conditions', 'Drains tears'], { explanation: 'Connects the middle ear to the throat.' }),
  mcq('lq6-1-5', 'ear-structure', 'Which are the ossicles?', 'Malleus, incus and stapes', ['Cochlea, utricle and saccule', 'Pinna, canal and drum', 'Modiolus, helicotrema and window'], { explanation: 'Three tiny bones.' }),
  mcq('lq6-1-6', 'ear-structure', 'What fills the membranous labyrinth?', 'Endolymph', ['Perilymph', 'Air', 'Blood'], { explanation: 'Perilymph surrounds it.' }),
  mcq('lq6-1-7', 'ear-structure', 'Which parts of the inner ear serve balance?', 'The vestibule and semicircular canals', ['The cochlea', 'The oval window', 'The Eustachian tube during quiet breathing'], { explanation: 'The cochlea serves hearing.' }),
  // ─── S2 The cochlea ────────────────────────────────────────────────
  mcq('lq6-2-1', 'cochlea', 'How many turns does the cochlea make?', 'About 2¾', ['About 1', 'About 5', 'About 10'], { explanation: 'Around the modiolus.' }),
  mcq('lq6-2-2', 'cochlea', 'What are the three channels of the cochlea?', 'Scala vestibuli, scala media and scala tympani', ['Scala utricle, scala saccule and scala media at rest', 'Scala vestibuli, scala tympani and scala oval', 'Scala media only'], { explanation: 'Slide 12.' }),
  mcq('lq6-2-3', 'cochlea', 'Which scala contains endolymph?', 'The scala media', ['The scala vestibuli', 'The scala tympani', 'None'], { explanation: 'The others contain perilymph.' }),
  mcq('lq6-2-4', 'cochlea', 'Where does the scala vestibuli start?', 'At the oval window', ['At the round window', 'At the helicotrema', 'At the modiolus'], { explanation: 'The scala tympani ends at the round window.' }),
  mcq('lq6-2-5', 'cochlea', 'What separates the scala vestibuli from the scala media?', 'Reissner’s membrane', ['The basilar membrane', 'The tectorial membrane', 'The tympanic membrane'], { explanation: 'Slide text.' }),
  mcq('lq6-2-6', 'cochlea', 'What is the basilar membrane like at the base?', 'Narrow and stiff', ['Wide and floppy', 'Wide and stiff', 'Narrow and floppy'], { explanation: 'It vibrates best to high frequencies.' }),
  mcq('lq6-2-7', 'cochlea', 'Where do low frequencies vibrate the membrane most?', 'Near the apex', ['Near the base', 'Near the oval window', 'Near the round window'], { explanation: 'It is wider and more flexible there.' }),
  // ─── S3 The organ of Corti ─────────────────────────────────────────
  mcq('lq6-3-1', 'cochlea', 'Where does the organ of Corti sit?', 'On the basilar membrane', ['On the tectorial membrane', 'On Reissner’s membrane', 'On the eardrum'], { explanation: 'It contains rows of hair cells.' }),
  mcq('lq6-3-2', 'cochlea', 'What touches the tectorial membrane?', 'The stereocilia of the hair cells', ['The hair cell bodies', 'The auditory nerve in healthy adults', 'The basilar membrane'], { explanation: 'Slide 20.' }),
  mcq('lq6-3-3', 'cochlea', 'Which cells are the true receptors?', 'Inner hair cells', ['Outer hair cells', 'Supporting cells', 'Ganglion cells'], { explanation: 'Almost all sound information comes from them.' }),
  mcq('lq6-3-4', 'cochlea', 'What do outer hair cells do?', 'Amplify vibration by changing length (electromotility)', ['Send most signals to the brain', 'Make endolymph', 'Protect the nerve in the majority of normal healthy adults at rest'], { explanation: 'They sharpen pitch discrimination.' }),
  mcq('lq6-3-5', 'cochlea', 'What are tip links?', 'Filaments joining stereocilia tips that open channels when bent', ['Hair cell nuclei in the majority of normal healthy adults at rest', 'Fibres of the nerve', 'Membrane folds'], { explanation: 'Slide text.' }),
  mcq('lq6-3-6', 'cochlea', 'Which hair cells are easily damaged by loud noise?', 'Outer hair cells', ['Inner hair cells', 'Both equally', 'Neither'], { explanation: 'A common cause of hearing loss.' }),
  // ─── S4 Sound ──────────────────────────────────────────────────────
  mcq('lq6-4-1', 'sound', 'What is sound?', 'A pressure wave of compressions and rarefactions in air', ['An electromagnetic wave', 'A light wave in the majority of normal healthy adults at rest', 'A vibration in vacuum'], { explanation: 'Slide 28.' }),
  mcq('lq6-4-2', 'sound', 'How fast does sound travel in air?', 'About 340 m/s', ['About 34 m/s', 'About 3400 m/s', 'About 300,000 km/s'], { explanation: 'Slide text.' }),
  mcq('lq6-4-3', 'sound', 'What is heard as pitch?', 'Frequency', ['Amplitude', 'Wavelength only', 'Speed'], { explanation: 'More waves per second sounds higher.' }),
  mcq('lq6-4-4', 'sound', 'What is heard as loudness?', 'Amplitude', ['Frequency', 'Pitch', 'Speed'], { explanation: 'The size of the pressure change.' }),
  mcq('lq6-4-5', 'sound', 'What does a 10 dB increase mean?', 'Ten times more sound energy', ['Twice the energy', 'Ten dB of pitch', 'A hundred times less at rest'], { explanation: 'A logarithmic scale.' }),
  mcq('lq6-4-6', 'sound', 'Above what level can prolonged exposure damage hearing?', 'About 85 dB', ['About 15 dB', 'About 45 dB', 'About 140 dB only'], { explanation: 'Slide 30.' }),
  mcq('lq6-4-7', 'sound', 'In which frequency range is the ear most sensitive?', '500–4000 Hz, the speech band', ['20–100 Hz during quiet breathing', '10,000–20,000 Hz', '4000–10,000 Hz'], { explanation: 'Slide 31.' }),
  // ─── S5 Transmission of sound ──────────────────────────────────────
  mcq('lq6-5-1', 'sound-transmission', 'Why is a middle ear needed?', 'To overcome the air–fluid impedance mismatch', ['To make wax', 'To create balance under normal resting conditions', 'To equalise temperature'], { explanation: 'Otherwise most sound would be reflected.' }),
  mcq('lq6-5-2', 'sound-transmission', 'What is the sequence of vibration?', 'Eardrum → malleus → incus → stapes → oval window', ['Eardrum → stapes → incus → malleus', 'Oval window → eardrum → malleus', 'Pinna → stapes → eardrum under normal resting conditions'], { explanation: 'Slide text.' }),
  mcq('lq6-5-3', 'sound-transmission', 'How does the middle ear raise pressure?', 'The large eardrum concentrates force on the small oval window', ['The oval window is larger than the drum during quiet breathing', 'The Eustachian tube compresses air', 'The pinna amplifies sound'], { explanation: 'The ossicles add a lever.' }),
  mcq('lq6-5-4', 'sound-transmission', 'What bulges out when the stapes pushes in?', 'The round window membrane', ['The oval window', 'Reissner’s membrane at rest', 'The eardrum'], { explanation: 'Fluid cannot be squeezed.' }),
  mcq('lq6-5-5', 'sound-transmission', 'Which muscles stiffen the ossicular chain?', 'Stapedius and tensor tympani', ['Medial and lateral rectus', 'Stapes and incus', 'Masseter and temporalis at rest'], { explanation: 'The tympanic reflex.' }),
  mcq('lq6-5-6', 'sound-transmission', 'Why does the tympanic reflex not protect against explosions?', 'It takes a moment to start', ['It only works for high pitch', 'It reduces high frequency', 'The muscles are too weak'], { explanation: 'It cannot protect against sudden sounds.' }),
];
