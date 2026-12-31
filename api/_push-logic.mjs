// Shared, side-effect-free helpers for the push functions (api/push.mjs and
// api/reminders.mjs). The leading underscore keeps Vercel from turning this
// file into a route. Everything here is plain logic with no network calls, so
// tests/push-logic.test.mjs can check it.
//
// Some rules are copies of the app's own (src/data/battles.ts, ranks.ts,
// leagues.ts, progression.ts). The test compares them with the real ones, so
// if the app's rules change the test fails and tells you to update this file.

// ── Push addresses ────────────────────────────────────────────────────
// Only real browser push services are ever contacted.
const PUSH_HOSTS = [/^fcm\.googleapis\.com$/, /\.push\.services\.mozilla\.com$/, /\.notify\.windows\.com$/, /^web\.push\.apple\.com$/, /\.push\.apple\.com$/];

export const pushAddress = (endpoint) => {
  try {
    const url = new URL(endpoint);
    return url.protocol === 'https:' && PUSH_HOSTS.some((host) => host.test(url.hostname));
  } catch {
    return false;
  }
};

/**
 * A learner's devices from both places they can be saved: the private
 * pushDevices/{uid} document (newest first) and the older public
 * users/{uid}.webPush list. Each address once, at most five.
 */
export function mergeDevices(...lists) {
  const seen = new Set();
  const out = [];
  for (const list of lists) {
    for (const device of Array.isArray(list) ? list : []) {
      if (!device || typeof device.endpoint !== 'string' || seen.has(device.endpoint)) continue;
      seen.add(device.endpoint);
      out.push(device);
    }
  }
  return out.slice(0, 5);
}

export const USER_ID = /^[A-Za-z0-9]{6,64}$/;
export const BATTLE_ID = /^b[a-z0-9]{6,30}$/;

// ── Battles ───────────────────────────────────────────────────────────

/** A side of a battle as stored by the app: { score, total, seconds }, or null. */
export function battleSide(value) {
  return value && typeof value.score === 'number' && typeof value.total === 'number'
    ? { score: value.score, total: value.total, seconds: Number(value.seconds) || 0 }
    : null;
}

/** Higher score wins, then the faster time (1 second or more); otherwise a draw. Null until both played. */
export function battleWinner(challenger, opponent) {
  if (!challenger || !opponent) return null;
  if (challenger.score !== opponent.score) return challenger.score > opponent.score ? 'challenger' : 'opponent';
  if (Math.abs(challenger.seconds - opponent.seconds) >= 1) return challenger.seconds < opponent.seconds ? 'challenger' : 'opponent';
  return 'draw';
}

/**
 * What to tell a player about a battle the OTHER player just played (or declined).
 * Returns { title, body } or null when there is nothing worth a push.
 */
export function battleResultMessage({ recipientIsChallenger, senderName, course, challenger, opponent, declined }) {
  const them = senderName ? `@${senderName}` : 'Your friend';
  const where = String(course ?? 'Battle').slice(0, 40);
  if (declined) return recipientIsChallenger ? { title: `${them} declined your battle`, body: where } : null;
  if (challenger && opponent) {
    const winner = battleWinner(challenger, opponent);
    const mine = recipientIsChallenger ? challenger : opponent;
    const theirs = recipientIsChallenger ? opponent : challenger;
    const line = `${where} · you ${mine.score}/${mine.total} (${mine.seconds}s) · ${them} ${theirs.score}/${theirs.total} (${theirs.seconds}s)`;
    if (winner === 'draw') return { title: `Battle drawn with ${them}`, body: line };
    const iWon = (winner === 'challenger') === recipientIsChallenger;
    return { title: iWon ? `You won the battle against ${them}` : `${them} won the battle`, body: line };
  }
  // The opponent has played and the challenger has not (yet).
  if (recipientIsChallenger && opponent) return { title: `${them} played your battle`, body: `Play yours to see who wins · ${where}` };
  return null;
}

// ── Streaks ───────────────────────────────────────────────────────────

const pad = (n) => String(n).padStart(2, '0');

/**
 * The learner's local calendar day ('YYYY-MM-DD', the same format the app saves
 * in lastActivityDate) and hour, from a time and their browser's time zone offset
 * (Date.getTimezoneOffset(): minutes behind UTC, so 0 in UTC and -60 in UTC+1).
 */
