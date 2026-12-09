import type { ChoiceQuestion, Question } from '@/data/questions';

type Row = [number, string, string[], number, string];
const algebraRows: Row[] = [
  [1, 'A screening programme detects 14 positive cultures in round 1, 19 in round 2, 24 in round 3, and so on. If the pattern continues, how many positive cultures are expected in round 18?', ['94', '99', '104', '109', 'None of the above'], 1, 'This is an arithmetic sequence with first term 14 and common difference 5. The 18th term is 14 + 17 × 5 = 99.'],
  [5, 'A patient’s prescribed walking distance starts at 600 m on day 1 and rises by 150 m each day. What is the total distance over 14 days?', ['19,950 m', '20,250 m', '21,000 m', '22,050 m', 'None of the above'], 3, 'The day 14 target is 600 + 13 × 150 = 2,550 m. The total is 14(600 + 2,550)/2 = 22,050 m.'],
  [6, 'A laboratory processes 6 samples in the first hour and doubles its hourly throughput each hour. How many samples are processed over 6 hours?', ['126', '186', '252', '378', 'None of the above'], 3, 'The hourly counts are 6, 12, 24, 48, 96 and 192. Their sum is 378.'],
  [9, 'On a site plan, a pharmacy is at P(−3, 4) and a ward is at Q(5, −2). One coordinate unit represents 25 m. What is the direct distance between the two locations?', ['200 m', '250 m', '300 m', '350 m', 'None of the above'], 1, 'The coordinate distance is √(8² + (−6)²) = 10 units. At 25 m per unit, this is 250 m.'],
  [10, 'A mobile clinic route is represented by 3x − 4y + 12 = 0. What is the slope of the route?', ['−3/4', '3/4', '−4/3', '4/3', 'None of the above'], 1, 'Rearranging gives y = (3/4)x + 3, so the slope is 3/4.'],
  [13, 'A diagnostic centre is at (4, 6). An access road is perpendicular to a road with slope 2 and passes through the centre. Which equation represents the access road?', ['y = 2x − 2', 'y = −(1/2)x + 8', 'y = −2x + 14', 'y = (1/2)x + 4', 'None of the above'], 1, 'A perpendicular line has slope −1/2. Through (4, 6): y − 6 = −(1/2)(x − 4), hence y = −(1/2)x + 8.'],
  [15, 'A transport route passes through (3, 5) and (7, 13). At what x-coordinate does the line cross the x-axis?', ['1/2', '1', '3/2', '2', 'None of the above'], 0, 'The slope is 2, so the line is y = 2x − 1. Setting y = 0 gives x = 1/2.'],
  [16, 'A rectangular isolation area has a length 4 m greater than its width. Its area is 96 m². What is its width?', ['8 m', '10 m', '12 m', '14 m', 'None of the above'], 0, 'If the width is w, then w(w + 4) = 96. The positive solution is w = 8.'],
  [17, 'A service’s revenue is modelled by R(x) = −2x² + 24x − 40, where x is the number of outreach sessions. How many sessions give the maximum revenue?', ['4', '5', '6', '8', 'None of the above'], 2, 'For ax² + bx + c, the vertex is at x = −b/(2a) = −24/(−4) = 6.'],
  [20, 'A clinic’s operating cost is C(x) = x² − 18x + 100, where x is the number of patient visits in tens. What is the minimum cost predicted by the model?', ['GH₵19', 'GH₵20', 'GH₵21', 'GH₵22', 'None of the above'], 0, 'The minimum occurs at x = 9. C(9) = 81 − 162 + 100 = 19.'],
  [22, 'A rectangular garden has area 112 m². Its length is 2 m more than twice its width. What is its width?', ['6 m', '7 m', '8 m', '10 m', 'None of the above'], 1, 'Let the width be w. Then w(2w + 2) = 112, so w² + w − 56 = 0. The positive solution is 7.'],
  [23, 'An error index is modelled by E(x) = x² − 6x + 13. For what value of x is the index smallest?', ['2', '3', '4', '6', 'None of the above'], 1, 'The quadratic reaches its minimum at x = −b/(2a) = 6/2 = 3.'],
  [25, 'Clinic A performs 30 rapid tests and 20 confirmatory tests. Clinic B performs 25 rapid tests and 35 confirmatory tests. Which matrix records these numbers with clinics as rows and test types as columns?', ['[[30, 20], [25, 35]]', '[[30, 25], [20, 35]]', '[[20, 30], [35, 25]]', '[[25, 35], [30, 20]]', 'None of the above'], 0, 'Each row represents one clinic; the first column is rapid tests and the second is confirmatory tests.'],
  [26, 'A pharmacy buys 18 packs of gloves at GH₵45 each and 12 packs of masks at GH₵30 each. What is the total cost?', ['GH₵1,080', 'GH₵1,170', 'GH₵1,230', 'GH₵1,350', 'None of the above'], 1, '18 × 45 + 12 × 30 = 810 + 360 = GH₵1,170.'],
  [30, 'Two technicians’ daily test counts over three days are [[6, 8, 10], [5, 7, 9]]. Each test earns 2 processing credits. What matrix gives their credits per day?', ['[[12, 16, 20], [10, 14, 18]]', '[[8, 10, 12], [7, 9, 11]]', '[[6, 8, 10], [5, 7, 9]]', '[[3, 4, 5], [2.5, 3.5, 4.5]]', 'None of the above'], 0, 'Multiply every entry by 2 to obtain the credits matrix.'],
  [31, 'A triangular roof has a horizontal base of 12 m and an angle of elevation of 35° from one end. What is the vertical rise at the other end, approximately?', ['6.0 m', '7.2 m', '8.4 m', '10.3 m', 'None of the above'], 2, 'The rise is 12 tan(35°), approximately 8.4 m.'],
  [32, 'A ramp is 7.5 m long and rises 1.5 m vertically. What is its angle of inclination to the horizontal, to the nearest degree?', ['9°', '12°', '15°', '18°', 'None of the above'], 1, 'sin θ = 1.5/7.5 = 0.2, so θ ≈ 11.5°, which rounds to 12°.'],
  [37, 'A brace supporting a water tank has length 4 m and makes a 60° angle with the ground. How high does it support the tank, approximately?', ['2.0 m', '3.0 m', '3.46 m', '4.0 m', 'None of the above'], 2, 'The vertical height is 4 sin(60°) ≈ 3.46 m.'],
  [38, 'A team of 4 members is selected from 11 eligible staff. How many distinct teams can be formed?', ['165', '220', '330', '440', 'None of the above'], 2, 'Order does not matter, so the number is 11C4 = 330.'],
  [40, 'A ward has 9 patients eligible for a small-group session. If 4 are selected, how many different groups can be formed?', ['84', '126', '252', '3,024', 'None of the above'], 1, 'Order does not matter, so the number is 9C4 = 126.'],
  [41, 'A medical team of 6 must choose a chairperson, secretary and treasurer. No person may hold more than one role. How many assignments are possible?', ['20', '60', '120', '216', 'None of the above'], 2, 'The roles are distinct, so this is 6P3 = 6 × 5 × 4 = 120.'],
  [43, 'From 8 candidates, a hospital selects 2 representatives and appoints one of the two as lead representative. How many outcomes are possible?', ['28', '56', '112', '336', 'None of the above'], 1, 'Choose the lead in 8 ways, then the second representative in 7 ways: 8 × 7 = 56.'],
  [46, 'What is the partial-fraction decomposition of (7x + 11)/((x + 1)(x + 3))?', ['2/(x + 1) + 5/(x + 3)', '5/(x + 1) + 2/(x + 3)', '7/(x + 1) + 11/(x + 3)', '11/(x + 1) + 7/(x + 3)', 'None of the above'], 0, 'Set 7x + 11 = A(x + 3) + B(x + 1). Solving gives A = 2 and B = 5.'],
  [48, 'The expression (3x + 5)/(x + 1)² is decomposed into partial fractions. Which form is correct?', ['3/(x + 1) + 2/(x + 1)²', '2/(x + 1) + 3/(x + 1)²', '5/(x + 1) + 3/(x + 1)²', '3/(x + 1) + 5/(x + 1)²', 'None of the above'], 0, 'The repeated linear factor requires A/(x + 1) + B/(x + 1)². Matching coefficients gives A = 3 and B = 2.'],
  [51, 'A rational expression has denominator (x − 2)²(x + 1). Which partial-fraction form is appropriate?', ['A/(x − 2) + B/(x + 1)', 'A/(x − 2)² + B/(x + 1)', 'A/(x − 2) + B/(x − 2)² + C/(x + 1)', 'A/(x − 2)² + B/(x + 1)²', 'None of the above'], 2, 'A repeated linear factor needs a term for each power: A/(x − 2) + B/(x − 2)², plus C/(x + 1).'],
  [52, 'The expression (5x + 1)/((x − 1)(x + 2)) is decomposed as A/(x − 1) + B/(x + 2). What is A?', ['1', '2', '3', '4', 'None of the above'], 1, 'Set x = 1 in 5x + 1 = A(x + 2) + B(x − 1): 6 = 3A, so A = 2.'],
  [57, 'A neonatal unit’s supply usage follows a geometric pattern: 4 packs on day 1, 8 on day 2, 16 on day 3, and so on. How many packs are needed in total for the first 7 days?', ['252', '508', '512', '1,020', 'None of the above'], 1, 'The geometric sum is 4(2⁷ − 1)/(2 − 1) = 508.'],
  [58, 'A clinic is at (−2, 5). An access road with slope 3/2 passes through the clinic. Which equation represents the road?', ['y = (3/2)x + 8', 'y = (3/2)x + 2', 'y = −(3/2)x + 2', 'y = 2x + 9', 'None of the above'], 0, 'Substitute (−2, 5) into y = (3/2)x + b to get b = 8.'],
  [59, 'Appointments x and a waiting-time index W are related by W = x² − 14x + 60. For what appointment volume is the index minimized?', ['5', '6', '7', '14', 'None of the above'], 2, 'The minimum occurs at the vertex x = −(−14)/(2 × 1) = 7.'],
  [60, 'An outreach team has 6 nurses and 5 laboratory scientists. A 4-person team must include exactly 2 nurses and 2 scientists. How many teams can be formed?', ['100', '120', '150', '200', 'None of the above'], 2, 'Choose 2 of 6 nurses and 2 of 5 scientists: 6C2 × 5C2 = 15 × 10 = 150.'],
];

