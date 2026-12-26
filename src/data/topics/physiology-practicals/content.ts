// Physiology → Practicals (HB2): haematocrit (packed cell volume) from the practical deck of March 2026, and two
// PhysioEx frog-heart experiments (stimulating the vagus nerve; chemical modifiers of heart rate) from the
// lab reports of group HB 2 G1-8, all in the owner's Telegram downloads (2026-12-26). Turned into lessons by
// compact.ts. Reference ranges and the physiology around the frog-heart traces follow Guyton and Hall.
import type { CLesson } from '@/data/topics/compact';

export const lessons: CLesson[] = [
  // ───────────────────────── Lesson 1: haematocrit ─────────────────────────
  {
    title: 'Haematocrit (Packed Cell Volume) Practical',
    description: 'What the haematocrit is, how a capillary-tube sample is collected, spun and read, normal ranges, and what high and low values mean.',
    minutes: 15,
    objectives: [
      'Define haematocrit and say why it is measured',
      'Carry out the microhaematocrit method step by step',
      'Read the three layers after centrifugation and calculate the haematocrit',
      'Interpret low and high values (anaemia, polycythaemia)',
    ],
    highYield: [
      'Haematocrit (Hct, packed cell volume, PCV) is the percentage of the blood volume that is red cells.',
      'Normal about 42–52% in men and 37–47% in women.',
      'Heparinised capillary tube, sealed at one end, spun at 5000 rpm for 5 minutes with the sealed end outward.',
      'After spinning: red cells at the bottom, a thin buffy coat (white cells and platelets), plasma on top.',
      'Hct = (length of red cell column ÷ length of whole blood column) × 100. Low = anaemia; high = polycythaemia or dehydration.',
    ],
    confusions: [
      { confusion: 'Haematocrit is the number of red cells.', clarification: 'It is the fraction of blood volume taken by red cells, as a percentage, not a count.' },
      { confusion: 'The buffy coat is part of the haematocrit reading.', clarification: 'Only the red cell column is measured; the buffy coat (white cells and platelets) is under 1% and is left out.' },
    ],
    recall: [
      'Describe how to measure the haematocrit and what the result means.',
      [
        'Prick the cleaned finger and fill a heparinised capillary tube by capillary action; seal one end.',
        'Spin in a microcentrifuge at 5000 rpm for 5 minutes with the sealed end outward.',
        'Read the red cell column and the whole column on the haematocrit reader and divide, multiplying by 100.',
        'Compare with the normal range: low suggests anaemia and high suggests polycythaemia.',
      ],
    ],
    sections: [
      {
        title: 'Red cells and the haematocrit',
        kind: 'definitions',
        pages: [['guyton-hall-14e', [294]]],
        note: 'The textbook page ties the haematocrit to the amount of oxygen the blood can carry, and shows why it is a useful figure to follow after blood loss. It adds that the value is read together with the haemoglobin concentration, because after a bleed the two change at different times as fluid moves into the circulation.',
        facts: [
          'Red cells (erythrocytes) number about 4–5.5 million per µL and carry oxygen on haemoglobin.',
          'Haematocrit (Hct) is the percentage of whole blood made up of red cells; it is also called packed cell volume (PCV).',
          'Normal ranges are gender specific: about 42–52% in men and 37–47% in women (average about 45%).',
          'It is a quick screening test for anaemia and polycythaemia.',
        ],
        teach: [
          'Blood is made of cells suspended in plasma, and by volume nearly all of the cells are red cells. ==The **haematocrit** is the fraction of the blood volume that is red cells, stated as a percentage; a haematocrit of 45% means that 45 mL of every 100 mL of blood is red cells and 55 mL is plasma and everything else.== It is also called the **packed cell volume** (PCV), because the cells are packed together by centrifuging.',
          'Haematocrit matters because red cells carry the oxygen: each cell is a bag of haemoglobin, and the more cells there are in a volume of blood, the more oxygen it can carry. Women have a lower haematocrit than men because of menstrual loss and the lack of the androgen drive to red cell production. It is a quick and cheap screening test, but it measures a proportion and not a count, so dehydration, which reduces plasma, can raise it without any real increase in red cells.',
        ],
        terms: [
          ['Haematocrit (Hct)', 'The percentage of the volume of blood that is red cells.'],
          ['Packed cell volume (PCV)', 'Another name for the haematocrit.'],
          ['Erythrocyte', 'A red blood cell.'],
        ],
        questions: [
          ['The haematocrit is', 'The percentage of blood volume made up of red cells', ['The number of red cells in each microlitre of blood', 'The concentration of haemoglobin in grams per litre', 'The percentage of the white cells in blood'], 'Also called PCV.'],
          ['A haematocrit of 45% means that', '45 mL of every 100 mL of blood is red cells', ['45 million red cells are in a litre', '45% of red cells carry oxygen', '45% of the plasma is protein'], 'It is a volume fraction.'],
          ['Which range is normal for an adult man?', 'About 42–52%', ['About 20–30%', 'About 60–70%', 'About 5–10%'], 'Women have about 37–47%.'],
          ['Why can dehydration raise the haematocrit?', 'Plasma volume falls while the red cells stay the same', ['The bone marrow makes more red cells at once', 'White cells are changed into red cells', 'Haemoglobin is released from the cells'], 'The proportion rises.'],
        ],
      },
      {
        title: 'Collecting the sample',
        kind: 'pathway',
        facts: [
          'Palpate the finger, disinfect the site with an alcohol swab and let it dry.',
          'Prick the side of the finger with a sterile lancet and wipe away the first drop.',
          'Touch a heparinised capillary tube to the blood and hold it at about 45° so that it fills by capillary action, to about three quarters.',
          'Seal one end with Cristaseal clay.',
        ],
        teach: [
          'The aim is to get a clean sample of free-flowing blood that will not clot. ==The finger is palpated to choose a fleshy, well-perfused site, then disinfected and allowed to dry, so that the alcohol does not dilute the blood or sting.== After the finger is pricked with a sterile lancet the first drop is wiped away, because it is mixed with tissue fluid and disinfectant.',
          'The capillary tube is **heparinised**: heparin coats the inside so the blood does not clot while it is spun. Touching the tube to the drop and tilting it to about 45° lets the blood run in by capillary action without trapping air. When the tube is about three quarters full, the empty end is pushed into Cristaseal clay to make a plug. Used lancets go into the sharps box, and the finger is covered with a plaster.',
        ],
        terms: [
          ['Capillary action', 'The pull of liquid into a very narrow tube without any suction.'],
          ['Heparin', 'An anticoagulant coated inside the tube so that the blood does not clot.'],
          ['Cristaseal', 'A clay used to plug one end of the capillary tube.'],
        ],
        questions: [
          ['Why is the capillary tube coated with heparin?', 'To stop the blood clotting', ['To make the red cells swell', 'To separate the white cells from plasma', 'To keep the blood warm'], 'It is an anticoagulant.'],
          ['Why is the first drop of blood wiped away?', 'It is contaminated with tissue fluid and disinfectant', ['It contains far too many white cells', 'It has already started to clot on the skin', 'It is too dark to read'], 'A clean drop is better.'],
          ['How is the capillary tube filled?', 'By holding it at about 45° so that it fills by capillary action', ['By sucking the blood into the tube with the mouth', 'By squeezing the finger tightly over the tube', 'By pouring blood from a test tube'], 'No suction is needed.'],
          ['How is the end of the tube sealed?', 'With Cristaseal clay', ['With a rubber stopper', 'By melting it in a flame', 'With a drop of heparin'], 'One end is plugged.'],
        ],
      },
      {
        title: 'Centrifugation and reading',
        kind: 'mechanism',
        facts: [
          'Place the tube in the microcentrifuge with the sealed end pointing outward, and note the groove number.',
          'Spin at 5000 rpm for 5 minutes.',
          'Three layers form: red cells (about 45%), buffy coat (under 1%) and plasma (about 55%).',
          'Read on a haematocrit reader: line up the bottom of the red cells with the base line, and the top of the plasma with the top line; Hct is read where the red cell top meets the scale (or (red cell length ÷ total length) × 100).',
        ],
        teach: [
          'Spinning makes the heavier components sink, away from the centre of the centrifuge. ==The sealed end must point outward, so that the cells are driven against the plug and packed there instead of escaping from the open end.== The groove number is noted so the tube can be found again and the centrifuge stays balanced. After 5 minutes at 5000 rpm the tube shows three layers: the dark red packed cells at the sealed end, a thin grey-white **buffy coat** of white cells and platelets, and the straw-coloured plasma above.',
          'The haematocrit is read on a special reader. The tube is laid on the card so that the bottom of the red cells is on the base line and the top of the plasma meets the top line; the line that crosses the top of the red cells then gives the percentage directly. Without a reader the same answer comes from a ruler: divide the length of the red cell column by the length of the whole blood column and multiply by 100, so 18 mm of red cells in a 40 mm column is 45%.',
        ],
        terms: [
          ['Buffy coat', 'The thin layer of white cells and platelets between the red cells and plasma.'],
          ['Microcentrifuge', 'A small, fast centrifuge for capillary tubes.'],
          ['Haematocrit reader', 'A card or scale from which the percentage is read directly.'],
        ],
        questions: [
          ['In the centrifuge the sealed end of the tube points', 'Outward, away from the centre', ['Towards the centre', 'Upward, out of the groove', 'Either way, it does not matter'], 'The cells pack against the plug.'],
          ['Which layer lies between the red cells and the plasma?', 'The buffy coat of white cells and platelets', ['The serum layer of clotting factors', 'A layer of heparin', 'A layer of haemoglobin crystals'], 'It is under 1%.'],
          ['The red cell column is 18 mm in a total blood column of 40 mm. The haematocrit is', '45%', ['18%', '22%', '55%'], '18 ÷ 40 × 100 = 45.'],
          ['The tube is spun at', '5000 rpm for 5 minutes', ['500 rpm for 50 minutes', '3500 rpm for 20 minutes', '10 000 rpm for 1 minute'], 'In the microcentrifuge.'],
        ],
      },
      {
        title: 'Interpreting the result',
        kind: 'clinical',
        facts: [
          'Low haematocrit: anaemia (blood loss, iron or vitamin deficiency, bone-marrow failure, haemolysis).',
          'High haematocrit: polycythaemia (including at high altitude) or dehydration.',
          'The haematocrit helps work out the cause only when read with haemoglobin and the red cell indices.',
          'The three rows of the picture: normal, anaemia (smaller red layer) and polycythaemia (larger red layer).',
        ],
        teach: [
          'A reading below the normal range means the blood carries fewer red cells than it should, which is **anaemia**. The cause may be blood loss, too little iron, vitamin B12 or folate, destruction of red cells, or failure of the bone marrow; patients are pale, tired and breathless on exertion because their blood carries less oxygen. ==A reading above the normal range means that red cells take up too much of the volume: this is **polycythaemia** when there are really too many red cells, as in people who live at altitude, in smokers, and in polycythaemia vera.==',
          'A raised haematocrit can also be a false alarm, because dehydration lowers the plasma volume and so raises the percentage. High haematocrit increases the thickness (viscosity) of blood and the risk of clotting. As with any screening test the result needs to be read together with the haemoglobin concentration and the red cell count, and the doctor’s examination of the patient.',
        ],
        terms: [
          ['Anaemia', 'A fall in red cells or haemoglobin, so that blood carries less oxygen.'],
          ['Polycythaemia', 'An increase in red cell mass, with a high haematocrit.'],
          ['Viscosity', 'How thick or resistant to flow a liquid is.'],
        ],
        questions: [
          ['A haematocrit of 28% in a woman suggests', 'Anaemia', ['Polycythaemia', 'Normal blood', 'Leukaemia'], 'Below 37%.'],
          ['Which of these can raise the haematocrit?', 'Living at high altitude', ['Heavy menstrual bleeding', 'Iron deficiency', 'Haemolysis'], 'The body makes more red cells.'],
          ['A high haematocrit increases the risk of clotting because it', 'Makes the blood more viscous', ['Reduces the number of platelets', 'Dissolves the heparin', 'Lowers the blood pressure'], 'Thick blood flows more slowly.'],
          { tf: 'A normal haematocrit always means that the haemoglobin is normal.', a: false, e: 'The two can differ, for example in iron deficiency, so they are read together.' },
        ],
      },
    ],
  },

  // ───────────────────────── Lesson 2: vagus nerve ─────────────────────────
  {
    title: 'Stimulating the Vagus Nerve of the Frog Heart',
    description: 'The PhysioEx frog-heart experiment on vagal stimulation: parasympathetic control of the SA node, the stopped heart and vagal escape.',
    minutes: 15,
    objectives: [
      'Explain the parasympathetic control of the heart by the vagus nerve',
      'Describe what happens to the heart when the vagus is stimulated',
      'Explain vagal escape and why the heart resumes',
      'Interpret the oscilloscope trace and heart-rate figures',
    ],
    highYield: [
      'The vagus nerves (cranial nerve X) carry parasympathetic signals that slow the heart; the SA node is the pacemaker.',
      'Baseline frog heart rate in this report: 61 beats/min.',
      'A single strong stimulus to the vagus slows or stops the heart; the heart then restarts despite continued stimulation: vagal escape.',
      'Vagal escape is a protective escape from the vagal effect; the ventricle is taken over by the sympathetic tone and its own pacemakers.',
      'The SA node alone would beat at about 100/min; resting heart rate is about 70/min because vagal tone dominates.',
    ],
    confusions: [
      { confusion: 'The heartbeat that returns after vagal stimulation is fibrillation.', clarification: 'Fibrillation is chaotic, ineffective quivering of the muscle; the regular beat that resumes during continued vagal stimulation is vagal escape.' },
    ],
    recall: [
      'Explain what the vagus nerve does to the heart and what vagal escape is.',
      [
        'The vagus nerve releases acetylcholine at the SA node, slowing the heart rate.',
        'Strong or repeated vagal stimulation can stop the heart for a few seconds.',
        'Despite continued stimulation the heart then starts beating again: this is vagal escape.',
        'The resting heart is under dominant vagal (parasympathetic) tone, so its rate is lower than the SA node’s own rate.',
      ],
    ],
    sections: [
      {
        title: 'The autonomic control of the heart',
        kind: 'definitions',
        facts: [
          'The SA node, in the wall of the right atrium, is the pacemaker.',
          'Parasympathetic fibres reach the heart in the vagus nerve (cranial nerve X) and slow the heart rate; the vagus carries signals that decrease heart rate.',
          'Sympathetic fibres speed the heart; they dominate in exercise.',
          'At rest vagal tone prevails: SA node alone about 100/min, resting rate about 70/min.',
        ],
        teach: [
          'The heart starts its own beat. ==The **SA node**, a small patch of specialised muscle in the wall of the right atrium, depolarises faster than any other part of the heart and so sets the rate; left alone it would fire about 100 times a minute.== The nervous system does not start the beat but changes its speed.',
          'The **vagus nerves** (cranial nerve X) bring parasympathetic fibres to the SA node and AV node, where they release acetylcholine and slow the rate. Sympathetic fibres from the spinal cord release noradrenaline and speed it up, and they dominate during exercise and fear. At rest the vagus is the stronger influence, which is why a normal resting heart rate of about 70 beats per minute is lower than the SA node’s own rate: the heart is held back by **vagal tone**.',
        ],
        terms: [
          ['SA node', 'The sino-atrial node, the heart’s natural pacemaker in the right atrium.'],
          ['Vagus nerve', 'Cranial nerve X, which carries parasympathetic fibres that slow the heart.'],
          ['Vagal tone', 'The continuous slowing influence of the vagus on the heart at rest.'],
        ],
        questions: [
          ['Where is the SA node?', 'In the wall of the right atrium', ['In the wall of the left ventricle', 'In the interventricular septum', 'At the base of the aorta'], 'The heart’s pacemaker.'],
          ['The vagus nerve carries signals that', 'Decrease the heart rate', ['Increase the force of contraction only', 'Increase the heart rate', 'Stop the sympathetic nerves'], 'It is parasympathetic.'],
          ['The resting heart rate (about 70/min) is lower than the SA node’s own rate (about 100/min) because of', 'Vagal tone', ['Sympathetic stimulation', 'High blood pressure', 'Adrenaline in the blood'], 'Parasympathetic dominance at rest.'],
          ['Which nerve transmitter does the vagus release at the heart?', 'Acetylcholine', ['Noradrenaline', 'Dopamine', 'Serotonin'], 'It acts on muscarinic receptors.'],
        ],
      },
      {
        title: 'The experiment: stimulating the vagus',
        kind: 'pathway',
        facts: [
          'PhysioEx Exercise 6, Activity 2: a frog heart is attached to a force recorder (oscilloscope) and the vagus nerve is stimulated through an electrode.',
          'Prediction in the report: multiple stimuli to the vagus will decrease the heart rate.',
          'Baseline: 61 ventricular contractions per minute.',
          'Result: after the stimulus the heartbeat stops for about three seconds, then resumes at a normal rate.',
        ],
        teach: [
          'In this virtual experiment a frog heart beats on the oscilloscope and its rate is counted from the display, giving a baseline of 61 contractions a minute. ==A stimulator then sends electrical pulses to the vagus nerve; the student predicted that these would slow the heart, and the vagus does indeed carry signals that decrease the rate.== The pulses are strong and repeated, so the heart is not only slowed but stopped.',
          'The recording shows one contraction near 1.6 seconds, then a flat line from about 2 seconds to 5 seconds when the heart stands still, and then the trace restarts with contractions at about 1.5-second intervals. This restart happens even though the stimulation continues, and it shows that the nervous effect on the heart cannot hold it still for long, which is the point of the next section.',
        ],
        terms: [
          ['Oscilloscope', 'An instrument that draws the heart’s contractions as a trace against time.'],
          ['Baseline', 'The control measurement taken before any treatment.'],
          ['Stimulator', 'The device that delivers electrical pulses to the nerve.'],
        ],
        questions: [
          ['In this experiment the baseline heart rate of the frog was', '61 beats/min', ['20 beats/min', '100 beats/min', '15 beats/min'], 'Counted from the heart rate display.'],
          ['What was predicted to happen with multiple stimuli to the vagus?', 'The heart rate would decrease', ['The heart rate would increase', 'The heart rate would not change', 'The force of contraction would double'], 'It matched the result.'],
          ['What does the flat part of the trace show?', 'The heart stopped beating for a few seconds', ['The recorder failed during the experiment', 'The heart beat faster than the recorder could draw', 'The nerve was cut'], 'From about 2 to 5 seconds.'],
          ['What happens to the trace after the flat period although stimulation continues?', 'The contractions resume', ['It stays flat', 'It shows a larger and larger wave', 'The heart rate doubles at once and stays high'], 'This is vagal escape.'],
        ],
      },
      {
        title: 'Vagal escape and extreme stimulation',
        kind: 'mechanism',
        facts: [
          'Vagal escape: the heart resumes beating even though vagal stimulation continues.',
          'It is probably due to sympathetic reflexes and the intrinsic automaticity of the heart.',
          'Extreme vagal stimulation can stop the heart (asystole).',
          'Fibrillation is a different thing: disorganised quivering with no effective pumping.',
        ],
        teach: [
          'Acetylcholine from the vagus opens potassium channels in the SA node and hyperpolarises it, so the node takes longer to reach threshold and the heart slows. ==If the stimulation is strong enough, the SA node is held below threshold altogether and the heart **stops**.== This is why very strong vagal stimulation (a blow to the neck, a violent vomit or a vagal reflex) can cause the heart to stop for a few seconds.',
          'The standstill does not last. After some seconds the heart starts beating again even though the nerve is still being stimulated, a response called **vagal escape**. It is thought that sympathetic reflexes, triggered by the fall in blood pressure, and the other pacemaker cells of the heart, which can beat on their own, take over from the silenced SA node. Vagal escape is a protection that prevents a fatal arrest. It should not be confused with fibrillation, which is random, ineffective twitching of heart muscle.',
        ],
        terms: [
          ['Vagal escape', 'The return of the heartbeat despite continued vagal stimulation.'],
          ['Asystole', 'A standstill of the heart with no electrical activity.'],
          ['Fibrillation', 'Rapid, disorganised quivering of cardiac muscle with no effective pumping.'],
        ],
        questions: [
          ['The return of the heartbeat during continued vagal stimulation is called', 'Vagal escape', ['Fibrillation', 'Tachycardia', 'Extrasystole'], 'It is a protective escape.'],
          ['Extreme vagal stimulation can', 'Stop the heart for some seconds', ['Make the heart fibrillate', 'Raise the heart rate above 200', 'Increase the force of every beat'], 'The SA node is held below threshold.'],
          ['Vagal escape is probably caused by', 'Sympathetic reflexes and other pacemaker cells', ['Failure of the release of acetylcholine', 'Destruction of the vagus nerve by the current', 'An increase in vagal tone'], 'They take over from the SA node.'],
          ['In the experiment, the student wrongly named the resumed heartbeat as', 'Fibrillation', ['Vagal escape', 'Sinus rhythm', 'Systole'], 'The correct answer is vagal escape.'],
          { tf: 'Vagal stimulation slows the heart by releasing noradrenaline.', a: false, e: 'The vagus releases acetylcholine; noradrenaline is the sympathetic transmitter.' },
        ],
      },
    ],
  },

  // ───────────────────────── Lesson 3: chemical modifiers ─────────────────────────
  {
    title: 'Chemical Modifiers of Heart Rate',
    description: 'The PhysioEx frog-heart experiment with epinephrine, pilocarpine, atropine and digitalis: cholinergic and adrenergic drugs and their effects on rate and force.',
    minutes: 15,
    objectives: [
      'Explain cholinergic and adrenergic control of the heart and the receptors involved',
      'State the effect of epinephrine, pilocarpine, atropine and digitalis',
      'Interpret the heart-rate figures from the experiment',
      'Explain why digitalis helps a weak heart',
    ],
    highYield: [
      'The parasympathetic system releases acetylcholine; the sympathetic system releases noradrenaline (and adrenaline from the adrenal medulla).',
      'Noradrenaline and adrenaline bind β1 receptors in the SA node and increase the rate of depolarisation, so the frequency of action potentials rises.',
      'Pilocarpine (ACh agonist) decreases the rate; atropine (ACh antagonist) increases it; epinephrine increases it.',
      'Digitalis (digoxin) increases the force of contraction and decreases the heart rate.',
      'Results: baseline 59; epinephrine 78; pilocarpine 44; atropine 69; digitalis 41 beats/min.',
    ],
    confusions: [
      { confusion: 'The parasympathetic system releases both epinephrine and norepinephrine.', clarification: 'It releases acetylcholine; epinephrine and norepinephrine belong to the sympathetic system.' },
      { confusion: 'Atropine is an agonist, so it slows the heart.', clarification: 'Atropine is an acetylcholine antagonist: it blocks the vagal slowing and so raises the rate.' },
    ],
    recall: [
      'Describe the effect of each chemical modifier on the heart.',
      [
        'Epinephrine acts on β1 receptors and increases the heart rate, mimicking the sympathetic system.',
        'Pilocarpine mimics acetylcholine, and slows the heart.',
        'Atropine blocks acetylcholine receptors and so speeds the heart.',
        'Digitalis strengthens each contraction and slows the rate, which gives the filling time that a failing heart needs.',
      ],
    ],
    sections: [
      {
        title: 'Cholinergic and adrenergic control',
        kind: 'classification',
        facts: [
          'Cholinergic: acetylcholine, released by the parasympathetic system; it decreases heart rate.',
          'Adrenergic: noradrenaline and adrenaline, from the sympathetic system and adrenal medulla; they increase heart rate and force.',
          'Noradrenaline and adrenaline bind β1-adrenergic receptors in the heart.',
          'They increase the rate of depolarisation of the SA node, so action potentials fire more often.',
        ],
        teach: [
          'Drugs that change the heart rate do so by imitating or blocking one of two chemical messengers. ==**Cholinergic** drugs act on the system that uses acetylcholine, the transmitter of the parasympathetic nerves; its effect on the heart is to slow it.== **Adrenergic** drugs act on the system that uses noradrenaline, the transmitter of the sympathetic nerves, and adrenaline (epinephrine), the hormone of the adrenal medulla.',
          'In the heart, noradrenaline and adrenaline bind to **β1-adrenergic receptors**. This raises the rate at which the SA node depolarises towards threshold, so action potentials occur more frequently and the heart beats faster, and the force of contraction also increases. An **agonist** is a drug that activates a receptor, and an **antagonist** is one that blocks it, so each system can be imitated or opposed.',
        ],
        terms: [
          ['Cholinergic', 'Relating to acetylcholine, the transmitter of the parasympathetic system.'],
          ['Adrenergic', 'Relating to noradrenaline and adrenaline, the sympathetic messengers.'],
          ['Agonist / antagonist', 'A drug that activates a receptor / a drug that blocks it.'],
        ],
        questions: [
          ['The parasympathetic nervous system releases', 'Acetylcholine', ['Epinephrine', 'Norepinephrine', 'Both epinephrine and norepinephrine'], 'The student’s wrong answer was “both epinephrine and norepinephrine”.'],
          ['A cholinergic agonist will', 'Decrease the heart rate', ['Increase the heart rate', 'Not change the heart rate', 'Stop the force of contraction only'], 'It imitates acetylcholine.'],
          ['Which receptor binds norepinephrine and epinephrine in the heart?', 'β1-adrenergic receptor', ['Muscarinic receptor', 'Nicotinic receptor', 'α2-adrenergic receptor'], 'The β1 receptor.'],
          ['Norepinephrine changes the SA node by', 'Increasing the rate of depolarisation and the frequency of action potentials', ['Hyperpolarising the cells of the SA node so that they fire less often', 'Blocking the sodium channels of the pacemaker cells in the heart', 'Lowering the number of working pacemaker cells in the node'], 'So the heart beats faster.'],
        ],
      },
      {
        title: 'Epinephrine, pilocarpine and atropine',
        kind: 'comparison',
        facts: [
          'Epinephrine: increases heart rate and mimics the sympathetic system (59 → 78 beats/min).',
          'Pilocarpine: a cholinergic drug, an acetylcholine agonist; decreases heart rate (59 → 44 beats/min).',
          'Atropine: an acetylcholine antagonist; blocks the vagus, so heart rate increases (59 → 69 beats/min).',
          'Atropine therefore mimics the sympathetic nervous system without being adrenergic.',
        ],
        table: {
          columns: ['Drug', 'Type', 'Effect on rate', 'Experiment (beats/min)'],
          rows: [
            ['Baseline', 'None', '—', '59'],
            ['Epinephrine', 'Adrenergic agonist (β1)', 'Increase', '78'],
            ['Pilocarpine', 'Cholinergic agonist', 'Decrease', '44'],
            ['Atropine', 'Cholinergic antagonist', 'Increase', '69'],
            ['Digitalis', 'Cardiac glycoside', 'Decrease, with stronger beats', '41'],
          ],
        },
        teach: [
          'The experiment applies each chemical to the frog heart and counts the beats from the recording. ==Epinephrine raised the rate from 59 to 78 a minute, as expected of a β1 agonist that mimics the sympathetic nervous system.== Pilocarpine, an acetylcholine agonist, imitates the vagus and lowered it to 44 a minute.',
          'Atropine works the other way: it is an acetylcholine **antagonist**, so it occupies the muscarinic receptors and prevents acetylcholine from acting. Removing the vagal brake lets the SA node run faster, and the rate rose to 69 a minute. So both epinephrine and atropine raise the rate, but by different routes: epinephrine pushes the accelerator, while atropine takes the foot off the brake. The drugs that slowed the heart in this experiment were pilocarpine and digitalis.',
        ],
        terms: [
          ['Pilocarpine', 'A cholinergic drug that mimics acetylcholine and slows the heart.'],
          ['Atropine', 'An acetylcholine antagonist that blocks the vagus and speeds the heart.'],
          ['Epinephrine', 'Adrenaline; a β-agonist that speeds the heart.'],
        ],
        questions: [
          ['Pilocarpine is a cholinergic drug that', 'Decreases the heart rate', ['Increases the heart rate', 'Blocks the β1 receptors', 'Has no effect on the heart'], 'Rate fell from 59 to 44.'],
          ['Atropine increases the heart rate because it', 'Blocks acetylcholine receptors', ['Activates β1 receptors', 'Releases noradrenaline', 'Strengthens each contraction directly'], 'It is an antagonist.'],
          ['Which two modifiers are the best choices to increase the heart rate?', 'Epinephrine and atropine', ['Pilocarpine and digitalis', 'Epinephrine and pilocarpine', 'Atropine and digitalis'], 'The others decrease it.'],
          ['In the experiment, epinephrine changed the heart rate from 59 to', '78 beats/min', ['44 beats/min', '41 beats/min', '69 beats/min'], 'An increase.'],
          ['Which statement about epinephrine is true?', 'It increases heart rate and mimics the sympathetic nervous system', ['It decreases heart rate and mimics the parasympathetic system', 'It blocks acetylcholine receptors', 'It strengthens the beat and slows the rate'], 'The student answered this correctly.'],
        ],
      },
      {
        title: 'Digitalis',
        kind: 'clinical',
        facts: [
          'Digitalis (digoxin, digitoxin) comes from the foxglove plant.',
          'It increases the force of contraction and decreases the heart rate.',
          'In the experiment the heart rate fell from 59 to 41 beats/min.',
          'It benefits a weakened heart, which needs time for venous return and a bigger stroke volume.',
        ],
        teach: [
          'Digitalis, which comes from the foxglove plant and is also known as digoxin or digitoxin, is a **cardiac glycoside**. ==It does two things: it makes each contraction stronger, and it slows the heart rate.== In the experiment the rate fell from 59 to 41 beats a minute, the lowest of all the chemicals tested, and the recorded beats are large and widely spaced.',
          'This combination is just what a weakened heart needs. A failing ventricle pumps poorly, and the longer filling time that a slower rate allows lets more venous blood return, while the stronger beat raises the stroke volume. So the person who benefits is the one who needs **increased force of contraction and decreased heart rate**. In the lab report this question was left unanswered; the correct choice is increased force of contraction and decreased heart rate.',
        ],
        terms: [
          ['Digitalis', 'A foxglove drug (digoxin, digitoxin) that strengthens the beat and slows the heart.'],
          ['Stroke volume', 'The volume of blood ejected by a ventricle in one beat.'],
          ['Venous return', 'The blood returning to the heart through the veins.'],
        ],
        questions: [
          ['Digitalis has which effect on the heart?', 'Increased force of contraction and decreased heart rate', ['Decreased force of contraction and an increased rate', 'Increased force of contraction and an increased rate', 'Decreased force of contraction and a decreased rate'], 'It is a cardiac glycoside.'],
          ['Why does a slower rate help a weakened heart?', 'There is more time for venous return and filling', ['It lowers the oxygen content of the blood', 'It shortens the time of diastole', 'It makes the SA node more excitable'], 'Stroke volume rises.'],
          ['From which plant is digitalis obtained?', 'Foxglove', ['Deadly nightshade', 'Poppy', 'Cinchona'], 'Digoxin and digitoxin.'],
          ['In the experiment the lowest heart rate was seen with', 'Digitalis', ['Pilocarpine', 'Atropine', 'Epinephrine'], '41 beats/min.'],
        ],
      },
    ],
  },
];
