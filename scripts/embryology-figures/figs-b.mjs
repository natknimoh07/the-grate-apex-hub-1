// Embryology pictures 11–20: heart tubes, amniotic fluid, the testis, ovulation, infertility,
// contraception and IVF.
import { text, rect, circle, ellipse, line, path, arrow, box, title, chain, bullets, C, INK, MUTED, LINE } from './kit.mjs';
export const figs = [];
const fig = (f) => figs.push(f);
const panel = (x, y, w, h) => rect(x, y, w, h, { fill: '#f9fafb', stroke: '#e5e7eb' });
const head = (x, y, str, tone) => text(x, y, str, { size: 18, anchor: 'middle', b: true, fill: C[tone][0] });
const foot = (y, str) => text(500, y, str, { size: 14, anchor: 'middle', italic: true, fill: MUTED });
const tube = (d, tone, w = 14) => path(d, { stroke: C[tone][0], sw: w }) + path(d, { stroke: C[tone][1], sw: w - 6 });

fig({
  id: 'first-heart-tubes', lesson: 'embryology-5', section: 'The first heart tubes', w: 1000, h: 540,
  caption: 'Week 3 to week 4: paired heart tubes fuse into one tube, which starts to beat.',
  note: 'Shows: three steps from left to right. A horseshoe of splanchnic mesoderm in front of the prechordal plate hollows out into a pair of heart tubes; the folding embryo brings the two tubes together beneath the gut; they fuse into one tube that begins to beat early in week 4. Look for: two tubes becoming one; the villous capillaries of the placenta linking to the embryo at the same time, so that the first beats can already send blood to the placenta and back.',
  body: (w) =>
    title(w, 'The first heart tubes') +
    panel(25, 65, 300, 360) + panel(350, 65, 300, 360) + panel(675, 65, 300, 360) +
    head(175, 98, '1 Week 3: two tubes', 'red') + head(500, 98, '2 Folding brings them in', 'red') + head(825, 98, '3 One tube beats', 'red') +
    ellipse(175, 250, 95, 120, { fill: '#f3f4f6', stroke: LINE }) +
    tube('M 135 320 C 125 220 140 170 165 160', 'red') + tube('M 215 320 C 225 220 210 170 185 160', 'red') +
    circle(175, 190, 14, { fill: C.blue[1], stroke: C.blue[0] }) + text(175, 215, 'prechordal\nplate', { size: 12, anchor: 'middle', fill: MUTED }) +
    text(175, 395, 'splanchnic mesoderm', { size: 14, anchor: 'middle' }) +
    ellipse(500, 250, 105, 120, { fill: '#f3f4f6', stroke: LINE }) +
    tube('M 468 325 C 465 260 480 210 494 170', 'red', 16) + tube('M 532 325 C 535 260 520 210 506 170', 'red', 16) +
    arrow(425, 255, 462, 255, { stroke: C.blue[0] }) + arrow(575, 255, 538, 255, { stroke: C.blue[0] }) +
    text(500, 395, 'the tubes meet and fuse', { size: 14, anchor: 'middle' }) +
    ellipse(825, 250, 105, 120, { fill: '#f3f4f6', stroke: LINE }) +
    tube('M 825 335 C 825 280 825 210 825 160', 'red', 34) +
    path('M 870 215 q 16 30 0 62', { stroke: C.red[0], sw: 3 }) + path('M 888 200 q 26 46 0 92', { stroke: C.red[0], sw: 3 }) +
    text(825, 395, 'first beats: early week 4', { size: 14, anchor: 'middle' }) +
    arrow(328, 250, 348, 250) + arrow(653, 250, 673, 250) +
    box(120, 445, 760, 46, 'At the same moment the placental villi have capillaries that join the embryo’s vessels', { tone: 'amber' }) +
    foot(520, 'From here on the embryo no longer relies on diffusion alone.'),
});

