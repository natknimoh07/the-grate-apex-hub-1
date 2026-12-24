// Anatomy drills (owner, 2026-10-28): "Stack the layers", "What gets hit?" and
// "Why is it there?", one file per Gross Anatomy topic (see types.ts).
//
// Layers and cases become ordinary quiz questions (order and multiple choice)
// with ids `drill:<topic>:<id>`, registered with the curriculum so the quiz
// engine, results, retakes and spaced repetition find them by id. Each is tied
// to the lesson concept its words match best, so answers feed that concept's
// memory. Why cards are flip cards (components/learning/anatomy-drills.tsx).
//
// "Find it" (2026-12-23) asks the learner to tap a named part: on a lecture diagram (the parts of the
// topic's own "what is the marked part?" questions) or on a 3D model (finds.ts, generated). The pictures
// themselves are in visuals/ and scenes.ts, shown by components/learning/drill-stage.tsx.
import { findLesson, getTopic, getTopicQuestions, isTrackableConcept, registerExtraQuestions } from '@/data/curriculum';
import { getFigure } from '@/data/figures';
import { type AnatomyDrill, drillTitle } from '@/data/exam-practice-rules';
import type { Lesson } from '@/data/lesson-types';
import type { ChoiceQuestion, OrderQuestion, Question } from '@/data/questions';

import { drills as cardiovascular } from './cardiovascular-system-gross';
import { drills as embryology } from './embryology';
import { drills as gastrointestinal } from './gastrointestinal-system-gross';
import { MODEL_FINDS } from './finds';
import { drills as headAndNeck } from './head-and-neck';
import { drills as neuroanatomy } from './neuroanatomy';
import { drills as generalAnatomy } from './general-anatomy';
import { drills as organology } from './organology';
import { drills as respiratory } from './respiratory-system-gross';
import { DRILL_SCENES } from './scenes';
import { daysOf } from './timeline';
import type { HitCase, LayerDrill, TopicDrills, WhenDrill } from './types';
import { drills as upperLimb } from './upper-limb';
import { drills as urinary } from './urinary-system-gross';

export type { HitCase, LayerDrill, TopicDrills, WhenDrill, WhyCard } from './types';

/** In course order (as builtTopics). */
export const allDrills: readonly TopicDrills[] = [organology, generalAnatomy, cardiovascular, respiratory, gastrointestinal, urinary, upperLimb, headAndNeck, neuroanatomy, embryology];

/** Embryology's drills are about time, not place, so they have their own part of the page and their own names. */
export const EMBRYOLOGY = 'embryology';
export const grossDrills = allDrills.filter((item) => item.topicId !== EMBRYOLOGY);

export const drillsFor = (topicId: string | undefined | null): TopicDrills | undefined =>
  allDrills.find((item) => item.topicId === topicId);

export type DrillKind = AnatomyDrill;
export const drillQuestionId = (topicId: string, kind: DrillKind, id: string) => `drill:${topicId}:${kind}:${id}`;

// Words too common in anatomy to tell concepts apart.
const GENERIC = new Set(['nerve', 'nerves', 'artery', 'arteries', 'branch', 'branches', 'their', 'with', 'from', 'part', 'parts', 'clinical', 'notes', 'supply', 'course', 'features', 'relations']);
const words = (text: string) =>
  new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9 ]+/g, ' ')
      .split(' ')
      .filter((word) => word.length >= 4 && !GENERIC.has(word))
      .map((word) => (word.endsWith('s') && word.length > 4 ? word.slice(0, -1) : word))
  );

/** The lesson concept whose name shares the most words with the drill (the first concept if none do). */
export function conceptFor(lesson: Lesson, text: string) {
  const concepts = lesson.concepts.filter(isTrackableConcept);
  const drillWords = words(text);
  let best = concepts[0];
  let bestScore = 0;
  for (const concept of concepts) {
    const score = [...words(concept.name)].filter((word) => drillWords.has(word)).length;
    if (score > bestScore) {
      best = concept;
      bestScore = score;
    }
  }
  return best;
}