export function localDay(time, tzOffsetMinutes = 0) {
  const d = new Date(time - (Number(tzOffsetMinutes) || 0) * 60_000);
  return { key: `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`, hour: d.getUTCHours() };
}

/**
 * True when the streak is alive but today's lesson is still missing: the last
 * activity was yesterday (the app's own "continueToday" status).
 */
export function streakAtRisk(streak, lastActivityDate, now, tzOffsetMinutes = 0) {
  if (!(streak > 0) || typeof lastActivityDate !== 'string') return false;
  return lastActivityDate === localDay(now - 86_400_000, tzOffsetMinutes).key;
}

/** Streak reminders go out in the learner's late afternoon or evening, never at night. */
export const REMINDER_HOURS = { from: 15, to: 21 };
/**
 * A learner can pick their own hour (0-23, their local time). The reminder then goes out from that hour
 * until five hours later, so a run that is a little late (or only one run a day) still catches them.
 * Without a chosen hour the usual 15:00-21:00 window applies.
 */
export const reminderWindow = (wanted) => (Number.isInteger(wanted) && wanted >= 0 && wanted <= 23 ? { from: wanted, to: Math.min(23, wanted + 5) } : REMINDER_HOURS);
export const inReminderHours = (hour, wanted) => {
  const window = reminderWindow(wanted);
  return hour >= window.from && hour <= window.to;
};

// ── Review reminders ──────────────────────────────────────────────────

/** A review reminder is only worth sending when at least this many topics are waiting. */
export const REVIEW_MIN_DUE = 5;

/** How many entries of a learner's review schedule (progress/{uid}.reviewSchedule) are due at `now`. */
export function reviewDueCount(items, now) {
  if (!Array.isArray(items)) return 0;
  return items.filter((item) => item && typeof item.dueAt === 'number' && item.dueAt <= now).length;
}

// ── Weekly summary ────────────────────────────────────────────────────

/** The weekly summary goes out on Sunday, in the same evening hours as the other reminders. */
export const isSundayLocal = (time, tzOffsetMinutes = 0) => new Date(time - (Number(tzOffsetMinutes) || 0) * 60_000).getUTCDay() === 0;

/**
 * Monday 00:00 of the learner's own week (their time zone) containing `time`:
 * { key: 'YYYY-MM-DD', startMs } where startMs is that moment as a real timestamp.
 * `key` doubles as "this week" when remembering that the summary was sent.
 */
export function localWeekStart(time, tzOffsetMinutes = 0) {
  const tz = Number(tzOffsetMinutes) || 0;
  const d = new Date(time - tz * 60_000); // wall-clock time, read with the UTC getters
  d.setUTCHours(0, 0, 0, 0);
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return { key: `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`, startMs: d.getTime() + tz * 60_000 };
}

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

/**
 * The Sunday summary for one learner, or null when there is nothing true to say.
 * `xp` is null when the week's XP is unknown (only learners with this week's league entry have it);
 * `questions` counts questions answered in quizzes this week; `streak` is the current streak (0 if broken).
 * Zero and unknown figures are left out, and a week with nothing at all sends nothing.
 */
export function weeklySummary({ xp, questions, streak }) {
  const parts = [];
  if (Number.isFinite(xp) && xp > 0) parts.push(`${Math.round(xp).toLocaleString('en-US')} XP`);
  if (Number.isFinite(questions) && questions > 0) parts.push(`${plural(Math.round(questions), 'question', 'questions')} answered`);
  if (Number.isFinite(streak) && streak > 0) parts.push(`${streak}-day streak`);
  if (!parts.length) return null;
  return { title: 'Your week on GrAte Apex Hub', body: `${parts.join(' · ')}. A new week starts tomorrow.` };
}

// ── Leagues ───────────────────────────────────────────────────────────

export const LEAGUE_NAMES = ['Bronze', 'Silver', 'Gold', 'Sapphire', 'Ruby', 'Emerald', 'Amethyst', 'Pearl', 'Obsidian', 'Diamond'];
export const LEAGUE_SHARE = { promotion: 0.2, relegation: 0.2 };

