// HB2 in the original app's study style (owner request): Anatomy, Physiology
// and Biochemistry are courses like the HB1 ones — lessons as a path, read one
// section at a time with tappable key words and study aids, then practice in
// mixed question types and an Apex Challenge. The material is this app's own
// lessons and question banks (built from the lecture files in content/), so
// nothing is invented here, and lesson and question ids stay the same: XP,
// completions and the spaced-review memory keep working across both views.
// Pure (no React Native, no Firebase), for tests.
import { getLessonQuizBank, getSubjectTopics } from '@/data/curriculum';
import { describeTextbookRefs } from '@/data/source-labels';
import { lessonLectureLabel } from '@/data/lesson-lecture';
import { alreadySetOut, isEasyReading, markSegments, type MarkSegment, marksToTags, plainStops } from '@/data/lesson-marks';
import { illustrationsFor } from '@/data/illustrations';
import { addFigureRefs, type FigureRef, figureRefsFor } from '@/data/figure-refs';
import { chunkFigures, type Lesson, type LessonChunk, type LessonChunkKind, type SubjectId, type Topic } from '@/data/lesson-types';
import type { Question } from '@/data/questions';
import { NOT_TYPED_STEM, OPEN_WHICH, trueFalseStatement, typedAcceptVariants, wrongIsPartOfAnswer } from '@/data/true-false';

/** The same shape as an original course (data/legacy-study.ts), marked with its subject. */
export type LocalCourse = { id: string; name: string; icon: string; desc: string; classId: 'HB2'; semester: 1; gradient: readonly [string, string]; subject: SubjectId };

export const HB2_COURSES: readonly LocalCourse[] = [
  { id: 'hb2-anatomy', name: 'Anatomy', icon: '🦴', desc: 'The structure of the human body: regions, structures and how they relate.', classId: 'HB2', semester: 1, gradient: ['#3b82f6', '#1d4ed8'], subject: 'anatomy' },
  { id: 'hb2-physiology', name: 'Physiology', icon: '🫁', desc: 'How the human body functions, system by system.', classId: 'HB2', semester: 1, gradient: ['#f43f5e', '#b91c3c'], subject: 'physiology' },
  { id: 'hb2-biochemistry', name: 'Biochemistry', icon: '🧪', desc: 'The chemistry behind life: lipids, haem, collagen, coagulation, hormones and inborn errors.', classId: 'HB2', semester: 1, gradient: ['#10b981', '#047857'], subject: 'biochemistry' },
];

export const hb2Course = (id: string | null | undefined) => HB2_COURSES.find((course) => course.id === id) ?? null;

