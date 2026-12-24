// Pictures for the Algebra lessons: every curve is plotted from the lesson's own example.
import { angle, arrow, BLUE, box, circle, FILL, GOLD, GREEN, INK, label, line, MUTED, numberLine, ORANGE, P, path, Plane, poly, PURPLE, rect, RED, small, text } from './plot.mjs';

const fig = (lesson, section, after, id, w, h, title, cap, note, draw) => ({ lesson, section, after, id, w, h, title, cap, note, draw });
const { PI, sin, cos, sqrt, exp, log, abs } = Math;

const venn2 = (cx, cy, r, which) => {
  const id = `v${which}${cx}`;
  const [a, b] = [cx - r * 0.55, cx + r * 0.55];
  const C = (x) => `M${x - r},${cy} a${r},${r} 0 1,0 ${2 * r},0 a${r},${r} 0 1,0 ${-2 * r},0 Z`;
  const frame = rect(cx - r * 2, cy - r * 1.35, r * 4, r * 2.7, { fill: which === 'comp' ? '#93c5fd' : '#ffffff', stroke: '#94a3b8', r: 6 });
  let fill = '';
  if (which === 'union') fill = path(C(a), { fill: '#93c5fd', color: 'none' }) + path(C(b), { fill: '#93c5fd', color: 'none' });
  if (which === 'inter') fill = `<clipPath id="${id}"><path d="${C(a)}"/></clipPath><path d="${C(b)}" fill="#93c5fd" clip-path="url(#${id})"/>`;
  if (which === 'diff') fill = path(C(a), { fill: '#93c5fd', color: 'none' }) + path(C(b), { fill: '#ffffff', color: 'none' });
  if (which === 'comp') fill = path(C(a), { fill: '#ffffff', color: 'none' });
  const second = which === 'comp' ? '' : circle(P(b, cy), r, { stroke: INK });
  return frame + fill + circle(P(a, cy), r, { stroke: INK }) + second + label(a - r * 0.45, cy, 'A') + (which === 'comp' ? '' : label(b + r * 0.45, cy, 'B')) + small(cx + r * 1.8, cy - r * 1.12, 'U');
};
const tri = (a, b, c, o = {}) => poly([a, b, c], { close: true, width: 2.4, fill: '#ffffff', ...o });
const right = (p, dx, dy, s = 13) => path(`M${p.x + dx * s},${p.y} L${p.x + dx * s},${p.y + dy * s} L${p.x},${p.y + dy * s}`, { width: 1.5 });

