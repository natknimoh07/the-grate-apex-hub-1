// Biochemistry → Practicals, lesson 1 (HB2): finding the concentration of a solution with a spectrophotometer,
// and the glucose oxidase experiment (the standard graph). Written from the practical deck "Using a standard
// graph to determine glucose concentration" in the owner's Telegram downloads (2026-12-26). Turned into
// lessons by compact.ts. The numbers worked out here (mmol/L of the standards, the dilution factor of X1) follow
// from the deck's values; the molar mass of glucose (180.16 g/mol) is the textbook figure.
import type { CLesson } from '@/data/topics/compact';

export const lessons1: CLesson[] = [
  {
    title: 'Spectrophotometry and the Glucose Standard Graph',
    description: 'Beer–Lambert law, four ways of finding an unknown concentration, preparing glucose standards by dilution, the glucose oxidase (GOD–POD) reaction, and drawing and using the calibration graph.',
    minutes: 20,
    objectives: [
      'State the Beer–Lambert law and what each term means',
      'Compare the four ways of finding an unknown concentration',
      'Prepare standards by dilution (CiVi = CfVf) and convert g/L to mmol/L',
      'Explain the GOD–POD reaction and run the glucose procedure',
      'Plot the calibration graph and use it to find the concentration of an unknown',
    ],
    highYield: [
      'Absorbance = ε × c × l: absorbance rises in a straight line with concentration (while Beer’s law holds).',
      'Four methods: direct from ε, calibration graph, calibration factor, or one standard (C1 : A1 = C2 : A2).',
      'Dilution: CiVi = CfVf; dilution factor d = Vf/Vi = Ci/Cf.',
      'GOD makes H2O2 from glucose; POD uses it to make a red quinonimine that is read at 520 nm.',
      'Plot absorbance (vertical) against concentration (horizontal); concentration of X1 = its absorbance read off the line, then multiplied by its own dilution factor.',
    ],
    confusions: [
      { confusion: 'The graph is drawn with concentration on the vertical axis.', clarification: 'Absorbance goes on the vertical axis and concentration on the horizontal axis; the gradient is then absorbance per unit concentration.' },
      { confusion: 'The reading from the graph is the concentration of the original sample.', clarification: 'It is the concentration in the tube you measured. If the sample was diluted first, multiply by the dilution factor.' },
    ],
    recall: [
      'Describe how you would find the glucose concentration of an unknown sample X1 with a standard graph.',
      [
        'Prepare standards of known concentration by diluting the stock solution (dilution factors 20, 10, 5 and 2.5).',
        'Add glucose oxidase reagent to each standard and to X1, incubate for 10 minutes and read the absorbance at 520 nm against the blank.',
        'Plot absorbance (vertical) against concentration in mmol/L (horizontal) and draw the best-fit straight line.',
        'Read the concentration of X1 from its absorbance, then multiply by the dilution factor if X1 was diluted.',
      ],
    ],
    sections: [
      {
        title: 'The Beer–Lambert law',
        kind: 'definitions',
        facts: [
          'A spectrophotometer measures how much light a coloured solution absorbs (its absorbance).',
          'Beer–Lambert law: Absorbance = ε × c × l, where ε is the coefficient of absorptivity, c the concentration and l the path length of the cuvette.',
          'If ε is known and the absorbance is measured, the concentration can be calculated directly.',
          'The law holds only over the range of concentrations where absorbance is proportional to concentration.',
        ],
        teach: [
          'When light passes through a coloured solution, the dissolved molecules take some of it up. ==A spectrophotometer compares the light that goes in with the light that comes out, and reports the difference as the **absorbance**.== A solution that is twice as concentrated has twice as many molecules in the beam, so it absorbs twice as much, and a cuvette that is twice as wide gives twice as many molecules for the light to meet. These two ideas together are the Beer–Lambert law: absorbance equals the absorptivity of the compound multiplied by its concentration and by the path length.',
          'The constant ε (the **molar absorptivity**) is a property of the compound at one wavelength, so each assay is read at the wavelength where its coloured product absorbs best. With a standard 1 cm cuvette the path length is 1 and drops out of the sum, which is why the law is often written A = εc. The straight-line relationship breaks down at high concentrations, so the standards and the unknown must all fall in the range where the law is valid.',
        ],
        terms: [
          ['Absorbance', 'How much of the light entering a solution is taken up; it has no units.'],
          ['Molar absorptivity (ε)', 'The absorbance of a 1 mol/L solution in a 1 cm path, at one wavelength.'],
          ['Path length', 'The distance the light travels through the solution, normally the 1 cm width of the cuvette.'],
        ],
        questions: [
          ['In the Beer–Lambert law, absorbance is directly proportional to', 'The concentration of the coloured compound and the path length', ['The wavelength used and the temperature of the room', 'The volume of solution that has been placed in the cuvette tube', 'The speed of the light as it passes through the solution tube'], 'A = εcl.'],
          ['What does the constant ε in A = εcl describe?', 'How strongly the compound absorbs light at one wavelength', ['How quickly the coloured product forms in the tube', 'How many millilitres are needed to fill the cuvette', 'How much light the empty cuvette itself reflects'], 'It is a property of the compound at that wavelength.'],
          ['With a 1 cm cuvette, the Beer–Lambert law can be simplified to A = εc because', 'The path length of 1 cm no longer changes the product', ['The absorbance is always read at the same wavelength', 'The molar absorptivity becomes exactly equal to 1', 'The concentration is always lower than 1 mol/L'], 'Multiplying by 1 changes nothing.'],
          { tf: 'Absorbance is measured in mmol/L.', a: false, e: 'Absorbance is a ratio of light intensities and has no units; concentration is in mmol/L.' },
        ],
      },
      {
        title: 'Four ways to find an unknown concentration',
        kind: 'comparison',
        facts: [
          'Directly from Beer’s equation, if ε is known.',
          'From a calibration curve: absorbance of a set of standards plotted against concentration; the unknown is read off the line.',
          'With a calibration factor: concentration ÷ absorbance for each standard, averaged; unknown concentration = its absorbance × factor.',
          'With one standard read at the same time as the unknown: C1 : A1 = C2 : A2.',
        ],
        teach: [
          'There is more than one way to turn an absorbance into a concentration, and the choice depends on what you know. If the absorptivity of the compound is known, the Beer–Lambert equation gives the answer directly. ==When it is not known, a **calibration curve** is the most reliable approach: you measure a series of standards of known concentration, plot absorbance against concentration, and read the unknown from the line.== A straight line through the points also proves that Beer’s law is valid over that range.',
          'Two shortcuts come from the same idea. For the **calibration factor**, divide the concentration of each standard by its absorbance, average the results, and multiply the unknown’s absorbance by that factor. For a **single standard**, read the standard and the unknown together and use the proportion C1 : A1 = C2 : A2, so C2 = A2 × C1 ÷ A1. The single-standard method is quick, but it relies on one point and assumes the line passes through zero, so a graph with several standards is more convincing.',
        ],
        terms: [
          ['Calibration curve', 'A graph of absorbance against concentration for standards, used to read an unknown.'],
          ['Calibration factor', 'The mean of concentration ÷ absorbance for the standards; multiplied by an absorbance it gives a concentration.'],
          ['Standard', 'A solution of exactly known concentration that is measured alongside the unknown.'],
        ],
        questions: [
          ['Which method needs the standards and the unknown to be read at the same time?', 'The single-standard proportion C1 : A1 = C2 : A2', ['The direct calculation from the absorptivity coefficient', 'The calibration factor averaged from many standards', 'The calibration curve drawn on graph paper afterwards'], 'One standard and the unknown are measured together.'],
          ['The calibration factor is found by', 'Dividing the concentration by the absorbance for each standard and averaging', ['Multiplying the concentration by the absorbance of each standard', 'Subtracting the blank absorbance from the absorbance of the unknown', 'Reading the gradient of a graph of volume against time'], 'Unknown concentration = absorbance × factor.'],
          ['A standard absorbs 0.40 at 10 mmol/L. An unknown absorbs 0.20 under the same conditions. Its concentration is', '5 mmol/L', ['2 mmol/L', '8 mmol/L', '20 mmol/L'], 'C2 = A2 × C1 ÷ A1 = 0.20 × 10 ÷ 0.40 = 5.'],
          ['What is the main advantage of a calibration curve over a single standard?', 'Several points show whether absorbance is proportional to concentration', ['It removes the need to read a blank tube before the standards', 'It avoids having to use a spectrophotometer to measure the colour', 'It gives the molar absorptivity of the compound without any standards'], 'A straight line confirms Beer’s law holds.'],
        ],
      },
      {
        title: 'Making the standards by dilution',
        kind: 'mechanism',
        facts: [
          'Glucose stock solution (GSS) is 10.0 g/L; the diluent is 0.1% benzoic acid.',
          'Four standards are made with dilution factors 20, 10, 5 and 2.5 to a final volume of 5 mL.',
          'Dilution: CiVi = CfVf; d = Vf/Vi = Ci/Cf; Vi = Vf/d; Cf = Ci/d.',
          'Volume of GSS needed = 5 mL ÷ d: 0.25, 0.5, 1.0 and 2.0 mL, made up with 4.75, 4.5, 4.0 and 3.0 mL of diluent.',
          'Each standard is converted to mmol/L before the graph is plotted.',
        ],
        teach: [
          'Standards are made by diluting a stock solution, and the arithmetic is one equation: the amount of glucose is the same before and after diluting, so initial concentration × initial volume = final concentration × final volume (CiVi = CfVf). ==The **dilution factor** d is the final volume divided by the initial volume, and it is also the initial concentration divided by the final concentration.== To make 5 mL of a 20-fold dilution you need 5 ÷ 20 = 0.25 mL of stock and 4.75 mL of diluent.',
          'Working through the four standards gives a series of concentrations. The stock is 10.0 g/L, so the standards contain 0.5, 1.0, 2.0 and 4.0 g/L. Glucose has a molar mass of 180.16 g/mol, so each g/L is divided by 180.16 and multiplied by 1000 to give mmol/L: about 2.78, 5.55, 11.10 and 22.20 mmol/L. These are the values to plot, because clinical glucose results are reported in mmol/L.',
        ],
        terms: [
          ['Dilution factor (d)', 'Final volume ÷ initial volume, or initial concentration ÷ final concentration.'],
          ['Stock solution', 'The concentrated solution from which the standards are made.'],
          ['Diluent', 'The liquid added to dilute the stock; here 0.1% benzoic acid.'],
        ],
        questions: [
          ['How much glucose stock is needed to make 5 mL of the standard with a dilution factor of 10?', '0.5 mL', ['0.25 mL', '1.0 mL', '2.0 mL'], '5 mL ÷ 10 = 0.5 mL, made up with 4.5 mL of diluent.'],
          ['The 20-fold standard made from a 10.0 g/L stock contains', '0.5 g/L of glucose', ['0.2 g/L of glucose', '2.0 g/L of glucose', '5.0 g/L of glucose'], '10.0 ÷ 20 = 0.5 g/L.'],
          ['Converting 4.0 g/L of glucose (180.16 g/mol) to mmol/L gives about', '22.2 mmol/L', ['4.0 mmol/L', '7.2 mmol/L', '44.4 mmol/L'], '4.0 × 1000 ÷ 180.16 ≈ 22.2.'],
          ['In the equation d = Vf/Vi, the dilution factor is', 'The final volume divided by the initial volume', ['The initial volume divided by the final volume', 'The volume of diluent divided by the stock concentration', 'The product of the final volume and concentration'], 'Also d = Ci/Cf.'],
          { tf: 'The amount of glucose in a sample changes when it is diluted.', a: false, e: 'Only the concentration changes; the amount is the same before and after (CiVi = CfVf).' },
        ],
      },
      {
        title: 'The glucose oxidase (GOD–POD) reaction',
        kind: 'pathway',
        facts: [
          'Glucose oxidase (GOD): glucose + O2 + H2O → gluconic acid + H2O2.',
          'Peroxidase (POD): H2O2 + 4-aminophenazone + phenol → quinonimine (red) + H2O.',
          'The red colour is proportional to the glucose present, so its absorbance measures glucose.',
          'The coloured product is read at a wavelength of 520 nm.',
        ],
        teach: [
          'Glucose itself is colourless, so the method uses two linked enzyme reactions to turn it into something that can be measured. ==Glucose oxidase (**GOD**) oxidises glucose, using oxygen and water, to gluconic acid and hydrogen peroxide.== The hydrogen peroxide is then the link to the second reaction: peroxidase (**POD**) uses it to couple 4-aminophenazone with phenol, which makes a red quinonimine dye.',
          'Because one molecule of hydrogen peroxide is made for each molecule of glucose, the amount of red dye is proportional to the glucose in the tube, so the absorbance rises in a straight line with concentration. The enzyme is specific for glucose, which makes this assay more reliable for blood glucose than older reducing-sugar tests that respond to other sugars as well.',
        ],
        terms: [
          ['Glucose oxidase (GOD)', 'The enzyme that oxidises glucose to gluconic acid and hydrogen peroxide.'],
          ['Peroxidase (POD)', 'The enzyme that uses hydrogen peroxide to turn colourless reagents into a red dye.'],
          ['Quinonimine', 'The red coloured product whose absorbance is read.'],
        ],
        questions: [
          ['Which products does glucose oxidase form from glucose?', 'Gluconic acid and hydrogen peroxide', ['Gluconolactone and lactic acid', 'Pyruvate and carbon dioxide', 'Sorbitol and hydrogen gas'], 'GOD uses O2 and H2O.'],
          ['What is the role of peroxidase in the glucose assay?', 'It uses hydrogen peroxide to form the red quinonimine dye', ['It breaks glucose down into gluconic acid directly', 'It removes oxygen from the incubation mixture', 'It stops the reaction after the ten minutes'], 'Coupled with 4-aminophenazone and phenol.'],
          ['The absorbance in the glucose assay is read at', '520 nm', ['280 nm', '340 nm', '620 nm'], 'The red product absorbs near 520 nm.'],
          ['Why does the colour intensity measure glucose?', 'Each glucose molecule yields one hydrogen peroxide and so one dye molecule', ['The enzymes are used up at the same rate in every one of the tubes', 'The cuvette absorbs more of the light when more of the sample is added', 'Glucose itself becomes a red compound when it is at a high concentration'], 'The product is proportional to the glucose.'],
        ],
      },
      {
        title: 'The procedure',
        kind: 'pathway',
        facts: [
          'Label four tubes for the standards and one tube X1 for the unknown; set up a blank.',
          'Pipette 20 µL of each standard, and 20 µL of X1, into its tube.',
          'Add 2 mL of glucose oxidase reagent to each tube.',
          'Incubate at room temperature for 10 minutes.',
          'Read the absorbance (optical density) at 520 nm, using the prepared blank.',
        ],
        teach: [
          'The procedure is the same for every tube so that the only difference between them is the amount of glucose. ==A fixed 20 µL of standard or sample is mixed with 2 mL of enzyme reagent, left for 10 minutes at room temperature so that the colour can develop fully, and then read at 520 nm.== The unknown X1 is treated exactly like the standards, which is what makes the graph a fair comparison.',
          'The **blank** contains the reagent but no glucose. Setting the spectrophotometer to zero with the blank removes the absorbance caused by the reagent and the tube, so that the readings represent the dye produced from glucose alone. Accurate pipetting of the small 20 µL volume matters because any error is multiplied when the result is read from the graph.',
        ],
        terms: [
          ['Blank', 'A tube with all reagents but no glucose, used to set the instrument to zero.'],
          ['Incubation', 'Leaving the mixture for a set time so that the enzyme reaction and colour development finish.'],
          ['Optical density (OD)', 'Another name for absorbance.'],
        ],
        questions: [
          ['What volume of each standard is pipetted into its tube?', '20 µL', ['2 mL', '200 µL', '5 mL'], 'Then 2 mL of glucose oxidase reagent is added.'],
          ['For how long are the tubes incubated at room temperature?', '10 minutes', ['2 minutes', '30 minutes', '3 hours'], 'Long enough for the colour to develop.'],
          ['The blank tube is used to', 'Set the spectrophotometer to zero before reading the tubes', ['Replace the highest of the glucose standards in the series', 'Provide the sample whose concentration is not yet known to the student', 'Stop the enzyme reaction exactly at the ten minute mark'], 'It removes the reagent’s own absorbance.'],
          ['Why is the unknown X1 treated exactly like the standards?', 'So that its absorbance can be compared fairly with the graph', ['So that it contains exactly the same glucose concentration as a standard', 'So that it always reads zero on the spectrophotometer scale', 'So that a calibration factor does not have to be worked out'], 'Same reagent, volume, time and wavelength.'],
        ],
      },
      {
        title: 'Plotting the graph and calculating',
        kind: 'mechanism',
        facts: [
          'Plot absorbance on the vertical axis against concentration (mmol/L) on the horizontal axis.',
          'Draw the best-fit straight line through the points and find its gradient and equation.',
          'Use the line to find the concentration of X1 from its absorbance.',
          'If X1 was made by adding 2 mL of glucose solution to 10 mL of diluent, its dilution factor is 12 ÷ 2 = 6, so the real concentration is six times the reading.',
        ],
        teach: [
          'On graph paper, put concentration on the horizontal axis (the thing you chose) and absorbance on the vertical axis (the thing you measured). ==Draw one best-fit straight line through the standards, with about as many points above it as below, rather than joining the dots.== The gradient of the line is the absorbance per mmol/L, and its equation is A = gradient × concentration + intercept, with the intercept near zero if the blank was set correctly.',
          'To find X1, locate its absorbance on the vertical axis, move across to the line and down to the concentration axis, or divide its absorbance by the gradient. That value is the concentration in the tube. If the sample was diluted first, as when 2 mL of a glucose solution was added to 10 mL of diluent, the total volume is 12 mL and the dilution factor is 6, so the glucose solution you were given was six times stronger than the reading. For illustration, an absorbance of 0.30 on a line with a gradient of 0.030 per mmol/L reads 10 mmol/L, which is 60 mmol/L in the original solution.',
        ],
        terms: [
          ['Best-fit line', 'The straight line that passes as close as possible to all the plotted points.'],
          ['Gradient', 'The slope of the line: the change in absorbance for each unit of concentration.'],
          ['Extrapolate', 'To read a value from a line or curve at a point you did not measure.'],
        ],
        questions: [
          ['In the calibration graph, the vertical axis shows', 'Absorbance', ['Concentration in mmol/L', 'Volume of reagent added', 'Time of incubation'], 'Concentration is on the horizontal axis.'],
          ['The gradient of the calibration line represents', 'The change in absorbance for each unit of concentration', ['The concentration of the solution when it reads zero absorbance', 'The volume of glucose that has been pipetted into the tube', 'The wavelength of the light that was used for the readings'], 'A rise in absorbance per mmol/L.'],
          ['A sample made by adding 2 mL of glucose solution to 10 mL of diluent has a dilution factor of', '6', ['5', '2', '12'], 'Total 12 mL ÷ 2 mL = 6.'],
          ['X1 reads 10 mmol/L from the graph and was diluted six-fold. The original solution contained', '60 mmol/L', ['1.7 mmol/L', '16 mmol/L', '600 mmol/L'], '10 × 6 = 60.'],
          ['The best-fit line should be drawn', 'So that the points lie as close to it as possible on both sides', ['By joining each point to the next point with a ruler in turn', 'So that it passes through the highest point on the graph only', 'Starting from the point that was plotted for the unknown sample'], 'It averages out small errors.'],
        ],
      },
    ],
  },
];