fig({
  id: 'amniotic-volume', lesson: 'embryology-7', section: 'Amniotic fluid', w: 1000, h: 600,
  caption: 'How the volume of amniotic fluid rises and falls, where it comes from and where it goes.',
  note: 'Shows: the lecture’s volumes as bars, with the sources of the fluid on the left and its removal on the right. It rises from about 30 ml at 10 weeks to about 450 ml at 20 weeks and 800 ml to 1 litre at 37 weeks, then falls to about 700 ml at term, and the whole volume is replaced every 3 hours. Look for: the two things that balance the volume, fetal urine going in (500 ml a day) and fetal swallowing taking it out (about 400 ml).',
  body: (w) => {
    let o = title(w, 'Amniotic fluid: volume, sources and removal');
    const bars = [['10 weeks', '30 ml', 8], ['20 weeks', '450 ml', 90], ['37 weeks', '800 ml–1 L', 180], ['term', 'about 700 ml', 140]];
    bars.forEach(([when, ml, hgt], i) => {
      const x = 215 + i * 160;
      o += rect(x, 270 - hgt, 90, hgt, { fill: C.blue[1], stroke: C.blue[0], r: 4 }) + text(x + 45, 270 - hgt - 10, ml, { size: 15, anchor: 'middle', b: true }) + text(x + 45, 292, when, { size: 14, anchor: 'middle' });
    });
    o += line(190, 271, 830, 271, { stroke: INK });
    o += panel(30, 320, 450, 220) + panel(520, 320, 450, 220) + head(255, 350, 'Sources', 'green') + head(745, 350, 'Removal', 'red');
    o += bullets(55, 385, ['amniotic cells', 'maternal blood, across the amniochorionic membrane', 'the intervillous space, through the chorionic plate', 'fetal urine (500 ml a day)', 'secretions of the lungs and placenta'], { size: 15 });
    o += bullets(545, 385, ['swallowed by the fetus (about 400 ml)\nand absorbed by its gut', 'the excess goes back to the mother\nthrough the placenta'], { size: 15, gap: 14 });
    o += foot(572, 'The whole volume is replaced every 3 hours.');
    return o;
  },
});

fig({
  id: 'fluid-disorders', lesson: 'embryology-7', section: 'Disorders of amniotic fluid', w: 1000, h: 590,
  caption: 'Too little fluid (oligohydramnios), too much (polyhydramnios) and amniotic bands.',
  note: 'Shows: the sac three ways. Too little fluid late in pregnancy (under 400 ml) comes from kidneys that make no urine, placental insufficiency or early rupture of the membranes, and lets the uterus squeeze the fetus. Too much (over 2000 ml) is often of no known cause, or follows maternal diabetes, brain and spinal defects, a blocked gut or twins, and can bring premature labour. Look for: the direction of each cause, urine not made gives too little, fluid not swallowed gives too much.',
  body: (w) => {
    let o = title(w, 'Disorders of amniotic fluid');
    const col = [[25, 'Oligohydramnios', 'under 400 ml', 'amber', 75], [350, 'Polyhydramnios', 'over 2000 ml', 'blue', 115], [675, 'Amniotic bands', 'the amnion tears', 'red', 95]];
    for (const [x, t, sub, tone, r] of col) {
      o += panel(x, 62, 300, 500) + head(x + 150, 94, t, tone) + text(x + 150, 116, sub, { size: 14, anchor: 'middle', fill: MUTED });
      o += circle(x + 150, 245, r, { fill: C.blue[1], stroke: C[tone][0], sw: 3 }) + circle(x + 150, 225, 26, { fill: C.pink[1], stroke: C.pink[0] }) + ellipse(x + 160, 275, 34, 40, { fill: C.pink[1], stroke: C.pink[0] });
    }
    o += line(795, 190, 855, 290, { stroke: C.red[0], sw: 4 }) + line(780, 275, 870, 258, { stroke: C.red[0], sw: 4 });
    o += text(45, 385, 'Causes', { size: 15, b: true }) + bullets(50, 410, ['no kidneys, blocked or cystic\nkidneys, small kidneys', 'placental insufficiency', 'early rupture of the membranes'], { size: 14, gap: 5 });
    o += text(45, 505, 'Harm', { size: 15, b: true }) + text(45, 528, 'small lungs, face and limb defects\n(club foot), cord compression', { size: 14 });
    o += text(370, 385, 'Causes', { size: 15, b: true }) + bullets(375, 410, ['unknown (35%), maternal diabetes', 'meroencephaly, spina bifida', 'oesophageal or duodenal atresia', 'twins'], { size: 14, gap: 5 });
    o += text(370, 525, 'Harm: premature labour', { size: 14, b: true });
    o += text(695, 385, 'What the bands do', { size: 15, b: true }) + bullets(700, 410, ['wrap parts of the fetus', 'from a ring round a finger to\nmajor scalp, face and organ\ndefects', 'can be seen before birth;\nthe cause is unknown'], { size: 14, gap: 7 });
    return o;
  },
});

