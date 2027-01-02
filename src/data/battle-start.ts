// Starting a battle from anywhere (owner, 2026-12-27): a lesson, a result, a profile, a chat or the
// board says who and what on, and "set up a battle" opens with it filled in
// (components/social/battle-setup.tsx reads it with `battlePlanFor`).
import { router } from 'expo-router';

import { getTopic } from '@/data/curriculum';
import { loadBattleIndex } from '@/data/battle-rooms';
import { bankQuestions, loadLegacyBank, loadLegacyLessonMeta, plainText } from '@/data/legacy-study';
import { LEAST_BATTLE, topicsOfLesson } from '@/data/battle-start-rules';

export type BattlePerson = { userId: string; name: string; avatarUrl?: string | null };
export type BattleOn = { courseId: string; courseName: string; topicIds: string[]; title: string };
export type BattlePlan = { person?: BattlePerson | null; on?: BattleOn | null };

let plan: { key: string; plan: BattlePlan } | null = null;
/** Opens "set up a battle" with this person and topic already chosen. */
export function startBattle(next: BattlePlan) {
  plan = { key: String(Date.now()), plan: next };
  router.push(`/social/new-battle?t=${plan.key}` as never);
}
/** What was chosen before the page was opened with this link; nothing after a refresh. */
export const battlePlanFor = (key: string | undefined) => (key && plan?.key === key ? plan.plan : null);

export type BattlePlace = { topicId?: string | null; lessonId?: string | null; courseId?: string | null };

/** What to call a battle offered here, or null for no offer. The small topic list is read, never a whole bank. */
export async function battleTitleFor(place: BattlePlace): Promise<string | null> {
  const index = await loadBattleIndex();
  const topic = getTopic(place.topicId ?? undefined);
  if (topic) {
    const found = index.find((item) => item.id === `hb2-${topic.subject}`)?.topics.find((item) => item.id === topic.id);
    return found && found.easy + found.medium + found.hard + found.unrated >= LEAST_BATTLE ? found.title : null;
  }
  const course = index.find((item) => item.id === place.courseId);
  if (!course) return null;
  const lesson = place.lessonId ? await loadLegacyLessonMeta(place.lessonId) : null;
  return lesson ? plainText(lesson.title) : course.name;
}

/** What a lesson, topic or course gives a battle, or null when it has too few battle questions. */
export async function battleOnFor(place: BattlePlace): Promise<BattleOn | null> {
  const index = await loadBattleIndex();
  const topic = getTopic(place.topicId ?? undefined);
  if (topic) {
    const course = index.find((item) => item.id === `hb2-${topic.subject}`);
    const found = course?.topics.find((item) => item.id === topic.id);
    if (!course || !found || found.easy + found.medium + found.hard + found.unrated < LEAST_BATTLE) return null;
    return { courseId: course.id, courseName: course.name, topicIds: [found.id], title: found.title };
  }
  const course = index.find((item) => item.id === place.courseId);
  if (!course) return null;
  if (!place.lessonId) return { courseId: course.id, courseName: course.name, topicIds: course.topics.map((item) => item.id), title: course.name };
  const [lesson, bank] = await Promise.all([loadLegacyLessonMeta(place.lessonId), loadLegacyBank(course.id)]);
  const topicIds = lesson ? topicsOfLesson(lesson.qids ?? [], bankQuestions(bank), course.topics) : [];
  return topicIds.length ? { courseId: course.id, courseName: course.name, topicIds, title: lesson ? plainText(lesson.title) : course.name } : null;
}
