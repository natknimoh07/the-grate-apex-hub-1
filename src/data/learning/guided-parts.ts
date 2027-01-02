// "Learn by answering", in parts (owner, 2026-12-23: "with just that route can learners learn … 80%
// of the stuff without reading the sections" — they could not: the hand-written steps covered about a
// third of the reading). Every reading section of an HB2 lesson now becomes a short part:
//
//   guess first (one question) → the section's facts on small cards, each followed by questions on it
//   → say it in your own words (recall)
//
// Nothing new is written here: the cards are the section's own text (lecture facts, lists, table,
// terms, pictures, past-paper statements and common confusions, with the teaching explanation, the
// section's notes and what the textbook adds, all shown), and the questions are the lesson's own checkpoints and quiz bank. A section with no
// question of its own (some picture pages) joins the part before it. Pure, for tests
// (tests/guided-lessons.test.mjs); the same input always gives the same steps, so a saved place in a
// lesson means the same step on every device.
import { illustrationsFor } from '@/data/illustrations';
import { markSegments, statementsOf, stripMarks } from '@/data/lesson-marks';
import { chunkFigures, type InteractiveStep, type Lesson, type LessonChunk, type RecallPrompt } from '@/data/lesson-types';
import { contentWords, questionText, sectionMatcher } from '@/data/learning/section-match';
import type { Question } from '@/data/questions';

/** Raise this when the way parts are built changes, so half-finished lessons start again cleanly. */
export const GUIDED_VERSION = 2;

export type GuidedPart = {
  title: string;
  /** The reading sections this part teaches (0-based). */
  sections: number[];
  /** Its steps: from (included) to (not included). */
  from: number;
  to: number;
};

export type GuidedLesson = { steps: InteractiveStep[]; parts: GuidedPart[] };

type Learn = Extract<InteractiveStep, { type: 'learn' }>;
type Ask = Extract<InteractiveStep, { type: 'ask' }>;

export const CARD_WORDS = 90;
export const wordCount = (text: string) => stripMarks(text).split(/\s+/).filter(Boolean).length;

/** The paragraphs of a section's facts, packed into small cards. */
function packed(units: readonly string[]): string[][] {
  const cards: string[][] = [];
  let size = 0;
  for (const unit of units) {
    const words = wordCount(unit);
    const last = cards[cards.length - 1];
    if (last && size + words <= CARD_WORDS) {
      last.push(unit);
      size += words;
    } else {
      cards.push([unit]);
      size = words;
    }
  }
  return cards;
}

/** A key point already said by the paragraphs is not shown twice. */
function saysSomethingNew(point: string, said: ReadonlySet<string>) {
  const words = contentWords(point);
  return words.length === 0 || words.filter((word) => said.has(word)).length / words.length < 0.8;
}

const highlightOf = (chunk: LessonChunk): string | undefined =>
  /==([^=]+)==/.exec([...(chunk.teach ?? []), ...(chunk.paragraphs ?? [])].join(' '))?.[1];

