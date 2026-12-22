// Encouragement while studying (owner, 2026-12-22: "keep it like Duolingo, do not overdo it … make sure
// the user is appreciated" — say, ten right in a row). Pure, so tests can check it. No pop-ups: a short
// line appears in the page when a run of right answers reaches a milestone, and a recap closes a session.

export type Cheer = { title: string; text: string };

/** Runs of right answers in a row that earn a cheer. */
export const STREAK_MILESTONES = [3, 5, 7, 10, 15, 20, 25, 30, 40, 50] as const;

const BY_MILESTONE: Record<number, Cheer[]> = {
  3: [
    { title: '3 in a row', text: 'You are warming up nicely.' },
    { title: '3 right in a row', text: 'That is how it starts. Keep it going.' },
  ],
  5: [
    { title: '5 in a row!', text: 'A great rhythm. Your effort is showing.' },
    { title: '5 right in a row!', text: 'You know this material. Keep going.' },
  ],
  7: [{ title: '7 in a row!', text: 'That is solid recall. Well done.' }],
  10: [
    { title: '10 in a row! Outstanding!', text: 'Ten right without a miss is real mastery. Be proud of that effort.' },
    { title: '10 right in a row!', text: 'That took focus and hard work, and it shows. Fantastic!' },
  ],
  15: [{ title: '15 in a row!', text: 'You are on fire. This is exam-ready recall.' }],
  20: [{ title: '20 in a row!', text: 'Twenty without a slip. Remarkable work.' }],
  25: [{ title: '25 in a row!', text: 'Incredible focus. You should be very proud.' }],
  30: [{ title: '30 in a row!', text: 'Thirty straight. This is what hard work looks like.' }],
  40: [{ title: '40 in a row!', text: 'Forty right in a row. Truly outstanding.' }],
  50: [{ title: '50 in a row!', text: 'Fifty without a miss. You have mastered this.' }],
};

/** The cheer for reaching exactly this many right answers in a row, or null (most answers have none). */
export function streakCheer(streak: number, seed = 0): Cheer | null {
  const options = BY_MILESTONE[streak];
  return options ? options[Math.abs(seed) % options.length] : null;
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
export function recapCheer(input: { right: number; total: number; longest: number }): Cheer {
  const { right, total, longest } = input;
  const percent = total > 0 ? Math.round((right / total) * 100) : 0;
  const run = longest >= 3 ? ` Your best run: ${longest} right in a row.` : '';
  if (total === 0) return { title: 'Nice start', text: 'Every card you look at counts.' };
  if (percent === 100) return { title: 'Perfect round!', text: `Every one right. Superb work.${run}` };
  if (percent >= 90) return { title: 'Excellent!', text: `${right} of ${total}. Almost flawless.${run}` };
  if (percent >= 75) return { title: 'Great work', text: `${right} of ${total} right. You are clearly learning this.${run}` };
  if (percent >= 50) return { title: 'Good effort', text: `${right} of ${total} right. The ones you missed will come back to help you.${run}` };
  return { title: 'You showed up', text: `${right} of ${total} right. Every miss is how memory is built. Go again and it will stick.${run}` };
}