export default [
  fig('algebra-01', 'st-power', 2, 'alg-set-operations', 620, 330, 'Four set operations shaded on Venn diagrams',
    'Union, intersection, difference and complement: the shaded part is the answer.',
    'Say each one in words as you look. A ∪ B is “in A or B or both”, A ∩ B is “in both”, A − B is “in A but not in B”, and A′ is “everything in U that is not in A”. Only the shading changes from picture to picture.',
    () => [['union', 160, 80, 'A ∪ B: in A or B'], ['inter', 460, 80, 'A ∩ B: in both'], ['diff', 160, 240, 'A − B: in A, not in B'], ['comp', 460, 240, 'A′: not in A']].map(([k, x, y, t]) => venn2(x, y, 46, k) + label(x, y + 78, t, { size: 14.5 })).join('')),
  fig('algebra-01', 'st-venn', 1, 'alg-venn-languages', 560, 300, 'Venn diagram of twenty students and two languages',
    'The language example: 20 students, 16 speak French, 10 speak English, 6 speak both.',
    'Fill the middle first: the 6 who speak both. Then 16 − 6 = 10 speak French only and 10 − 6 = 4 speak English only. The three numbers add to 20, which is the check that you have counted everyone once.',
    () => rect(20, 24, 520, 236, { fill: '#ffffff', stroke: '#94a3b8', r: 8 }) + circle(P(215, 142), 95, { fill: '#93c5fd', stroke: BLUE, opacity: 0.55 }) + circle(P(335, 142), 95, { fill: '#6ee7b7', stroke: GREEN, opacity: 0.55 })
      + label(165, 142, '10', { size: 26 }) + label(275, 142, '6', { size: 26 }) + label(385, 142, '4', { size: 26 }) + label(110, 52, 'French: 16') + label(448, 52, 'English: 10') + small(275, 282, '10 + 6 + 4 = 20 students')),
  fig('algebra-01', 'st-venn', 2, 'alg-venn-books', 560, 440, 'Three-set Venn diagram for the book problem',
    'The three-book trial: each of the seven regions holds the students counted there and nowhere else.',
    'Work from the centre outwards. All three is 3, so M and E only is 7 − 3 = 4, M and L only is 6 − 3 = 3, and E and L only is 9 − 3 = 6. What is left of each circle is the “only” number. All seven add to 50.',
    () => circle(P(210, 165), 115, { fill: '#93c5fd', stroke: BLUE, opacity: 0.45 }) + circle(P(350, 165), 115, { fill: '#fcd34d', stroke: GOLD, opacity: 0.45 }) + circle(P(280, 285), 115, { fill: '#6ee7b7', stroke: GREEN, opacity: 0.45 })
      + [['12', 160, 140], ['9', 400, 140], ['13', 280, 345], ['4', 280, 115], ['3', 205, 238], ['6', 355, 238], ['3', 280, 205]].map(([t, x, y]) => label(x, y, t, { size: 23 })).join('')
      + label(94, 40, 'Mathematics 22') + label(464, 40, 'English 22') + label(456, 370, 'Life Skills 25') + small(280, 424, '12 + 9 + 13 + 4 + 3 + 6 + 3 = 50 students')),

  fig('algebra-02', 'eq-linear', 4, 'alg-line-systems', 660, 260, 'Three pairs of straight lines: crossing, parallel, the same line',
    'Two linear equations are two lines: they cross once, never, or everywhere.',
    'A solution is a point on both lines. Crossing lines share one point, so one solution. Parallel lines have the same gradient but different intercepts, so none. If one equation is a multiple of the other, both draw the same line and every point on it works.',
    () => [['One solution', (x) => x - 1, (x) => 4 - x, 'they cross once'], ['No solution', (x) => x + 1, (x) => x - 1.6, 'parallel lines'], ['Infinitely many', (x) => x, (x) => x, 'the same line']].map(([t, f, g, s], i) => {
      const p = new Plane({ x: [-1, 5], y: [-1, 5], box: [30 + i * 215, 46, 165, 150], ticks: false, xName: '', yName: '' });
      p.fn(f, { color: BLUE, width: i === 2 ? 7 : 2.6 }).fn(g, { color: ORANGE, dash: i === 2 ? '9 7' : '' });
      if (i === 0) p.dot(2.5, 1.5);
      return p.svg() + label(112 + i * 215, 22, t) + small(112 + i * 215, 222, s);
    }).join('')),
  fig('algebra-02', 'eq-quad', 3, 'alg-discriminant', 660, 270, 'Three parabolas for a positive, zero and negative discriminant',
    'The discriminant b² − 4ac tells you how many times the parabola meets the x-axis.',
    'The real roots are the places where the curve touches the x-axis. Positive: it cuts the axis twice (two real roots). Zero: it just touches (one repeated root). Negative: it never reaches the axis, so there is no real root.',
    () => [['b² − 4ac > 0', -2, 'two real roots'], ['b² − 4ac = 0', 0, 'one repeated root'], ['b² − 4ac < 0', 1.6, 'no real root']].map(([t, k, s], i) => {
      const p = new Plane({ x: [-3, 3], y: [-3, 6], box: [30 + i * 215, 46, 165, 160], ticks: false, grid: false, xName: '', yName: '' });
      p.fn((x) => x * x + k);
      if (k < 0) p.dot(-sqrt(2), 0, '', { color: RED }).dot(sqrt(2), 0, '', { color: RED });
      if (k === 0) p.dot(0, 0, '', { color: RED });
      return p.svg() + label(112 + i * 215, 22, t) + small(112 + i * 215, 232, s);
    }).join('')),
  fig('algebra-02', 'eq-cubic', 2, 'alg-cubic-roots', 560, 360, 'Graph of x cubed minus 7x minus 6 cutting the axis at minus 2, minus 1 and 3',
    'y = x³ − 7x − 6: the three roots are where the curve crosses the x-axis.',
    'The factor theorem finds x = −1 first, then dividing leaves (x + 2)(x − 3). On the graph those answers are the three red points: −2, −1 and 3. The constant −6 is where the curve crosses the y-axis.',
    () => new Plane({ x: [-4, 4], y: [-16, 8], yStep: 4, box: [50, 36, 460, 290] }).fn((x) => x ** 3 - 7 * x - 6).dot(-2, 0, '−2', { color: RED, dx: -22 }).dot(-1, 0, '−1', { color: RED, dx: 8 }).dot(3, 0, '3', { color: RED, dx: -18 }).dot(0, -6, 'y-intercept −6', { dx: 12, dy: 4 }).svg()),

  fig('algebra-03', 'lg-def', 1, 'alg-log-exp', 520, 460, 'The curves y equals 2 to the x and y equals log base 2 of x as mirror images',
    'y = 2ˣ and y = log₂ x are mirror images in the line y = x.',
    'A logarithm undoes a power, so the two curves swap x and y: (3, 8) on the blue curve becomes (8, 3) on the orange one. Notice the log curve never crosses to the left of the y-axis: the log of 0 or of a negative number does not exist.',
    () => new Plane({ x: [-3, 9], y: [-3, 9], box: [30, 36, 440, 400] }).fn((x) => x, { color: '#94a3b8', dash: '6 6', width: 1.8 }).fn((x) => 2 ** x).fn((x) => (x > 0 ? log(x) / log(2) : NaN), { color: ORANGE, n: 2000 })
      .dot(3, 8, '(3, 8)', { color: BLUE, dx: 12, dy: 0 }).dot(8, 3, '(8, 3)', { color: ORANGE, dx: -10, dy: 20 }).dot(0, 1, '', { color: BLUE }).dot(1, 0, '', { color: ORANGE }).lab(1.6, 6, 'y = 2ˣ', { color: BLUE }).lab(5.4, 1.4, 'y = log₂ x', { color: ORANGE }).lab(7.2, 6.4, 'y = x', { color: MUTED }).svg()),
  fig('algebra-03', 'lg-graph', 2, 'alg-parabola-shift', 580, 400, 'The parabola y equals x squared moved to y equals (x minus 2) squared minus 4',
    'y = (x − 2)² − 4 is y = x² moved 2 to the right and 4 down.',
    'The shape does not change, only its position. The number inside the bracket moves the curve sideways, and in the opposite direction to its sign: x − 2 goes right. The number outside moves it up or down as you would expect. The vertex is (2, −4).',
    () => { const p = new Plane({ x: [-4, 6], y: [-5, 7], box: [40, 36, 490, 340] }); p.fn((x) => x * x, { color: '#94a3b8', dash: '7 6' }).fn((x) => (x - 2) ** 2 - 4); const a = p.p(0, 0); const b = p.p(2, 0); const c = p.p(2, -4); return p.svg() + arrow(P(a.x, a.y), P(b.x, b.y), { color: ORANGE }) + arrow(P(b.x, b.y), P(c.x, c.y - 8), { color: ORANGE }) + label(b.x + 34, a.y - 14, '2 right', { color: ORANGE, size: 14, halo: true }) + label(b.x + 38, (b.y + c.y) / 2, '4 down', { color: ORANGE, size: 14, halo: true }) + p.lab(-2.35, 6.6, 'y = x²', { color: MUTED, dx: -34 }).dot(2, -4, 'vertex (2, −4)', { color: BLUE, dx: 12, dy: 10 }).out.slice(-3).join(''); }),

  fig('algebra-numbers', 'nm-classes', 1, 'alg-number-classes', 640, 340, 'Nested boxes of the number classes',
    'The number classes sit inside one another: every natural number is also an integer, rational and real.',
    'Start from the smallest box a number fits in. 5 is natural, so it is also an integer, a rational and a real number. √2 and π cannot be written as a fraction, so they sit outside the rationals but still inside the reals.',
    () => rect(16, 16, 608, 308, { fill: '#f8fafc', stroke: '#64748b' }) + label(56, 40, 'Real R') + rect(34, 62, 390, 246, { fill: FILL.blue, stroke: BLUE }) + label(92, 84, 'Rational Q') + small(330, 88, '½, −0.75, 0.333…', { color: INK }) + rect(52, 108, 340, 186, { fill: FILL.green, stroke: GREEN }) + label(104, 130, 'Integers Z') + small(310, 134, '−3, −2, −1, 0', { color: INK }) + rect(70, 156, 290, 120, { fill: FILL.gold, stroke: GOLD }) + label(140, 182, 'Natural N') + label(215, 230, '1, 2, 3, 4, …', { size: 19 }) + rect(442, 62, 166, 246, { fill: FILL.purple, stroke: PURPLE }) + label(525, 88, 'Irrational') + label(525, 160, '√2', { size: 21 }) + label(525, 205, 'π', { size: 21 }) + small(525, 252, 'never a fraction')),
  fig('algebra-numbers', 'nm-intervals', 0, 'alg-intervals', 600, 320, 'Five intervals drawn on number lines',
    'An open circle leaves the end out; a filled circle keeps it in.',
    'A round bracket and a strict sign (less than or greater than) go with an open circle. A square bracket and ≤ or ≥ go with a filled circle. Infinity is never reached, so it always takes a round bracket.',
    () => [['(2, 7)', '2 < x < 7', [[2, 7]], [[2, 1], [7, 1]]], ['[2, 7]', '2 ≤ x ≤ 7', [[2, 7]], [[2, 0], [7, 0]]], ['[2, 7)', '2 ≤ x < 7', [[2, 7]], [[2, 0], [7, 1]]], ['(2, ∞)', 'x > 2', [[2, Infinity]], [[2, 1]]], ['(−∞, 2] ∪ [7, ∞)', 'x ≤ 2 or x ≥ 7', [[-Infinity, 2], [7, Infinity]], [[2, 0], [7, 0]]]].map(([t, s, ps, es], i) => {
      const y = 34 + i * 60;
      return numberLine(210, y, 350, [0, 9], 1, ps.map(([from, to]) => ({ from, to })), es.map(([at, open]) => ({ at, open: !!open }))) + label(16, y - 8, t, { anchor: 'start' }) + small(16, y + 13, s, { anchor: 'start' });
    }).join('')),
  fig('algebra-numbers', 'nm-ineq', 1, 'alg-quadratic-inequality', 560, 360, 'Parabola y equals 2x squared plus 5x minus 3 with the part below the axis marked',
    '2x² + 5x − 3 ≤ 0 is true where the parabola is on or below the x-axis: from −3 to ½.',
    'Find the roots first (−3 and ½), then ask which part of the curve the sign wants. “≤ 0” wants the part on or below the axis, which is the single piece between the roots. “≥ 0” would want the two outer pieces.',
    () => { const f = (x) => 2 * x * x + 5 * x - 3; return new Plane({ x: [-5, 3], y: [-8, 8], yStep: 2, box: [40, 36, 470, 290] }).area(f, -3, 0.5, { fill: '#93c5fd' }).fn(f).seg([-3, 0], [0.5, 0], { color: ORANGE, width: 7 }).dot(-3, 0, '−3', { color: ORANGE, dx: -28, r: 6 }).dot(0.5, 0, '½', { color: ORANGE, dx: 10, r: 6 }).svg(); }),
  fig('algebra-numbers', 'nm-ineq', 2, 'alg-sign-chart', 640, 300, 'Sign chart for (x plus 7)(x minus 3) over (x minus 1)',
    'Sign analysis of (x + 7)(x − 3)/(x − 1) ≥ 0, one factor per row.',
    'Each factor changes sign at its own number. In every column multiply the signs: an even number of minus signs gives plus. The plus columns are the answer, [−7, 1) ∪ [3, ∞). x = 1 is left out because it makes the denominator zero.',
    () => {
      const cols = [230, 330, 430, 530, 620]; const rows = [['x + 7', '−+++'], ['x − 1', '−−++'], ['x − 3', '−−−+'], ['the whole', '−+−+']];
      let o = ['−7', '1', '3'].map((t, i) => label(cols[i + 1], 22, t, { size: 16 }) + line(P(cols[i + 1], 38), P(cols[i + 1], 268), { color: '#94a3b8', dash: i === 1 ? '5 5' : '' })).join('');
      rows.forEach(([name, s], r) => { const y = 66 + r * 54; o += (r === 3 ? line(P(20, y - 27), P(620, y - 27), { width: 1.6 }) : '') + label(20, y, name, { anchor: 'start' }); [...s].forEach((ch, c) => { const x = (cols[c] + cols[c + 1]) / 2; if (r === 3 && ch === '+') o += rect(cols[c] + 4, y - 21, cols[c + 1] - cols[c] - 8, 42, { fill: FILL.green, stroke: GREEN }); o += text(x, y, ch, { size: 23, weight: 700, color: ch === '+' ? GREEN : RED }); }); });
      return o + small(480, 284, 'filled at −7 and 3, open at 1');
    }),
  fig('algebra-numbers', 'nm-abs', 1, 'alg-absolute-value', 600, 240, 'Number lines for |x| = 3, |x| < 3 and |x| > 3',
    '|x| is the distance from 0, so 3 marks a point on each side.',
    'Equal to 3: exactly two points. Less than 3: closer than 3, one piece in the middle. More than 3: further away than 3, two outer pieces. This is why “less than” becomes one double inequality and “more than” becomes two separate ones.',
    () => [['|x| = 3', 'x = −3 or 3', [], [[-3, 0], [3, 0]]], ['|x| < 3', '−3 < x < 3', [[-3, 3]], [[-3, 1], [3, 1]]], ['|x| > 3', 'x < −3 or x > 3', [[-Infinity, -3], [3, Infinity]], [[-3, 1], [3, 1]]]].map(([t, s, ps, es], i) => {
      const y = 40 + i * 74;
      return numberLine(180, y, 370, [-5, 5], 1, ps.map(([from, to]) => ({ from, to })), es.map(([at, open]) => ({ at, open: !!open }))) + label(16, y - 8, t, { anchor: 'start' }) + small(16, y + 13, s, { anchor: 'start' });
    }).join('')),

  fig('algebra-04', 'sq-intro', 1, 'alg-ap-gp', 620, 330, 'Terms of an AP and a GP plotted against their position',
    'An AP climbs in equal steps (a straight row of points); a GP multiplies, so it bends upwards.',
    'Both start at 2. The AP adds 3 each time: 2, 5, 8, 11, 14, 17. The GP doubles each time: 2, 4, 8, 16, 32, 64. Look at the gaps between points: equal gaps mean a common difference, growing gaps mean a common ratio.',
    () => [['AP: add 3', (n) => 2 + 3 * (n - 1), BLUE], ['GP: multiply by 2', (n) => 2 ** n, ORANGE]].map(([t, f, c], i) => {
      const p = new Plane({ x: [0, 6.5], y: [0, 70], yStep: 10, xTicks: [1, 2, 3, 4, 5, 6], box: [50 + i * 305, 56, 235, 216], xName: 'term number', yName: '' });
      for (let n = 1; n <= 6; n += 1) p.seg([n, 0], [n, f(n)], { color: '#cbd5e1', width: 1.5 }).dot(n, f(n), String(f(n)), { color: c, dx: 0, dy: -14, anchor: 'middle', size: 13 });
      return p.svg() + label(168 + i * 305, 22, t, { color: c });
    }).join('')),
  fig('algebra-04', 'sq-infinity', 0, 'alg-gp-infinity', 620, 220, 'A bar of length 1 filled by a half, a quarter, an eighth and so on',
    '½ + ¼ + ⅛ + 1/16 + … fills the bar but never passes 1.',
    'Each new piece is half of the space still empty, so the total creeps towards 1 and can never go over it. That limit is the sum to infinity: a/(1 − r) = ½ ÷ (1 − ½) = 1. It only works because r is between −1 and 1.',
    () => { let x = 30; let o = ''; const cols = ['#93c5fd', '#6ee7b7', '#fcd34d', '#fdba74', '#c4b5fd', '#fca5a5', '#cbd5e1']; ['½', '¼', '⅛', '1/16', '', '', ''].forEach((t, i) => { const w = 560 / 2 ** (i + 1); o += rect(x, 60, w, 74, { fill: cols[i], stroke: '#ffffff', r: 0, width: 2 }); if (t) o += label(x + w / 2, 97, t, { size: i < 3 ? 22 : 13 }); x += w; }); return o + rect(30, 60, 560, 74, { stroke: INK, r: 0, width: 2 }) + small(30, 152, '0', { size: 15 }) + small(590, 152, '1', { size: 15 }) + label(310, 28, 'the whole bar = 1') + small(310, 192, 'after 4 pieces: 15/16;  after 13 pieces: 8191/8192'); }),
  fig('algebra-04', 'sq-infinity', 3, 'alg-depreciation', 600, 350, 'Bars showing a car losing 15 per cent of its value each year',
    'The car that loses 15% each year: every bar is 0.85 of the one before.',
    'The drop is biggest in the first year and gets smaller, because 15% is taken from a smaller value each time. That is a GP with r = 0.85. A straight-line loss (the same amount each year) would be an AP.',
    () => { const p = new Plane({ x: [-0.7, 5.7], y: [0, 32], yStep: 8, xTicks: [], left: true, box: [60, 44, 500, 240], xName: 'years after buying', yName: 'value (GH¢ millions)', grid: true }); for (let n = 0; n <= 5; n += 1) { const v = 30 * 0.85 ** n; p.bar(n, v, { w: 0.68 }).lab(n, v, v.toFixed(1), { dy: -13, size: 14 }).lab(n, 0, String(n), { dy: 15, size: 13, color: MUTED }); } return p.svg(); }),

  fig('algebra-05', 'bn-comb', 3, 'alg-perm-comb', 600, 330, 'Choosing two letters from A, B and C with and without order',
    'Choosing 2 from A, B, C: six permutations but only three combinations.',
    'Each row holds the same two letters. If order matters (a code, seats, officers) AB and BA are different and you count both: ³P₂ = 6. If it does not (a committee), they are one choice: ³C₂ = 3. Dividing by 2! removes the repeats.',
    () => label(190, 24, 'order matters') + label(478, 24, 'order does not') + [['AB', 'BA', 'A and B'], ['AC', 'CA', 'A and C'], ['BC', 'CB', 'B and C']].map(([a, b, t], i) => box(80, 48 + i * 72, 96, 50, a, { fill: FILL.blue, stroke: BLUE, size: 20 }) + box(204, 48 + i * 72, 96, 50, b, { fill: FILL.blue, stroke: BLUE, size: 20 }) + arrow(P(312, 73 + i * 72), P(388, 73 + i * 72)) + box(400, 48 + i * 72, 156, 50, t, { fill: FILL.green, stroke: GREEN, size: 18 })).join('') + label(190, 286, '³P₂ = 6', { size: 18, color: BLUE }) + label(478, 286, '³C₂ = 6 ÷ 2! = 3', { size: 18, color: GREEN })),
  fig('algebra-05', 'bn-theorem', 1, 'alg-pascal', 600, 350, 'Pascal’s triangle down to the fifth row',
    'Pascal’s triangle: the bottom row gives the coefficients for a power of 5.',
    'Every number is the sum of the two above it (4 + 6 = 10). The row for n = 5 is 1, 5, 10, 10, 5, 1: exactly the numbers in (x + 2y)⁵ before the powers of 2 are multiplied in. It is a quick check on ⁿCₖ for small n.',
    () => { let o = ''; let row = [1]; for (let n = 0; n <= 5; n += 1) { o += small(24, 36 + n * 54, `n = ${n}`, { anchor: 'start' }); row.forEach((v, k) => { const x = 330 + (k - n / 2) * 78; const y = 36 + n * 54; o += circle(P(x, y), 21, { fill: n === 5 ? FILL.green : '#ffffff', stroke: n === 5 ? GREEN : '#94a3b8', width: 1.6 }) + label(x, y, String(v), { size: 17 }); }); row = [1, ...row.slice(1).map((v, i) => v + row[i]), 1]; } const p = (n, k) => P(330 + (k - n / 2) * 78, 36 + n * 54); const d = (a, b) => { const l = Math.hypot(b.x - a.x, b.y - a.y); return line(P(a.x + ((b.x - a.x) * 23) / l, a.y + ((b.y - a.y) * 23) / l), P(b.x - ((b.x - a.x) * 23) / l, b.y - ((b.y - a.y) * 23) / l), { color: ORANGE, width: 2.6 }); }; return o + d(p(4, 1), p(5, 2)) + d(p(4, 2), p(5, 2)) + label(300, 336, '4 + 6 = 10', { color: ORANGE, size: 14 }); }),

  fig('algebra-06', 'ln-dist', 2, 'alg-distance', 520, 420, 'Right triangle between A(1, 3) and B(4, 7)',
    'The distance from A(1, 3) to B(4, 7) is the long side of a right triangle: 5.',
    'Go across by the difference in x (3) and up by the difference in y (4). Those are the short sides, so Pythagoras gives √(3² + 4²) = 5. The midpoint is halfway along both, the average of the x-values and the average of the y-values: (2.5, 5).',
    () => new Plane({ x: [0, 6], y: [0, 8], box: [40, 36, 420, 350] }).seg([1, 3], [4, 3], { color: ORANGE, width: 3 }).seg([4, 3], [4, 7], { color: GREEN, width: 3 }).seg([1, 3], [4, 7], { color: BLUE, width: 3.4 }).lab(2.5, 3, '4 − 1 = 3', { dy: 18, color: ORANGE }).lab(4, 4.6, '7 − 3 = 4', { dx: 46, color: GREEN }).lab(2, 5.3, '5', { color: BLUE, size: 20, dx: -8 }).dot(1, 3, 'A(1, 3)', { dx: -14, dy: 20 }).dot(4, 7, 'B(4, 7)').dot(2.5, 5, 'midpoint (2.5, 5)', { color: PURPLE, dx: 12, dy: 12, size: 13 }).svg()),
  fig('algebra-06', 'ln-grad', 1, 'alg-gradients', 660, 220, 'Lines with positive, negative, zero and undefined gradient',
    'Read the gradient from left to right: up, down, flat or straight up.',
    'A line that rises to the right has a positive gradient, one that falls has a negative gradient. A horizontal line does not change in y, so its gradient is 0. A vertical line does not change in x, and dividing by 0 is not allowed, so its gradient is undefined.',
    () => [['m > 0', [-2, -2, 2, 2], 'rises'], ['m < 0', [-2, 2, 2, -2], 'falls'], ['m = 0', [-2.5, 1, 2.5, 1], 'horizontal'], ['m undefined', [1, -2.5, 1, 2.5], 'vertical']].map(([t, [a, b, c, d], s], i) => new Plane({ x: [-3, 3], y: [-3, 3], box: [24 + i * 160, 44, 128, 128], ticks: false, grid: false, xName: '', yName: '' }).seg([a, b], [c, d], { color: BLUE, width: 3.6 }).svg() + label(88 + i * 160, 22, t) + small(88 + i * 160, 194, s)).join('')),
  fig('algebra-06', 'ln-angle', 2, 'alg-line-angle', 560, 400, 'Lines 2x minus y equals 4 and x minus y equals 3 crossing at 18.4 degrees',
    '2x − y = 4 and x − y = 3 cross at (1, −2) at an acute angle of 18.4°.',
    'Each line makes its own angle with the x-axis: tan⁻¹ 2 = 63.4° and tan⁻¹ 1 = 45°. The angle between them is the difference, 18.4°, and the formula tan θ = (2 − 1)/(1 + 2 × 1) = 1/3 gives the same without a drawing.',
    () => { const p = new Plane({ x: [-2, 6], y: [-5, 4], box: [40, 36, 470, 330] }); p.fn((x) => 2 * x - 4).fn((x) => x - 3, { color: ORANGE }); const c = p.p(1, -2); const sx = 470 / 8; const sy = 330 / 9; const a1 = (Math.atan2(sy, sx) * 180) / PI; const a2 = (Math.atan2(2 * sy, sx) * 180) / PI; return p.lab(3.1, 3.3, '2x − y = 4', { color: BLUE, dx: -42 }).lab(5.2, 1.4, 'x − y = 3', { color: ORANGE, dy: 20 }).dot(1, -2, '(1, −2)', { dx: 12, dy: 12 }).svg() + angle(c, a1, a2, '', { r: 78, color: RED }) + label(p.p(2.75, 0).x, p.p(0, -1.05).y, '18.4°', { color: RED, size: 16, halo: true }); }),
  fig('algebra-06', 'ln-perp', 1, 'alg-point-line', 540, 400, 'Shortest distance from P(2, 3) to the line 3x plus 4y equals 5',
    'The distance from P(2, 3) to 3x + 4y − 5 = 0 is measured along the perpendicular: 2.6.',
    'Of all the ways to reach the line from P, the shortest meets it at a right angle. The formula measures that one: |3 × 2 + 4 × 3 − 5| ÷ √(3² + 4²) = 13 ÷ 5 = 2.6. The bars matter: a distance is never negative.',
    () => { const t = 13 / 25; const F = [2 - 3 * t, 3 - 4 * t]; const p = new Plane({ x: [-2, 5], y: [-1, 5], box: [40, 30, 430, 368.6 - 30] }); return p.fn((x) => (5 - 3 * x) / 4).seg([2, 3], [4, -0.9], { color: '#cbd5e1', dash: '5 5' }).seg([2, 3], [-1, 2], { color: '#cbd5e1', dash: '5 5' }).seg([2, 3], F, { color: RED, width: 3.4 }).dot(2, 3, 'P(2, 3)').dot(F[0], F[1], '').lab((2 + F[0]) / 2, (3 + F[1]) / 2, 'd = 2.6', { dx: 38, dy: 8, color: RED, size: 16 }).lab(3, -0.6, '3x + 4y = 5', { color: BLUE, dx: 58, dy: -14 }).svg(); }),

  fig('algebra-07', 'tr-ratios', 2, 'alg-sohcahtoa', 620, 310, 'Right-angled triangle with hypotenuse, opposite and adjacent sides',
    'Name the sides from the angle θ: opposite faces it, adjacent touches it, hypotenuse faces the right angle.',
    'Always start at the angle you are using. If you move to the other acute angle, opposite and adjacent swap places, but the hypotenuse stays the same because it always faces the right angle.',
    () => { const [a, b, c] = [P(50, 255), P(330, 255), P(330, 70)]; return tri(a, b, c, { fill: FILL.blue }) + right(b, -1, -1, 16) + angle(a, 0, 33.5, 'θ', { r: 46, size: 20, labelDist: 64, color: RED }) + label(172, 140, 'hypotenuse', { color: PURPLE }) + label(382, 165, 'opposite', { color: GREEN }) + label(190, 280, 'adjacent', { color: ORANGE }) + [['SOH', 'sin = opp ÷ hyp'], ['CAH', 'cos = adj ÷ hyp'], ['TOA', 'tan = opp ÷ adj']].map(([k, t], i) => text(470, 90 + i * 48, k, { size: 18, weight: 700, anchor: 'start' }) + small(470, 110 + i * 48, t, { anchor: 'start', color: INK })).join(''); }),
  fig('algebra-07', 'tr-rad', 0, 'alg-radian', 480, 320, 'A circle with an arc as long as its radius making an angle of one radian',
    'One radian: the angle at the centre when the arc is as long as the radius.',
    'Bend the radius around the edge of the circle and join its ends to the centre: that angle is 1 radian, about 57.3°. The whole edge is 2πr, so it holds 2π radii: 360° = 2π radians and 180° = π radians.',
    () => { const c = P(200, 165); const r = 130; const e = P(c.x + r * cos(1), c.y - r * sin(1)); return circle(c, r, { stroke: '#94a3b8' }) + path(`M${c.x},${c.y} L${c.x + r},${c.y} A${r},${r} 0 0 0 ${e.x},${e.y} Z`, { fill: FILL.blue, color: 'none' }) + line(c, P(c.x + r, c.y), { color: ORANGE, width: 4 }) + line(c, e, { color: ORANGE, width: 4 }) + path(`M${c.x + r},${c.y} A${r},${r} 0 0 0 ${e.x},${e.y}`, { color: RED, width: 6 }) + label(268, 184, 'r', { color: ORANGE, size: 19 }) + label(208, 102, 'r', { color: ORANGE, size: 19 }) + label(366, 92, 'arc = r', { color: RED, size: 17 }) + label(258, 134, '1 rad', { size: 16 }) + small(420, 285, '1 rad ≈ 57.3°', { size: 14 }); }),
  fig('algebra-07', 'tr-special', 1, 'alg-special-triangles', 600, 320, 'The 30-60-90 and 45-45-90 triangles',
    'Two triangles give every exact value: 1, √3, 2 and 1, 1, √2.',
    'Draw these in the margin of an exam and read the ratios off them. From the left one, sin 30° = ½, cos 30° = √3/2 and tan 60° = √3. From the right one, sin 45° = cos 45° = 1/√2 and tan 45° = 1.',
    () => { const A = P(60, 262); const B = P(180, 262); const C = P(180, 54); const D = P(355, 262); const E = P(535, 262); const F = P(535, 82); return tri(A, B, C, { fill: FILL.blue }) + right(B, -1, -1) + label(120, 286, '1', { size: 19 }) + label(202, 160, '√3', { size: 19 }) + label(100, 148, '2', { size: 19 }) + angle(A, 0, 60, '60°', { r: 28, size: 15, labelDist: 46 }) + label(161, 112, '30°', { size: 15, color: BLUE }) + tri(D, E, F, { fill: FILL.green }) + right(E, -1, -1) + label(445, 286, '1', { size: 19 }) + label(554, 172, '1', { size: 19 }) + label(428, 158, '√2', { size: 19 }) + angle(D, 0, 45, '45°', { r: 34, size: 15, labelDist: 56 }) + label(513, 130, '45°', { size: 15, color: BLUE }); }),
  fig('algebra-07', 'tr-special', 3, 'alg-cast', 460, 380, 'The four quadrants and which ratios are positive in each',
    'The CAST rule: which ratios are positive in each quarter of the circle.',
    'Start at the bottom right and go anticlockwise: C, A, S, T. For an angle beyond 90°, find its quadrant for the sign, then use the acute angle it makes with the x-axis for the size. sin 150° is in S, so it is +sin 30° = ½.',
    () => { const c = P(230, 190); return [['A', 'all', 1, -1, FILL.green], ['S', 'sin', -1, -1, FILL.blue], ['T', 'tan', -1, 1, FILL.gold], ['C', 'cos', 1, 1, FILL.purple]].map(([k, t, sx, sy, f]) => path(`M${c.x},${c.y} L${c.x + sx * 145},${c.y} A145,145 0 0 ${sx * sy < 0 ? 0 : 1} ${c.x},${c.y + sy * 145} Z`, { fill: f, color: 'none' }) + label(c.x + sx * 62, c.y + sy * 66 - 10, k, { size: 30 }) + small(c.x + sx * 62, c.y + sy * 66 + 18, `${t} positive`, { size: 13, color: INK })).join('') + line(P(60, 190), P(400, 190), { color: '#475569' }) + line(P(230, 24), P(230, 356), { color: '#475569' }) + small(424, 190, '0°', { size: 14 }) + small(230, 12, '90°', { size: 14 }) + small(34, 190, '180°', { size: 14 }) + small(230, 370, '270°', { size: 14 }); }),
  fig('algebra-07', 'tr-eq', 0, 'alg-sine-solutions', 620, 300, 'Sine curve cut by the line y equals one half at 30 and 150 degrees',
    'sin x = ½ has two answers between 0° and 360°: 30° and 150°.',
    'Your calculator gives only the first, 30°. The dashed line crosses the curve again at 180° − 30° = 150°. Always check how many times the line meets the curve inside the range the question gives.',
    () => new Plane({ x: [0, 360], y: [-1.2, 1.2], xStep: 30, xTicks: [90, 180, 270, 360], yTicks: [-1, 1], box: [50, 40, 520, 220], xName: '', yName: 'y' }).fn((x) => sin((x * PI) / 180)).seg([0, 0.5], [360, 0.5], { color: ORANGE, dash: '7 6' }).seg([30, 0.5], [30, 0], { color: RED, dash: '3 4' }).seg([150, 0.5], [150, 0], { color: RED, dash: '3 4' }).dot(30, 0.5, '', { color: RED }).dot(150, 0.5, '', { color: RED }).lab(30, 0, '30°', { dy: 15, color: RED }).lab(150, 0, '150°', { dy: 15, color: RED }).lab(300, 0.5, 'y = ½', { dy: -14, color: ORANGE }).lab(243, -0.45, 'y = sin x', { color: BLUE, dx: -52, dy: 10 }).svg()),

  fig('algebra-08', 'mx-ops', 1, 'alg-matrix-multiply', 640, 260, 'Multiplying a row of one matrix by a column of another',
    'Row by column: row 1 of A with column 1 of B gives the entry in row 1, column 1.',
    'Slide along the row and down the column together, multiply each pair and add: 1 × 5 + 2 × 7 = 19. The next entry keeps the same row and moves to the next column. The row must be as long as the column, which is why the inside orders must match.',
    () => { const M = (x, y, v, hi) => { let o = path(`M${x + 10},${y} L${x},${y} L${x},${y + 110} L${x + 10},${y + 110}`, { width: 2.2 }) + path(`M${x + 110},${y} L${x + 120},${y} L${x + 120},${y + 110} L${x + 110},${y + 110}`, { width: 2.2 }); if (hi === 'row') o += rect(x + 8, y + 8, 104, 42, { fill: FILL.orange, stroke: ORANGE, r: 8 }); if (hi === 'col') o += rect(x + 10, y + 6, 46, 98, { fill: FILL.blue, stroke: BLUE, r: 8 }); if (hi === 'cell') o += rect(x + 10, y + 8, 46, 42, { fill: FILL.green, stroke: GREEN, r: 8 }); v.flat().forEach((n, i) => { o += label(x + 33 + (i % 2) * 54, y + 29 + Math.floor(i / 2) * 52, String(n), { size: 21 }); }); return o; }; return M(50, 50, [[1, 2], [3, 4]], 'row') + label(200, 105, '×', { size: 24 }) + M(230, 50, [[5, 6], [7, 8]], 'col') + label(385, 105, '=', { size: 24 }) + M(430, 50, [[19, 22], [43, 50]], 'cell') + label(110, 26, 'A') + label(290, 26, 'B') + label(490, 26, 'AB') + label(320, 208, '1 × 5 + 2 × 7 = 19', { size: 19, color: GREEN }) + small(320, 238, '(2 × 2) times (2 × 2) gives 2 × 2'); }),
  fig('algebra-08', 'mx-det', 1, 'alg-determinant', 560, 230, 'Diagonals of a two by two determinant',
    'A 2 × 2 determinant: down-diagonal minus up-diagonal.',
    'For T, multiply the green diagonal, 9 × 4 = 36, then the red one, 5 × 10 = 50, and subtract in that order: 36 − 50 = −14. A determinant of 0 would mean the matrix has no inverse.',
    () => { const L = (x, v) => line(P(x, 34), P(x, 174), { width: 2.4 }) + line(P(x + 160, 34), P(x + 160, 174), { width: 2.4 }) + line(P(x + 38, 62), P(x + 124, 148), { color: GREEN, width: 3 }) + line(P(x + 38, 148), P(x + 124, 62), { color: RED, width: 3 }) + v.map((t, i) => circle(P(x + 38 + (i % 2) * 86, 62 + Math.floor(i / 2) * 86), 17, { fill: '#ffffff', stroke: '#e2e8f0', width: 1 }) + label(x + 38 + (i % 2) * 86, 62 + Math.floor(i / 2) * 86, t, { size: 21 })).join(''); return L(50, ['a', 'b', 'c', 'd']) + L(340, ['9', '5', '10', '4']) + label(130, 204, 'ad − bc', { size: 18 }) + label(420, 204, '36 − 50 = −14', { size: 18 }); }),

  fig('algebra-09', 'fn-limit', 1, 'alg-one-sided', 560, 360, 'A function whose left and right limits at 2 are different',
    'f(x) = 1 − x up to 2, then 4: the two sides aim at different heights, so there is no limit at 2.',
    'Walk towards x = 2 from the left and you reach −1; walk from the right and you are at 4. A limit exists only when both walks end at the same height. The filled circle shows the value the function really has, f(2) = −1.',
    () => new Plane({ x: [-2, 5], y: [-3, 5], box: [40, 34, 470, 290] }).fn((x) => 1 - x, { to: 2 }).fn(() => 4, { from: 2, color: ORANGE }).dot(2, -1, 'from the left: −1', { color: BLUE, dx: 12, dy: 6 }).dot(2, 4, 'from the right: 4', { color: ORANGE, open: true, dx: 8, dy: 20 }).seg([2, -3], [2, 5], { color: '#94a3b8', dash: '4 5', width: 1.3 }).svg()),
  fig('algebra-09', 'fn-inf', 0, 'alg-blow-up', 560, 360, 'Graph of 1 over x squared rising near zero',
    'y = 1/x²: close to 0 it grows without bound, far from 0 it sinks towards 0.',
    'Two limits in one picture. As x gets close to 0 from either side the curve shoots up (at ±0.1 it is already 100), so the limit is infinity. As x gets very large the curve flattens onto the x-axis, so the limit is 0.',
    () => new Plane({ x: [-4, 4], y: [0, 8], box: [40, 34, 470, 290] }).fn((x) => 1 / (x * x), { from: -4, to: -0.2, n: 600 }).fn((x) => 1 / (x * x), { from: 0.2, to: 4, n: 600 }).dot(1, 1, '(1, 1)').dot(0.5, 4, '(½, 4)').lab(-2.6, 5, 'grows without', { size: 14 }).lab(-2.6, 5, 'bound near 0', { size: 14, dy: 19 }).lab(3, 0.9, 'sinks towards 0', { size: 14 }).svg()),
  fig('algebra-09', 'fn-cont', 4, 'alg-discontinuities', 660, 270, 'A continuous curve, a hole and a jump',
    'Continuous, a removable hole, and a jump: can you draw it without lifting your pen?',
    'Left: no break, so continuous. Middle: (x² − 4)/(x − 2) follows x + 2 but has no value at 2, one missing point that could be filled with 4. Right: x + 2 up to 1, then x² + 3: the sides reach 3 and 4, a jump that no single point can mend.',
    () => { const at = (i, y) => ({ box: [36 + i * 212, 46, 165, 165], yTicks: [], xTicks: [], xName: '', yName: '', grid: false, ...y }); const a = new Plane({ x: [-3, 3], y: [-4, 6], ...at(0) }).fn((x) => x * x - 2); const b = new Plane({ x: [-1, 5], y: [-1, 7], ...at(1) }).fn((x) => x + 2, { color: BLUE }).dot(2, 4, '(2, 4)', { open: true, color: RED, dx: 12, dy: 10 }); const c = new Plane({ x: [-2, 3], y: [-1, 9], ...at(2) }).fn((x) => x + 2, { to: 1 }).fn((x) => x * x + 3, { from: 1, color: ORANGE }).dot(1, 3, '3', { color: BLUE, dx: 10, dy: 8 }).dot(1, 4, '4', { color: ORANGE, open: true, dx: -20, dy: -8 }); return a.svg() + b.svg() + c.svg() + ['Continuous', 'Hole', 'Jump'].map((t, i) => label(118 + i * 212, 22, t) + small(118 + i * 212, 236, ['no break', 'one point missing', 'the sides do not meet'][i])).join(''); }),
  fig('algebra-09', 'alfn-more', 0, 'alg-asymptotes', 560, 380, 'Graph of (x plus 1) over (x minus 3) with its asymptotes',
    'y = (x + 1)/(x − 3): the dashed lines x = 3 and y = 1 are its asymptotes.',
    'At x = 3 the denominator is 0, so the curve runs up or down beside that line without touching it: the vertical asymptote. For very large x, the +1 and −3 hardly matter and the fraction is close to x/x = 1: the horizontal asymptote.',
    () => { const f = (x) => (x + 1) / (x - 3); return new Plane({ x: [-6, 12], y: [-8, 10], xStep: 3, yStep: 2, box: [40, 34, 470, 310] }).seg([3, -8], [3, 10], { color: ORANGE, dash: '8 6' }).seg([-6, 1], [12, 1], { color: GREEN, dash: '8 6' }).fn(f, { from: -6, to: 2.9, n: 900 }).fn(f, { from: 3.1, to: 12, n: 900 }).lab(3, 9, 'x = 3', { dx: -28, color: ORANGE }).lab(-4.4, 1, 'y = 1', { dy: -15, color: GREEN }).svg(); }),

  fig('algebra-10', 'dv-def', 1, 'alg-chord-tangent', 580, 400, 'Chords on y equals x squared turning into the tangent',
    'As B slides down to A, the chord AB turns into the tangent at A.',
    'On y = x² at x = 1, the chord to x = 3 has gradient 4, and to x = 2 gradient 3. Bring B closer still and the gradient settles at 2, which is 2x at x = 1. That settled value is the derivative: the gradient of the curve at one point.',
    () => new Plane({ x: [-1, 4], y: [-2, 10], yStep: 2, box: [40, 34, 490, 330] }).fn((x) => x * x, { width: 3 }).seg([0.6, -0.6], [3.25, 10], { color: '#94a3b8', width: 2 }).seg([0.2, -1.4], [3.6, 8.8], { color: '#94a3b8', width: 2 }).seg([-0.4, -1.8], [3.8, 6.6], { color: RED, width: 3 }).dot(3, 9, 'B, gradient 4', { dx: -14, anchor: 'end' }).dot(2, 4, 'B, gradient 3', { dx: -14, anchor: 'end' }).dot(1, 1, 'A', { color: RED, dx: 10, dy: 14 }).lab(3.5, 5, 'tangent, gradient 2', { color: RED, dx: -20, dy: 44 }).svg()),
  fig('algebra-10', 'dv-cont', 0, 'alg-corner', 560, 300, 'The graph of the absolute value of x with a corner at zero',
    'y = |x| is continuous at 0 but has a corner there, so it has no derivative at 0.',
    'The curve has no break, so it is continuous. But arrive from the left and the gradient is −1; from the right it is +1. One point cannot have two gradients, so it is not differentiable at 0. Smooth is a stronger demand than unbroken.',
    () => new Plane({ x: [-4, 4], y: [-1, 4], box: [40, 34, 470, 230] }).fn((x) => -x, { to: 0 }).fn((x) => x, { from: 0, color: ORANGE }).dot(0, 0, 'corner', { color: RED, dx: -12, dy: 17, anchor: 'end' }).lab(-2.4, 2.4, 'gradient −1', { dx: 58, color: BLUE }).lab(2.4, 2.4, 'gradient +1', { dx: -58, color: ORANGE }).svg()),

  fig('algebra-diff-apps', 'da-grad', 3, 'alg-tangent-normal', 540, 420, 'Tangent and normal to y equals x cubed minus 3x plus 2 at (2, 4)',
    'y = x³ − 3x + 2 at (2, 4): the tangent has gradient 9, the normal −1/9.',
    'The tangent touches the curve and shares its gradient there. The normal crosses the tangent at a right angle, so its gradient is −1 divided by the tangent’s. (The right angle looks squashed here because the two axes use different scales.)',
    () => new Plane({ x: [-3, 4], y: [-4, 10], yStep: 2, box: [40, 34, 450, 350] }).fn((x) => x ** 3 - 3 * x + 2, { n: 500 }).fn((x) => 9 * x - 14, { color: RED }).fn((x) => (38 - x) / 9, { color: GREEN }).dot(2, 4, 'P(2, 4)', { dx: 12, dy: 18 }).lab(1.35, -3, 'tangent y = 9x − 14', { color: RED, dx: 74 }).lab(-1.9, 4.6, 'normal', { color: GREEN, dy: -14 }).svg()),
  fig('algebra-diff-apps', 'da-max', 1, 'alg-max-min', 580, 400, 'Maximum and minimum of one third x cubed minus 2x squared plus 3x',
    'y = ⅓x³ − 2x² + 3x: a maximum at (1, 4/3) and a minimum at (3, 0).',
    'At both points the tangent is flat, so dy/dx = 0. Between them the curve falls (dy/dx negative); outside them it rises. The second derivative tells them apart without a graph: negative at the maximum, positive at the minimum.',
    () => new Plane({ x: [-0.6, 4.6], y: [-2, 3], box: [40, 34, 490, 330] }).fn((x) => x ** 3 / 3 - 2 * x * x + 3 * x, { width: 3, n: 500 }).seg([0.35, 4 / 3], [1.65, 4 / 3], { color: RED }).seg([2.35, 0], [3.65, 0], { color: RED, width: 3 }).dot(1, 4 / 3, 'maximum (1, 4/3)', { color: RED, dx: 0, dy: -20, anchor: 'middle' }).dot(3, 0, 'minimum (3, 0)', { color: RED, dx: 0, dy: 34, anchor: 'middle' }).lab(0.2, 0.6, 'rises', { dx: 44, dy: 10, color: GREEN }).lab(2, 0.67, 'falls', { dx: 30, dy: -10, color: ORANGE }).lab(3.9, 1.6, 'rises', { dx: -26, color: GREEN }).svg()),
  fig('algebra-diff-apps', 'da-motion', 1, 'alg-motion', 620, 510, 'Position and velocity graphs for x equals t cubed minus 6t squared plus 9t',
    'x = t³ − 6t² + 9t: wherever the position curve is flat, the velocity is zero.',
    'Read the two graphs together. At t = 1 the position stops rising (x = 4 m) and the velocity crosses zero; from 1 to 3 the velocity is negative and the object comes back; at t = 3 it stops again at x = 0. At t = 2 the velocity is lowest, −3 m/s, and the acceleration is zero.',
    () => { const a = new Plane({ x: [0, 4], y: [0, 5], box: [70, 40, 500, 160], xName: '', yName: 'position x (m)' }).fn((t) => t ** 3 - 6 * t * t + 9 * t).dot(1, 4, '4 m, stops', { color: RED }).dot(3, 0, 'back at 0', { color: RED, dx: 0, dy: -20, anchor: 'middle' }); const b = new Plane({ x: [0, 4], y: [-4, 9], yStep: 3, xTicks: [], box: [70, 262, 500, 180], xName: 'time t (s)', yName: 'velocity v (m/s)' }).fn((t) => 3 * t * t - 12 * t + 9, { color: ORANGE }).dot(1, 0, 'v = 0', { color: RED }).dot(3, 0, 'v = 0', { color: RED, dx: -52 }).dot(2, -3, '−3 m/s', { color: INK, dx: 0, dy: -18, anchor: 'middle' }); return a.svg() + b.svg() + [1, 3].map((t) => line(a.p(t, 0), b.p(t, -4), { color: '#94a3b8', dash: '4 5', width: 1.3 })).join(''); }),
  fig('algebra-diff-business', 'db-rules', 2, 'alg-average-cost', 600, 380, 'Average and marginal cost curves crossing at the lowest average cost',
    'C(x) = 2680 + 2x + 0.001x²: marginal cost cuts average cost at its lowest point.',
    'While the next item costs less than the average it pulls the average down; once it costs more it pulls the average up. So the average is lowest exactly where MC = AC: about 1637 items, at 5.27 each.',
    () => { const p = new Plane({ x: [0, 4000], y: [0, 14], xStep: 1000, yStep: 2, box: [60, 46, 490, 270], xName: 'items made (x)', yName: 'cost per item' }); return p.fn((x) => 2680 / x + 2 + 0.001 * x, { from: 200, n: 900 }).fn((x) => 2 + 0.002 * x, { color: ORANGE }).seg([1637, 0], [1637, 5.27], { color: '#94a3b8', dash: '4 5' }).dot(1637, 5.27, 'least average cost', { color: RED, dx: 10, dy: 24 }).lab(3500, 6.3, 'average cost', { color: BLUE, dy: 22 }).lab(3300, 8.6, 'marginal cost', { color: ORANGE, dx: -54, dy: -14 }).lab(1637, 0.8, '1637', { dx: 24, size: 13 }).svg(); }),
  fig('algebra-diff-business', 'db-examples', 0, 'alg-profit', 600, 390, 'Revenue and cost lines with the widest gap at x equals 400',
    'P = 12 and C = 680 + 4x + 0.01x²: profit is greatest where the gap between revenue and cost is widest.',
    'Profit is the vertical gap, revenue minus cost. It is widest at x = 400, where the two graphs climb at the same rate: marginal revenue 12 equals marginal cost 4 + 0.02x. Where the curves cross, profit is zero (break-even).',
    () => { const R = (x) => 12 * x; const C = (x) => 680 + 4 * x + 0.01 * x * x; return new Plane({ x: [0, 800], y: [0, 10000], xStep: 200, yStep: 2000, box: [70, 46, 480, 280], xName: 'items sold (x)', yName: 'GH¢', fmtY: (v) => (v ? `${v / 1000} 000` : '0') }).area(R, 97, 703, { g: C, fill: FILL.green }).fn(R).fn(C, { color: ORANGE }).seg([400, C(400)], [400, R(400)], { color: RED, width: 3.6 }).lab(400, 4300, 'greatest profit 920', { color: RED, dx: -82, dy: -34 }).lab(400, 0, '400', { dy: -12, dx: 18, size: 13, color: RED }).lab(560, 7600, 'revenue', { color: BLUE, dx: -20 }).lab(620, 6000, 'cost', { color: ORANGE, dx: 24, dy: 12 }).svg(); }),

  fig('algebra-11', 'in-def', 1, 'alg-definite-integral', 600, 300, 'Area under one hump of the sine curve',
    'The definite integral of sin x from 0 to π is the shaded area: exactly 2.',
    'An indefinite integral is a family of functions; a definite integral is a number, here the area under the curve between the limits. Put in the top limit, take away the bottom one: −cos π − (−cos 0) = 1 + 1 = 2.',
    () => new Plane({ x: [-0.4, 4], y: [-0.4, 1.3], xTicks: [], yTicks: [1], box: [50, 36, 490, 220] }).area(sin, 0, PI).fn(sin).dot(PI, 0, 'π', { dx: 0, dy: 18, anchor: 'middle', r: 4 }).dot(0, 0, '0', { dx: -14, dy: 16, r: 4 }).lab(PI / 2, 0.45, 'area = 2', { size: 21 }).lab(0.4, 0.78, 'y = sin x', { color: BLUE, dx: 6, dy: -20 }).svg()),
  fig('algebra-11', 'in-basic', 1, 'alg-constant-c', 480, 380, 'A family of parabolas x squared plus c',
    'Why we write + c: every one of these curves has the same derivative, 2x.',
    'At x = 1 the gradient is 2 on all four curves (the short red lines are parallel). Integrating 2x cannot tell you which curve it came from, so the answer is x² + c. One known point on the curve fixes c.',
    () => { const p = new Plane({ x: [-3, 3], y: [-3, 7], box: [40, 34, 360, 310] }); [-2, 0, 2, 4].forEach((c) => p.fn((x) => x * x + c, { color: c ? '#60a5fa' : BLUE, width: 2.4 }).seg([0.6, 1 + c - 0.8], [1.4, 1 + c + 0.8], { color: RED, width: 3.2 }).lab(0, c, c ? `c = ${c > 0 ? c : '−2'}` : 'c = 0', { dx: -26, dy: 13, size: 12.5 })); return p.svg(); }),
  fig('algebra-int-apps', 'ia-avg', 3, 'alg-area-sign', 600, 330, 'x(x minus 1)(x minus 2) with area above and below the axis',
    'y = x(x − 1)(x − 2): a quarter above the axis, a quarter below.',
    'Integrating straight from 0 to 2 gives ¼ − ¼ = 0, which is not the area. When a curve crosses the axis, split the integral at the crossing, take each piece as positive, and add: ¼ + ¼ = ½.',
    () => { const f = (x) => x * (x - 1) * (x - 2); return new Plane({ x: [-0.3, 2.4], y: [-0.6, 0.6], xStep: 1, yTicks: [-0.4, 0.4], box: [60, 36, 480, 250] }).area(f, 0, 1, { fill: FILL.green }).area(f, 1, 2, { fill: FILL.red }).fn(f).lab(0.5, 0.17, '+¼', { size: 19, color: GREEN }).lab(1.5, -0.17, '−¼', { size: 19, color: RED }).svg(); }),
  fig('algebra-int-apps', 'ia-avg', 5, 'alg-between-curves', 540, 400, 'Region between y equals x squared plus 1 and y equals 7 minus x',
    'The area between y = 7 − x and y = x² + 1, from x = −3 to x = 2, is 125/6.',
    'The curves meet at −3 and 2: those are the limits. Between them the line is on top, so integrate line minus parabola. If you subtract the wrong way round you get the same number with a minus sign.',
    () => new Plane({ x: [-4, 4], y: [0, 12], yStep: 2, box: [40, 34, 450, 330] }).area((x) => 7 - x, -3, 2, { g: (x) => x * x + 1 }).fn((x) => x * x + 1).fn((x) => 7 - x, { color: ORANGE }).dot(-3, 10, '(−3, 10)', { dx: 10, dy: -16 }).dot(2, 5, '(2, 5)', { dx: 14, dy: 4 }).lab(-0.7, 4, 'area 125/6', { size: 17 }).lab(3.3, 4.4, 'y = 7 − x', { color: ORANGE, dx: -46, dy: 26 }).lab(2.6, 9, 'y = x² + 1', { color: BLUE, dx: -50, dy: -10 }).svg()),
  fig('algebra-int-apps', 'ia-surplus', 1, 'alg-surplus', 580, 390, 'Demand and supply lines with consumers’ and producers’ surplus shaded',
    'Demand p = 20 − 0.8q and supply p = 4 + 1.2q meet at q = 8, p = 13.6.',
    'Everyone pays 13.6. Buyers who would have paid more gain the top triangle (consumers’ surplus, 25.6). Sellers who would have taken less gain the bottom triangle (producers’ surplus, 38.4). Both are areas between a curve and the price line.',
    () => { const D = (q) => 20 - 0.8 * q; const S = (q) => 4 + 1.2 * q; return new Plane({ x: [0, 14], y: [0, 22], xStep: 2, yStep: 4, box: [60, 46, 470, 280], xName: 'quantity (q)', yName: 'price (p)' }).area(D, 0, 8, { g: () => 13.6, fill: '#93c5fd' }).area(() => 13.6, 0, 8, { g: S, fill: '#fdba74' }).fn(D).fn(S, { color: ORANGE }).seg([0, 13.6], [8, 13.6], { color: '#475569', dash: '6 5' }).seg([8, 13.6], [8, 0], { color: '#475569', dash: '6 5' }).dot(8, 13.6, 'equilibrium', { dx: 14, dy: 2 }).lab(0.5, 15.6, 'consumers’', { anchor: 'start', size: 14 }).lab(0.5, 10.6, 'producers’', { anchor: 'start', size: 14 }).lab(12.4, 10, 'demand', { color: BLUE, dy: 22 }).lab(12.2, 18.6, 'supply', { color: ORANGE, dx: -42 }).svg(); }),
  fig('algebra-diffeq', 'de-intro', 4, 'alg-solution-family', 560, 390, 'Family of solutions y equals 6x squared plus c with the one through (1, 8) highlighted',
    'dy/dx = 12x has a whole family of solutions; y(1) = 8 picks out y = 6x² + 2.',
    'The grey curves are the general solution y = 6x² + c for different values of c. The extra information says the curve goes through (1, 8), and only one member of the family does: the particular solution, with c = 2.',
    () => { const p = new Plane({ x: [-2, 2], y: [-8, 20], yStep: 4, box: [50, 34, 440, 320] }); [-8, -4, 6, 10].forEach((c) => p.fn((x) => 6 * x * x + c, { color: '#94a3b8', width: 2 })); return p.fn((x) => 6 * x * x + 2, { width: 3.6 }).dot(1, 8, '(1, 8)', { color: RED, dx: 12, dy: 12 }).lab(0, 2, 'c = 2', { dx: -30, dy: 12, color: BLUE }).lab(-1.2, 17.5, 'c = 10', { color: MUTED, dx: 38, dy: -18 }).svg(); }),
  fig('algebra-diffeq', 'de-partial', 1, 'alg-partial', 600, 250, 'Changing x while y stays fixed and changing y while x stays fixed',
    'A partial derivative moves one variable and holds the other still.',
    'For f = 2x² − 3y³: to find ∂f/∂x, treat y as a plain number, so −3y³ disappears and 4x is left. To find ∂f/∂y, treat x as the number, and −9y² is left. Each answers “what if only this one changes?”',
    () => [['∂f/∂x', 'x moves, y is held', '4x', BLUE, 1], ['∂f/∂y', 'y moves, x is held', '−9y²', ORANGE, 0]].map(([t, s, r, c, hor], i) => { const x = 40 + i * 290; const m = P(x + 70, 150); return new Plane({ x: [0, 4], y: [0, 4], box: [x, 70, 140, 140], ticks: false, xName: 'x', yName: 'y' }).svg() + (hor ? arrow(m, P(m.x + 56, m.y), { color: c, width: 3.4 }) : arrow(P(m.x, m.y), P(m.x, m.y - 56), { color: c, width: 3.4 })) + circle(m, 6, { fill: INK }) + label(x + 200, 106, t, { size: 21, color: c }) + label(x + 200, 146, `= ${r}`, { size: 19 }) + small(x + 110, 34, s, { size: 14, color: INK }); }).join('')),
];
