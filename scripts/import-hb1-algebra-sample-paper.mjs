// Adds the "Sample questions for MATH 157: Algebra" paper (60 multiple-choice questions, options A–E,
// from content/GrAte Apex Past Questions/mock test run 1/) to public/curriculum/algebra.json as
// "Predicted Paper 1" (owner, 2026-12-17: "add whatever is still missing from the past-question folder").
// The paper has no answer key: every answer was worked out. Questions 4 and 29 are cut off in the
// PDF itself (their text stops mid-sentence) and question 55 repeats question 52, so 57 are added.
// Each question carries its topic (`tp`) so it shows in Apex High Yield by topic. Safe to run again.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const path = 'public/curriculum/algebra.json';
const idFor = (q) => createHash('sha256').update(q).digest('hex').slice(0, 6);
const SET = { id: 's16', name: 'Predicted Paper 1' };
const TOPICS = {
  seq: ['sequences-series', 'Sequences and Series'],
  eq: ['equations-quadratics', 'Equations, Quadratics and Coordinate Geometry'],
  mat: ['matrices', 'Matrices'],
  trig: ['trigonometry', 'Trigonometry'],
  cnt: ['binomial-theorem', 'Binomial Theorem'],
};
// q(topic, text, options (A–D; "None of the above" is added as E), key letter, explanation)
const q = (topic, text, opts, key, e) => {
  const o = [...opts, 'None of the above.'];
  const a = 'ABCDE'.indexOf(key);
  if (a < 0 || a >= o.length) throw new Error(`bad key for ${text}`);
  return { id: idFor(text), q: text, o, a, e, t: TOPICS[topic][1], p: [SET.name], tp: TOPICS[topic][0] };
};