// ── Rich text: this app's plain text in the original mini-markup ──────

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const attr = (text: string) => escape(text).replace(/"/g, '&quot;');

/** Plain text with the section's key words made tappable (first mention of each). */
export function richWithTerms(text: string, terms: readonly { term: string; meaning: string }[], used: Set<string>) {
  let out = escape(text);
  for (const { term, meaning } of terms) {
    const key = term.toLowerCase();
    if (used.has(key) || term.length < 3) continue;
    const safe = escape(term).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const match = new RegExp(`(^|[^\\w>])(${safe})(?![\\w<])`, 'i').exec(out);
    if (!match) continue;
    const start = match.index + match[1].length;
    out = `${out.slice(0, start)}<term d="${attr(meaning)}">${match[2]}</term>${out.slice(start + match[2].length)}`;
    used.add(key);
  }
  return out;
}

/** Rich text with key words, and the lesson's bold, italics and highlights (data/lesson-marks.ts). */
const richMarked = (text: string, terms: readonly { term: string; meaning: string }[], used: Set<string>, refs: readonly FigureRef[]) => addFigureRefs(marksToTags(richWithTerms(text, terms, used)), refs);

/** A paragraph as blocks: its text, and any bulleted or numbered list written in it ("
- item", "
1. item"). */
function markedBlocks(text: string, terms: readonly { term: string; meaning: string }[], used: Set<string>, refs: readonly FigureRef[], lede = false): Block[] {
  let first = lede;
  const rich = (x: string) => richMarked(x, terms, used, refs);
  return markSegments(text).map((segment): Block => {
    if (segment.kind !== 'text') return blockOf(segment, rich, segment.kind === 'cards' || segment.kind === 'keys' ? rich : undefined);
    const block: Block = { k: 'p', x: rich(segment.text), ...(first ? { lede: 1 as const } : {}) };
    first = false;
    return block;
  });
}

/** A piece of marked text as the page's block; `rich` writes one line of it. */
export function blockOf(segment: Exclude<MarkSegment, { kind: 'text' }>, rich: (text: string) => string, title = (text: string) => marksToTags(escape(text))): Exclude<Block, { k: 'p' }> {
  switch (segment.kind) {
    case 'heading': return { k: 'h', l: 3, x: title(segment.text) };
    case 'list': return { k: 'ul', items: segment.items.map(rich), ...(segment.ordered ? { ol: 1 as const } : {}) };
    case 'table': return { k: 'table', head: segment.head.map(title), rows: segment.rows.map((row) => ({ c: row.map(rich) })) };
    case 'flow': return { k: 'flow', steps: segment.steps.map(({ label, boxes }) => ({ ...(label ? { label: title(label) } : {}), boxes: boxes.map((box) => ({ title: rich(box.title), ...(box.detail ? { detail: rich(box.detail) } : {}) })) })) };
    case 'cards': return { k: 'facts', cards: segment.cards.map((card) => ({ title: title(card.title), lines: card.lines.map(rich) })) };
    case 'qa': return { k: 'qa', items: segment.items.map(({ q, a }) => ({ q: title(q), a: a.map(rich) })) };
    case 'keys': return { k: 'keys', pairs: segment.rows.map(({ key, fact }) => ({ key: title(key), fact: rich(fact) })) };
    case 'remember': return { k: 'remember', x: rich(segment.text) };
  }
}

const KIND_LABEL: Record<LessonChunkKind, string> = {
  overview: 'Overview', definitions: 'Definitions', pathway: 'Pathway', mechanism: 'Mechanism', structure: 'Structure',
  regulation: 'Regulation', comparison: 'Comparison', clinical: 'Clinical link', classification: 'Classification',
};

const NOTE_LABEL = { check: 'Check with your lecturer', clarified: 'Clarified from the textbook', textbook: 'From the textbook', annotation: 'Added to the slides later', supplementary: 'Extra (not in the lecture)', lecturer: 'Your lecturer stresses' } as const;

// Section and block shapes of data/legacy-study.ts (kept structural so this file stays pure).
type Block =
  | { k: 'p'; x: string; lede?: 1 }
  | { k: 'h'; l: 3; x: string }
  | { k: 'flow'; steps: { label?: string; boxes: { title: string; detail?: string }[] }[] }
  | { k: 'facts'; cards: { title: string; lines: string[] }[] }
  | { k: 'qa'; items: { q: string; a: string[] }[] }
  | { k: 'keys'; pairs: { key: string; fact: string }[] }
  | { k: 'remember'; x: string }
  | { k: 'ul'; items: string[]; ol?: 1 }
  | { k: 'table'; head: string[]; rows: { c: string[] }[] }
  | { k: 'term'; name: string; def: string }
  | { k: 'box'; title: string; tone?: string; blocks: Block[] }
  | { k: 'step'; n: string; title: string; tone?: string; blocks?: Block[] }
  | { k: 'lfig'; id: string }
  /** A picture beside the reading (data/illustrations.ts); `side`: beside the whole section on wide screens (a lecture-slide picture page). */
  | { k: 'illus'; src: string; w: number; h: number; cap: string; credit: string; url: string; num?: string; note?: string; lic?: string; real?: boolean; side?: 1; /** Opened from its small number in the words, not drawn in the page. */ tap?: 1 };
export type LocalSection = { id: string; title: string; kicker?: string; blocks: Block[] };
export type LocalExtras = { facts?: { h: string; lines: string[] }[] };

function sectionOf(chunk: LessonChunk, index: number, lesson: Lesson): LocalSection {
  const terms = chunk.terms ?? [];
  const used = new Set<string>();
  const blocks: Block[] = [];
  if (index === 0 && lesson.objectives?.length) {
    blocks.push({ k: 'box', title: 'What you’ll learn', tone: 'recall', blocks: [{ k: 'ul', items: lesson.objectives.map(escape) }] });
  }
  // The section taught in full first (data/teaching/, or data/easy-reading/ when the learner turned that on), then the lecture's key points.
  const easy = isEasyReading(chunk.teach);
  const neat = (text: string) => (easy ? plainStops(text) : text);
  const illustrations = illustrationsFor(lesson.id, chunk.title, index + 1);
  // The small picture numbers after words, in the Microanatomy lessons.
  const refs = figureRefsFor(lesson.id, illustrations, easy);
  const pictures = illustrations.map((item): Block => ({
    k: 'illus', src: item.src, w: item.width, h: item.height, cap: neat(item.caption), credit: item.credit, url: item.sourceUrl, num: item.label, note: item.note && neat(item.note), lic: item.licenseUrl, real: item.realSpecimen,
    // A lecture-slide picture page (organology): the picture sits beside the whole section on wide screens.
    ...(item.slide ? { side: 1 as const } : {}),
    ...(item.tapOnly ? { tap: 1 as const } : {}),
  }));
  chunk.teach?.forEach((paragraph, n) => {
    blocks.push(...markedBlocks(paragraph, terms, used, refs, n === 0));
    // Pictures after the opening paragraph, as in an encyclopaedia article.
    if (n === 0) blocks.push(...pictures);
  });
  if (!chunk.teach?.length) blocks.push(...pictures);
  if (chunk.teach?.length) blocks.push({ k: 'p', x: '<b>Key points from the lecture</b>' });
  // Easy reading: one fact a line, as bullets, when the lecture's points are short (they follow the teaching).
  const points = (chunk.paragraphs ?? []).map((paragraph) => markSegments(paragraph));
  if (easy && points.length > 1 && points.every((point) => point.length === 1 && point[0].kind === 'text')) {
    blocks.push({ k: 'ul', items: (chunk.paragraphs ?? []).map((paragraph) => richMarked(paragraph, terms, used, refs)) });
  } else for (const paragraph of chunk.paragraphs ?? []) blocks.push(...markedBlocks(paragraph, terms, used, refs));
  for (const id of chunkFigures(chunk)) blocks.push({ k: 'lfig', id });
  chunk.steps?.forEach((step, n) => {
    blocks.push({ k: 'step', n: String(n + 1), title: richMarked(step.label, terms, used, refs), blocks: step.detail ? [{ k: 'p', x: richMarked(step.detail, terms, used, refs) }] : undefined });
  });
  // Not when the teaching has just set the same things out.
  if (chunk.table && !alreadySetOut(chunk.table.rows.map((row) => row[0]), chunk.teach ?? [])) blocks.push({ k: 'table', head: chunk.table.columns.map(escape), rows: chunk.table.rows.map((row) => ({ c: row.map(escape) })) });
  // Key words not already tappable in the text get their own definition rows.
  for (const term of terms) if (!used.has(term.term.toLowerCase())) blocks.push({ k: 'term', name: escape(term.term), def: escape(term.meaning) });
  if (chunk.keyPoints?.length) blocks.push({ k: 'box', title: 'Key points', tone: 'gold', blocks: [{ k: 'ul', items: chunk.keyPoints.map((point) => richMarked(point, terms, used, refs)) }] });
  for (const note of chunk.notes ?? []) blocks.push({ k: 'box', title: NOTE_LABEL[note.kind] ?? 'Note', tone: note.kind === 'check' ? 'red' : undefined, blocks: [{ k: 'p', x: marksToTags(escape(note.text)) }] });
  // Where to read more: the reference-textbook pages for this section.
  const textbook = chunk.sourceRefs ? neat(describeTextbookRefs(chunk.sourceRefs)) : '';
  if (chunk.textbookNote) {
    blocks.push({ k: 'box', title: 'From the textbook (summarised)', blocks: [{ k: 'p', x: marksToTags(escape(chunk.textbookNote)) }, ...(textbook ? [{ k: 'p' as const, x: `<i>${escape(textbook)}</i>` }] : [])] });
  } else if (textbook) blocks.push({ k: 'box', title: 'Read more in the textbook', blocks: [{ k: 'p', x: escape(textbook) }] });
  const kicker = [chunk.kind ? KIND_LABEL[chunk.kind] : null, chunk.origin === 'textbook' ? 'From the textbook' : null].filter(Boolean).join(' · ');
  return { id: `s${index + 1}`, title: escape(chunk.title), kicker: kicker || undefined, blocks };
}

/** The study-aid group whose first halves are wrong statements (shown struck through). */
export const CONFUSIONS = 'Common confusions';

/** A lesson as the original reader's sections plus its study aids. */
export function lessonBody(lesson: Lesson): { sections: LocalSection[]; extras?: LocalExtras } {
  const facts: { h: string; lines: string[] }[] = [];
  if (lesson.summary?.length) facts.push({ h: 'Key points to remember', lines: lesson.summary.map(escape) });
  if (lesson.highYield?.length) facts.push({ h: 'High-yield for revision', lines: lesson.highYield.map(escape) });
  if (lesson.pastFacts?.length) facts.push({ h: 'Asked in past papers', lines: lesson.pastFacts.map(escape) });
  if (lesson.confusions?.length) facts.push({ h: CONFUSIONS, lines: lesson.confusions.map((item) => `<b>${escape(item.confusion)}</b> — ${escape(item.clarification)}`) });
  return { sections: lesson.chunks.map((chunk, index) => sectionOf(chunk, index, lesson)), extras: facts.length ? { facts } : undefined };
}

export type LocalLessonMeta = {
  id: string; course: string; order: number; title: string; sub?: string; icon: string; summary: string; minutes: number;
  sections: { id: string; title: string }[]; qids: string[]; qcount: number; group: string; subject: SubjectId; xp: number;
  /** The part of the subject the topic belongs to (e.g. Gross Anatomy). */
  section?: string;
  /** The lecture slides the lesson was built from (data/lesson-lecture.ts). */
  lecture?: string;
};

const topicsOf = (course: LocalCourse): Topic[] => getSubjectTopics(course.subject);

/** The course's lessons in course order (topic by topic), with their quiz questions. */
export function hb2Lessons(courseId: string): LocalLessonMeta[] {
  const course = hb2Course(courseId);
  if (!course) return [];
  let order = 0;
  return topicsOf(course).flatMap((topic) =>
    topic.lessons.map((lesson) => {
      const qids = getLessonQuizBank(lesson.id).map((question) => question.id);
      return {
        id: lesson.id,
        course: course.id,
        order: order++,
        title: lesson.title,
        sub: topic.section ? `${topic.section} · ${topic.title}` : topic.title,
        icon: course.icon,
        summary: escape(lesson.description),
        minutes: lesson.estimatedMinutes ?? Math.max(5, lesson.chunks.length * 3),
        sections: lesson.chunks.map((chunk, index) => ({ id: `s${index + 1}`, title: escape(chunk.title) })),
        qids,
        qcount: qids.length,
        group: topic.title,
        subject: course.subject,
        xp: lesson.xp,
        ...(topic.section ? { section: topic.section } : {}),
        lecture: lessonLectureLabel(lesson) ?? undefined,
      };
    })
  );
}

export function hb2LessonById(lessonId: string | null | undefined) {
  for (const course of HB2_COURSES) {
    for (const topic of topicsOf(course)) {
      const lesson = topic.lessons.find((item) => item.id === lessonId);
      if (lesson) return { course, topic, lesson, meta: hb2Lessons(course.id).find((item) => item.id === lesson.id)! };
    }
  }
  return null;
}

/** The course's question sets: one per topic, its lessons' quiz questions. */
export function hb2Sets(courseId: string): { id: string; name: string; questions: Question[] }[] {
  const course = hb2Course(courseId);
  if (!course) return [];
  return topicsOf(course)
    .map((topic) => ({ id: topic.id, name: topic.title, questions: topic.lessons.flatMap((lesson) => getLessonQuizBank(lesson.id)) }))
    .filter((set) => set.questions.length > 0);
}

// ── Practice in the original style, from this app's questions ─────────

function seeded(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const ORDER_WORDS = /\b(all|none|both|neither) of the (above|following)|^all the above|^none of the above/i;

// Other ways of writing a correct typed answer that learners reported (by question id).
const EXTRA_TYPED_ANSWERS: Record<string, string[]> = {
  // Reported 2026-11-25: "should have been accepted".
  'free-radicals-and-oxygen-toxicity:s1-4-1': ['reperfusion', 'on reperfusion', 'during reperfusion', 'after reperfusion', 'when reperfusion occurs', 'when blood returns', 'when blood flow is restored', 'when the blood returns', 'when circulation returns', 'when blood flow returns (reperfusion)'],
  'free-radicals-and-oxygen-toxicity:q1-17': ['short', 'very short half-lives', 'very short half-life', 'a very short half-life', 'short half-lives', 'short half-life', 'extremely short'],
  // Reported 2026-11-27.
  'cardiovascular-system-gross:q6-04': ['simple squamous', 'simple squamous epithelium', 'simple squamous (endothelium)', 'the endothelium is simple squamous epithelium'],
  // Reported 2026-11-30: the sulfonic acid group of taurine.
  'cholesterol-and-bile-biosynthesis:q5-13': ['SO3H', '-SO3H', '–SO3H', 'sulfonic acid', 'sulphonic acid', 'sulfonate', 'sulphonate', 'sulfonic acid group', 'sulphonic acid group', 'sulfonic acid (–SO₃H)'],
  // Reported 2026-11-21: the lecture's "Sinoatrial (SA) node".
  // Reported 2026-12-08: "should have been accepted".
  'gastrointestinal-physiology:q7-03': ['ICC', 'ICCs', 'interstitial cells', 'interstitial cell of Cajal', 'cells of Cajal', 'Cajal cells', 'interstitial cells of Cajal (ICC)', 'ICC cells', 'pacemaker cells (interstitial cells of Cajal)'],
  // Reported 2026-12-11: "should have been accepted".
  'amino-acid-metabolism:s7-2-4': ['donates nitrogen', 'it donates nitrogen', 'it donates a nitrogen atom', 'donates a nitrogen atom', 'provides nitrogen', 'provides a nitrogen', 'it provides the second nitrogen', 'supplies the second nitrogen', 'the second nitrogen of urea', 'nitrogen donor', 'it is a nitrogen donor', 'donates an amino group', 'provides an amino group'],
  // Reported 2026-12-10: the reworded stem asks for a concentration.
  'gastrointestinal-physiology:s9-5-2': ['2.5–3 mg/dL', '2.5-3 mg/dL', '2.5 to 3 mg/dL', 'about 2.5 to 3 mg/dL', 'above 2.5 mg/dL', 'above 3 mg/dL', '2.5 mg/dL', '3 mg/dL', 'above 2.5–3 mg/dL'],
  'cardiovascular-physiology:fig-conduction-sa-node': ['SA node', 'sinoatrial node', 'sino-atrial node', 'sinuatrial node', 'SA', 'SAN', 'sinoatrial', 'sinoatrial (SA) node'],
};

// "Variability, cost and time" and "Variability, cost, and time" are one answer in a matching round.
const sameAnswer = (a: string, b: string) => {
  const norm = (text: string) => text.toLowerCase().replace(/[^a-z0-9+\s]/g, ' ').replace(/\s+/g, ' ').trim();
  return norm(a) === norm(b);
};

const short = (text: string) => text.length <= 28 && text.split(/\s+/).length <= 4 && !ORDER_WORDS.test(text) && !/^(true|false|yes|no)$/i.test(text);

/**
 * A practice set mixing question types the way the original app did:
 * questions as written (multiple choice, select-all, type, order, match), plus
 * true/false and type-the-answer versions of some multiple-choice questions
 * and matching rounds of four short answers. The original questions keep their
 * ids (so spaced review counts them); derived ones keep the concept and lesson.
 */
export function buildLocalPractice(source: readonly Question[], count: number, seed: string): Question[] {
  const random = seeded(seed);
  const pool = [...source].sort(() => random() - 0.5).slice(0, count);
  const out: Question[] = [];
  const matchable: (Question & { type: 'choice' })[] = [];
  for (const question of pool) {
    if (question.type === 'choice' && question.options.length >= 3 && !question.fixedOrder && !/\bexcept\b|\bnot\b/i.test(question.prompt)) {
      const answer = question.options[question.answer];
      const roll = random();
      if (roll < 0.15 && short(answer) && !/which of the following/i.test(question.prompt) && !OPEN_WHICH.test(question.prompt) && !NOT_TYPED_STEM.test(question.prompt) && !question.prompt.includes('____')) {
        out.push({ ...question, id: `${question.id}:type`, type: 'type', accept: [...typedAcceptVariants(answer), ...(EXTRA_TYPED_ANSWERS[question.id] ?? [])], label: 'Type the answer', reviewEligible: false } as Question);
        continue;
      }
      if (roll < 0.3) {
        const showCorrect = random() < 0.5;
        const wrong = question.options.filter((_, index) => index !== question.answer);
        const shown = showCorrect ? answer : wrong[Math.floor(random() * wrong.length)];
        // Asked as one plain statement ("Hydrolase is the enzyme type that…"); a question
        // that does not read well as a statement stays as written.
        const statement = !showCorrect && wrongIsPartOfAnswer(shown, answer) ? null : trueFalseStatement(question.prompt, shown);
        if (statement) {
          out.push({ ...question, id: `${question.id}:tf`, type: 'choice', prompt: statement, options: ['True', 'False'], answer: showCorrect ? 0 : 1, fixedOrder: true, label: 'True or false', reviewEligible: false } as Question);
          continue;
        }
      }
      // A question with a picture is never put in a matching round: the pairs cannot show it (reports 2026-11-04 and 2026-11-13).
      if (roll < 0.42 && short(answer) && question.prompt.length <= 140 && !question.figure && !question.image && !(question as { img?: string }).img) {
        matchable.push(question);
        continue;
      }
    }
    out.push(question);
  }
  while (matchable.length >= 4) {
    const group: typeof matchable = [];
    while (group.length < 4 && matchable.length) {
      const next = matchable.shift()!;
      if (!group.some((item) => sameAnswer(item.options[item.answer], next.options[next.answer]))) group.push(next);
      else out.push(next);
    }
    if (group.length < 4) {
      out.push(...group);
      break;
    }
    out.push({
      id: `match:${group.map((item) => item.id).join('|')}`,
      type: 'match',
      prompt: 'Match each question to its answer.',
      pairs: group.map((item) => ({ left: item.prompt, right: item.options[item.answer] })),
      concept: group[0].concept,
      conceptId: group[0].conceptId,
      topicId: group[0].topicId,
      lessonId: group[0].lessonId,
      subject: group[0].subject,
      usage: 'quiz',
      reviewEligible: false,
      label: 'Matching',
    } as Question);
  }
  out.push(...matchable);
  return out.sort(() => random() - 0.5);
}