/** Monday 00:00 UTC of the week containing `time`, as 'YYYY-MM-DD' (the week the league rows are filed under). */
export function leagueWeek(time) {
  const d = new Date(time);
  d.setUTCHours(0, 0, 0, 0);
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

/** 'promoted' | 'stays' | 'relegated' for a position (1 = best) among `size` learners. */
export function leagueOutcome(position, size, weeklyXp = 1) {
  if (size <= 0 || position < 1 || position > size) return 'stays';
  // At least one moves up whenever there are two or more (same rule as src/data/ranks.ts).
  const promoted = size >= 2 ? Math.max(1, Math.floor(size * LEAGUE_SHARE.promotion)) : 0;
  const relegated = Math.floor(size * LEAGUE_SHARE.relegation);
  if (position <= promoted) return weeklyXp <= 0 ? 'stays' : 'promoted';
  if (position > size - relegated) return 'relegated';
  return 'stays';
}

/** The tier after a finished week: one up when promoted, one down when relegated (Bronze to Diamond). */
export function nextLeagueTier(tier, outcome) {
  const next = Math.round(Number(tier) || 0) + (outcome === 'promoted' ? 1 : outcome === 'relegated' ? -1 : 0);
  return Math.max(0, Math.min(LEAGUE_NAMES.length - 1, next));
}

/**
 * Final places in one tier for a finished week (api/leagues.mjs, at midnight when
 * the week ends), the same way the app settles it (src/data/leagues.ts):
 * most weekly XP first, ties in the order given. `rows`: [{ uid, weeklyXp }].
 * Returns Map uid → { position, size, weeklyXp, outcome }.
 */
export function leagueFinalPlaces(rows) {
  const ordered = [...rows].sort((a, b) => b.weeklyXp - a.weeklyXp);
  const size = ordered.length;
  return new Map(ordered.map((row, index) => [row.uid, { position: index + 1, size, weeklyXp: row.weeklyXp, outcome: leagueOutcome(index + 1, size, row.weeklyXp) }]));
}

/**
 * For a learner already moved on from `week` (their app or an earlier run settled it), the
 * change that makes their league match their final place, or null when it already does
 * (2026-10-26: apps that settled while the free plan's reads were used up saw only part of
 * the league, so some moved up wrongly and some who earned it stayed). `league` is their
 * current entry, `place` their final place from leagueFinalPlaces. Returns { tier, prev }.
 */
export function settledLeagueFix(league, week, place) {
  const prev = league?.prev ?? {};
  const lastTier = Math.round(Number(prev.tier) || 0);
  const tier = nextLeagueTier(lastTier, place.outcome);
  const fixedPrev = { week, tier: lastTier, weeklyXp: place.weeklyXp, position: place.position, size: place.size, outcome: place.outcome, rechecked: true };
  // A result the server settled itself (`rechecked`) is only ever corrected upward: the daily
  // re-run must never take back a promotion learners have already been shown (owner, 2026-11-05).
  // Only results an app settled on its own (before the server did it) can still be moved down.
  if (prev.rechecked === true && tier < Math.round(Number(league?.tier) || 0)) return null;
  const same = Math.round(Number(league?.tier) || 0) === tier
    && Object.entries(fixedPrev).every(([key, value]) => prev[key] === value);
  return same ? null : { tier, prev: fixedPrev };
}

/**
 * The end-of-week league push for one learner, or null.
 * `rows` is everyone in the learner's tier: [{ uid, weeklyXp }].
 */
export function leagueNudge(rows, uid, tier) {
  const ordered = [...rows].sort((a, b) => b.weeklyXp - a.weeklyXp); // stable: ties keep their order
  const size = ordered.length;
  const index = ordered.findIndex((row) => row.uid === uid);
  if (index < 0) return null;
  const promotedCount = Math.floor(size * LEAGUE_SHARE.promotion);
  const relegatedCount = Math.floor(size * LEAGUE_SHARE.relegation);
  if (promotedCount === 0 && relegatedCount === 0) return null; // too small a league to promote anyone
  const position = index + 1;
  const mine = ordered[index].weeklyXp;
  const name = `${LEAGUE_NAMES[tier] ?? 'League'} League`;
  const place = `#${position} of ${size} in ${name}`;

  if (position <= promotedCount && mine > 0) {
    return { title: 'You are in the promotion zone', body: `${place}. Keep your place until the week ends to move up.` };
  }
  if (tier > 0 && relegatedCount > 0 && position > size - relegatedCount) {
    const safe = ordered[size - relegatedCount - 1]?.weeklyXp ?? 0;
    return { title: 'You are close to dropping a league', body: `${place}. ${Math.max(1, safe - mine + 1)} XP lifts you out of the drop zone before the week ends.` };
  }
  if (promotedCount > 0 && mine > 0) {
    const cutoff = ordered[promotedCount - 1].weeklyXp;
    return { title: 'Your league week is almost over', body: `${place}. ${Math.max(1, cutoff - mine + 1)} XP to reach the promotion zone.` };
  }
  return null;
}

// ── The day's four reminder slots (owner, 2026-12-22) ─────────────────
//
// "Notifications should be sent throughout the day at various times but not too disturbing."
// Every learner gets at most four reminders a day, in their own local time, each about one thing:
//
//   08:30  Daily 10          "Have you done your Daily 10?" (08:30, not 08:00: Firebase's free daily reads
//          come back at about 08:00 GMT; owner, 2026-12-24)
//   13:00  Spaced review     "N topics are due. Have you done your spaced review?"
//   17:00  Your weakest 20   "Have you practised your weakest 20?"
//   20:00  Streak at risk, or "Have you stamped a friend today?" (a learner's own reminder hour, if
//          they chose one in Settings, replaces 20:00)
//
// A slot is skipped when its habit is already done today (the app writes the ticks to
// progress/{uid}.synced.quests), when the learner switched that kind off, or when nothing is waiting.
// Learners away for 3 to 14 days get only the evening slot, and only every other day; after 14 days
// nothing. No one is left out and nothing is sent twice: a run writes down the slots it sends (slotKey)
// before sending them, and a late run still sends a slot that was missed (dueSlot).

export const SLOT_HOURS = { morning: 8, midday: 13, afternoon: 17, evening: 20 };
/** The morning slot opens this many minutes past its hour; the others open on the hour. */
export const MORNING_FROM_MINUTE = 30;

/**
 * The learner's day and hour as the slots count them: until the morning slot opens (08:30) it is still
 * "7 o'clock", so no run, however early in the hour, can send the morning reminder before its time.
 */
export function slotClock(time, tzOffsetMinutes = 0) {
  const day = localDay(time, tzOffsetMinutes);
  const minute = new Date(time - (Number(tzOffsetMinutes) || 0) * 60_000).getUTCMinutes();
  return day.hour === SLOT_HOURS.morning && minute < MORNING_FROM_MINUTE ? { ...day, hour: day.hour - 1 } : day;
}
/** A review reminder is worth sending when at least this many topics are due. */
export const SLOT_REVIEW_MIN_DUE = 3;
/** Past this many days away, the daily reminders stop. */
export const SLOT_AWAY_DAYS = 14;

/** Whole days between two 'YYYY-MM-DD' days (later minus earlier). */
export function daysBetween(earlier, later) {
  const n = (day) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(day));
    return m ? Math.floor(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])) / 86_400_000) : NaN;
  };
  return n(later) - n(earlier);
}

