// Physiology → Metabolism and Body Temperature (HB2). Written from Guyton and Hall, Textbook of Medical
// Physiology (14th ed., Unit XIII: chapters 72–74) and Costanzo, with the structure of the course's past
// questions in mind (owner, 2026-12-20: "build them from the textbooks in the folder").
import type { CLesson } from '@/data/topics/compact';

const G = 'guyton-hall-14e';

export const lessons: CLesson[] = [
  // ───────────────────────── Lesson 1 ─────────────────────────
  {
    title: 'Energy, Foods and Metabolic Rate',
    description: 'ATP as the energy currency, how the body stores energy, how metabolic rate is measured (calorimetry, the energy equivalent of oxygen, the respiratory quotient) and what sets the basal metabolic rate.',
    objectives: [
      'Explain why ATP and phosphocreatine are the immediate energy stores',
      'State where most of the body’s energy is stored and what the brain depends on',
      'Define the respiratory quotient and the energy equivalent of oxygen',
      'Define the basal metabolic rate and list what raises it',
    ],
    highYield: [
      'ATP is the energy currency; phosphocreatine is its buffer (3–8 times more abundant).',
      'Most stored energy is fat; the brain depends on a constant supply of glucose.',
      'RQ: carbohydrate 1.0, fat 0.7, protein 0.8; energy equivalent of oxygen about 4.8 kcal per litre.',
      'BMR: physical and mental rest, 12 hours after a meal, comfortable temperature.',
    ],
    confusions: [
      { confusion: 'The respiratory quotient measures how much oxygen is used.', clarification: 'It is the ratio of CO₂ produced to O₂ used, and it tells you which fuel is being burnt.' },
    ],
    recall: ['Define basal metabolic rate and list five factors that raise metabolic rate.', ['BMR: energy use at physical and mental rest, 12 hours after the last meal, at a comfortable temperature.', 'Raised by exercise, thyroid hormones, sympathetic stimulation and fever.', 'Raised too by eating (the specific dynamic action, most for protein) and by a cold environment.']],
    sections: [
      {
        title: 'ATP and the immediate energy stores',
        kind: 'overview',
        facts: [
          'ATP carries the energy of food to almost every cell function.',
          'Phosphocreatine is 3–8 times more abundant than ATP and refills it at once.',
          'Glycolysis gives 2 ATP per glucose without oxygen; oxidative metabolism gives far more.',
        ],
        teach: [
          'Cells cannot use the energy of food directly. Carbohydrates, fats and proteins are oxidised and their energy is moved into adenosine triphosphate, ATP, which then powers almost everything the cell does: building proteins, contracting muscle, moving ions against their gradients, secreting and conducting impulses. Each of ATP’s two terminal phosphate bonds holds about 12,000 calories per mole under body conditions, enough to drive nearly any reaction, which is why ATP is called the energy currency of the cell.',
          'ATP is only a small, fast-turnover pool. Muscle holds roughly 5 mmol/L, enough for about a second of maximal contraction. Behind it stands phosphocreatine, which holds a slightly richer bond and is three to eight times more abundant than ATP. When ATP is used, phosphocreatine hands its phosphate to ADP and re-forms ATP almost instantly, so the ATP level stays nearly constant. That is why the ATP–phosphocreatine system is called an ATP buffer. It can sustain a maximal effort for only 5 to 10 seconds.',
          'After that, glycolysis takes over. Splitting glucose to pyruvate in the cytoplasm needs no oxygen and yields 2 ATP per glucose (3 if it comes from glycogen), and it is much faster than oxidative metabolism, so it carries bursts of effort lasting up to a minute or two, at the price of lactic acid. Oxidative metabolism in the mitochondria is slower to start but yields far more ATP and can continue as long as fuel, mainly fat, and oxygen last.',
        ],
        terms: [['ATP', 'The energy currency of the cell.'], ['Phosphocreatine', 'A reserve of high-energy phosphate that regenerates ATP; the “ATP buffer”.']],
        pages: [[G, [893, 894, 895]]],
        questions: [
          ['Which compound is called the “energy currency” of the cell?', 'ATP', ['Glucose', 'Creatine', 'NADH'], 'ATP carries food energy to cell functions.'],
          { tf: 'Phosphocreatine is more abundant in cells than ATP.', a: true, e: 'It is three to eight times more abundant and regenerates ATP.' },
          ['Energy for a maximal effort lasting 5 to 10 seconds comes mainly from', 'The ATP–phosphocreatine system', ['Fat oxidation in mitochondria', 'Protein breakdown in the liver', 'Glucose stored in the blood'], 'Phosphocreatine is the immediate buffer.'],
        ],
      },
      {
        title: 'Where the body stores energy, and what the brain needs',
        kind: 'overview',
        facts: [
          'Most energy is stored as fat; carbohydrate stores (glycogen) are small.',
          'Foods yield about 4 kcal/g (carbohydrate), 9 kcal/g (fat) and 4 kcal/g (protein).',
          'The brain depends on a constant supply of blood glucose.',
        ],
        teach: [
          'Fat is by far the biggest energy store. It is the most compact fuel, giving about 9 kilocalories per gram against about 4 for carbohydrate or protein, and it is stored without much water. An adult can hold weeks of energy as adipose fat, whereas the glycogen in liver and muscle amounts to only a day or so of fuel. Protein is not a store in this sense: it is functional tissue and is broken down for energy only in need, such as prolonged fasting.',
          'Most tissues can burn fat or glucose, but the brain is different. Neurons cannot make or store much glucose and normally burn it almost exclusively, so the brain is the organ most dependent on a constant blood supply of glucose. A fall in blood glucose therefore shows first as confusion and then as coma, and the body defends the glucose level with glucagon, cortisol and adrenaline. Only in prolonged fasting does the brain adapt to use ketone bodies as well.',
        ],
        pages: [[G, [897, 898]]],
        questions: [
          ['Which statement about energy storage in the body is true?', 'Most of it is stored as fat', ['Most of it is stored as glycogen in muscle', 'Most of it is stored as protein in muscle', 'Most of it is stored as ATP in cells'], 'Fat is the largest and most compact store.'],
          ['Which tissue is most dependent on a constant blood supply of glucose?', 'The brain', ['Skeletal muscle at rest', 'Adipose tissue', 'The skin'], 'Neurons store little glucose and normally burn it.'],
          ['Energy per gram is highest in', 'Fat', ['Carbohydrate', 'Protein', 'Glycogen'], 'Fat gives about 9 kcal/g.'],
        ],
      },
      {
        title: 'Measuring metabolic rate: the energy equivalent of oxygen and the RQ',
        kind: 'mechanism',
        facts: [
          'Metabolic rate is the rate of heat release; it is estimated from oxygen use.',
          'The energy equivalent of oxygen is about 4.8 kcal per litre of O₂ used.',
          'RQ = CO₂ produced ÷ O₂ used: carbohydrate 1.0, protein 0.8, fat 0.7.',
        ],
        teach: [
          'Almost all the energy of metabolism ends up as heat, so the metabolic rate can be measured directly in a calorimeter that captures the heat a person gives off. That is accurate but awkward, so it is usually estimated indirectly from the oxygen consumed. Because the amount of heat released per litre of oxygen is nearly the same for all foods, about 4.8 kilocalories, the energy equivalent of oxygen, measuring oxygen use with a spirometer is enough to estimate the whole energy expenditure.',
          'The respiratory quotient, RQ, is the ratio of carbon dioxide produced to oxygen used. Each fuel has its own value. Carbohydrate gives 1.0, because glucose already contains the oxygen to turn all its carbon into CO₂. Fat contains little oxygen, so more of the inhaled oxygen is used per CO₂ formed and the RQ is about 0.7. Protein gives about 0.8. A mixed diet gives about 0.82. The RQ therefore depends essentially on the type of substrate being metabolised, and by measuring it you can tell what the body is burning.',
          'Taken together, oxygen consumption and the RQ allow a fair estimate of both the energy used and the fuel mix. Metabolic rate can be estimated from measurements of O₂ consumption together with the RQ and the nitrogen lost in urine, which corrects for protein.',
        ],
        terms: [['RQ', 'Respiratory quotient: CO₂ produced divided by O₂ used.'], ['Energy equivalent of oxygen', 'About 4.8 kcal released per litre of O₂ used.']],
        pages: [[G, [896, 897]]],
        questions: [
          ['The respiratory quotient is', 'The ratio of CO₂ produced to O₂ used', ['The ratio of O₂ used to CO₂ produced', 'The volume of air breathed per minute', 'The oxygen content of arterial blood'], 'RQ = CO₂ ÷ O₂.'],
          ['The RQ of carbohydrate is', '1.0', ['0.7', '0.8', '1.3'], 'Carbohydrate contains enough oxygen to form CO₂ from all its carbon.'],
          ['The respiratory quotient depends mainly on', 'The type of substrate being metabolised', ['The depth of the breathing at rest', 'The body temperature of the person', 'The age of the person tested'], 'Fat 0.7, protein 0.8, carbohydrate 1.0.'],
          ['The energy equivalent of oxygen is', 'The energy released when one litre of O₂ is used', ['The oxygen needed to burn one gram of glucose', 'The oxygen carried by one gram of haemoglobin', 'The oxygen stored in the lungs and blood'], 'About 4.8 kcal per litre.'],
        ],
      },
      {
        title: 'The basal metabolic rate and what changes it',
        kind: 'regulation',
        facts: [
          'BMR: physical and mental rest, 12 hours after the last meal, comfortable temperature.',
          'About 65–70 kcal per hour (1,600–1,700 kcal per day) in a 70 kg man; lower in women.',
          'Raised by exercise, thyroid hormones, sympathetic activity, fever, eating and cold.',
        ],
        teach: [
          'The basal metabolic rate, BMR, is the energy the body needs just to stay alive: to run the heart, breathing, ion pumps and brain. To make it comparable it is measured under standard conditions: physical and psychic rest, awake, lying down, in a comfortable room, 12 hours after the last meal. In a young adult man it is about 65 to 70 kilocalories per hour, near 1,600 to 1,700 per day, and it is somewhat lower in women, who have proportionally more fat and less metabolically active tissue.',
          'Several things raise metabolic rate above basal. Muscular activity is the biggest, increasing it many-fold during hard exercise. Thyroid hormones raise the rate of almost every cell, so the BMR is raised in hyperthyroidism and falls in hypothyroidism. Sympathetic stimulation and adrenaline raise it, and so does fever, by about 13% for each degree Celsius. Eating raises it too, the specific dynamic action of food: protein increases heat production by about 30% of its energy, carbohydrate and fat by far less.',
          'Oxygen consumption also tends to increase when the body temperature rises or when the environmental temperature falls, because the body then has to produce extra heat. Age, growth, pregnancy and the surface area of the body matter as well, which is why metabolic rate is often expressed per square metre of body surface.',
        ],
        pages: [[G, [897, 898, 899]]],
        questions: [
          ['The basal metabolic rate is measured under which conditions?', 'Complete rest, 12 hours after the last meal, in a comfortable room', ['During light exercise, two hours after a large meal', 'After a night without any sleep, in a cold room', 'During sleep, soon after eating a mixed meal'], 'These standard conditions make the result comparable.'],
          ['Metabolic rate is raised by', 'Thyroid hormones', ['Hypothyroidism', 'Prolonged starvation', 'Sleep'], 'Thyroid hormones raise the rate of almost every cell.'],
          ['Oxygen consumption tends to increase when', 'Body temperature rises and environmental temperature falls', ['Body temperature falls and environmental temperature rises', 'Both body and environmental temperature fall', 'Only the heart rate falls'], 'More heat must be produced in the cold, and fever speeds metabolism.'],
          { tf: 'Eating a protein-rich meal raises heat production more than eating the same energy as carbohydrate.', a: true, e: 'The specific dynamic action of protein is about 30%.' },
        ],
      },
    ],
  },

  // ───────────────────────── Lesson 2 ─────────────────────────
  {
    title: 'Nutrients, Energy Balance and Appetite',
    description: 'How the body uses fat, glucose and amino acids: plasma lipids, nitrogen balance, the control of appetite and what happens in fasting.',
    objectives: [
      'Describe how fat is transported and released from the stores',
      'Explain nitrogen balance and why amino acids are needed',
      'Describe the hypothalamic control of appetite and the roles of leptin and ghrelin',
      'Describe the body’s fuel use in fasting',
    ],
    highYield: [
      'Free fatty acids travel bound to albumin; sympathetic stimulation releases them from fat.',
      'Nitrogen balance: intake equals loss in the healthy adult; positive in growth.',
      'Hunger: lateral hypothalamus; satiety: ventromedial; cold increases appetite.',
    ],
    confusions: [{ confusion: 'Amino acids are only used to make energy.', clarification: 'They are needed first to make new protein and replace damaged protein.' }],
    recall: ['What is nitrogen balance, and in which states is it positive or negative?', ['Nitrogen balance compares nitrogen intake (dietary protein) with nitrogen lost (mostly urea in urine).', 'Equal in a healthy adult; positive in growth, pregnancy and recovery.', 'Negative in starvation, severe illness and protein deficiency.']],
    sections: [
      {
        title: 'Fat in the blood and the fat stores',
        kind: 'overview',
        facts: [
          'Free fatty acids are carried bound to albumin.',
          'Adipose tissue releases fatty acids when sympathetic stimulation rises or insulin is low.',
          'Dietary cholesterol is absorbed into the lymph in chylomicrons.',
        ],
        teach: [
          'Fats do not dissolve in plasma, so they travel in two ways. Triglycerides and cholesterol esters are carried in lipoproteins, with chylomicrons carrying the fat absorbed from the gut. Absorbed cholesterol is packaged into chylomicrons by the intestinal cells and reaches the blood through the lymphatics, via the thoracic duct. Free, non-esterified fatty acids, released from the fat stores, are carried bound to albumin.',
          'The adipose store is not passive. It releases fatty acids when hormone-sensitive lipase is switched on: by sympathetic nerves and adrenaline, by glucagon, growth hormone and cortisol, and when insulin is low, as in fasting. Insulin does the opposite and favours storage. This is why increased sympathetic activity, as in exercise or cold, mobilises fat for use as fuel.',
        ],
        terms: [['Chylomicron', 'A lipoprotein that carries absorbed fat from the gut through the lymph.'], ['Free fatty acid', 'A fatty acid released from the fat stores and carried on albumin.']],
        pages: [[G, [869, 870]]],
        questions: [
          ['Free (non-esterified) fatty acids in plasma are', 'Bound to albumin', ['Carried in chylomicrons', 'Dissolved freely in the water of plasma', 'Carried inside red cells'], 'They are insoluble in water.'],
          ['Fat stores in the adult release fatty acids when there is', 'Increased sympathetic nerve activity', ['Increased insulin secretion by the pancreas', 'A large carbohydrate meal just eaten', 'Reduced adrenaline secretion from the adrenals'], 'Sympathetic stimulation activates lipase.'],
          ['Dietary cholesterol is absorbed from the gut and reaches the blood through the', 'Intestinal lymphatics, in chylomicrons', ['Portal vein, bound to albumin in plasma', 'Bile ducts, as micelles of bile salts', 'Hepatic artery, inside the red cells'], 'Chylomicrons enter lymph first.'],
        ],
      },
      {
        title: 'Protein, amino acids and nitrogen balance',
        kind: 'overview',
        facts: [
          'Amino acids are needed to make new protein and to replace damaged protein.',
          'Nitrogen balance compares nitrogen intake with nitrogen loss.',
          'Positive in growth and pregnancy; negative in starvation and severe illness.',
        ],
        teach: [
          'Proteins are not stored as a fuel reserve; every protein in the body is doing a job, and is continually broken down and rebuilt. The body therefore needs a steady supply of amino acids to make new protein, as in growth, repair and pregnancy, and to replace protein that has been damaged or worn out. Some of them, the essential amino acids, cannot be made in the body and must come from the diet.',
          'Because nitrogen is found in the body essentially only in amino acids, the nitrogen balance is a convenient measure of protein turnover. It is the relationship between the nitrogen the body takes in with food protein and the nitrogen it loses, mostly as urea in the urine. In a healthy adult, they are equal. In growth, pregnancy and recovery the balance is positive; in starvation, wasting disease or a protein-free diet it is negative, because tissue protein is being burnt.',
        ],
        terms: [['Nitrogen balance', 'Nitrogen intake compared with nitrogen loss.'], ['Essential amino acid', 'An amino acid the body cannot make and must take in the diet.']],
        pages: [[G, [877, 878]]],
        questions: [
          ['The body requires amino acids to', 'Make new protein and replace damaged protein', ['Make new protein only, never replacing any', 'Provide energy for the cell only', 'Make glycogen for storage only'], 'Both functions matter.'],
          ['Nitrogen balance is', 'The relationship between nitrogen intake and nitrogen loss', ['The nitrogen content of the air we breathe', 'The ratio of urea to creatinine in the blood', 'The nitrogen gas dissolved in the plasma'], 'Mostly measured as intake against urinary urea.'],
          ['Nitrogen balance is negative in', 'Starvation', ['Childhood growth', 'Pregnancy', 'Recovery from illness'], 'Tissue protein is burnt for fuel.'],
        ],
      },
      {
        title: 'Hunger, satiety and the control of appetite',
        kind: 'regulation',
        facts: [
          'Hypothalamic feeding centre (lateral) and satiety centre (ventromedial).',
          'Leptin from fat cells reduces appetite; ghrelin from the stomach increases it.',
          'Appetite for food is increased when the environment is cold.',
        ],
        teach: [
          'Appetite is set by the hypothalamus. The lateral hypothalamus acts as a feeding centre, and the ventromedial nucleus as a satiety centre that switches feeding off once enough has been eaten. These centres collect signals about the state of the body: blood glucose and amino acids, the stretch of the stomach, and hormones. Leptin, made by fat cells in proportion to the fat store, reduces appetite and raises energy expenditure, while ghrelin from the empty stomach increases it.',
          'Environmental temperature also changes the drive to eat. Because the cold raises the need for heat, appetite for food is increased when the environment is cold and tends to be reduced in a hot environment. When energy intake persistently exceeds expenditure, the surplus is stored as fat and body weight rises; when expenditure exceeds intake, the stores are used and weight falls.',
        ],
        pages: [[G, [880, 881]]],
        questions: [
          ['Appetite for food is increased when', 'The environment is cold', ['The environment is hot', 'The stomach is distended', 'Blood glucose is high'], 'More heat production is needed in the cold.'],
          ['Which hormone made by fat cells reduces appetite?', 'Leptin', ['Ghrelin', 'Insulin-like growth factor', 'Aldosterone'], 'Leptin signals the size of the fat store.'],
          ['The satiety centre is in the', 'Ventromedial hypothalamus', ['Lateral hypothalamus', 'Posterior pituitary gland', 'Medulla oblongata'], 'Lateral = feeding centre.'],
        ],
      },
      {
        title: 'Fasting and the use of fuels',
        kind: 'pathway',
        facts: [
          'In a short fast the liver supplies glucose from glycogen, then from gluconeogenesis.',
          'In a long fast fat is the main fuel and the brain uses ketone bodies as well.',
          'Protein is spared as far as possible.',
        ],
        teach: [
          'Between meals, the blood glucose is held by the liver, first by breaking down glycogen and, as the glycogen runs out in about a day, by making new glucose from amino acids, lactate and glycerol. Insulin falls and glucagon rises, so fatty acids are released from the stores and used by most tissues instead of glucose, which saves it for the brain and red cells.',
          'In prolonged starvation the liver turns fatty acids into ketone bodies, which the brain can use in place of much of its glucose. This reduces the need to break down body protein for gluconeogenesis, which is why a person can survive weeks without food. Protein loss still continues slowly, and when fat stores are exhausted the body protein is consumed, with fatal results.',
        ],
        pages: [[G, [881, 882]]],
        questions: [
          ['In prolonged fasting the brain partly switches from glucose to', 'Ketone bodies', ['Lactate only', 'Free fatty acids', 'Amino acids'], 'Made by the liver from fatty acids.'],
          { tf: 'In a long fast, the brain can use ketone bodies for part of its energy.', a: true, e: 'This spares body protein.' },
          { tf: 'Nitrogen balance is positive in a healthy adult who is neither growing nor wasting.', a: false, e: 'In a healthy adult intake equals loss: the balance is zero.' },
          ['In early fasting blood glucose is first maintained by', 'Liver glycogen breakdown', ['Muscle glycogen breakdown into the blood', 'Breakdown of body fat to glucose', 'Absorption from the large intestine'], 'Glycogen lasts about a day.'],
        ],
      },
    ],
  },

  // ───────────────────────── Lesson 3 ─────────────────────────
  {
    title: 'Body Temperature and Heat Balance',
    description: 'Normal body temperature, core and shell, the sources of body heat (including shivering and brown fat) and the four ways heat is lost.',
    objectives: [
      'State the normal body temperature and how it varies',
      'List the sources of heat production',
      'Name the mechanisms of heat loss and say which operates when the environment is hot',
      'Explain the role of sweating and acclimatisation',
    ],
    highYield: [
      'Normal body temperature about 37 °C (36.9 °C average); lowest in the early morning.',
      'The most significant heat source is cellular metabolism (respiration).',
      'Heat loss: radiation, conduction, convection and evaporation. Above 34 °C only evaporation.',
      'Sweat glands are supplied by cholinergic sympathetic nerves.',
    ],
    confusions: [{ confusion: 'Sweating cools you whenever it occurs.', clarification: 'Only evaporation of sweat removes heat; in humid air sweat drips off without cooling.' }],
    recall: ['List the four ways the body loses heat and say which one remains when the air is hotter than the skin.', ['Radiation, conduction, convection and evaporation.', 'Radiation and conduction (to a cooler object) cannot work when the surroundings are as warm as the skin.', 'Evaporation of sweat is then the only way.']],
    sections: [
      {
        title: 'Normal body temperature, core and shell',
        kind: 'overview',
        facts: [
          'Normal core temperature is about 37 °C (average about 36.9 °C).',
          'Rectal temperature is higher than oral temperature; the skin is cooler than the core.',
          'Temperature is lowest in the early morning and highest in the late afternoon.',
        ],
        teach: [
          'The body is a warm-blooded system: the temperature of the core, the brain, the thorax and the abdominal organs, is held remarkably constant at about 37 °C, the average being about 36.9 °C. The skin and limbs, the shell, are cooler and vary with the surroundings. Rectal temperature is a little higher than oral temperature, and axillary temperature is lower. The body’s ability to control its own temperature, called thermoregulation, is what keeps the core constant over a wide range of external temperatures.',
          'The core temperature is not perfectly fixed. It rises and falls with a daily (circadian) rhythm of about 0.5 to 1 °C, lowest in the early morning and highest in the late afternoon, rises in exercise and during the second half of the menstrual cycle, and rises in fever. Nerve cells and enzymes work best close to 37 °C: very high temperatures denature proteins, and very low ones slow metabolism and the nerve conduction.',
        ],
        terms: [['Thermoregulation', 'The control of body temperature.'], ['Core temperature', 'The temperature of the deep body tissues.']],
        pages: [[G, [901, 902]]],
        questions: [
          ['What is the normal body temperature?', 'About 36.9 °C', ['About 34.9 °C', 'About 38.9 °C', 'About 40.9 °C'], 'The average core temperature is about 37 °C.'],
          ['The capability to control body temperature is called', 'Thermoregulation', ['Thermogenesis', 'Homeothermy loss', 'Acclimatisation'], 'The body holds core temperature nearly constant.'],
          ['Body temperature is usually lowest', 'In the early morning', ['In the late afternoon', 'Immediately after a meal', 'During exercise'], 'Circadian rhythm of about 0.5–1 °C.'],
        ],
      },
      {
        title: 'Heat production',
        kind: 'mechanism',
        facts: [
          'The most significant source of heat is cellular respiration (metabolism).',
          'Extra heat: muscle activity and shivering, thyroxine and adrenaline, brown fat.',
          'Shivering is the most potent mechanism for raising heat production.',
        ],
        teach: [
          'Almost all the energy released in metabolism ends as heat, so the most significant heat source in the body is cellular respiration. At rest, the greatest production is in the liver, the brain, the heart and, by sheer mass, the skeletal muscles; during exercise, muscle can multiply heat production many-fold. The basal heat production can be increased in three ways: by muscular activity, by hormones (thyroxine and adrenaline raise metabolism, which is called chemical thermogenesis) and by eating.',
          'In the cold, the most potent mechanism for increasing heat production is shivering. Shivering is a rapid, involuntary rhythmical tremor of the skeletal muscles, driven from the hypothalamus; since the muscle does no external work, all the energy appears as heat, and heat production can be raised four- to five-fold. Infants have little shivering ability and rely on brown fat, which is richer in mitochondria than ordinary fat and has an extensive blood supply; its mitochondria are uncoupled, so oxidation releases heat instead of making ATP.',
        ],
        pages: [[G, [898, 899, 907]]],
        questions: [
          ['The most significant heat source in the body is', 'Cellular respiration', ['Friction in joints', 'Absorption of sunlight', 'Blood flow'], 'All metabolism ends as heat.'],
          ['The most potent mechanism for increasing heat production is', 'Shivering', ['Piloerection', 'Skin vasoconstriction', 'Reduced sweating'], 'Raises heat production four- to five-fold.'],
          ['Brown fat is', 'Richer in mitochondria than ordinary fat, with an extensive blood supply', ['Poorer in mitochondria than ordinary fat, with little blood supply', 'A store of cholesterol esters found only in the skin', 'Found only in the abdomen of the adult'], 'Mitochondria produce heat instead of ATP.'],
        ],
      },
      {
        title: 'Heat loss: radiation, conduction, convection and evaporation',
        kind: 'mechanism',
        facts: [
          'Radiation, conduction and convection need the surroundings to be cooler than the skin.',
          'Evaporation of sweat continues to work when the air is warmer than the skin.',
          'When the environment is above about 34 °C the only heat-loss mechanism is evaporation.',
        ],
        teach: [
          'Heat is lost from the skin in four ways. Radiation sends heat as infrared rays to cooler objects and is responsible for the greater part of the loss (about 60%) in a comfortable room. Conduction passes heat directly to objects or air in contact with the skin, and convection carries it away as the warmed air moves on. All these three depend on the surroundings being cooler than the skin: as the ambient temperature rises, they fall, and they stop altogether when the surroundings reach about the temperature of the skin.',
          'Evaporation is different. Each gram of water that vaporises takes away about 0.58 kilocalories, and the process does not depend on the surroundings being cooler. It occurs continuously as insensible loss from the skin and lungs (about 600 to 700 ml a day) and, when needed, as sweating. So, as ambient temperature increases, heat loss increases by evaporation, and when the temperature of the environment is above about 34 °C evaporation is the only heat-loss mechanism left. In very humid air, though, sweat cannot evaporate, and cooling fails.',
          'The skin’s blood flow adjusts how much heat reaches the surface to be lost. Dilated vessels bring warm blood to the skin and increase heat loss; constricted vessels cut it off. Clothing and a layer of fat provide insulation, trapping a layer of air.',
        ],
        table: {
          columns: ['Mechanism', 'Needs a cooler environment?', 'Note'],
          rows: [
            ['Radiation', 'Yes', 'The largest share at comfortable temperatures'],
            ['Conduction and convection', 'Yes', 'Moving air increases the loss'],
            ['Evaporation', 'No', 'Only mechanism above about 34 °C; fails in humid air'],
          ],
        },
        pages: [[G, [903, 904, 905]]],
        questions: [
          ['As ambient temperature increases, heat loss increases by', 'Evaporation', ['Radiation', 'Conduction', 'Convection'], 'The others stop as the air warms to skin temperature.'],
          ['When the environmental temperature is above 34 °C, the only heat-loss mechanism is', 'Evaporation', ['Radiation', 'Conduction', 'Convection'], 'The environment is no longer cooler than the skin.'],
          ['A major means of conserving heat is', 'Vasoconstriction of cutaneous blood vessels', ['Vasodilation of cutaneous blood vessels', 'Sweating from the skin', 'Lowering the metabolic rate of cells'], 'Less warm blood reaches the skin.'],
        ],
      },
      {
        title: 'Sweating and acclimatisation to heat',
        kind: 'regulation',
        facts: [
          'Sweat glands are activated by cholinergic sympathetic nerves.',
          'The most important function of sweat is to remove excess heat by evaporation.',
          'Acclimatisation to heat raises the ability to sweat and lowers sweat salt content.',
        ],
        teach: [
          'Sweating is a response controlled by the nervous system. Sweat glands are supplied by sympathetic nerve fibres, but unusually these fibres release acetylcholine instead of noradrenaline: sweat secretion is a response controlled by cholinergic sympathetics. The glands are triggered by hypothalamic signals when the body is too warm, and the sweat it produces is a dilute solution of sodium chloride. Its most important function is to remove excess heat from the body when it evaporates.',
          'The body adapts to a hot climate over one to several weeks. After this acclimatisation the maximal sweating rate increases, so the ability to lose heat by sweating is improved. Sweating starts at a lower body temperature, and aldosterone reduces the salt concentration in the sweat, so less sodium is lost. These changes protect against heat illness.',
        ],
        pages: [[G, [904, 907]]],
        questions: [
          ['Which human thermoregulatory response is controlled by cholinergic sympathetic fibres?', 'Sweat secretion', ['Skin vasoconstriction', 'Piloerection', 'Shivering'], 'The sympathetic fibres to sweat glands release acetylcholine.'],
          ['The most important function of sweat is to remove excess', 'Heat', ['Sodium', 'Urea', 'Water'], 'Through evaporation.'],
          ['After adaptation to a hot climate there is an increase in', 'The ability to lose heat by sweating', ['The metabolic rate of the body at rest', 'The sodium content of the sweat', 'The tendency to shiver in the cold'], 'The sweat rate rises and its salt falls.'],
        ],
      },
    ],
  },

  // ───────────────────────── Lesson 4 ─────────────────────────
  {
    title: 'Thermoregulation: Control, Fever and Heat Illness',
    description: 'How the hypothalamus controls body temperature, the responses to overheating and overcooling, what fever is, and heat-related and cold-related illness.',
    objectives: [
      'Locate the thermoregulatory centre and the set point and name the thermoreceptors',
      'List the responses to heat and to cold',
      'Explain how fever develops',
      'Describe heat stroke and hypothermia',
    ],
    highYield: [
      'Thermoregulatory centre: hypothalamus (preoptic area; set point about 37 °C, posterior hypothalamus integrates).',
      'Heat: skin vasodilation and sweating; cold: vasoconstriction, piloerection, shivering.',
      'Fever: pyrogens → IL-1 → prostaglandin E₂ → set point raised.',
      'Heat stroke: hot dry skin and very high temperature.',
    ],
    confusions: [{ confusion: 'In fever the body’s thermostat has failed.', clarification: 'The thermostat works; its set point has been raised by pyrogens.' }],
    recall: ['Describe the body’s responses to overheating and to overcooling.', ['Overheating: skin vasodilation, sweating, reduced heat production, and behaviour.', 'Overcooling: skin vasoconstriction, piloerection, shivering and chemical thermogenesis, and behaviour.', 'All are triggered by the hypothalamus through the sympathetic and somatic nerves.']],
    sections: [
      {
        title: 'The hypothalamic thermostat and the thermoreceptors',
        kind: 'regulation',
        facts: [
          'The thermoregulatory centre is in the hypothalamus.',
          'The set point of about 37 °C is held in the preoptic area and posterior hypothalamus.',
          'Skin has more cold than warm receptors; pain begins above about 45 °C.',
        ],
        teach: [
          'Body temperature is regulated like a thermostat, and its control centre is the hypothalamus. Neurons in the preoptic area of the anterior hypothalamus are themselves temperature-sensitive and monitor the temperature of the blood passing through. They send their signals to the posterior hypothalamus, which integrates them with information from the skin and spinal cord and compares them with a set point, about 37 °C. If the temperature is above the set point, heat-loss mechanisms are triggered; if below, heat-conserving and heat-generating ones.',
          'Information comes from thermoreceptors in the skin, the deep tissues and the hypothalamus. There are more cold receptors than warm receptors in the skin. Warm receptors respond up to about 45 °C; above that, the excitation of pain receptors begins and heat starts to damage tissue. Nerve impulses from the skin allow the body to respond to changes in the environment before the core temperature has changed at all.',
        ],
        terms: [['Set point', 'The core temperature the hypothalamus defends, about 37 °C.']],
        pages: [[G, [906, 907, 908]]],
        questions: [
          ['The thermoregulatory centre is located in the', 'Hypothalamus', ['Medulla oblongata', 'Cerebellum', 'Thalamus'], 'Preoptic and posterior hypothalamus.'],
          ['The set point for body temperature is situated in the', 'Posterior hypothalamus', ['Occipital cortex', 'Pons of the brainstem', 'Anterior pituitary gland'], 'Where signals are integrated.'],
          ['The set-point temperature of the hypothalamus is about', '37 °C', ['27 °C', '32 °C', '42 °C'], 'Normal core temperature.'],
          ['Thermoreceptors are found in', 'The skin, deep tissues and hypothalamus', ['The skin of the body only', 'The hypothalamus of the brain only', 'The lungs and airways only'], 'All provide information.'],
        ],
      },
      {
        title: 'Responses to heat and to cold',
        kind: 'comparison',
        facts: [
          'Heat: skin vasodilation (more blood to the skin), sweating, less heat production.',
          'Cold: skin vasoconstriction, piloerection, shivering, chemical thermogenesis.',
          'Reduced sweating saves heat but needs no muscle contraction.',
        ],
        teach: [
          'When the body is overheated, the hypothalamus switches off the sympathetic vasoconstrictor tone to the skin, so that blood flow to the skin increases and heat is lost. It also activates sweating and reduces heat production, and it drives behaviour such as seeking shade or removing clothes. A rise in body temperature therefore results in an increase in blood flow to the skin.',
          'When the body is overcooled, the responses are the reverse. Cutaneous vessels constrict through sympathetic nerves, which cuts heat loss; piloerection raises the hairs (little use in humans, but it traps air in furry animals); shivering and the hormonal chemical thermogenesis increase heat production; and behaviour, such as curling up and putting on clothes, helps. Of these, only shivering and the increased muscle tone involve muscle contraction; reduced sweating is a response to overcooling that does not involve muscle contraction.',
        ],
        table: {
          columns: ['Heat', 'Cold'],
          rows: [
            ['Skin vasodilation', 'Skin vasoconstriction'],
            ['Sweating', 'Reduced sweating'],
            ['Reduced heat production', 'Shivering and chemical thermogenesis'],
            ['Seeking shade, light clothing', 'Piloerection, curling up, warm clothing'],
          ],
        },
        pages: [[G, [908, 909, 910]]],
        questions: [
          ['What is the result of a rise in body temperature?', 'An increase in blood flow to the skin', ['A decrease in blood flow to the skin', 'Shivering of the skeletal muscles', 'Piloerection of the body hairs'], 'Skin vasodilation increases heat loss.'],
          ['Which response to overcooling does not involve muscle contraction?', 'Reduced sweating', ['Shivering', 'Piloerection', 'Increased muscle tone'], 'Piloerection and shivering are muscular.'],
          ['In the cold, the sympathetic nerves cause', 'Cutaneous vasoconstriction', ['Cutaneous vasodilation of the skin', 'Sweating from the glands', 'Reduced metabolic rate of cells'], 'Heat is conserved.'],
        ],
      },
      {
        title: 'Fever',
        kind: 'mechanism',
        facts: [
          'Pyrogens (bacterial products, interleukin-1) raise the hypothalamic set point.',
          'Prostaglandin E₂ mediates the change; aspirin-type drugs block it.',
          'The body then feels cold and shivers until the new set point is reached.',
        ],
        teach: [
          'Fever is a rise in body temperature caused by a rise in the hypothalamic set point, not by a failure of the thermostat. Substances called pyrogens, such as bacterial endotoxin or interleukin-1 released from white cells, act on the hypothalamus through prostaglandin E₂ and raise the set point to a higher level, perhaps 39 or 40 °C.',
          'The body then behaves as if it were too cold. It shivers, constricts skin vessels and feels chilly (the “chill”) until the temperature reaches the new set point, after which it is regulated normally at the higher level. When the cause is removed, or the pyrogen production is blocked, the set point returns to normal, and the body acts as if it were too hot: skin vessels dilate and sweating begins, the “crisis”. Drugs such as aspirin lower fever by blocking prostaglandin synthesis, which restores the set point.',
        ],
        pages: [[G, [909, 910, 911]]],
        questions: [
          ['In fever, the hypothalamic set point is', 'Raised by pyrogens', ['Unchanged, with failure of heat loss', 'Lowered by prostaglandins', 'Abolished'], 'The thermostat works at a higher setting.'],
          ['Which mediator acts in the hypothalamus to raise the set point in fever?', 'Prostaglandin E₂', ['Thyroxine from the thyroid', 'Aldosterone from the adrenal', 'Acetylcholine from nerves'], 'Aspirin blocks its synthesis.'],
        ],
      },
      {
        title: 'Heat stroke and hypothermia',
        kind: 'clinical',
        facts: [
          'Heat stroke: very high temperature, hot dry skin, failure of sweating, raised metabolic rate.',
          'Heat exhaustion: sweating with salt and water loss and low blood pressure.',
          'Hypothermia: below about 35 °C; metabolism and cardiac function fall.',
        ],
        teach: [
          'Heat stroke happens when heat production or heat gain exceeds the loss and the thermoregulatory mechanisms fail. It is characteristically associated with an elevated metabolic rate and with hot, dry skin, because sweating has stopped; the core temperature may exceed 41 °C, and the cells of the brain and other organs are damaged. It is a medical emergency, and the person must be cooled at once. Heat exhaustion is milder: sweating continues but water and salt loss lead to weakness and a fall in blood pressure.',
          'At the other extreme, hypothermia follows prolonged exposure to cold. Below about 35 °C shivering and thinking become impaired; as the temperature falls further, the metabolic rate and the heart rate fall, the person may lose consciousness, and at very low temperatures the heart can stop. People who are very old or very young, or drunk, are most at risk because their thermoregulation is poorer.',
        ],
        pages: [[G, [911, 912]]],
        questions: [
          ['Heat stroke is characteristically associated with', 'Elevated metabolic rate and hot, dry skin', ['Cold, clammy skin and a low metabolic rate', 'Profuse sweating and a low body temperature', 'Shivering and a fall in heart rate'], 'Sweating has failed.'],
          { tf: 'In heat stroke the skin is typically moist because of profuse sweating.', a: false, e: 'Sweating fails; the skin is hot and dry.' },
          ['At temperatures below about 35 °C the person has', 'Hypothermia', ['Heat exhaustion', 'Fever', 'Acclimatisation'], 'Metabolism and heart rate fall.'],
        ],
      },
    ],
  },
];