/** One section's learn cards (before its questions are placed among them). */
function sectionCards(lesson: Lesson, chunk: LessonChunk, index: number, asked: string[], confusions: NonNullable<Lesson['confusions']>): Learn[] {
  const paragraphs = chunk.paragraphs?.length ? chunk.paragraphs : (chunk.teach ?? []);
  const said = new Set(contentWords(paragraphs.join(' ')));
  const extra = (chunk.keyPoints ?? []).filter((point) => saysSomethingNew(point, said));
  const units = [...paragraphs, ...(extra.length ? [extra.map((point) => `- ${point}`).join('\n')] : [])];
  const bodies = packed(units);
  if (!bodies.length) bodies.push([]);

  const figures = chunkFigures(chunk);
  const images = illustrationsFor(lesson.id, chunk.title, index + 1).filter((item) => !item.tapOnly);
  const highlight = highlightOf(chunk);
  // The explanation is read, not tapped open: its paragraphs are shared across the section's cards, in order.
  const teaching = chunk.paragraphs?.length ? (chunk.teach ?? []) : [];
  const explainOf = bodies.map((_, n) => teaching.filter((_, i) => Math.floor((i * bodies.length) / teaching.length) === n));
  // Each note goes on the card whose words it is most about, so a warning sits beside its fact.
  const cardWords = bodies.map((body, n) => new Set(contentWords([...body, ...explainOf[n]].join(' '))));
  const notesOf: NonNullable<Learn['notes']>[] = bodies.map(() => []);
  for (const note of chunk.notes ?? []) {
    const words = contentWords(note.text);
    const scores = cardWords.map((set) => words.filter((word) => set.has(word)).length);
    notesOf[scores.indexOf(Math.max(...scores))].push(note);
  }
  return bodies.map((body, n) => {
    const first = n === 0;
    const last = n === bodies.length - 1;
    return {
      type: 'learn' as const,
      title: bodies.length > 1 ? `${chunk.title} (${n + 1} of ${bodies.length})` : chunk.title,
      body,
      sourceRefs: chunk.sourceRefs,
      ...(first && images.length ? { images } : {}),
      ...(explainOf[n].length ? { explain: explainOf[n] } : {}),
      ...(notesOf[n].length ? { notes: notesOf[n] } : {}),
      ...(last && chunk.textbookNote ? { textbookNote: chunk.textbookNote } : {}),
      ...(last && figures.length ? { figures } : {}),
      ...(last && chunk.steps?.length ? { steps: chunk.steps } : {}),
      ...(last && chunk.terms?.length ? { terms: chunk.terms } : {}),
      ...(last && chunk.table ? { table: chunk.table } : {}),
      ...(last && highlight ? { keyPoint: stripMarks(highlight) } : {}),
      ...(last && asked.length ? { asked } : {}),
      ...(last && confusions.length ? { confusions } : {}),
    };
  });
}

const isDiagram = (question: Question) => Boolean(question.figure);
const isAssertion = (question: Question) => question.type === 'choice' && Boolean(question.fixedOrder) && question.options.length > 2;

/**
 * The part's questions: the lesson's hand-written checkpoints all stay; the quiz bank then fills up to
 * the target, each time taking the question that tests the most facts not yet tested.
 */
function chooseQuestions(authored: Ask[], bank: Question[], facts: string, target: number): Ask[] {
  const untested = new Set(contentWords(facts));
  const take = (question: Question) => {
    for (const word of contentWords(questionText(question))) untested.delete(word);
  };
  const chosen: Ask[] = [...authored];
  authored.forEach((step) => take(step.question));
  const left = [...bank];
  while (chosen.length < target && left.length) {
    const diagrams = chosen.filter((step) => isDiagram(step.question)).length;
    const assertions = chosen.filter((step) => isAssertion(step.question)).length;
    let best = -1;
    let bestScore = -Infinity;
    left.forEach((question, i) => {
      const gain = contentWords(questionText(question)).filter((word) => untested.has(word)).length;
      const score = gain - (isDiagram(question) && diagrams >= 1 ? 100 : 0) - (isAssertion(question) && assertions >= 1 ? 100 : 0);
      if (score > bestScore) {
        bestScore = score;
        best = i;
      }
    });
    const [question] = left.splice(best, 1);
    take(question);
    chosen.push({ type: 'ask', question });
  }
  return chosen;
}

/** The most questions a part gains to cover key points nothing else asks about. */
export const EXTRA_PER_PART = 4;

/** A question covers a key point when it uses at least half of its words. */
export function covers(question: Question, point: string): boolean {
  const words = contentWords(point);
  const asked = new Set(contentWords(questionText(question)));
  return words.length > 0 && words.filter((word) => asked.has(word)).length / words.length >= 0.5;
}