fig({
  id: 'blood-testis-barrier', lesson: 'embryology-8', section: 'The blood–testis barrier', w: 1000, h: 590,
  caption: 'Tight junctions between Sertoli cells split the seminiferous epithelium into two compartments.',
  note: 'Shows: a slice of seminiferous tubule wall. Two tall Sertoli cells stretch from the basement membrane to the lumen and are sealed to each other near their bases by tight junctions (the red bars). Below the seal is the basal compartment with spermatogonia and early primary spermatocytes, fed from the blood; above it is the adluminal compartment, where meiosis and spermiogenesis happen. Look for: the germ cells changing from 2n below the seal to haploid above it, which is why they must be hidden from the immune system.',
  body: (w) => {
    let o = title(w, 'The blood–testis barrier');
    o += rect(180, 500, 560, 16, { fill: C.grey[0], r: 3 }) + text(460, 540, 'basement membrane (blood supply below)', { size: 14, anchor: 'middle' });
    for (const x of [190, 610]) o += rect(x, 90, 120, 406, { fill: C.amber[1], stroke: C.amber[0], r: 30 }) + ellipse(x + 60, 455, 28, 22, { fill: '#fde68a', stroke: C.amber[0] }) + text(x + 60, 130, 'Sertoli\ncell', { size: 15, anchor: 'middle', b: true });
    o += line(310, 405, 610, 405, { stroke: C.red[0], sw: 8 }) + text(460, 395, 'tight junctions', { size: 15, anchor: 'middle', b: true, fill: C.red[0] });
    const cell = (x, y, r, t) => circle(x, y, r, { fill: C.blue[1], stroke: C.blue[0] }) + text(x, y + 5, t, { size: 12, anchor: 'middle' });
    o += cell(365, 460, 34, 'gonium') + cell(455, 460, 34, 'gonium') + cell(550, 455, 38, 'cyte I');
    o += cell(385, 320, 36, 'cyte I') + cell(505, 270, 28, 'cyte II') + cell(400, 205, 22, 'tid') + cell(520, 180, 22, 'tid') + cell(460, 130, 15, '');
    o += path('M 460 130 q 20 -20 6 -48', { stroke: C.blue[0], sw: 2.5 }) + text(460, 70, 'lumen', { size: 14, anchor: 'middle', fill: MUTED });
    o += line(750, 405, 770, 405, { stroke: C.red[0] }) + text(780, 250, 'Adluminal\ncompartment', { size: 17, b: true, fill: C.purple[0] }) + text(780, 300, 'meiosis and\nspermiogenesis in a\ncontrolled fluid', { size: 14 });
    o += text(780, 455, 'Basal compartment', { size: 17, b: true, fill: C.green[0] }) + text(780, 478, 'access to blood\nnutrients', { size: 14 });
    o += text(30, 250, 'The haploid cells\ncarry proteins the\nimmune system has\nnever met: the seal\nstops an immune\nattack on them.', { size: 14 });
    return o;
  },
});

fig({
  id: 'spermatogenic-lineage', lesson: 'embryology-8', section: 'The spermatogenic lineage and meiosis', w: 1000, h: 600,
  caption: 'From spermatogonium to four spermatids: the chromosome number and DNA at each step.',
  note: 'Shows: the family tree of one primary spermatocyte. A spermatogonium (46 chromosomes, 2N) divides by mitosis; the type B daughter becomes a primary spermatocyte (46, 4N). Meiosis I gives two secondary spermatocytes (23, 2N) and meiosis II gives four spermatids (23, 1N), which only change shape. Look for: the number of chromosomes halving at meiosis I, the DNA halving again at meiosis II, and half the spermatids carrying X and half Y.',
  body: (w) => {
    let o = title(w, 'The spermatogenic lineage');
    const node = (x, y, wd, t, tone) => box(x - wd / 2, y, wd, 62, t, { tone, size: 14 });
    o += node(500, 60, 260, 'Spermatogonium\n46 chromosomes, 2N', 'green');
    o += node(500, 175, 260, 'Primary spermatocyte\n46 chromosomes, 4N', 'blue') + arrow(500, 124, 500, 172) + text(515, 153, 'mitosis (type B)', { size: 14, fill: MUTED });
    for (const x of [300, 700]) o += node(x, 305, 240, 'Secondary spermatocyte\n23 chromosomes, 2N', 'purple') + arrow(500, 239, x, 302);
    o += text(500, 275, 'meiosis I', { size: 15, anchor: 'middle', b: true });
    [160, 385, 615, 840].forEach((x, i) => {
      o += node(x, 435, 200, `Spermatid (${i % 2 ? 'Y' : 'X'})\n23 chromosomes, 1N`, 'amber') + arrow(i < 2 ? 300 : 700, 369, x, 432);
    });
    o += text(500, 405, 'meiosis II', { size: 15, anchor: 'middle', b: true });
    o += box(140, 530, 720, 46, 'No more division: spermatids change shape into sperm. Daughter cells stay joined by cytoplasmic bridges.', { tone: 'grey', size: 14 });
    return o;
  },
});

