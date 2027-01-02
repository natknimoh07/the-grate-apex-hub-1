// The app encourages in two voices (owner, 2026-12-31: "50% pidgin and 50% normal professional English
// for the streaks and stuff too"): Ghanaian student pidgin and plain English, taking turns so that it is
// really half and half. Pure, so tests/two-voices.test.mjs can check it.
//
// Only encouragement and reminders are said in pidgin. Lessons, questions, explanations, study advice,
// what something costs, warnings and settings stay in English, so nobody has to guess what they mean.
// The same turns for phone alerts are in api/_push-logic.mjs (pidginDay).

export type Voice = 'english' | 'pidgin';

/** Even is English, odd is pidgin: count something up by one and the voices take turns. */
export const voiceOf = (turn: number): Voice => (Math.abs(Math.floor(turn)) % 2 ? 'pidgin' : 'english');

export type DailyLine = 'daily' | 'weakest' | 'review' | 'evening';

/**
 * Which voice a daily line has on this day (YYYY-MM-DD). The kinds are out of step, so one day's
 * reminders are not all in the same voice. The evening one (streak, stamp) changes every second day,
 * because learners who have been away get it only every other day and would always hear the same voice.
 */
export function dayVoice(day: string, line: DailyLine): Voice {
  const number = Math.floor(Date.parse(`${day}T00:00:00Z`) / 86_400_000);
  if (line === 'evening') return voiceOf(number / 2);
  return voiceOf(line === 'daily' ? number : number + 1);
}

export const say = <T,>(voice: Voice, english: T, pidgin: T): T => (voice === 'pidgin' ? pidgin : english);

// ── Before a hard question ───────────────────────────────────────────

/** Every how many hard questions of a quiz the learner is encouraged: the first, the fifth, the ninth… */
const NUDGE_EVERY = 4;

/** Questions that get a word of encouragement before they are answered. `hard`: their ids, in quiz order. */
export function hardQuestionLines(hard: readonly string[], sitting: number): Map<string, string> {
  return new Map(
    hard
      .filter((_, index) => index % NUDGE_EVERY === 0)
      .map((id, turn) => [id, say(voiceOf(sitting + turn), 'A harder one. Take your time, you can do this.', 'This question e hard small, but you go fit. 💪')])
  );
}