/** Adds a bank question for each key point no chosen question covers, where the bank has one. */
function coverPoints(chosen: Ask[], bank: readonly Question[], points: readonly string[]): Ask[] {
  const out = [...chosen];
  const used = new Set(out.map((step) => step.question.id));
  for (const point of points) {
    if (out.length - chosen.length >= EXTRA_PER_PART) break;
    if (out.some((step) => covers(step.question, point))) continue;
    const found = bank.find((question) => !used.has(question.id) && !isDiagram(question) && covers(question, point));
    if (!found) continue;
    used.add(found.id);
    out.push({ type: 'ask', question: found });
  }
  return out;
}

/** One reading section, ready to be made into a part. */
export type SectionInput = {
  title: string;
  cards: Learn[];
  /** The words of each card, to put each question after the card that teaches it. */
  cardTexts: string[];
  /** Hand-written checkpoints (all kept) and the question bank. */
  authored: Ask[];
  bank: Question[];
  /** Hand-written recalls; without any, one is made from `points`. */
  recalls: InteractiveStep[];
  points: string[];
  sourceRefs?: RecallPrompt['sourceRefs'];
};

type About = { topicId: string; lessonId: string; title: string; description: string; concept?: string; conceptId?: string };

/** "Say it in your own words" for a part that has no hand-written recall. */
function recallFor(about: About, sections: SectionInput[], at: number, questions: Ask[]): RecallPrompt {
  const answer = [...new Set(sections.flatMap((section) => section.points).map((point) => stripMarks(point).trim()).filter(Boolean))].slice(0, 5);
  const source = questions[0]?.question;
  const title = sections.map((section) => section.title).join(' and ');
  return {
    id: `${about.topicId}:guided-${about.lessonId}-${at + 1}`,
    prompt: `Without looking back: what are the main points about “${title}”?`,
    answer: answer.length ? answer : [about.description],
    concept: source?.concept ?? about.concept ?? about.title,
    conceptId: source?.conceptId ?? about.conceptId,
    topicId: about.topicId,
    lessonId: about.lessonId,
    sourceRefs: sections[0]?.sourceRefs,
  };
}

/** Sections made into parts: guess first, then the cards with their questions, then recall. */
export function assemble(about: About, input: SectionInput[], simulations: InteractiveStep[] = []): GuidedLesson {
  // Sections with a question start a part; one without joins the part before it (or the first part).
  const has = (i: number) => input[i].authored.length + input[i].bank.length > 0;
  const groups: number[][] = [];
  input.forEach((_, i) => {
    if (has(i) || !groups.length) {
      if (groups.length === 1 && groups[0].every((j) => !has(j))) groups[0].push(i);
      else groups.push([i]);
    } else groups[groups.length - 1].push(i);
  });

  const steps: InteractiveStep[] = [];
  const parts: GuidedPart[] = [];
  groups.forEach((sections, partIndex) => {
    const from = steps.length;
    const members = sections.map((i) => input[i]);
    const cards = members.flatMap((section) => section.cards);
    const texts = members.flatMap((section) => section.cardTexts);
    const checkpoints = members.flatMap((section) => section.authored);
    const target = Math.max(3, Math.min(6, cards.length + 1));
    const bank = members.flatMap((section) => section.bank);
    const questions = coverPoints(chooseQuestions(checkpoints, bank, texts.join(' '), target), bank, members.flatMap((section) => section.points));

    // Guess first: a hand-written checkpoint if there is one, else a plain multiple-choice question.
    const openerAt = checkpoints.length ? 0 : Math.max(0, questions.findIndex((step) => step.question.type === 'choice' && !isDiagram(step.question) && !isAssertion(step.question)));
    const [opener] = questions.splice(openerAt, 1);
    if (opener) steps.push(opener);

    // Each question follows the card that teaches it, at most two in a row where there are cards to spare.
    const cardWords = texts.map((text) => new Set(contentWords(text)));
    const after: Ask[][] = cards.map(() => []);
    for (const step of questions) {
      const words = contentWords(questionText(step.question));
      let best = 0;
      let bestScore = -Infinity;
      cardWords.forEach((set, i) => {
        const score = words.filter((word) => set.has(word)).length - (after[i].length >= 2 ? 1000 : 0);
        if (score > bestScore) {
          bestScore = score;
          best = i;
        }
      });
      after[best].push(step);
    }
    cards.forEach((card, i) => {
      steps.push(card);
      steps.push(...after[i]);
    });

    if (partIndex === groups.length - 1) steps.push(...simulations);

    const written = members.flatMap((section) => section.recalls);
    if (written.length) steps.push(...written);
    else steps.push({ type: 'recall', recall: recallFor(about, members, sections[0], opener ? [opener, ...questions] : questions) });

    const first = members[0].title;
    parts.push({ title: sections.length > 1 ? `${first} and ${sections.length - 1} more` : first, sections, from, to: steps.length });
  });
  return { steps, parts };
}