/** Quiet hours (local hours, e.g. 22 to 7 wraps past midnight): true when `hour` falls inside them. Equal hours mean none. */
export function inQuietHours(hour, from, to) {
  if (!Number.isInteger(from) || !Number.isInteger(to) || from === to) return false;
  return from < to ? hour >= from && hour < to : hour >= from || hour < to;
}

/**
 * The slots kept when a learner asks for at most `max` reminders a day: 4 all, 3 without the weakest 20,
 * 2 the Daily 10 and the evening one, 1 only the Daily 10. (The evening slot carries the streak warning.)
 */
export function slotAllowedByLimit(slot, max) {
  const n = Number.isInteger(max) && max >= 1 && max <= 4 ? max : 4;
  const kept = { 1: ['morning'], 2: ['morning', 'evening'], 3: ['morning', 'midday', 'evening'], 4: ['morning', 'midday', 'afternoon', 'evening'] }[n];
  return kept.includes(slot);
}

/** Which slot this local hour is, or null. `evening` is 20 unless the learner chose another hour. */
export function slotAtHour(hour, wantedEvening) {
  const evening = Number.isInteger(wantedEvening) && wantedEvening >= 0 && wantedEvening <= 23 ? wantedEvening : SLOT_HOURS.evening;
  if (hour === SLOT_HOURS.morning) return 'morning';
  if (hour === SLOT_HOURS.midday) return 'midday';
  if (hour === SLOT_HOURS.afternoon) return 'afternoon';
  if (hour === evening) return 'evening';
  return null;
}

// A run is not always on time: GitHub started its "hourly" run only 3 or 4 times a day (2026-12-22/23), so
// nearly every slot was missed and not one reminder went out. A late run now sends the slot that was missed,
// up to SLOT_GRACE_HOURS after its hour and never later than SLOT_LATEST_HOUR (unless the slot itself is later).
export const SLOT_GRACE_HOURS = 3;
export const SLOT_LATEST_HOUR = 21;

