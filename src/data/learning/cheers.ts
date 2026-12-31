// Encouragement while studying (owner, 2026-12-22: "keep it like Duolingo, do not overdo it … make sure
// the user is appreciated" — say, ten right in a row). Pure, so tests can check it. No pop-ups: a run is
// shown with the answer that made it (owner, 2026-12-30: "not isolated at the top of the question"), and
// a recap closes a session.

import { say, type Voice, voiceOf } from '@/data/two-voices';

export type Cheer = { title: string; text: string };

/** Runs of right answers in a row that earn a cheer. */
export const STREAK_MILESTONES = [3, 5, 7, 10, 15, 20, 25, 30, 40, 50] as const;

// The remarks belong to the heartbeat drawn with them (components/learning/run-pulse.tsx): a run is a rhythm.
const BY_MILESTONE: Record<number, string[]> = {
  3: ['You are finding your rhythm.', 'A steady start. Keep it going.'],
  5: ['Strong and regular.', 'A steady rhythm. Your effort is showing.'],
  7: ['Seven without a skipped beat.', 'That is solid recall.'],
  10: ['Ten without a miss. Be proud of that.', 'Ten straight took real focus.'],
  15: ['This is exam-ready recall.'],
  20: ['Twenty without a slip. Remarkable work.'],
  25: ['Incredible focus.'],
  30: ['This is what hard work looks like.'],
  40: ['Forty without a miss. Outstanding.'],
  50: ['Fifty right in one sitting. Superb.'],
};

