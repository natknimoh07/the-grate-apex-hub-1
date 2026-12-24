import { fact, type PastFactsByLesson } from '@/data/past-facts/types';

export const HB1_STATS_FACTS: PastFactsByLesson = {
  'stats-01': [
    fact('1kzzi4n', 'A simple random sample is one in which every member of the population has an equal chance of being chosen.'),
    fact('16t83na', 'Average questions are solved with totals: total = mean × number of items. If two people average 20 dollars each, the total is 40; if the average then becomes 80, the total is 160, so the one whose amount changed gained 160 − 40 = 120 dollars.'),
    fact('16bew9t', 'For 10 consecutive integers the mean lies halfway between the fifth and sixth values, so exactly 5 of the 10 are above the mean and the probability of choosing one of them is 5/10 = 1/2.'),
    fact('ga4w3a', 'To solve a mean question write the mean as an equation and solve for the unknown: if the average of n and 11 equals 2n, then (n + 11)/2 = 2n gives n = 11/3, and the average of n and 13/3 is (11/3 + 13/3)/2 = 4.'),
  ],
  'stats-05': [
    fact('1b7m53w', 'The expected value of a function of X is the sum of the function times the probability: E(X²) = Σ x²·p(x). For X = 2, 4, 6 with probabilities 0.2, 0.5, 0.3 this is 4(0.2) + 16(0.5) + 36(0.3) = 0.8 + 8 + 10.8 = 19.6.'),
    fact('12y7rqd', 'Expectation is linear: E(aX + bY) = aE(X) + bE(Y). If E(X) = 5 and E(Y) = 3 then E(2X + Y) = 2(5) + 3 = 13.'),
  ],
  'stats-06': [
    fact('36aznb', 'The standard normal distribution has a mean of 0 and a standard deviation of 1, which is why z-scores can be compared directly.'),
  ],
  'stats-04': [
    fact('1ueqtb5', 'The variance of a discrete random variable is E(X²) − [E(X)]²: multiply each value and each squared value by its probability, add, then subtract the square of the mean. With E(X) = 16 and E(X²) = 276 the variance is 276 − 256 = 20.'),
  ],
};