fig({
  id: 'ovulation-released', lesson: 'embryology-9', section: 'Ovulation and what is released', w: 1000, h: 560,
  caption: 'The LH surge, the end of meiosis I and what leaves the ovary.',
  note: 'Shows: three steps. A rising oestradiol level from the dominant follicle switches to positive feedback and causes a surge of LH; the primary oocyte then finishes meiosis I, giving a large secondary oocyte and a tiny first polar body; about 36 hours after the surge the follicle wall gives way and the secondary oocyte leaves, stopped at metaphase of meiosis II, with the cells around it. Look for: the unequal division, and that what is released is not yet a finished ovum.',
  body: (w) => {
    let o = title(w, 'Ovulation: what is released');
    o += panel(25, 65, 300, 400) + panel(350, 65, 300, 400) + panel(675, 65, 300, 400);
    o += head(175, 98, '1 LH surge', 'purple') + head(500, 98, '2 Meiosis I ends', 'blue') + head(825, 98, '3 Ovulation', 'pink');
    o += path('M 60 350 C 130 345 150 330 170 170 C 190 330 220 345 295 350', { stroke: C.purple[0], sw: 4 }) + line(55, 360, 300, 360, { stroke: INK }) + text(170, 150, 'LH', { size: 16, anchor: 'middle', b: true }) + text(175, 395, 'oestradiol turns from brake\nto trigger (positive feedback)', { size: 14, anchor: 'middle' });
    o += circle(490, 245, 80, { fill: C.blue[1], stroke: C.blue[0], sw: 3 }) + circle(590, 180, 20, { fill: C.grey[1], stroke: C.grey[0], sw: 2.5 });
    o += text(490, 250, 'secondary\noocyte', { size: 15, anchor: 'middle', b: true }) + text(590, 130, 'first polar\nbody', { size: 12, anchor: 'middle' });
    o += text(500, 395, 'the oocyte keeps nearly\nall the cytoplasm', { size: 14, anchor: 'middle' });
    o += path('M 700 330 C 690 180 780 140 830 175', { stroke: C.amber[0], sw: 6 }) + path('M 880 205 C 935 260 900 345 830 355', { stroke: C.amber[0], sw: 6 });
    o += circle(890, 165, 46, { fill: '#fff7ed', stroke: C.amber[0], dash: '5 4' }) + circle(890, 165, 24, { fill: C.blue[1], stroke: C.blue[0], sw: 2.5 }) + arrow(800, 250, 855, 195, { stroke: C.pink[0] });
    o += text(780, 270, 'ruptured\nfollicle', { size: 13, anchor: 'middle', fill: MUTED }) + text(825, 395, 'stopped at metaphase of\nmeiosis II, with cells around it', { size: 14, anchor: 'middle' });
    o += arrow(328, 250, 348, 250) + arrow(653, 250, 673, 250);
    o += box(180, 485, 640, 46, 'About 14 days before the next period (day 14 of a 28-day cycle)', { tone: 'amber' });
    return o;
  },
});

