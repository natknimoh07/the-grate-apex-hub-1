// Temporary holiday styling, shown from Dec 10, 2026 through Jan 2, 2027.
const CHRISTMAS_START = new Date(2026, 11, 10).getTime();
const CHRISTMAS_END = new Date(2027, 0, 3).getTime();

export function isChristmasSeasonActive(now = Date.now()) {
  return now >= CHRISTMAS_START && now < CHRISTMAS_END;
}