// Student pidgin ("shark": someone who tops the class; "barb": to understand). An emoji on some, never two (owner, 2026-12-31: "do not overdo it").
const PIDGIN_BY_MILESTONE: Record<number, string[]> = {
  3: ['Chale, you start well. 👏', 'You dey flow. No stop.'],
  5: ['Chale, you dey bee. 🔥'],
  7: ['You no dey miss at all. 🎯', 'You barb this one paa.'],
  10: ['Chale, you be shark. 🦈'],
  15: ['This one be exam level.'],
  20: ['You no dey joke at all. 💪'],
  25: ['Herh, you sharp paa. ⚡'],
  30: ['You learn hard, now e dey show.'],
  40: ['Nobody fit stop you. 🚀'],
  50: ['You be the real shark. 🏆'],
};
const WORDS: Record<number, string> = { 3: 'three', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten' };

const runTitle = (run: number, voice: Voice) => say(voice, `${run} in a row`, `You get ${WORDS[run] ?? run} in a row!`);

/** The cheer for reaching exactly this many right answers in a row, or null (most answers have none). */
export function streakCheer(streak: number, seed = 0, voice: Voice = 'english'): Cheer | null {
  const options = (voice === 'pidgin' ? PIDGIN_BY_MILESTONE : BY_MILESTONE)[streak];
  return options ? { title: runTitle(streak, voice), text: options[Math.abs(seed) % options.length] } : null;
}

/** The voices take turns from one milestone to the next, and `sitting` decides which one starts. */
function runVoice(run: number, sitting: number): Voice {
  const at = STREAK_MILESTONES.filter((milestone) => milestone < run).length;
  return voiceOf(sitting + at);
}

export type RunResult = { right: boolean; /** The topic's title, when known. */ topic?: string | null };

/** What an answer does to the run, for the answer it is shown with. */
export type RunView = {
  /** Right in a row now, this answer included. */
  run: number;
  /** A milestone or a new personal best: the larger strip. */
  cheer: Cheer | null;
  record: boolean;
  /** A few quiet words beside the small trace. */
  note: string | null;
  /** The run (3 or more) this miss has just ended. */
  ended: number;
};

/** A longest run shorter than this is not worth calling a record. */
export const RECORD_FROM = 5;

/** `best`: the learner's longest run before this session's present one. `sitting`: a number for this quiz, e.g. when it started. */
export function runView(results: readonly RunResult[], best: number, sitting = 0): RunView {
  const rights = results.map((item) => item.right);
  const run = currentRun(rights);
  if (!run) {
    const ended = currentRun(rights.slice(0, -1));
    return { run: 0, cheer: null, record: false, ended: results.length && ended >= 3 ? ended : 0, note: ended >= 3 ? endedNote(ended, best, voiceOf(sitting + results.length)) : null };
  }
  const voice = runVoice(run, sitting);
  const record = best >= RECORD_FROM && run === best + 1;
  const milestone = streakCheer(run, results.length, voice);
  if (record) return { run, record, ended: 0, note: null, cheer: { title: runTitle(run, voice), text: say(voice, `Your longest run yet. The old one was ${best}.`, `This one be your longest run. The old one be ${best}. 🏆`) } };
  // Said only when it means something: a quiz of several topics, with the whole run on one of them.
  const last = results.slice(-run);
  const topic = last[0].topic ?? null;
  const oneTopic = topic && last.every((item) => item.topic === topic) && results.some((item) => item.topic !== topic);
  const cheer = milestone && oneTopic ? { title: milestone.title, text: say(voice, `All ${run} on ${topic}.`, `All ${run} for ${topic}. You barb am.`) } : milestone;
  return { run, record, ended: 0, cheer, note: cheer ? null : nearNote(run, best, voiceOf(sitting + results.length)) ?? (run === 2 && currentRun(rights.slice(0, -3)) >= 3 ? say(voiceOf(sitting + results.length), 'Back in rhythm', 'You dey back') : null) };
}

const endedNote = (ended: number, best: number, voice: Voice) =>
  ended > best && ended >= RECORD_FROM
    ? say(voice, `One skipped beat, after ${ended} in a row: your longest run yet.`, `Small miss, after ${ended} in a row. That one be your longest run.`)
    : say(voice, `One skipped beat, after ${ended} in a row. Pick the rhythm up again.`, `Small miss, after ${ended} in a row. No worry, start again.`);

function nearNote(run: number, best: number, voice: Voice): string | null {
  if (best < RECORD_FROM || run < 3) return null;
  if (run === best) return say(voice, 'One more beats your longest run', 'One more, you go break your record');
  const left = best - run === 1 ? 'One' : 'Two';
  return best - run <= 2 ? say(voice, `${left} short of your longest run`, `${left} more, you go catch your record`) : null;
}

/** The longest run there has been in one sitting, from the answers kept (oldest first within each sitting). */
export function longestRunBySitting(history: readonly { sessionId?: string; correct: boolean; attemptedAt: number }[]): number {
  const sittings = new Map<string, { correct: boolean; attemptedAt: number }[]>();
  for (const item of history) {
    if (!item.sessionId) continue;
    const list = sittings.get(item.sessionId);
    if (list) list.push(item);
    else sittings.set(item.sessionId, [item]);
  }
  let best = 0;
  for (const list of sittings.values()) {
    best = Math.max(best, longestRun([...list].sort((a, b) => a.attemptedAt - b.attemptedAt).map((item) => item.correct)));
  }
  return best;
}

/** The right answers in a row at the end of a list of results (true = right). */
export function currentRun(results: readonly boolean[]): number {
  let run = 0;
  for (let i = results.length - 1; i >= 0 && results[i]; i -= 1) run += 1;
  return run;
}

/** The longest run of right answers in a list of results. */
export function longestRun(results: readonly boolean[]): number {
  let best = 0;
  let run = 0;
  for (const right of results) {
    run = right ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return best;
}

/** A recap for the end of a deck or a quiz: what went well first, never only what went wrong. */
export function recapCheer(input: { right: number; total: number; longest: number; voice?: Voice }): Cheer {
  const { right, total, longest, voice } = input;
  if (voice === 'pidgin') return pidginRecap(right, total, longest);
  const percent = total > 0 ? Math.round((right / total) * 100) : 0;
  const run = longest >= 3 ? ` Your best run: ${longest} right in a row.` : '';
  if (total === 0) return { title: 'Nice start', text: 'Every card you look at counts.' };
  if (percent === 100) return { title: 'Perfect round!', text: `Every one right. Superb work.${run}` };
  if (percent >= 90) return { title: 'Excellent!', text: `${right} of ${total}. Almost flawless.${run}` };
  if (percent >= 75) return { title: 'Great work', text: `${right} of ${total} right. You are clearly learning this.${run}` };
  if (percent >= 50) return { title: 'Good effort', text: `${right} of ${total} right. The ones you missed will come back to help you.${run}` };
  return { title: 'You showed up', text: `${right} of ${total} right. Every miss is how memory is built. Go again and it will stick.${run}` };
}

function pidginRecap(right: number, total: number, longest: number): Cheer {
  const percent = total > 0 ? Math.round((right / total) * 100) : 0;
  const run = longest >= 3 ? ` Your best run: ${longest} in a row.` : '';
  if (total === 0) return { title: 'You start!', text: 'Every card you look at dey count.' };
  if (percent === 100) return { title: 'You get everything! 🎉', text: `Every one right. Chale, you be shark.${run}` };
  if (percent >= 90) return { title: 'You dey bee! 🔥', text: `${right} of ${total}. E left small.${run}` };
  if (percent >= 75) return { title: 'You do well! 👏', text: `${right} of ${total} right. You dey barb am.${run}` };
  if (percent >= 50) return { title: 'You try!', text: `${right} of ${total} right. The ones you miss go come back make you learn am.${run}` };
  return { title: 'You no give up! 💪', text: `${right} of ${total} right. No worry, do am again, e go stick.${run}` };
}