// What the textbook pages add (data/textbook-notes/), in our own words, by section title.
const NOTES: Record<string, string> = {
  'ATP and the immediate energy stores': 'Guyton works the numbers: protein synthesis alone can use about 48,000 calories of ATP energy to link one chain, urea formation costs ATP even though urea is thrown away, and ATP use in muscle can rise to about 150 times the resting rate in a short sprint. He also explains why glycogen is the best anaerobic fuel: it arrives already phosphorylated, so it saves one ATP per glucose.',
  'Where the body stores energy, and what the brain needs': 'Guyton points out that the body’s energy store is mostly fat because it is so compact, whereas the carbohydrate store is limited to a few hundred grams of glycogen. He adds that the brain normally uses only glucose, because the blood–brain barrier is poorly permeable to fatty acids, and that this is why a low blood sugar disturbs thinking so quickly.',
  'Measuring metabolic rate: the energy equivalent of oxygen and the RQ': 'Guyton compares direct calorimetry, which measures the heat leaving an insulated chamber, with the indirect method, and gives the useful rule that the body releases about 4.8 kilocalories for each litre of oxygen used whatever the food. He also shows that the RQ of a person who is converting carbohydrate to fat can rise above 1.0.',
  'The basal metabolic rate and what changes it': 'Guyton lists the many things that change metabolic rate, from thyroid hormone, which can double the rate, to male sex hormone, growth hormone, sleep, malnutrition and fever, and he expresses it per square metre of body surface to compare people of different size. He notes that after food the rate stays raised for three to twelve hours.',
  'Fat in the blood and the fat stores': 'Guyton describes how fat is carried in lipoproteins and adds that fatty acids released from adipose tissue are used by most tissues within minutes, since their blood half-life is only a few minutes. He also notes that cholesterol absorbed into the lymph returns to the bloodstream by the thoracic duct.',
  'Protein, amino acids and nitrogen balance': 'Guyton explains that body proteins are in constant turnover, with a small obligatory loss of protein every day even in fasting, and that the essential amino acids in the diet are what limit protein synthesis. He relates the daily minimum protein need to this obligatory loss.',
  'Hunger, satiety and the control of appetite': 'Guyton describes the hypothalamic feeding and satiety centres and the neurons that make the signals that stimulate or suppress eating, and he explains why the stomach, the intestine and the fat stores all send messages, such as ghrelin, peptide YY and leptin, which together control the amount eaten and how much energy is spent.',
  'Fasting and the use of fuels': 'Guyton follows the sequence in starvation: first liver glycogen, then a shift to fat, and finally ketone bodies for the brain, which greatly reduces the daily protein loss. He adds that death usually comes when the fat stores are gone and the body protein fails.',
  'Normal body temperature, core and shell': 'Guyton notes that the body temperature is held between narrow limits, normally a few tenths of a degree around 37 °C, and compares oral, rectal and axillary readings. He also describes the core as the deep tissues and the skin as a shell, whose temperature follows the surroundings and which is protected by insulation.',
  'Heat production': 'Guyton lists the contributors to heat production: the basal metabolism, the extra from muscle activity, the effect of thyroxine and the sympathetic nervous system, and the specific dynamic action of food. He adds that adults have almost no brown fat, so chemical thermogenesis raises their heat production by only 10 to 15 per cent, whereas in infants it can double it, and that shivering can raise heat production four- to five-fold.',
  'Heat loss: radiation, conduction, convection and evaporation': 'Guyton gives the shares of heat loss in a comfortable room, roughly 60 per cent by radiation, 15 per cent by conduction to objects and air and about 22 per cent by evaporation, and explains that the insensible loss of water through the skin and lungs, about 600 to 700 millilitres a day, takes heat away without our noticing. He explains that convection is increased by wind and that clothing works by trapping still air.',
  'Sweating and acclimatisation to heat': 'Guyton explains that the sympathetic nerves to the sweat glands are cholinergic, that sweat is formed in two steps with the duct reabsorbing sodium and chloride, and that an unacclimatised person seldom sweats more than about a litre an hour, while after weeks in the heat the maximum can reach 2 to 3 litres an hour, with aldosterone reducing the salt content of the sweat.',
  'The hypothalamic thermostat and the thermoreceptors': 'Guyton describes the temperature-sensitive neurons in the preoptic area and explains that the skin receptors, with more cold than warm receptors, supply the anticipatory signal to the posterior hypothalamus. He also gives the pain thresholds, which start at about 45 °C for heat.',
  'Responses to heat and to cold': 'Guyton explains that overheating switches off the sympathetic vasoconstriction of the skin so that skin blood flow can rise many-fold, and that in the cold the vessels constrict, hair stands up, which is of little use in humans, and shivering begins from the shivering centre in the posterior hypothalamus. He also stresses that behaviour is a powerful part of body temperature control.',
  'Fever': 'Guyton explains that pyrogens from bacteria or from white blood cells act through interleukin-1 and prostaglandin E2 to raise the thermostat set point, that the chill is the body acting to reach the new set point, and that antipyretics such as aspirin lower the fever by blocking prostaglandin formation. He adds that a fever of 40 °C or more is dangerous.',
  'Heat stroke and hypothermia': 'Guyton separates heat exhaustion from heat stroke, with the latter occurring above about 40 °C when the thermoregulation mechanisms fail and which can be fatal because of damage to the brain, liver and kidneys. For cold he explains that the regulating ability is lost when the body is cooled far below normal, so that the person cannot rewarm without help.',
};
for (const lesson of lessons) for (const section of lesson.sections) section.note = NOTES[section.title];
