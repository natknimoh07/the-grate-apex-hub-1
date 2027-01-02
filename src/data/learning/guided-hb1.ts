// HB1 lessons in "Learn by answering" and LAMLA mode. An HB1 lesson is pages of blocks (paragraphs,
// lists, tables, boxes, pictures) and a bank of questions, so its parts are built from those: the
// cards show the lesson's own blocks exactly as the reading does, a few at a time. Pure, for tests.
import { shapeLines } from '@/data/reading-blocks';
import { legacyToText } from '@/data/ai-study';
import { assemble, type GuidedLesson, type SectionInput, wordCount } from '@/data/learning/guided-parts';
import { boldWords, type LamlaSource } from '@/data/learning/lamla';
import { questionText, sectionMatcher } from '@/data/learning/section-match';
import type { Block, LegacyExtras, LegacySection } from '@/data/legacy-study';
import type { Question } from '@/data/questions';

/** The lesson markup as the marks of data/lesson-marks.ts (bold, italics, highlight). */
export const toMarks = (rich: string) =>
  rich
    .replace(/<frac><n>(.*?)<\/n><d>(.*?)<\/d><\/frac>/g, '($1)/($2)')
    .replace(/<\/?b>/g, '**')
    .replace(/<\/?mark>/g, '==')
    .replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

const plain = (rich: string) => toMarks(rich).replace(/\*\*|==/g, '');

/** Every block, including the ones inside boxes and steps. */
function flatten(blocks: readonly Block[]): Block[] {
  return blocks.flatMap((block) => [
    block,
    ...('blocks' in block && block.blocks ? flatten(block.blocks) : []),
    ...(block.k === 'cards' ? block.items.flatMap((item) => flatten(item.blocks)) : []),
  ]);
}

const textsOf = (block: Block): string[] => {
  if (block.k === 'p' || block.k === 'h') return [block.x];
  if (block.k === 'ul') return block.items;
  if (block.k === 'term') return [`<b>${block.name}</b>: ${block.def}`];
  return shapeLines(block);
};

/** HB1 pages are long: bigger cards than HB2's, so there are fewer taps. */
const CARD_WORDS = 160;

const blockText = (blocks: readonly Block[]) => legacyToText('', [{ title: '', blocks: blocks as Block[] }]);

/** A section's blocks, packed into cards. A heading stays with what follows it. */
function cardsOf(blocks: readonly Block[]): Block[][] {
  const cards: Block[][] = [];
  let size = 0;
  for (const block of blocks) {
    const words = wordCount(blockText([block]));
    const last = cards[cards.length - 1];
    if (last && (size + words <= CARD_WORDS || last[last.length - 1].k === 'h')) {
      last.push(block);
      size += words;
    } else {
      cards.push([block]);
      size = words;
    }
  }
  return cards;
}

const marked = (blocks: readonly Block[]) => flatten(blocks).flatMap(textsOf).flatMap((text) => [...text.matchAll(/<mark>(.*?)<\/mark>/g)].map((match) => match[1]));

export type Hb1Study = {
  courseId: string;
  lessonId: string;
  title: string;
  description: string;
  sections: readonly LegacySection[];
  extras?: LegacyExtras;
};

/** `questions` are the lesson's practice questions; past ones (`past`) are kept for the last round where they can be. */
export function guidedHb1(lesson: Hb1Study, questions: readonly Question[]): GuidedLesson {
  const sections = lesson.sections;
  const matcher = sectionMatcher(sections.map((section) => ({ title: plain(section.title), paragraphs: [blockText(section.blocks)] })));
  const own: Question[][] = sections.map(() => []);
  const past: Question[][] = sections.map(() => []);
  for (const question of questions) (question.past ? past : own)[matcher.best(questionText(question)).index].push(question);

  const input: SectionInput[] = sections.map((section, i) => {
    const groups = cardsOf(section.blocks);
    const title = plain(section.title);
    return {
      title,
      cards: groups.map((blocks, n) => ({ type: 'learn' as const, title: groups.length > 1 ? `${title} (${n + 1} of ${groups.length})` : title, body: [], blocks })),
      cardTexts: groups.map((blocks) => `${title} ${blockText(blocks)}`),
      authored: [],
      // A section with no question of its own practises its past questions.
      bank: own[i].length ? own[i] : past[i],
      recalls: [],
      points: marked(section.blocks).map(toMarks),
    };
  });
  return assemble({ topicId: lesson.courseId, lessonId: lesson.lessonId, title: lesson.title, description: lesson.description }, input);
}

export function lamlaSourceHb1(lesson: Hb1Study): LamlaSource {
  return {
    about: lesson.description,
    sections: lesson.sections.map((section) => {
      const blocks = flatten(section.blocks);
      const texts = blocks.flatMap(textsOf).map(toMarks);
      const paragraphs = blocks.flatMap((block) => (block.k === 'p' ? [toMarks(block.x)] : []));
      return {
        title: plain(section.title),
        highlights: marked(section.blocks).map(plain),
        keyPoints: texts.filter((text) => text.includes('**') && wordCount(text) <= 45),
        paragraphs,
        explain: texts,
        tables: blocks.flatMap((block) => (block.k === 'table' ? [{ head: block.head, rows: block.rows }] : [])),
      };
    }),
    listed: (lesson.extras?.facts ?? []).flatMap((group) => group.lines.map(toMarks)),
    terms: lesson.sections.flatMap((section) => [
      ...flatten(section.blocks).flatMap((block) => (block.k === 'term' ? [plain(block.name)] : [])),
      ...boldWords(flatten(section.blocks).flatMap(textsOf).map(toMarks)),
    ]),
    confusions: [],
  };
}