const questions = [
  q('seq', 'A laboratory’s quality-control log shows that the number of positive cultures detected in successive daily screening rounds was 14, 19, 24, 29, … If the trend continues, how many positive cultures are expected in the 18th round?', ['94', '99', '104', '109'], 'B', 'Arithmetic sequence: a = 14, d = 5, so the 18th term is 14 + 17 × 5 = 99.'),
  q('seq', 'A rehabilitation programme begins with 8 assisted movements on Day 1. The therapist increases the target by 4 movements each day. How many movements are prescribed in total over the first 12 days?', ['336', '360', '384', '408'], 'B', 'S₁₂ = 12/2 × (2 × 8 + 11 × 4) = 6 × 60 = 360.'),
  q('seq', 'A vaccine cold-chain monitor records temperatures at fixed intervals. The readings follow the sequence 3.0, 3.4, 3.8, 4.2, … °C. If the pattern is extrapolated, what is the reading at the 16th interval?', ['8.6 °C', '8.8 °C', '9.0 °C', '9.2 °C'], 'C', 'Arithmetic sequence with d = 0.4: 3.0 + 15 × 0.4 = 9.0 °C.'),
  q('seq', 'A patient’s prescribed walking distance increases by 150 m each day, beginning at 600 m on Day 1. What is the total distance walked over 14 days if the patient meets every daily target?', ['19,950 m', '20,250 m', '21,000 m', '22,050 m'], 'D', 'S₁₄ = 14/2 × (2 × 600 + 13 × 150) = 7 × 3150 = 22,050 m.'),
  q('seq', 'A laboratory processes 6 samples in the first hour and doubles its hourly throughput in each subsequent hour during a short automated run. How many samples are processed over 6 hours?', ['126', '186', '252', '378'], 'D', 'Geometric series with a = 6, r = 2: S₆ = 6(2⁶ − 1)/(2 − 1) = 378.'),
  q('seq', 'A health campaign distributes 40 mosquito nets on Day 1 and increases distribution by 15 nets daily. On which day will 190 nets be distributed?', ['Day 10', 'Day 11', 'Day 12', 'Day 13'], 'B', '40 + 15(n − 1) = 190 gives n − 1 = 10, so n = 11.'),
  q('seq', 'A bacterial population in a simplified model doubles every 3 hours. If there are 500 bacteria initially, how many are predicted after 15 hours?', ['4,000', '8,000', '16,000', '32,000'], 'C', '15 hours is 5 doublings: 500 × 2⁵ = 16,000.'),
  q('eq', 'On a hospital site plan, a pharmacy is at P(−3, 4) and a ward is at Q(5, −2). One coordinate unit represents 25 m. What is the direct distance between the two locations?', ['200 m', '250 m', '300 m', '350 m'], 'B', 'Distance = √(8² + 6²) = 10 units = 10 × 25 = 250 m.'),
  q('eq', 'A mobile clinic travels along a straight route represented by 3x − 4y + 12 = 0. What is the slope of this route?', ['−3/4', '3/4', '−4/3', '4/3'], 'B', 'Rewrite as y = (3/4)x + 3, so the slope is 3/4.'),
  q('eq', 'A wheelchair ramp is planned along a line parallel to a ramp whose equation is y = −2x + 7. Which equation could represent the new ramp?', ['y = 2x − 5', 'y = −2x + 1', 'y = (1/2)x + 4', 'y = −(1/2)x + 7'], 'B', 'Parallel lines have the same slope, −2.'),
  q('eq', 'Two departments are located at A(2, −1) and B(8, 7). A third point M divides AB internally in the ratio AM : MB = 1 : 2. What are the coordinates of M?', ['(4, 5/3)', '(6, 3)', '(5, 2)', '(3, 1)'], 'A', 'M = A + ⅓(B − A) = (2 + 2, −1 + 8/3) = (4, 5/3).'),
  q('eq', 'A diagnostic centre is located at (4, 6) on a grid. A new access road is perpendicular to a road with slope 2 and passes through the centre. Which equation represents the access road?', ['y = 2x − 2', 'y = −(1/2)x + 8', 'y = −2x + 14', 'y = (1/2)x + 4'], 'B', 'The perpendicular slope is −1/2; y − 6 = −½(x − 4) gives y = −½x + 8.'),
  q('eq', 'A hospital’s two supply depots are at (−4, 3) and (6, −5). What is the equation of the perpendicular bisector of the segment joining them?', ['y = (5/4)x − 9/4', 'y = −(5/4)x + 1/2', 'y = (4/5)x − 1/2', 'y = −(4/5)x + 1/2'], 'A', 'The midpoint is (1, −1) and the segment has slope −4/5, so the bisector has slope 5/4: y + 1 = (5/4)(x − 1), i.e. y = (5/4)x − 9/4.'),
  q('eq', 'A patient transport route is modelled by a straight line passing through (3, 5) and (7, 13). At what x-coordinate does the line cross the x-axis?', ['1/2', '1', '3/2', '2'], 'A', 'The slope is 2, so y = 2x − 1, which is zero at x = 1/2.'),
  q('eq', 'A rectangular isolation area has a length 4 m greater than its width. Its floor area is 96 m². What is its width?', ['8 m', '10 m', '12 m', '14 m'], 'A', 'w(w + 4) = 96 gives w² + 4w − 96 = 0, so w = 8 m (and the length is 12 m).'),
  q('eq', 'The revenue (in GH¢ thousands) from a mobile screening service is modelled by R(x) = −2x² + 24x − 40, where x is the number of outreach sessions. What number of sessions gives the maximum revenue?', ['4', '5', '6', '8'], 'C', 'The vertex is at x = −24/(2 × (−2)) = 6.'),
  q('eq', 'A drug concentration model is C(t) = −t² + 10t + 24, where t is time in hours. At what positive time does the model predict the concentration becomes zero?', ['10 h', '12 h', '14 h', '16 h'], 'B', '−t² + 10t + 24 = 0 factorises as −(t − 12)(t + 2) = 0, so t = 12 h.'),
  q('eq', 'A rectangular animal pen is made using 40 m of fencing. If its area is 96 m², what are its possible dimensions?', ['8 m and 12 m', '6 m and 14 m', '4 m and 16 m', '10 m and 10 m'], 'A', 'l + w = 20 and lw = 96 give 8 and 12.'),
  q('eq', 'A clinic’s daily operating cost (in GH¢) is modelled by C(x) = x² − 18x + 100, where x is the number of patient visits in tens. What is the minimum cost predicted by the model?', ['GH¢19', 'GH¢20', 'GH¢21', 'GH¢22'], 'A', 'The minimum is at x = 9: 81 − 162 + 100 = 19.'),
  q('eq', 'The height h metres of a launched medical supply package is approximated by h(t) = −5t² + 20t + 25. When will it reach ground level?', ['4 s', '5 s', '6 s', '7 s'], 'B', '−5t² + 20t + 25 = 0 gives t² − 4t − 5 = 0, so t = 5 s.'),
  q('eq', 'A rectangular garden at a veterinary facility has an area of 112 m². Its length is 2 m more than twice its width. What is the width?', ['6 m', '7 m', '8 m', '10 m'], 'B', 'w(2w + 2) = 112 gives w² + w − 56 = 0, so w = 7 m.'),
  q('eq', 'A laboratory’s error index is modelled by E(x) = x² − 6x + 13. For what value of x is the error index smallest?', ['2', '3', '4', '6'], 'B', 'The vertex is at x = 6/2 = 3.'),
  q('mat', 'A hospital pharmacy records two categories of items issued over three shifts in the matrix M = [[12, 9, 7], [5, 8, 11]] (one row per category). What is the total number of items in the second category?', ['21', '22', '24', '26'], 'C', 'Second row: 5 + 8 + 11 = 24.'),
  q('mat', 'Two clinics administer two types of screening tests. Clinic A performs 30 rapid tests and 20 confirmatory tests; Clinic B performs 25 rapid tests and 35 confirmatory tests. Which matrix correctly records the numbers, with rows representing clinics and columns representing test types?', ['[[30, 20], [25, 35]]', '[[30, 25], [20, 35]]', '[[20, 30], [35, 25]]', '[[25, 35], [30, 20]]'], 'A', 'Row 1 is Clinic A (rapid, confirmatory) = (30, 20); row 2 is Clinic B = (25, 35).'),
  q('mat', 'A pharmacy purchases 18 packs of gloves at GH¢45 each and 12 packs of masks at GH¢30 each. Using the row vector [18, 12] and the price column [45, 30]ᵀ, what is the total cost?', ['GH¢1,080', 'GH¢1,170', 'GH¢1,230', 'GH¢1,350'], 'B', '18 × 45 + 12 × 30 = 810 + 360 = 1,170.'),
  q('mat', 'Weekly patient counts at three units are represented by W₁ = [42, 36, 28] and W₂ = [50, 31, 35]. What is the net change in total attendance from Week 1 to Week 2?', ['8 increase', '10 increase', '12 increase', '14 increase'], 'B', 'Totals are 106 and 116, so the net change is an increase of 10.'),
  q('mat', 'A supply inventory vector is [10, 15, 20]. A delivery adds [4, 7, 6], while a dispatch removes [3, 5, 8]. What is the resulting inventory vector?', ['[11, 17, 18]', '[13, 17, 18]', '[11, 15, 16]', '[7, 17, 18]'], 'A', '[10 + 4 − 3, 15 + 7 − 5, 20 + 6 − 8] = [11, 17, 18].'),
  q('mat', 'The number of laboratory tests performed by two technicians in three days is A = [[6, 8, 10], [5, 7, 9]]. If each test earns a processing credit of 2 units, what matrix gives the technicians’ credits per day?', ['[[12, 16, 20], [10, 14, 18]]', '[[8, 10, 12], [7, 9, 11]]', '[[6, 8, 10], [5, 7, 9]]', '[[3, 4, 5], [2.5, 3.5, 4.5]]'], 'A', 'Multiplying by 2 gives 2A = [[12, 16, 20], [10, 14, 18]].'),
  q('trig', 'A triangular roof over a rural clinic has a horizontal base of 12 m and an angle of elevation of 35° from one end. What is the vertical rise at the other end, approximately?', ['6.0 m', '7.2 m', '8.4 m', '10.3 m'], 'C', 'Treating the roof as a right-angled triangle, rise = 12 tan 35° ≈ 8.4 m.'),
  q('trig', 'A physiotherapist measures a ramp that is 7.5 m long and rises 1.5 m vertically. What is its angle of inclination to the horizontal, to the nearest degree?', ['9°', '12°', '15°', '18°'], 'B', 'sin θ = 1.5/7.5 = 0.2, so θ ≈ 11.5°, which rounds to 12°.'),
  q('trig', 'From a point 45 m from a hospital building, the angle of elevation to the roof is 28°. Estimate the building’s height, assuming the observer’s eye level is negligible.', ['20.4 m', '22.5 m', '24.0 m', '26.5 m'], 'C', 'Height = 45 tan 28° ≈ 24.0 m.'),
  q('trig', 'A veterinary officer stands 40 m along a riverbank from a point directly opposite a location on the other bank. The line of sight to that opposite location makes an angle of 52° with the riverbank. What is the river’s width, approximately?', ['31.2 m', '40.0 m', '51.2 m', '64.0 m'], 'C', 'Width = 40 tan 52° ≈ 51.2 m.'),
  q('trig', 'A wheelchair-access ramp has a horizontal run of 9 m and a vertical rise of 0.75 m. What is the ramp length, approximately?', ['9.03 m', '9.15 m', '9.50 m', '10.25 m'], 'A', 'Length = √(9² + 0.75²) = √81.5625 ≈ 9.03 m.'),
  q('trig', 'A laboratory technician looks at the top of a 12 m mast from a point 16 m away horizontally. What is the angle of elevation, to the nearest degree?', ['34°', '37°', '41°', '53°'], 'B', 'tan θ = 12/16 = 0.75, so θ ≈ 36.9°, which rounds to 37°.'),
  q('trig', 'A triangular brace is used to support an elevated water tank. The brace forms a 60° angle with the ground and has length 4 m. How high does it support the tank, approximately?', ['2.0 m', '3.0 m', '3.46 m', '4.0 m'], 'C', 'Height = 4 sin 60° ≈ 3.46 m.'),
  q('cnt', 'A clinical team of 4 members is to be selected from 11 eligible staff for a community screening event. How many distinct teams can be formed?', ['165', '220', '330', '440'], 'C', 'Order does not matter: ¹¹C₄ = 330.'),
  q('cnt', 'Seven laboratory scientists are available. Three are to be assigned to the morning, afternoon and evening shifts, with one scientist per shift. How many assignments are possible?', ['35', '105', '210', '343'], 'C', 'Order matters: ⁷P₃ = 7 × 6 × 5 = 210.'),
  q('cnt', 'A ward has 9 patients eligible for a small-group education session. If 4 are selected, how many different groups can be formed?', ['84', '126', '252', '3024'], 'B', '⁹C₄ = 126.'),
  q('cnt', 'A medical team of 6 must choose a chairperson, secretary and treasurer from among its members. No person may hold more than one role. How many ways can the positions be assigned?', ['20', '60', '120', '216'], 'C', '⁶P₃ = 6 × 5 × 4 = 120.'),
  q('cnt', 'A laboratory has 5 different specimens to arrange in a row for a demonstration. In how many orders can the specimens be arranged?', ['25', '60', '120', '240'], 'C', '5! = 120.'),
  q('cnt', 'From 8 candidates, a hospital selects 2 representatives and then appoints one of the selected candidates as lead representative. How many possible outcomes are there?', ['28', '56', '112', '336'], 'B', '⁸C₂ × 2 = 28 × 2 = 56 (the same as ⁸P₂).'),
  q('cnt', 'A screening team of 5 is chosen from 7 nurses and 4 medical laboratory scientists. If the team must include at least 2 scientists, how many teams are possible?', ['210', '245', '266', '301'], 'D', 'Total ¹¹C₅ = 462, minus teams with 0 scientists (⁷C₅ = 21) and with 1 scientist (4 × ⁷C₄ = 140): 462 − 161 = 301.'),
  q('cnt', 'A clinic has 10 volunteers. Four are selected for outreach, and one of those four is assigned as team leader. How many selections with a designated leader are possible?', ['840', '1,260', '1,680', '2,520'], 'A', '¹⁰C₄ × 4 = 210 × 4 = 840.'),
  q('eq', 'A rational expression used in a simplified model is (7x + 11)/((x + 1)(x + 3)). Which is its partial-fraction decomposition?', ['2/(x + 1) + 5/(x + 3)', '5/(x + 1) + 2/(x + 3)', '7/(x + 1) + 11/(x + 3)', '11/(x + 1) + 7/(x + 3)'], 'A', 'At x = −1: A = (−7 + 11)/2 = 2. At x = −3: B = (−21 + 11)/(−2) = 5.'),
  q('eq', 'A student decomposes (4x + 7)/(x(x + 2)). Which expression is correct?', ['1/x + 3/(x + 2)', '3/x + 1/(x + 2)', '4/x + 7/(x + 2)', '7/x + 4/(x + 2)'], 'E', 'The correct decomposition is (7/2)/x + (1/2)/(x + 2) (A = 7/2 at x = 0 and B = (−8 + 7)/(−2) = 1/2 at x = −2), which is none of A–D.'),
  q('eq', 'The expression (3x + 5)/(x + 1)² is to be decomposed into partial fractions. Which form is correct?', ['3/(x + 1) + 2/(x + 1)²', '2/(x + 1) + 3/(x + 1)²', '5/(x + 1) + 3/(x + 1)²', '3/(x + 1) + 5/(x + 1)²'], 'A', '3x + 5 = 3(x + 1) + 2, so the expression is 3/(x + 1) + 2/(x + 1)².'),
  q('eq', 'A simplified rational function is (2x² + 5x + 4)/((x + 1)(x + 2)). Which statement is correct before partial-fraction decomposition?', ['It is already a proper rational function.', 'Polynomial division is required first.', 'It can be written only with repeated linear factors.', 'Its denominator must be expanded and cancelled completely.'], 'B', 'The numerator and the denominator both have degree 2, so the fraction is improper and must be divided first.'),
  q('eq', 'A student decomposes (4x + 6)/(x(x + 2)). Which expression is correct?', ['1/x + 3/(x + 2)', '3/x + 1/(x + 2)', '4/x + 6/(x + 2)', '6/x + 4/(x + 2)'], 'B', 'A = 6/2 = 3 at x = 0 and B = (−8 + 6)/(−2) = 1 at x = −2.'),
  q('eq', 'A rational expression has the denominator (x − 2)²(x + 1). Which decomposition form is appropriate?', ['A/(x − 2) + B/(x + 1)', 'A/(x − 2)² + B/(x + 1)', 'A/(x − 2) + B/(x − 2)² + C/(x + 1)', 'A/(x − 2)² + B/(x + 1)²'], 'C', 'A repeated linear factor needs a term for each power, (x − 2) and (x − 2)², plus one for (x + 1).'),
  q('eq', 'The expression (5x + 1)/((x − 1)(x + 2)) is decomposed as A/(x − 1) + B/(x + 2). What is A?', ['1', '2', '3', '4'], 'B', 'A = (5 × 1 + 1)/(1 + 2) = 6/3 = 2.'),
  q('eq', 'A student needs to decompose (x² + 3x + 2)/(x(x + 1)). Which is the first appropriate step?', ['Directly write two constants over the linear factors.', 'Factor the numerator and cancel a common factor.', 'Perform polynomial division because the degrees are equal.', 'Complete the square in the denominator.'], 'B', 'Note on this question: the numerator factorises as (x + 1)(x + 2), so cancelling the common factor (x + 1) first gives (x + 2)/x = 1 + 2/x immediately. Polynomial division (option C) also works because the degrees are equal, but cancelling is the quicker first step.'),
  q('eq', 'The rational expression 6/(x(x + 3)) is written as A/x + B/(x + 3). What is B?', ['−2', '−1', '1', '2'], 'A', 'B = 6/(−3) = −2 (and A = 6/3 = 2).'),
  q('eq', 'A rational expression has a denominator x² + 4 that cannot be factored over the real numbers. Which partial-fraction term is appropriate for this factor?', ['A/(x + 2) + B/(x − 2)', 'A/(x² + 4)', '(Ax + B)/(x² + 4)', 'A/x² + B/4'], 'C', 'An irreducible quadratic factor needs a linear numerator, (Ax + B)/(x² + 4).'),
  q('seq', 'A neonatal unit’s daily supply usage follows a geometric pattern: 4 packs on Day 1, 8 on Day 2, 16 on Day 3, and so on. How many packs are required in total for the first 7 days?', ['252', '508', '512', '1,020'], 'B', 'S₇ = 4(2⁷ − 1)/(2 − 1) = 4 × 127 = 508.'),
  q('eq', 'A new clinic is positioned at the point (−2, 5). A straight access road has slope 3 and passes through the clinic. Which equation represents the road?', ['y = 3x + 8', 'y = 3x + 2', 'y = −3x + 2', 'y = 2x + 9'], 'E', 'y − 5 = 3(x + 2) gives y = 3x + 11, which is none of A–D.'),
  q('eq', 'The daily number of appointments, x, and the projected waiting-time index, W, are related by W = x² − 14x + 60. For what appointment volume x is the index minimised?', ['5', '6', '7', '14'], 'C', 'The vertex is at x = 14/2 = 7.'),
  q('cnt', 'A health outreach team has 6 nurses and 5 laboratory scientists. A 4-person team must include exactly 2 nurses and 2 scientists. How many teams can be formed?', ['100', '120', '150', '200'], 'C', '⁶C₂ × ⁵C₂ = 15 × 10 = 150.'),
];

const bank = JSON.parse(readFileSync(path, 'utf8'));
let set = bank.sets.find((s) => s.id === SET.id);
if (!set) {
  set = { id: SET.id, name: SET.name, questions: [] };
  bank.sets.push(set);
} else if (set.name !== SET.name) {
  throw new Error(`Set ${SET.id} already exists as "${set.name}"`);
}
const have = new Set(set.questions.map((x) => x.id));
let added = 0;
for (const item of questions) {
  if (have.has(item.id)) continue;
  set.questions.push(item);
  added++;
}
writeFileSync(path, JSON.stringify(bank));
console.log(`Read ${questions.length}; added ${added}`);
