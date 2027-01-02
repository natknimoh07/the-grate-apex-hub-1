// A case from a recalled second-semester pharmacology mid-semester paper (file "Cology Midsem
// Rx27"). The answer choices were not recalled, so the three questions are asked as short answers.
import type { WrittenPaper, WrittenQuestion } from './types';

const STORY =
  'A 5-year-old boy has severe proportionate short stature. Bone age was delayed by approximately 3 years. On examination, frontal bossing, sparse and thin scalp hair, micrognathia, acromicria, and increased weight/height ratio were noted. An IGF-I generation test did not result in a significant change in the IGF-I concentration (3.0 to 5.6 ng/mL, retrospectively before and after GH). The child further underwent GH receptor sequencing, which showed he was homozygous for a previously reported mutation of the GH receptor.';

const item = (n: number, q: string, answer: string[]): WrittenQuestion => ({ id: `pharm2short-gh-${n}`, q, story: STORY, marks: 1, answer });

const CASE: WrittenPaper = {
  id: 'pharm2-gh-case',
  course: 'hb3pharm2',
  label: 'Systems Pharmacology II mid-semester: growth hormone case',
  about: 'A child with a faulty growth hormone receptor.',
  questions: [
    item(53, 'Which of the under listed medicines can induce clinical signs and symptoms comparable to the 5-year-old boy’s present condition?', [
      'A drug that takes away the action of growth hormone.',
      'Pegvisomant (a growth hormone receptor antagonist).',
      'Somatostatin analogues such as octreotide, lanreotide and pasireotide, and dopamine agonists such as cabergoline, which lower growth hormone release.',
    ]),
    item(54, 'Which of the medicines below is the most appropriate for his current condition?', [
      'Mecasermin (recombinant IGF-I).',
      'Growth hormone itself will not work, because his receptor does not respond, so the missing IGF-I is given directly.',
    ]),
    item(55, 'Which of the following is an unexpected side effect during pharmacotherapy in this patient?', [
      'Side effects of mecasermin to watch for include hypoglycaemia, tonsillar hypertrophy with snoring, hypoacusis, lipohypertrophy at injection sites and raised intracranial pressure.',
    ]),
  ],
};

export const PHARM2_WRITTEN: readonly WrittenPaper[] = [CASE];
