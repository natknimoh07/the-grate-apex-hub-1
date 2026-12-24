// Anonymous answer totals per question (2026-12-23): how many learners got each
// question right on their FIRST try, and how often a right answer was still right
// a week later. No names, user ids or answers are stored — only counts.
//
//   action 'stats-send'  (any signed-in learner)  { courses: { <course>: { q: { <id>: [right, total] }, kept, checked } } }
//   action 'stats-hard'  (admins, api/_admin-tools.mjs)  questions most learners miss, and retention
//
// One document per course, questionStats/{course}, in grate-apex-8 (its service
// account), written only here: no database rules are involved. Without that
// account nothing is saved and nothing else changes.
import { alertsHomeAccount } from './_alerts-home.mjs';
import { FieldValue, restAdmin } from './_admin-rest.mjs';

export const STATS_ACTIONS = new Set(['stats-send']);
export const HARD_AFTER = 20; // answers before a question is called hard or easy
export const HARD_BELOW = 0.4;
export const EASY_FROM = 0.85;
export const MAX_PER_REQUEST = 60;
const COURSE = /^[a-z0-9-]{1,40}$/;
const QUESTION = /^[A-Za-z0-9_:\-]{1,120}$/;

/** The request's counts, keeping only well-formed ones (at most 60 questions of at most 4 courses). */
export function cleanStats(courses) {
  const out = {};
  let left = MAX_PER_REQUEST;
  for (const [course, value] of Object.entries(courses && typeof courses === 'object' ? courses : {}).slice(0, 4)) {
    if (!COURSE.test(course) || !value || typeof value !== 'object') continue;
    const q = {};
    for (const [id, pair] of Object.entries(value.q ?? {})) {
      if (left <= 0) break;
      if (!QUESTION.test(id) || !Array.isArray(pair)) continue;
      // One learner adds at most one first answer to a question.
      q[id] = [pair[0] ? 1 : 0, 1];
      left -= 1;
    }
    const checked = Math.min(MAX_PER_REQUEST, Math.max(0, Math.floor(Number(value.checked) || 0)));
    const kept = Math.min(checked, Math.max(0, Math.floor(Number(value.kept) || 0)));
    if (Object.keys(q).length || checked) out[course] = { q, kept, checked };
  }
  return out;
}

/** Hard and easy question ids from a course's totals. */
export function judged(data) {
  const hard = [];
  const easy = [];
  for (const [id, row] of Object.entries(data?.q ?? {})) {
    const total = row?.t ?? 0;
    if (total < HARD_AFTER) continue;
    const share = (row.r ?? 0) / total;
    if (share < HARD_BELOW) hard.push({ id, right: row.r ?? 0, total });
    else if (share >= EASY_FROM) easy.push({ id, right: row.r, total });
  }
  hard.sort((a, b) => a.right / a.total - b.right / b.total);
  return { hard, easy };
}

async function addCounts(db, course, counts) {
  const ref = db.doc(`questionStats/${course}`);
  const changes = {};
  for (const [id, [right, total]] of Object.entries(counts.q)) {
    changes[`q.${id}.r`] = FieldValue.increment(right);
    changes[`q.${id}.t`] = FieldValue.increment(total);
  }
  if (counts.checked) {
    changes.checked = FieldValue.increment(counts.checked);
    changes.kept = FieldValue.increment(counts.kept);
  }
  try {
    await ref.update(changes);
  } catch (error) {
    if (!/NOT_FOUND|no document/i.test(`${error?.code} ${error?.message}`)) throw error;
    await ref.set({ q: {}, checked: 0, kept: 0 }, { exists: false }).catch(() => undefined);
    await ref.update(changes);
  }
}

const statsDb = (statsAdmin) => {
  if (statsAdmin !== undefined) return statsAdmin?.db ?? null;
  const account = alertsHomeAccount();
  return account ? restAdmin(account).db : null;
};

export async function handleStatsAction({ body, statsAdmin }) {
  const db = statsDb(statsAdmin);
  if (!db) return { status: 200, body: { saved: false } };
  const courses = cleanStats(body.courses);
  try {
    const answer = {};
    for (const [course, counts] of Object.entries(courses)) {
      await addCounts(db, course, counts);
      const data = (await db.doc(`questionStats/${course}`).get()).data();
      const { hard, easy } = judged(data);
      answer[course] = { hard: hard.map((item) => item.id), easy: easy.map((item) => item.id) };
    }
    return { status: 200, body: { saved: true, courses: answer } };
  } catch (error) {
    console.error('Question stats failed:', error?.message);
    return { status: 503, body: { error: 'Could not save just now.' } };
  }
}

/** For admins: the questions most learners miss, per course, and how well answers stick. */
export async function statsReport({ statsAdmin, courses }) {
  const db = statsDb(statsAdmin);
  if (!db) return { configured: false, courses: [] };
  const list = [];
  for (const course of courses.filter((id) => COURSE.test(id)).slice(0, 20)) {
    const data = (await db.doc(`questionStats/${course}`).get()).data();
    if (!data) continue;
    list.push({ course, hard: judged(data).hard.slice(0, 30), answered: Object.keys(data.q ?? {}).length, kept: data.kept ?? 0, checked: data.checked ?? 0 });
  }
  return { configured: true, courses: list };
}
