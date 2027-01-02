// Section F of the PHARM 587 autonomic question booklet: eight blanks on a diagram of a
// cholinergic nerve ending. The diagram is our own drawing of the one on the page; the model
// answers are written from the course and standard pharmacology, as the booklet prints no key.
import type { WrittenPaper } from './types';

const BLANK = 'Fill in the blank in the figure below (sites of drug action at the nicotinic cholinergic synapse):';
const DIAGRAM = '/figures/hb3/pharm587-synapse.svg';

const blank = (n: string, answer: string[]) => ({
  id: `pharm587-f-${n}`,
  q: `${BLANK} box ${n}.`,
  img: DIAGRAM,
  marks: 1,
  answer,
  lesson: 'hb3pharm1-cholinergic',
});

const PAPER: WrittenPaper = {
  id: 'pharm587-f',
  course: 'hb3pharm1',
  label: 'PHARM 587 autonomic booklet, Section F',
  about: 'A diagram of a cholinergic nerve ending with eight blanks to fill.',
  questions: [
    blank('i', ['Vesamicol, which blocks the carrier that loads acetylcholine into the vesicle.']),
    blank('ii', ['Choline acetyltransferase, the enzyme that makes acetylcholine from acetyl-CoA and choline.']),
    blank('iii', ['Acetylcholine stored in the vesicle (a loaded vesicle).']),
    blank('iv', ['Botulinum toxin, which stops exocytosis.', 'Aminoglycoside antibiotics and magnesium also reduce release.']),
    blank('v', ['Hemicholinium, which blocks the uptake of choline into the nerve ending.']),
    blank('vi', ['Non-depolarising (competitive) blockers, for example d-tubocurarine or pancuronium.', 'They block the nicotinic receptor after the synapse and the one on the nerve ending.']),
    blank('vii', ['A nicotinic agonist: nicotine, or the depolarising blocker suxamethonium (succinylcholine).']),
    blank('viii', ['Anticholinesterases, for example neostigmine or physostigmine, which stop the breakdown of acetylcholine.']),
  ],
};

const RECALLED: WrittenPaper = {
  id: 'pharm1-recalled-short',
  course: 'hb3pharm1',
  label: 'Pharmacology I recalled papers: short answers',
  about: 'Items students wrote down without all their answer choices.',
  questions: [
    {
      id: 'pharm1short-pdyn',
      q: 'The following statements talk about the pharmacodynamic effects of drugs. Which are true? (I) Many drugs act by binding to macromolecules (III) Drugs that don’t bind receptors have no pharmacological effect',
      marks: 1,
      answer: ['(I) is true: many drugs act by binding to macromolecules such as receptors, enzymes, carriers and ion channels.', '(III) is false: some drugs act without any receptor, such as antacids (chemical neutralisation) and mannitol (osmosis).'],
      lesson: 'hb3pharm1-targets',
      note: 'Statement (II) and the answer choices were not recalled.',
    },
    {
      id: 'pharm1short-trade',
      q: '… is the name of drug given by manufacturer',
      marks: 1,
      answer: ['The trade (brand or proprietary) name.'],
      lesson: 'hb3pharm1-intro',
    },
    {
      id: 'pharm1short-phpartition',
      q: 'The benefits of pH partition??',
      marks: 2,
      answer: [
        'A weak acid or base crosses membranes mainly in its un-ionised form, so it collects on the side where it is more ionised (ion trapping).',
        'Making the urine alkaline speeds the removal of weak acids such as aspirin; making it acidic speeds the removal of weak bases.',
        'It explains why weak acids are absorbed well from the stomach and why bases collect in acidic fluids.',
      ],
      lesson: 'hb3pharm1-pk-movement',
    },
  ],
};

export const PHARM1_WRITTEN: readonly WrittenPaper[] = [PAPER, RECALLED];