const toChoice = (id: string, courseId: string, row: Row): ChoiceQuestion => ({
  id: `${id}-${row[0]}`,
  type: 'choice',
  prompt: row[1],
  options: row[2],
  answer: row[3],
  explanation: row[4],
  concept: `Question ${row[0]}`,
  courseId,
  difficulty: 'intermediate',
  past: true,
});

// 30 questions selected across the eight question groups in the supplied 60-question paper.
export const HB1_ALGEBRA_MOCK_30: Question[] = algebraRows.map((row) => toChoice('algebra-mock', 'algebra', row));

const geneticsRows: Row[] = [
  [1, 'Which one of the following is related to alternation of generations?', ['Meiosis', 'Mitosis', 'None of these', 'Amitosis'], 0, 'Meiosis alternates chromosome number between haploid and diploid generations.'],
  [2, 'The most abundant sequence in the human genome is which one of the following?', ['rRNA tandem repeats', 'Microsatellite DNA', 'Satellite DNA', 'Alu repeats'], 3, 'Alu short interspersed nuclear elements are among the most abundant repeated sequences in the human genome.'],
  [3, 'Mendel was fortunate that the traits he selected for mono-, di- and trihybrid crosses were:', ['Unable to undergo recombination', 'Located on different, nonhomologous chromosomes', 'Located on homologous chromosomes', 'Located on homologous chromosomes and far apart'], 1, 'The selected traits assorted independently because they were on different chromosomes.'],
  [4, 'Replication of the centriole takes place during which phase?', ['G₂ phase', 'G₁ phase', 'S phase', 'M phase'], 2, 'A procentriole forms beside each existing centriole during S phase.'],
  [5, 'Heritable traits, both normal and disease-producing, are determined by:', ['Protein-coding genes, processed pseudogenes and retrogenes, and epigenetic control', 'Introns and exons of protein-coding genes with epigenetic control', 'RNA-coding genes under epigenetic control', 'Protein-coding genes, RNA-coding genes and epigenetic control'], 3, 'Both protein-coding and RNA-coding genes, together with epigenetic regulation, contribute to heritable traits.'],
  [6, 'Apoptosis may occur:', ['During starvation', 'When a cell is damaged beyond repair', 'All of the above', 'When a cell becomes infected with a virus'], 2, 'Each listed condition can trigger apoptosis.'],
  [7, 'The first plant whose genome was sequenced is:', ['Carum curvi', 'Oryza sativa', 'Arabidopsis thaliana', 'Feronia limonia'], 2, 'Arabidopsis thaliana was the first plant whose genome was sequenced.'],
  [8, 'Which enzyme synthesizes short RNA segments during DNA replication?', ['Polymerase', 'Primase', 'Ligase', 'Helicase', 'Exonuclease'], 1, 'Primase synthesizes the short RNA primers needed to begin DNA synthesis.'],
  [9, 'Where do B lymphocytes undergo maturation in humans?', ['Spleen', 'Tonsils', 'Bone marrow', 'Adenoids'], 2, 'B cells mature in the bone marrow.'],
  [10, 'Why can a gene from one organism function in another organism?', ['All organisms have ribosomes', 'All organisms use the same genetic code', 'All organisms have similar nuclei', 'All organisms are made of cells', 'All organisms have transfer RNA'], 1, 'The near-universal genetic code allows a gene’s codons to specify the same amino acids across organisms.'],
];

// These are drawn from the medgen bank's Apex High Yield past-question sets (s2, s4–s7, s10, s12–s15).
export const HB1_GENETICS_PREVIEW_10: Question[] = geneticsRows.map((row) => toChoice('genetics-preview', 'medgen', row));
