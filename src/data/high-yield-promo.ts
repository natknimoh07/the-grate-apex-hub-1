// Seven calendar days of extra visibility for past questions (Dec 10–16, 2026).
export const HIGH_YIELD_PROMO_UNTIL = new Date(2026, 11, 17).getTime();

export function isHighYieldPromoActive(now = Date.now()) {
  return now < HIGH_YIELD_PROMO_UNTIL;
}