/** What a section of an HB2 lesson says in a few lines (for its recall). */
function pointsOf(chunk: LessonChunk): string[] {
  if (chunk.keyPoints?.length) return chunk.keyPoints;
  const highlight = highlightOf(chunk);
  // The first sentence or list of each paragraph.
  const leads = (chunk.paragraphs ?? chunk.teach ?? []).map((text) => {
    const first = markSegments(text).find((segment) => segment.kind !== 'heading');
    if (!first) return '';
    if (first.kind === 'list') return first.items.join('; ');
    if (first.kind !== 'text') return statementsOf(first).join(' ');
    return (first.text.split(/(?<=[.!?])\s+/)[0] ?? '');
  });
  return [...(highlight ? [highlight] : []), ...leads];
}

/** An HB2 lesson's parts. `bank` is its quiz bank without past questions (they have their own round at the end). */
export function guidedLesson(topicId: string, lesson: Lesson, bank: readonly Question[]): GuidedLesson {
  const chunks = lesson.chunks;
  if (!chunks.length) return { steps: lesson.interactive ?? [], parts: [] };
  const matcher = sectionMatcher(chunks);
  const at = <T,>(items: readonly T[], textOf: (item: T) => string): T[][] => {
    const out: T[][] = chunks.map(() => []);
    for (const item of items) out[matcher.best(textOf(item)).index].push(item);
    return out;
  };

  const old = lesson.interactive ?? [];
  const authored = at(old.filter((step): step is Ask => step.type === 'ask'), (step) => questionText(step.question));
  const banked = at(bank, questionText);
  const recalls = at(
    old.filter((step) => step.type === 'recall'),
    (step) => (step.type === 'recall' ? `${step.recall.prompt} ${step.recall.answer.join(' ')}` : '')
  );
  const asked = at(lesson.pastFacts ?? [], (text) => text);
  const confusions = at(lesson.confusions ?? [], (item) => `${item.confusion} ${item.clarification}`);

  const input: SectionInput[] = chunks.map((chunk, i) => {
    const cards = sectionCards(lesson, chunk, i, asked[i], confusions[i]);
    return {
      title: chunk.title,
      cards,
      cardTexts: cards.map((card) => [card.title, ...(card.explain ?? []), ...card.body, ...(card.table?.rows.flat() ?? []), ...(card.terms?.flatMap((t) => [t.term, t.meaning]) ?? [])].join('\n')),
      authored: authored[i],
      bank: banked[i],
      recalls: recalls[i],
      points: pointsOf(chunk),
      sourceRefs: chunk.sourceRefs,
    };
  });
  const concept = lesson.concepts[0];
  return assemble({ topicId, lessonId: lesson.id, title: lesson.title, description: lesson.description, concept: concept?.name, conceptId: concept?.id }, input, old.filter((step) => step.type === 'simulate'));
}

/** Which part a step is in (-1 if none). */
export const partOfStep = (parts: readonly GuidedPart[], step: number) => parts.findIndex((part) => step >= part.from && step < part.to);