fig({
  id: 'fluid-functions', lesson: 'embryology-10', section: 'Amniotic fluid', w: 1000, h: 560,
  caption: 'What amniotic fluid does for the fetus, and what goes wrong with too little or too much.',
  note: 'Shows: the fetus floating in the sac with the jobs of the fluid around it: it cushions blows, lets the fetus move so muscles and bones develop, stops the amnion sticking, keeps the temperature even, allows even growth and helps to open the cervix in labour. Below, the fluid circulates as urine out and swallowing in. Look for: oligohydramnios going with lung hypoplasia and limb deformities, polyhydramnios with a fetus that cannot swallow.',
  body: (w) => {
    let o = title(w, 'What amniotic fluid does');
    o += ellipse(500, 260, 165, 150, { fill: C.blue[1], stroke: C.blue[0], sw: 3 }) + circle(480, 205, 44, { fill: C.pink[1], stroke: C.pink[0], sw: 2.5 }) + ellipse(520, 300, 58, 72, { fill: C.pink[1], stroke: C.pink[0], sw: 2.5 }) + path('M 560 315 C 610 320 625 370 590 392', { stroke: C.purple[0], sw: 5 });
    const jobs = [[30, 70, 'cushions blows to\nthe mother'], [30, 175, 'free movement: muscles\nand bones develop'], [30, 280, 'stops the amnion\nsticking to the fetus'], [720, 70, 'keeps an even\ntemperature'], [720, 175, 'symmetrical growth'], [720, 280, 'helps to dilate the\ncervix in labour']];
    for (const [x, y, t] of jobs) o += box(x, y, 250, 70, t, { tone: 'teal' }) + line(x < 500 ? x + 250 : x, y + 35, x < 500 ? 345 : 655, 260, { stroke: '#d1d5db' });
    o += chain(120, 440, ['fetus swallows\n(about 400 ml a day)', 'absorbed in\nthe fetal gut', 'passed back\nas urine'], { w: 220, h: 62, gap: 50, tone: 'blue' });
    o += text(30, 540, 'Too little (under 400 ml): small lungs, limb deformities.', { size: 15, b: true, fill: C.amber[0] }) + text(970, 540, 'Too much (over 2000 ml): a swallowing defect, e.g. oesophageal atresia.', { size: 15, b: true, anchor: 'end', fill: C.red[0] });
    return o;
  },
});

fig({
  id: 'infertility-causes', lesson: 'embryology-11', section: 'Causes of infertility', w: 1000, h: 560,
  caption: 'What must happen for conception, and the female and male faults that can stop it.',
  note: 'Shows: the chain needed for conception across the top (a normal sperm and oocyte, an open uterine tube, the right time, implantation) and the lecture’s causes of infertility below, female on the left and male on the right. Infertility means no conception after a year of regular unprotected intercourse; about one couple in seven has difficulty, and both sexes are about equally often responsible. Look for: which link of the chain each cause breaks.',
  body: (w) => {
    let o = title(w, 'Causes of infertility');
    o += chain(25, 65, ['normal sperm\nand oocyte', 'open uterine\ntube', 'at the right\ntime', 'embryo\nimplants'], { w: 205, h: 62, gap: 43, tone: 'green' });
    o += panel(25, 165, 465, 300) + panel(510, 165, 465, 300) + head(257, 198, 'Female', 'pink') + head(742, 198, 'Male', 'blue');
    const f = [['anovulation', 'no egg is released'], ['blocked uterine tubes', 'sperm and egg cannot meet'], ['uterine factors', 'the embryo cannot implant'], ['cervical factors', 'sperm cannot get through']];
    const m = [['low or abnormal sperm', 'too few or unable to reach or enter'], ['blocked ducts', 'no sperm in the semen'], ['problems with intercourse', 'erectile dysfunction, premature\nejaculation, hypospadias']];
    f.forEach(([a, b], i) => (o += box(45, 218 + i * 60, 425, 50, `${a}\n${b}`, { tone: 'pink', size: 14 })));
    m.forEach(([a, b], i) => (o += box(530, 218 + i * 80, 425, 68, `${a}\n${b}`, { tone: 'blue', size: 14 })));
    o += box(150, 488, 700, 46, 'Infertility: no conception after a year of regular unprotected intercourse', { tone: 'amber' });
    return o;
  },
});

