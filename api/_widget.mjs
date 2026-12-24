// The Android home-screen widget's data (owner, 2026-12-23: "start the widget").
// Files starting with "_" are not routes; api/learners.mjs calls this (the Hobby plan allows 12
// functions and there are 12, so no new file under api/).
//
//   POST /api/learners  { action: 'widget-token' }  Authorization: Bearer <sign-in token>
//        -> { token }   A new secret for this learner's widget (the old one stops working).
//   GET  /api/learners?widget=<token>&day=YYYY-MM-DD
//        -> { streak, questsDone, questsTotal, dailyDone, weakestLeft, day }
//
// The widget cannot sign in to Firebase, so it holds a random secret instead: `<uid>.<64 hex>`.
// Only the SHA-256 of the secret is stored (`widgetTokens/{uid}.hash`, a collection no rule opens,
// so only this server can read it). The widget sees only what is below: a streak number and
// quest counts, never names, answers or email. Each widget refresh is three small reads, every ~3 h.
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';

import { adminToken, serviceAccount } from './_admin.mjs';
import { learningPlaces, newestRecord } from './_learning-home.mjs';
import { DB, encode, plain } from './_league-store.mjs';

const DAY = /^\d{4}-\d{2}-\d{2}$/;
const TOKEN = /^[A-Za-z0-9]{1,128}\.[0-9a-f]{64}$/;

export const hashOf = (secret) => createHash('sha256').update(secret).digest('hex');

function base() {
  const emulator = process.env.FIRESTORE_EMULATOR_HOST;
  return { emulator, url: emulator ? `http://${emulator}/v1/${DB}` : `https://firestore.googleapis.com/v1/${DB}` };
}

async function bearer() {
  const account = serviceAccount();
  return process.env.FIRESTORE_EMULATOR_HOST ? 'owner' : await adminToken(account);
}

async function readDoc(token, path, fields = [], db = DB) {
  const url = base().url.replace(DB, db);
  const mask = fields.map((field) => `mask.fieldPaths=${encodeURIComponent(field)}`).join('&');
  const response = await fetch(`${url}/${path}${mask ? `?${mask}` : ''}`, { headers: { authorization: `Bearer ${token}` } });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Could not read ${path} (${response.status}).`);
  const doc = await response.json();
  return plain({ mapValue: { fields: doc.fields ?? {} } }) ?? {};
}

async function writeDoc(token, path, data) {
  const { url } = base();
  const response = await fetch(`${url}/${path}`, {
    method: 'PATCH',
    headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
    body: JSON.stringify({ fields: encode(data).mapValue.fields }),
  });
  if (!response.ok) throw new Error(`Could not save ${path} (${response.status}).`);
}

/** Makes a learner's widget secret and keeps its hash. The learner must already be verified. */
export async function createWidgetToken(uid) {
  const secret = randomBytes(32).toString('hex');
  await writeDoc(await bearer(), `widgetTokens/${uid}`, { hash: hashOf(secret), at: Date.now() });
  return `${uid}.${secret}`;
}

const dayNumber = (day) => {
  const [y, m, d] = day.split('-').map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86_400_000);
};

/**
 * What the widget shows, worked out from the learner's saved progress and the day the phone says it
 * is. The streak follows the app's rule closely: a missed day ends it unless freezes cover the gap.
 */
export function widgetFacts(progress, day) {
  const quests = progress?.synced?.quests;
  const today = quests?.day === day ? quests : null;
  const set = Array.isArray(today?.set) && today.set.length ? today.set : null;
  const done = Array.isArray(today?.done) ? today.done : [];
  let streak = Number(progress?.streak) || 0;
  const last = typeof progress?.lastActivityDate === 'string' ? progress.lastActivityDate.slice(0, 10) : '';
  if (streak > 0 && DAY.test(last)) {
    const gap = dayNumber(day) - dayNumber(last);
    const freezes = Number(progress?.streakFreezes) || 0;
    if (gap > 1 && freezes < gap - 1) streak = 0;
  }
  return {
    streak,
    questsDone: set ? done.filter((id) => set.includes(id)).length : done.length,
    questsTotal: set ? set.length : 5,
    dailyDone: done.includes('daily'),
    weakestLeft: today && Number.isFinite(Number(today.weakestLeft)) ? Number(today.weakestLeft) : null,
    day,
  };
}

/** Handles the widget's GET; returns [status, body]. */
export async function widgetData(secret, day) {
  if (!TOKEN.test(secret ?? '') || !DAY.test(day ?? '')) return [400, { error: 'Bad request.', code: 'bad' }];
  if (!serviceAccount() && !process.env.FIRESTORE_EMULATOR_HOST) return [503, { error: 'Not set up.', code: 'not-configured' }];
  const uid = secret.split('.')[0];
  try {
    const token = await bearer();
    const saved = await readDoc(token, `widgetTokens/${uid}`, ['hash']);
    const given = Buffer.from(hashOf(secret));
    const stored = Buffer.from(String(saved?.hash ?? ''));
    if (!saved || stored.length !== given.length || !timingSafeEqual(stored, given)) return [401, { error: 'Connect the widget again.', code: 'auth' }];
    // The streak is with the learner's study records (grate-apex-live once moved); the quest ticks stay in main.
    const records = await Promise.all((await learningPlaces(token)).map((place) =>
      readDoc(place.token, `${place.root}/${uid}`, ['streak', 'lastActivityDate', 'streakFreezes', ...(place.name === 'main' ? ['synced.quests'] : [])], place.db)));
    return [200, widgetFacts({ ...newestRecord(records), synced: records.at(-1)?.synced }, day)];
  } catch (error) {
    console.error('Widget data failed:', error);
    return [502, { error: 'Could not read progress.', code: 'upstream' }];
  }
}
