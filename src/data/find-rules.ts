// "Find anything" (src/components/quick-find.tsx): what can be found besides lessons, and how
// results are ranked. Pure: tests/find-and-parts.test.mjs. Lessons come from data/find-index.ts.
import type { IconName } from '@/components/ui/icon';
import { FEATURES, type FeatureId } from '@/data/feature-use-rules';
import { SETTINGS_SECTIONS } from '@/data/settings-sections';

export type FindKind = 'course' | 'topic' | 'lesson' | 'tool' | 'page' | 'setting';

export type FindItem = {
  id: string;
  kind: FindKind;
  title: string;
  detail: string;
  href: string;
  icon: IconName;
  /** Other words a learner may type for it. */
  words?: string;
};

export const KIND_LABEL: Record<FindKind, string> = {
  course: 'Course', topic: 'Topic', lesson: 'Lesson', tool: 'Study tool', page: 'Page', setting: 'Setting',
};

// Tools that start from Study: where they open. The others use their own page.
const OPENS: Partial<Record<FeatureId, string>> = {
  practice: '/learn?part=practise',
  pairs: '/learn?part=practise',
  daily: '/learn?part=practise',
  weakest: '/learn?part=practise',
};
// Not a place of its own: "Lessons" is what the lesson results are, and stumps start after a quiz.
const LEFT_OUT: readonly FeatureId[] = ['lessons', 'stumps', 'stories'];
const SOCIAL: readonly FeatureId[] = ['battles', 'liveQuiz', 'groups', 'messages'];

const TOOLS: readonly FindItem[] = FEATURES.filter((feature) => !LEFT_OUT.includes(feature.id)).map((feature) => ({
  id: `tool-${feature.id}`,
  kind: 'tool',
  title: feature.name,
  detail: feature.blurb,
  href: OPENS[feature.id] ?? feature.href,
  icon: feature.id === 'ai' ? 'sparkle' : SOCIAL.includes(feature.id) ? 'social' : 'reinforce',
  words: feature.id === 'highYield' ? 'past questions past papers exam predicted' : feature.id === 'ai' ? 'chat ask assistant tutor' : feature.id === 'mock' ? 'exam test' : feature.id === 'drills' ? 'micrograph histology slides microanatomy tissue 3d embryology timeline days weeks' : undefined,
}));

const PAGES: readonly FindItem[] = [
  { id: 'page-timetable', kind: 'page', title: 'Exam timetable', detail: 'Your class’s mid-semester papers', href: '/learn?open=timetable', icon: 'calendar', words: 'midsem mid-sem dates' },
  { id: 'page-progress', kind: 'page', title: 'My Progress', detail: 'Topics, quiz results, XP and streak', href: '/progress', icon: 'chart', words: 'scores marks history results coins' },
  { id: 'page-achievements', kind: 'page', title: 'Achievements', detail: 'Milestones and boosts', href: '/achievements', icon: 'achievement', words: 'badges power-ups' },
  { id: 'page-wrapped', kind: 'page', title: 'Apex Wrapped', detail: 'Your year in study', href: '/wrapped', icon: 'sparkle', words: 'year summary' },
  { id: 'page-friends', kind: 'page', title: 'Friends', detail: 'Find classmates and answer requests', href: '/social/friends', icon: 'social', words: 'people follow classmates' },
  { id: 'page-feed', kind: 'page', title: 'Feed', detail: 'Stories and posts', href: '/', icon: 'home', words: 'home stories posts' },
  { id: 'page-connect', kind: 'page', title: 'Connect', detail: 'League, battles, groups and messages', href: '/social', icon: 'social', words: 'league leaderboard rank' },
  { id: 'page-you', kind: 'page', title: 'You', detail: 'Your profile and circle', href: '/profile', icon: 'profile', words: 'profile picture avatar' },
  { id: 'page-videos', kind: 'page', title: 'Apex Explained', detail: 'Video lessons, ours and by other teachers', href: '/explore/videos', icon: 'play', words: 'videos youtube watch sam webster ninja nerd armando hasudungan shotgun histology' },
  { id: 'page-guide', kind: 'page', title: 'App guide', detail: 'What each part of the app does', href: '/explore?part=guide', icon: 'info', words: 'help how to tutorial ranks journey xp rules' },
  { id: 'page-new', kind: 'page', title: 'What’s new', detail: 'The latest updates', href: '/explore?part=new', icon: 'announcement', words: 'whats new changes updates' },
  { id: 'page-team', kind: 'page', title: 'Team and contact', detail: 'Who makes the app, email and WhatsApp help', href: '/explore?part=about', icon: 'mail', words: 'support help whatsapp email about us meet the team' },
];

const SETTINGS: readonly FindItem[] = SETTINGS_SECTIONS.map((section) => ({
  id: `setting-${section.id}`, kind: 'setting', title: section.title, detail: section.detail,
  href: `/settings?section=${section.id}`, icon: 'settings', words: section.words,
}));

export const FIXED_ITEMS: readonly FindItem[] = [...TOOLS, ...PAGES, ...SETTINGS];

/** Shown before anything is typed. */
export const SUGGESTED_IDS = ['tool-highYield', 'page-timetable', 'tool-customQuiz', 'page-progress', 'tool-ai', 'setting-themes'] as const;

export const normalise = (text: string) =>
  text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

/** One letter wrong, missing, extra or swapped. */
export function nearlySame(a: string, b: string): boolean {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i += 1;
  if (a.length > b.length) return a.slice(i + 1) === b.slice(i);
  if (b.length > a.length) return a.slice(i) === b.slice(i + 1);
  return a.slice(i + 1) === b.slice(i + 1) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}

// How well one typed word fits a text: 3 a whole word, 2 the start of a word, 1 a small spelling slip.
function wordFit(word: string, words: readonly string[]): number {
  let best = 0;
  for (const candidate of words) {
    if (candidate === word) return 3;
    if (candidate.startsWith(word)) best = Math.max(best, 2);
    else if (word.length >= 5 && best < 1 && (nearlySame(word, candidate) || nearlySame(word, candidate.slice(0, word.length)))) best = 1;
  }
  return best;
}

const KIND_ORDER: Record<FindKind, number> = { course: 5, topic: 4, tool: 3, page: 3, lesson: 2, setting: 1 };

/** The items that fit every typed word, best first. */
export function findItems(items: readonly FindItem[], query: string, limit = 12): FindItem[] {
  const text = normalise(query);
  if (!text) return [];
  const typed = text.split(' ');
  const scored: { item: FindItem; score: number; at: number }[] = [];
  items.forEach((item, at) => {
    const title = normalise(item.title);
    const titleWords = title.split(' ');
    const otherWords = normalise(`${item.words ?? ''} ${item.detail}`).split(' ');
    let score = title === text ? 40 : title.startsWith(text) ? 20 : 0;
    for (const word of typed) {
      const inTitle = wordFit(word, titleWords);
      const fit = inTitle ? inTitle * 4 : wordFit(word, otherWords);
      if (!fit) return;
      score += fit;
    }
    scored.push({ item, score: score + KIND_ORDER[item.kind], at });
  });
  return scored.sort((a, b) => b.score - a.score || a.at - b.at).slice(0, limit).map((entry) => entry.item);
}
