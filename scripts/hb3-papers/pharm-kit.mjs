// The answer codes and item shapes the HB3 pharmacology papers share, written once.
export const note = (text) => `Note on this question: ${text}`;

// Assertion and reason ("first BECAUSE second").
export const REASON = [
  'Both statements are true and the second explains the first',
  'Both statements are true but the second does not explain the first',
  'The first statement is true and the second is false',
  'The first statement is false and the second is true',
  'Both statements are false',
];
export const BOTH_EXPLAINS = 0;
export const BOTH_NOT = 1;
export const TRUE_FALSE = 2;
export const FALSE_TRUE = 3;
export const BOTH_FALSE = 4;

// Multiple completion: (i), (ii), (iii).
export const CODE = [
  '(i), (ii) and (iii) are correct',
  '(i) and (ii) only are correct',
  '(ii) and (iii) only are correct',
  '(i) only is correct',
  '(iii) only is correct',
];
export const ALL = 0;
export const I_II = 1;
export const II_III = 2;
export const I_ONLY = 3;
export const III_ONLY = 4;

/** An assertion–reason item, printed as "first BECAUSE second". */
export const reason = (first, second, a, why, tp) => [`${first} <b>BECAUSE</b> ${second}`, REASON, a, why, tp];

/** A multiple-completion item: the stem and its three numbered statements. */
export const three = (stem, i, ii, iii, a, why, tp, codes = CODE) => [`${stem}\n(i) ${i}\n(ii) ${ii}\n(iii) ${iii}`, codes, a, why, tp];
