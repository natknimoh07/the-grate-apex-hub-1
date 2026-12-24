import { fact, type PastFactsByLesson } from '@/data/past-facts/types';

export const HB1_ALGEBRA_FACTS: PastFactsByLesson = {
  'algebra-numbers': [
    fact('xmg7zs', 'Rational numbers are not only fractions: they include the integers, the whole numbers and every terminating or repeating decimal, since each can be written as a ratio of two integers.'),
    fact('i2t57w', 'A square root of a number that is not a perfect square, such as √17, is irrational: it cannot be written as a ratio of integers. Terminating decimals and integers are rational.'),
    fact('3q9pnb 1elvv2f 16bloly', 'Set-builder notation lists the rule and the kind of number: {−3, −2, −1, 0, 1, 2} is the set of integers x with −3 ≤ x ≤ 2 (both ends included); {1, 2, 3, 4} is the set of whole numbers x with 0 less than x and x ≤ 4; {11, 12} is the set of integers x with x above 10 and x ≤ 12.'),
    fact('c60wbq', 'In interval notation a square bracket includes the end value and a round bracket leaves it out, so “greater than or equal to 2 and less than 20” is [2, 20).'),
    fact('1udu3j3', 'To solve the inequality n − 4/n less than 0, write the left side as (n² − 4)/n and ask when it is negative and test the signs between the critical points −2, 0 and 2: it holds for n below −2 and for n between 0 and 2.'),
  ],
  'algebra-02': [
    fact('t8pige', 'In a word problem name the unknown, write each statement as an equation and solve: with Dentistry = D, Nursing = 2D and Human Biology = D + 250 = 2(D + 2D) = 6D, we get D = 50, so Nursing is 100 and Human Biology 300, and the total is 450.'),
    fact('e36536 3869fc abc9de', 'Area problems give a quadratic: length × width = area. A width w with length w + 4 and area 96 gives w² + 4w − 96 = 0, so w = 8 m; a length of 2w + 2 and an area of 112 gives w² + w − 56 = 0, so w = 7 m; a perimeter of 40 m gives l + w = 20, and with lw = 96 the sides are 8 m and 12 m.'),
    fact('e97a47 57e88e', 'To find when a quadratic model reaches zero, set it equal to zero and factorise: −t² + 10t + 24 = 0 gives t = 12 hours (the negative root is rejected); −5t² + 20t + 25 = 0 gives t² − 4t − 5 = 0, so t = 5 seconds.'),
    fact('4df3e5 23b8eb 0dd01f 4f24b5', 'The turning point (vertex) of ax² + bx + c is at x = −b/(2a): it is a maximum if a is negative and a minimum if a is positive. So R(x) = −2x² + 24x − 40 is greatest at x = 6; C(x) = x² − 18x + 100 is least at x = 9 (value 19); x² − 6x + 13 is least at x = 3; and x² − 14x + 60 is least at x = 7.'),
  ],
  'algebra-06': [
    fact('w98nxm', 'A line with gradient m through the origin is y = mx, so gradient 4 gives y = 4x, or y − 4x = 0.'),
    fact('1a25dy6 ba89ce', 'The midpoint of A(x₁, y₁) and B(x₂, y₂) is the average of the coordinates, so the midpoint of A(3, 2) and B(5, −1) is (4, 0.5) and the line from the origin to it is y = x/8, or 8y − x = 0. A point dividing AB in the ratio 1 : 2 is A + ⅓(B − A), which for A(2, −1) and B(8, 7) is (4, 5/3).'),
    fact('fb003f', 'The distance between (x₁, y₁) and (x₂, y₂) is √[(x₂ − x₁)² + (y₂ − y₁)²]; from P(−3, 4) to Q(5, −2) it is √(8² + 6²) = 10 units, which is 250 m at 25 m per unit.'),
    fact('570970 98d2c7', 'Write a line as y = mx + c to read its slope: 3x − 4y + 12 = 0 becomes y = (3/4)x + 3, so the slope is 3/4. Parallel lines have the same slope, so a line parallel to y = −2x + 7 has slope −2, for example y = −2x + 1.'),
    fact('b3eba5 0f8d98', 'Perpendicular lines have slopes whose product is −1, so the slope perpendicular to 2 is −1/2, and through (4, 6) the line is y = −½x + 8. A perpendicular bisector goes through the midpoint with the negative reciprocal slope: for (−4, 3) and (6, −5) the midpoint is (1, −1), the slope is 5/4, and the line is y = (5/4)x − 9/4.'),
    fact('3c3167 5f79d2', 'Use the point–slope form y − y₁ = m(x − x₁). Through (3, 5) and (7, 13) the slope is 2, so y = 2x − 1, which crosses the x-axis at x = 1/2. A line with slope 3 through (−2, 5) is y − 5 = 3(x + 2), that is y = 3x + 11.'),
  ],
  'algebra-11': [
    fact('00a521 3c36e0', 'Partial fractions: first cancel any factor shared by the top and the bottom, so (x² + 3x + 2)/(x(x + 1)) becomes (x + 2)/x. Then put one constant over each linear factor and find it at the value that makes that factor zero: (4x + 6)/(x(x + 2)) = 3/x + 1/(x + 2).'),
    fact('223f3f 3d9733', 'Partial fractions: for (7x + 11)/((x + 1)(x + 3)) put A/(x + 1) + B/(x + 3) and find A and B by substituting x = −1 and x = −3, giving 2/(x + 1) + 5/(x + 3). For a repeated factor (x + 1)² use the terms A/(x + 1) + B/(x + 1)²: (3x + 5)/(x + 1)² = 3/(x + 1) + 2/(x + 1)².'),
    fact('923590', 'Before splitting a rational function into partial fractions, check the degrees: if the numerator has the same or a higher degree than the denominator, divide first (polynomial long division). (2x² + 5x + 4)/((x + 1)(x + 2)) is such a case.'),
  ],
};