fig({
  id: 'contraception-sites', lesson: 'embryology-11', section: 'Contraception', w: 1000, h: 560,
  caption: 'Where each method of contraception stops the path from ovary and testis to implantation.',
  note: 'Shows: the path to pregnancy as a chain and the lecture’s methods under the link each one breaks. The combined pill suppresses FSH and LH by negative feedback so no follicle matures; its progestogen also thickens cervical mucus and thins the endometrium. A condom keeps sperm out and protects against infection; a copper IUD is hostile to sperm and prevents implantation; vasectomy and tubal ligation are meant to be permanent. Look for: which method acts where.',
  body: (w) => {
    let o = title(w, 'Where contraception acts');
    o += chain(25, 75, ['ovulation', 'sperm reach\nthe vagina', 'sperm pass\nthe cervix', 'sperm meet egg\nin the tube', 'implantation'], { w: 160, h: 66, gap: 37, tone: 'purple' });
    const at = (i) => 25 + i * 197 + 80;
    const use = (i, y, t, tone, h = 108) => arrow(at(i), 250, at(i), 150, { stroke: C[tone][0] }) + box(at(i) - 92, y, 184, h, t, { tone, size: 14 });
    o += use(0, 255, 'Combined pill\nstops FSH and LH:\nno ovulation;\nthins the lining', 'blue');
    o += use(1, 255, 'Condom\nbarrier; also\nprotects against\ninfection', 'green');
    o += use(2, 255, 'Progestogen\nthickens the\ncervical mucus', 'blue');
    o += use(3, 255, 'Sterilisation\nvasectomy or\ntubal ligation:\npermanent', 'red');
    o += use(4, 255, 'Copper IUD\nhostile to sperm,\nstops implantation', 'amber');
    o += box(160, 420, 680, 56, 'Contraception stops either the meeting of sperm and egg or implantation.', { tone: 'grey', size: 14 });
    return o;
  },
});

fig({
  id: 'ivf-and-cloning', lesson: 'embryology-11', section: 'In vitro fertilization and cloning', w: 1000, h: 600,
  caption: 'The steps and risks of IVF, and cloning by nuclear transfer.',
  note: 'Shows: the four steps of in vitro fertilization across the top (stimulate the ovaries, collect the oocytes through the vagina under ultrasound, fertilize in the laboratory and culture for 2 to 5 days, transfer one or two embryos) with its risks, and below it cloning by nuclear transfer, where the nucleus of an adult body cell is put into an egg whose own nucleus has been removed. Look for: the difference, IVF joins two gametes while cloning uses no sperm at all.',
  body: (w) => {
    let o = title(w, 'IVF and cloning');
    o += head(120, 74, 'IVF', 'blue');
    o += chain(25, 90, ['1 stimulate the\novaries with\ngonadotropins', '2 collect oocytes\nthrough the\nvagina', '3 fertilize (or\nICSI), culture\n2–5 days', '4 transfer 1–2\nembryos; give\nprogesterone'], { w: 205, h: 88, gap: 43, tone: 'blue', size: 14 });
    o += box(120, 200, 760, 52, 'Risks: multiple pregnancy, ovarian hyperstimulation, ectopic pregnancy, cost and ethical questions', { tone: 'red', size: 14 });
    o += line(30, 285, 970, 285, { stroke: '#e5e7eb' }) + head(200, 320, 'Cloning (nuclear transfer)', 'purple');
    o += circle(130, 420, 52, { fill: C.green[1], stroke: C.green[0], sw: 2.5 }) + circle(130, 420, 19, { fill: C.green[0] }) + text(130, 500, 'adult body cell:\ntake its nucleus', { size: 14, anchor: 'middle' });
    o += circle(370, 420, 66, { fill: C.pink[1], stroke: C.pink[0], sw: 2.5 }) + circle(370, 420, 19, { stroke: C.pink[0], dash: '4 4' }) + text(370, 510, 'egg with its own\nnucleus removed', { size: 14, anchor: 'middle' });
    o += arrow(186, 420, 298, 420) + arrow(442, 420, 540, 420);
    o += circle(610, 420, 66, { fill: C.pink[1], stroke: C.pink[0], sw: 2.5 }) + circle(610, 420, 19, { fill: C.green[0] }) + text(610, 510, 'egg with the\nadult nucleus', { size: 14, anchor: 'middle' });
    o += arrow(682, 420, 780, 420) + circle(860, 420, 66, { fill: C.purple[1], stroke: C.purple[0], sw: 2.5 });
    for (const [dx, dy] of [[-22, -18], [22, -18], [-22, 24], [22, 24]]) o += circle(860 + dx, 420 + dy, 20, { fill: C.green[1], stroke: C.green[0] });
    o += text(860, 510, 'divides: a genetic\ncopy of the adult', { size: 14, anchor: 'middle' });
    return o;
  },
});
