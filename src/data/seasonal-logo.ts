// The Christmas logo (owner, 2026-12-21: "update the grateapex logo to this in the app
// till 3rd January, then you back to the normal one"): the mark wears a Santa hat from
// 21 December 2026 until the end of 3 January 2027 (the device's own day), then the
// plain mark comes back by itself. Pure, for tests.

/** The first day the hat is worn, 'YYYY-MM-DD'. */
export const SANTA_HAT_FROM = '2026-12-21';
/** The last day the hat is worn, 'YYYY-MM-DD' (it stays on for that whole day). */
export const SANTA_HAT_UNTIL = '2027-01-03';

const pad = (n: number) => String(n).padStart(2, '0');

/** True while the Santa hat should be on the logo. */
export function santaHatOn(now: number = Date.now()): boolean {
  const d = new Date(now);
  const day = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  return day >= SANTA_HAT_FROM && day <= SANTA_HAT_UNTIL;
}
