// Physiology → Renal Physiology: more practice questions for lesson 6 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/renal-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions6: Q[] = [
  // ─── S1 The bladder ────────────────────────────────────────────────
  mcq('lq6-1-1', 'bladder', 'What is micturition?', 'Emptying the bladder', ['Filling the bladder', 'Making urine in adults', 'Filtering plasma'], { explanation: 'Slide 98.' }),
  mcq('lq6-1-2', 'bladder', 'What epithelium lines the bladder?', 'Transitional epithelium', ['Simple squamous', 'Stratified columnar', 'Ciliated columnar at rest'], { explanation: 'It stretches from thick to thin.' }),
  mcq('lq6-1-3', 'bladder', 'What are rugae?', 'Folds of the lining that open out as the bladder fills', ['Muscle bundles in the majority of normal healthy adults at rest', 'Blood vessels', 'Sphincters'], { explanation: 'Slide text.' }),
  mcq('lq6-1-4', 'bladder', 'What is the detrusor muscle?', 'Smooth muscle bundles running in different directions', ['Skeletal muscle', 'Cardiac muscle in the majority of normal healthy adults at rest', 'The sphincter'], { explanation: 'It squeezes the bladder from all sides.' }),
  mcq('lq6-1-5', 'bladder', 'What is the internal sphincter?', 'Smooth muscle at the bladder neck, not under voluntary control', ['Skeletal muscle in the pelvic floor', 'The detrusor', 'The urethra in the majority of normal healthy adults at rest at rest'], { explanation: 'Slide 100.' }),
  mcq('lq6-1-6', 'bladder', 'What is the external sphincter?', 'Skeletal muscle around the urethra, under voluntary control', ['Smooth muscle at the neck in the majority of normal healthy adults at rest', 'The detrusor', 'The ureter'], { explanation: 'In the pelvic floor.' }),
  // ─── S2 Nerve supply ───────────────────────────────────────────────
  mcq('lq6-2-1', 'bladder-nerves', 'Where does the sympathetic supply to the bladder arise?', 'T12–L2', ['S2–S4', 'C3–C5 at rest', 'L5–S1'], { explanation: 'Via the hypogastric nerve.' }),
  mcq('lq6-2-2', 'bladder-nerves', 'What does the sympathetic supply do?', 'Favours storage: relaxes the detrusor and closes the internal sphincter', ['Contracts the detrusor', 'Opens the sphincter', 'Empties the bladder in the majority of normal healthy adults at rest at rest'], { explanation: 'β receptors relax, α receptors contract the neck.' }),
  mcq('lq6-2-3', 'bladder-nerves', 'Where does the parasympathetic supply arise?', 'S2–S4', ['T12–L2', 'C1–C2', 'L1–L3'], { explanation: 'Via the pelvic nerves.' }),
  mcq('lq6-2-4', 'bladder-nerves', 'What does the parasympathetic supply do?', 'Contracts the detrusor and relaxes the outlet', ['Relaxes the detrusor under normal resting conditions', 'Closes the sphincter', 'Stops emptying'], { explanation: 'Parasympathetic helps you pee.' }),
  mcq('lq6-2-5', 'bladder-nerves', 'Which nerve supplies the external sphincter?', 'The pudendal nerve from Onuf’s nucleus', ['The hypogastric nerve', 'The pelvic nerve during quiet breathing', 'The vagus'], { explanation: 'Voluntary control.' }),
  mcq('lq6-2-6', 'bladder-nerves', 'What do sensory fibres from the bladder report?', 'How stretched it is', ['Its temperature', 'Its pH', 'Its blood flow at rest'], { explanation: 'They produce the need to urinate.' }),
  // ─── S3 Storage ────────────────────────────────────────────────────
  mcq('lq6-3-1', 'storage-reflex', 'What happens to bladder pressure as volume grows?', 'It barely rises', ['It rises steeply', 'It falls', 'It doubles'], { explanation: 'Smooth muscle relaxes as stretched.' }),
  mcq('lq6-3-2', 'storage-reflex', 'Which centre promotes storage?', 'The storage centre in the pons', ['The cortex during quiet breathing', 'The cerebellum', 'The thalamus'], { explanation: 'It holds back parasympathetic outflow.' }),
  mcq('lq6-3-3', 'storage-reflex', 'What keeps the external sphincter contracted during filling?', 'Pudendal nerve signals', ['Pelvic nerve signals', 'Hypogastric signals at rest', 'Vagal signals'], { explanation: 'Slide 107.' }),
  mcq('lq6-3-4', 'storage-reflex', 'What is continence?', 'A relaxed filling bladder behind two closed sphincters', ['A contracting bladder', 'Open sphincters', 'An empty bladder in the majority of normal healthy adults at rest'], { explanation: 'The default state.' }),
  mcq('lq6-3-5', 'storage-reflex', 'What is needed for voiding?', 'Actively switching off the storage state', ['Nothing, it is automatic in healthy adults', 'Closing the sphincters', 'Relaxing the detrusor'], { explanation: 'Slide text.' }),
  // ─── S4 Voiding ────────────────────────────────────────────────────
  mcq('lq6-4-1', 'voiding-reflex', 'What is Barrington’s centre?', 'The pontine micturition centre', ['The storage centre', 'The cortex during quiet breathing', 'The sacral cord'], { explanation: 'It switches to voiding.' }),
  mcq('lq6-4-2', 'voiding-reflex', 'Which midbrain area receives bladder stretch signals?', 'The periaqueductal grey', ['The red nucleus', 'The substantia nigra', 'The tectum in most cases'], { explanation: 'Then on to the pontine centre.' }),
  mcq('lq6-4-3', 'voiding-reflex', 'What happens to sphincters during voiding?', 'Both relax', ['Both contract', 'Only the internal relaxes', 'Only the external relaxes'], { explanation: 'Sympathetic and pudendal outflow switch off.' }),
  mcq('lq6-4-4', 'voiding-reflex', 'What happens to the detrusor?', 'It contracts', ['It relaxes', 'It fills', 'It shortens only slightly'], { explanation: 'Parasympathetic outflow switches on.' }),
  mcq('lq6-4-5', 'voiding-reflex', 'What is the bladder pressure during filling?', 'About 5–10 cm H₂O', ['About 50–100 cm H₂O', 'About 0 cm H₂O', 'About 500 cm H₂O'], { explanation: 'It rises abruptly in micturition.' }),
  mcq('lq6-4-6', 'voiding-reflex', 'Why is voiding complete?', 'Positive feedback: contraction stimulates more stretch receptors', ['Negative feedback in the majority of normal healthy adults at rest', 'The sphincters stay closed', 'The cortex forces it'], { explanation: 'The reflex feeds itself.' }),
  mcq('lq6-4-7', 'voiding-reflex', 'What is the capacity of the adult bladder?', 'About 500 mL', ['About 50 mL', 'About 5 L at rest', 'About 5 mL'], { explanation: 'Slide 113.' }),
  mcq('lq6-4-8', 'voiding-reflex', 'What can the cortex do?', 'Suppress the reflex, especially by keeping the external sphincter closed', ['Start the filtering', 'Make urine', 'Close the ureters in the majority of normal healthy adults at rest at rest'], { explanation: 'Until the time and place are suitable.' }),
  mcq('lq6-4-9', 'voiding-reflex', 'Why do infants empty by reflex?', 'Cortical control has not yet developed', ['Their bladders are small only in adults', 'They have no sphincters', 'They produce more urine'], { explanation: 'Also seen after cord injury.' }),
];