/** The last local hour at which the slot that starts at `start` may still be sent. */
const slotEnds = (start) => Math.max(start, Math.min(start + SLOT_GRACE_HOURS, SLOT_LATEST_HOUR));

/**
 * The slot to send at this local hour, or null: the newest one that has started and is still worth sending.
 * An older slot is never sent after a newer one, so a late run brings one reminder, not two. `start` is the
 * slot's own hour (its name in slotKey).
 */
export function dueSlot(hour, wantedEvening) {
  for (let start = hour; start >= 0; start--) {
    const slot = slotAtHour(start, wantedEvening);
    if (slot) return hour <= slotEnds(start) ? { slot, start } : null;
  }
  return null;
}

/** One slot of one local day in one time zone: what a run writes down before sending, so no other run sends it again. */
export const slotKey = (day, tz, start) => `${day}|${tz}|${start}`;

/** Every slot that could be sent right now to learners in these time zones (`extraHours`: evening hours learners chose). */
export function openSlotKeys(now, zones, extraHours = []) {
  const starts = [...new Set([...Object.values(SLOT_HOURS), ...extraHours.filter((h) => Number.isInteger(h) && h >= 0 && h <= 23)])];
  return [...new Set(zones)].flatMap((tz) => {
    const { key, hour } = slotClock(now, tz);
    return starts.filter((start) => start <= hour && hour <= slotEnds(start)).map((start) => slotKey(key, tz, start));
  });
}

/** The keys worth keeping: older days can never be sent again. */
export function recentSlotKeys(keys, now) {
  const oldest = localDay(now - 2 * 86_400_000, 0).key;
  return keys.filter((key) => typeof key === 'string' && key.slice(0, 10) >= oldest);
}

/**
 * The ticks the app saved for today (progress/{uid}.synced.quests), or empty ones when they are from another day.
 * `weakestLeft` is null when the app has not said how many weakest questions there are.
 */
export function questTicks(synced, today) {
  const quests = synced?.quests;
  if (!quests || quests.day !== today) return { done: new Set(), weakestLeft: null };
  const done = new Set(Array.isArray(quests.done) ? quests.done.filter((id) => typeof id === 'string') : []);
  return { done, weakestLeft: typeof quests.weakestLeft === 'number' ? quests.weakestLeft : null };
}

/**
 * The reminder for one learner in one slot, or null. `facts`:
 *   today, lastActivityDate, streak, synced (progress.synced), due (review topics due),
 *   preferencesOff: { learning, streak } (true when the learner turned that kind off).
 * Returns { title, body, tag, href, kind: 'learningReminders' | 'streakReminders', pref, image?, actions? }:
 * `kind` is the learner's general switch and `pref` the switch for this one reminder (Settings → Notifications).
 */
export function slotMessage(slot, facts) {
  const message = slotReminder(slot, facts);
  if (!message) return null;
  const { pidgin, ...english } = message;
  return pidginDay(facts.today, slot) ? { ...english, ...pidgin } : english;
}

/**
 * Reminders are half in English and half in Ghanaian pidgin (owner, 2026-12-31). The same turns as the bell's
 * (dayVoice in src/data/two-voices.ts): the slots are out of step, and the evening one changes every second
 * day because learners who have been away get it only every other day.
 */
export function pidginDay(today, slot) {
  const day = Math.floor(Date.parse(`${today}T00:00:00Z`) / 86_400_000);
  return (slot === 'evening' ? Math.floor(day / 2) : slot === 'morning' ? day : day + 1) % 2 === 1;
}