function base(topicId: string, kind: DrillKind, item: { id: string; lessonId: string; conceptId?: string }, text: string) {
  const lesson = findLesson(item.lessonId)?.lesson;
  const topic = getTopic(topicId);
  const concept = lesson ? (lesson.concepts.find((concept) => concept.id === item.conceptId) ?? conceptFor(lesson, text)) : undefined;
  return {
    id: drillQuestionId(topicId, kind, item.id),
    concept: concept?.name ?? lesson?.title ?? topicId,
    conceptId: concept?.id,
    subject: topic?.subject,
    courseId: topic?.courseId,
    topicId,
    lessonId: item.lessonId,
    usage: 'quiz' as const,
    difficulty: 'intermediate' as const,
  };
}

export function layerQuestion(topicId: string, item: LayerDrill): OrderQuestion {
  return {
    ...base(topicId, 'layers', item, `${item.prompt} ${item.items.join(' ')} ${item.explanation}`),
    type: 'order',
    prompt: item.prompt,
    items: item.items,
    explanation: item.explanation,
    skill: 'sequence',
    label: drillTitle(topicId, 'layers'),
  };
}

export function caseQuestion(topicId: string, item: HitCase): ChoiceQuestion {
  return {
    ...base(topicId, 'cases', item, `${item.scenario} ${item.answer} ${item.explanation}`),
    type: 'choice',
    prompt: item.scenario,
    options: [item.answer, ...item.wrong],
    answer: 0,
    explanation: item.explanation,
    skill: 'application',
    label: drillTitle(topicId, 'cases'),
    clinical: true,
  };
}

export function whenQuestion(topicId: string, item: WhenDrill): ChoiceQuestion {
  // In the order of time, so the options read like the timeline shown afterwards.
  const options = [item.answer, ...item.wrong].sort((a, b) => (daysOf(a)?.[1] ?? 0) - (daysOf(b)?.[1] ?? 0));
  return {
    ...base(topicId, 'when', item, `${item.event} ${item.explanation}`),
    type: 'choice',
    prompt: item.event,
    options,
    answer: options.indexOf(item.answer),
    fixedOrder: true,
    explanation: item.explanation,
    skill: 'recall',
    label: drillTitle(topicId, 'when'),
  };
}

// Two pins closer than this (a share of the picture's width) cannot be told apart by a finger.
const PIN_GAP = 0.05;
/** At most this many parts are asked from one diagram, so the 3D models are not drowned out. */
const FINDS_PER_FIGURE = 4;

/** "Find it" on the topic's lecture diagrams: its marked-part questions turned round (tap the named part). */
function figureFinds(topicId: string): ChoiceQuestion[] {
  const out: ChoiceQuestion[] = [];
  const perFigure = new Map<string, number>();
  const seen = new Set<string>();
  for (const question of getTopicQuestions(topicId)) {
    if (question.type !== 'choice' || !question.figure?.spot) continue;
    const figure = getFigure(question.figure.id);
    const made = perFigure.get(question.figure.id) ?? 0;
    if (!figure || made >= FINDS_PER_FIGURE || seen.has(`${figure.id}:${question.figure.spot}`)) continue;
    const spots = question.options.map((label) => figure.spots.filter((spot) => spot.label === label));
    if (spots.length !== 4 || spots.some((list) => list.length !== 1)) continue; // a label used twice has two right pins
    const pins = spots.map((list) => list[0]);
    if (pins[question.answer].id !== question.figure.spot) continue;
    const shape = figure.height / figure.width;
    if (pins.some((a, i) => pins.some((b, j) => j > i && Math.hypot(a.x - b.x, (a.y - b.y) * shape) < PIN_GAP))) continue;
    seen.add(`${figure.id}:${question.figure.spot}`);
    perFigure.set(figure.id, made + 1);
    const { figure: _picture, takeaway: _takeaway, ...rest } = question;
    const name = question.options[question.answer];
    out.push({
      ...rest,
      id: drillQuestionId(topicId, 'find', `${figure.id.slice(figure.id.indexOf(':') + 1)}:${question.figure.spot}`),
      topicId,
      usage: 'quiz',
      reviewEligible: false,
      prompt: `Find it: ${name}`,
      objective: undefined,
      label: 'Find it',
      find: { figure: figure.id, refs: pins.map((pin) => pin.id) },
    });
  }
  return out;
}