function slotReminder(slot, { today, lastActivityDate, streak, synced, due = 0, now = Date.now(), tz = 0 }) {
  const away = typeof lastActivityDate === 'string' ? daysBetween(lastActivityDate, today) : Infinity;
  if (!(away <= SLOT_AWAY_DAYS)) return null;
  // Away for 3+ days: only the evening reminder, every other day.
  if (away >= 3 && (slot !== 'evening' || Math.floor(Date.parse(`${today}T00:00:00Z`) / 86_400_000) % 2 !== 0)) return null;
  const { done, weakestLeft } = questTicks(synced, today);
  const tag = `slot:${slot}:${today}`;

  if (slot === 'morning') {
    if (done.has('daily')) return null;
    return {
      title: 'Have you done your Daily 10?',
      body: 'Ten mixed questions, about three minutes. A good way to start the day.',
      pidgin: { title: 'Chale, how far? 👋', body: 'You learn finish anaa you still dey top? Your Daily 10 dey wait, three minutes and you finish.' },
      tag, kind: 'learningReminders', pref: 'dailyTenReminders', href: '/learn?open=daily&from=push',
      actions: [{ action: 'daily', title: 'Start Daily 10', href: '/learn?open=daily&from=push' }],
    };
  }
  if (slot === 'midday') {
    if (done.has('review') || due < SLOT_REVIEW_MIN_DUE) return null;
    return {
      title: `${due} topics are due for review`,
      body: 'Have you done your spaced review? A few minutes now helps you remember them.',
      pidgin: { title: `${due} topics dey wait for review 🧠`, body: 'Do am now, make you no forget. E no go keep long.' },
      tag, kind: 'learningReminders', pref: 'reviewReminders', href: '/learn/review?focus=due&from=push', image: 'review',
      actions: [{ action: 'review', title: 'Review now', href: '/learn/review?focus=due&from=push' }],
    };
  }
  if (slot === 'afternoon') {
    if (done.has('weakest') || weakestLeft === 0) return null;
    return {
      title: 'Have you practised your weakest 20?',
      body: 'The questions you miss most are waiting for you. Twenty questions, then you are done for the day.',
      pidgin: { title: 'Your weakest 20 dey wait 🎯', body: 'These questions hard small, but you go fit. Do them now, e go stick.' },
      tag, kind: 'learningReminders', pref: 'weakestReminders', href: '/learn?open=weakest&from=push',
      actions: [{ action: 'weakest', title: 'Start weakest 20', href: '/learn?open=weakest&from=push' }],
    };
  }
  // evening: the streak first, then the stamp
  if (streakAtRisk(streak, lastActivityDate, now, tz)) {
    return {
      title: `Your ${streak}-day streak is at risk`,
      body: 'Complete a lesson today to keep it going.',
      pidgin: { title: `Your ${streak}-day streak 🔥`, body: 'Make you no let your streak die oo, do one quiz sharp.' },
      tag: `streak:${today}`, kind: 'streakReminders', pref: 'streakReminders', href: '/learn?from=push', image: 'streak',
      actions: [
        { action: 'study', title: 'Continue lesson', href: '/learn?from=push' },
        { action: 'daily', title: 'Daily 10', href: '/learn?open=daily&from=push' },
      ],
    };
  }
  if (done.has('stamp')) return null;
  const stamp = synced?.stampStreak;
  const alive = stamp && typeof stamp.count === 'number' && (stamp.last === today || stamp.last === localDay(now - 86_400_000, tz).key);
  if (stamp && stamp.last === today) return null;
  return {
    title: 'Have you stamped a friend today?',
    body: alive ? `Keep your ${stamp.count}-day stamp streak going: today's stamp is worth more XP.` : 'Send a friend a question. Stamp every day and each stamp earns more XP.',
    pidgin: {
      title: 'You stamp your friend today anaa? 👀',
      body: alive ? `Make you no let your ${stamp.count}-day stamp streak die oo. Today's stamp get more XP.` : 'Send one question give your friend. Stamp every day, the XP go dey rise.',
    },
    tag, kind: 'learningReminders', pref: 'stampReminders', href: '/social?from=push',
    actions: [{ action: 'stamp', title: 'Open Connect', href: '/social?from=push' }],
  };
}

/**
 * The phone alert for a congratulation (owner, 2026-12-24), built from the bell note already saved for
 * the friend, never from what the caller sends. Null unless the note is the sender's own new `cheer`
 * (`created` is the database's own time for it, so an old note cannot be announced again).
 */
export function cheerPush({ note, id, sender, created, now = Date.now() }) {
  if (!note || note.type !== 'cheer' || note.from !== sender || !String(id).startsWith(`cheer_${sender}_`)) return null;
  if (!(now - created < 2 * 60_000)) return null;
  const name = typeof note.fromName === 'string' && note.fromName ? `@${note.fromName}` : 'A friend';
  return {
    title: `${name} congratulated you 🎉`,
    body: String(note.text ?? '').slice(0, 100),
    tag: String(id),
    href: `/social/person?user=${encodeURIComponent(sender)}`,
  };
}