/** "Find it" on the 3D models. */
function modelFinds(topicId: string): ChoiceQuestion[] {
  return (MODEL_FINDS[topicId] ?? []).map(([scene, refs, lessonId, line]) => {
    const names = refs.map((ref) => DRILL_SCENES[scene].parts[ref]);
    return {
      ...base(topicId, 'find', { id: `${scene}:${refs[0]}`, lessonId }, `${names[0]} ${line}`),
      type: 'choice',
      prompt: `Find it: ${names[0]}`,
      options: names,
      answer: 0,
      explanation: line || `This is where it lies: ${names[0]}.`,
      reviewEligible: false,
      skill: 'terminology',
      label: 'Find it',
      find: { scene, refs },
    };
  });
}

/**
 * "Name the lit part" on the same models, for the Spotter (2026-12-23): the part of each "Find it" lit up,
 * to be named from the same four.
 */
const nameStation = (topicId: string, find: ChoiceQuestion): ChoiceQuestion => {
  const { find: on, ...rest } = find;
  return {
    ...rest,
    id: find.id.replace(`drill:${topicId}:find:`, `drill:${topicId}:name:`),
    prompt: 'Name the green part.',
    label: '3D station',
    model: on as { scene: string; refs: readonly string[] },
  };
};

/** Parts too thin or too deep to be named from a still view (looked at one by one): they are always the "tap it" kind. */
const TAP_ONLY = new Set(['heart-valves:mitral', 'larynx:inferiorThyroid', 'larynx:vagus', 'elbow:medianNerve', 'elbow:radialNerve', 'limb-nerves:musculocutaneous', 'sinuses:meningeal']);

type Built = Record<DrillKind, Question[]> & { stations: ChoiceQuestion[] };
let built: { all: Question[]; byTopic: Map<string, Built> } | null = null;

function build() {
  if (built) return built;
  const byTopic = new Map<string, Built>();
  const all: Question[] = [];
  for (const topic of allDrills) {
    const layers = topic.layers.map((item) => layerQuestion(topic.topicId, item));
    const cases = topic.cases.map((item) => caseQuestion(topic.topicId, item));
    const when = (topic.when ?? []).map((item) => whenQuestion(topic.topicId, item));
    const models = modelFinds(topic.topicId);
    const find = [...models, ...figureFinds(topic.topicId)];
    // Each part is one station: named or tapped, in turn, so one station never answers another.
    const stations = models.map((question, i) => {
      const on = question.find as { scene: string; refs: readonly string[] };
      return i % 2 || TAP_ONLY.has(`${on.scene}:${on.refs[question.answer]}`) ? question : nameStation(topic.topicId, question);
    });
    byTopic.set(topic.topicId, { layers, cases, find, when, stations });
    all.push(...layers, ...cases, ...when, ...find, ...stations.filter((question) => question.model));
  }
  registerExtraQuestions(all);
  built = { all, byTopic };
  return built;
}

/** Registers every drill question with the curriculum (safe to call often). */
export function ensureDrillQuestions(): readonly Question[] {
  return build().all;
}

/** A topic's drill questions of one kind. */
export function drillQuestions(topicId: string, kind: DrillKind): Question[] {
  return build().byTopic.get(topicId)?.[kind] ?? [];
}

/** A topic's 3D stations for the Spotter: about half name the green part, half tap the named part. */
export function modelStations(topicId: string): ChoiceQuestion[] {
  return build().byTopic.get(topicId)?.stations ?? [];
}

/** Whether a question id belongs to a drill. */
export const isDrillQuestionId = (id: string) => id.startsWith('drill:');
