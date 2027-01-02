// The easy-reading text of this topic (Settings → Easy reading, data/easy-reading/index.ts): lesson id → section index → paragraphs.
// The notes everyone else reads are in data/teaching/. Line syntax: data/lesson-marks.ts. Written with scripts/reading/apply.mjs.
import type { Teaching } from '@/data/teaching/types';

export const teaching: Teaching = {
  "metabolism-and-temperature-1": {
    "0": [
      "==Cells cannot use the energy of food directly. It is first moved into **ATP**.== ATP is adenosine triphosphate.",
      "### 1. From food to work\n>> Carbohydrates, fats and proteins are oxidised\n>> Their energy is moved into **ATP**\n>> ATP powers the cell :: Building proteins, contracting muscle, moving ions against gradients, secreting and conducting impulses\nEach of its two terminal phosphate bonds holds about **12,000 calories per mole** in the body. This can drive nearly any reaction, so ATP is the cell’s *energy currency*.",
      "### 2. What powers muscle, and for how long\n| Source | How it works | How long |\n| **ATP** itself | A small pool, about 5 mmol/L | About a **second** of maximal contraction |\n| **Phosphocreatine** | 3 to 8 times more abundant, with a slightly richer bond. It gives its phosphate to ADP almost instantly. | With ATP, **5 to 10 seconds** of maximal effort |\n| **Glycolysis** | In the cytoplasm, with *no oxygen*. It gives **2 ATP** per glucose (3 from glycogen). It is fast, but makes lactic acid. | Up to a **minute or two** |\n| **Oxidative metabolism** | In the mitochondria. It starts slowly but gives far more ATP. | As long as fuel (mainly fat) and oxygen last |",
      "!! ATP and phosphocreatine together are called an **ATP buffer**, because the ATP level stays nearly constant."
    ],
    "1": [
      "==**Fat** is by far the biggest **energy** store.==",
      "### 1. Compare the fuels\n| | Fat | Carbohydrate | Protein |\n| **Energy** | About **9** kcal per gram | About **4** | About **4** |\n| **How much is stored** | *Weeks* of energy, without much water | About a *day*, as glycogen in liver and muscle | Not a store. It is working tissue. |\n| **When it is used** | | | Only in need, such as prolonged fasting |",
      "### 2. The brain is different\n- Most tissues can burn fat or glucose.\n- ==Neurons normally burn **glucose** almost exclusively==, and cannot make or store much. So the brain depends most on a constant supply from the blood.\n- A fall in glucose shows first as *confusion* and then as *coma*.\n- **Glucagon, cortisol and adrenaline** defend the glucose level.\n- Only in prolonged fasting does the brain adapt to use **ketone bodies** as well."
    ],
    "2": [
      "==Almost all the energy of metabolism ends as **heat**, so the metabolic rate can be measured.==",
      "### 1. Two ways to measure it\n:: Direct | A **calorimeter** catches the heat a person gives off. | Accurate but awkward.\n:: Indirect | A **spirometer** measures the oxygen used. | This is enough, because each litre of oxygen releases about **4.8 kcal** with any food. | That number is the **energy equivalent of oxygen**.",
      "### 2. The respiratory quotient (RQ)\n==RQ is the carbon dioxide made, divided by the oxygen used.== It tells you which fuel the body is burning.\n| Fuel | RQ | Why |\n| **Carbohydrate** | **1.0** | Glucose already has the oxygen to turn all its carbon into CO₂ |\n| **Fat** | About **0.7** | It has little oxygen, so more inhaled oxygen is used for each CO₂ |\n| **Protein** | About **0.8** | |\n| **Mixed diet** | About **0.82** | |",
      "!! Oxygen use, the RQ and the **nitrogen lost in urine** together give the energy used and the fuel mix. The nitrogen corrects for protein."
    ],
    "3": [
      "==The **basal metabolic rate (BMR)** is the energy needed just to stay alive: heart, breathing, ion pumps and brain.==",
      "### 1. The standard conditions\n- Physical and mental rest\n- Awake and lying down\n- A comfortable room\n- **12 hours** after the last meal",
      "### 2. The numbers\n@@ Young adult man | About **65 to 70 kcal per hour**, near 1,600 to 1,700 per day\n@@ Women | Somewhat lower, because they have more fat and less metabolically active tissue for their size",
      "### 3. What raises the metabolic rate\n| Cause | Effect |\n| **Muscular activity** | The biggest. It raises the rate many-fold in hard exercise. |\n| **Thyroid hormones** | They raise almost every cell. BMR is high in hyperthyroidism and low in hypothyroidism. |\n| **Sympathetic stimulation and adrenaline** | Raise it |\n| **Fever** | About **13%** for each degree Celsius |\n| **Eating** (specific dynamic action) | Protein raises heat by about **30%** of its energy. Carbohydrate and fat raise it far less. |\n| **High body temperature, or a cold environment** | Oxygen use increases. In the cold the body must make extra heat. |\nAge, growth, pregnancy and body surface area matter too. So the rate is often given *per square metre* of body surface."
    ]
  },
  "metabolism-and-temperature-2": {
    "0": [
      "==Fat does not dissolve in plasma, so it travels in **lipoproteins** or on **albumin**.==",
      "### 1. The two ways\n| | In lipoproteins | On albumin |\n| **What** | Triglycerides and cholesterol esters | Free, non-esterified **fatty acids** |\n| **From** | The gut, in **chylomicrons**, with absorbed cholesterol | The fat **stores** |\n>> Intestinal cells pack fat and cholesterol into chylomicrons\n>> Lymphatics\n>> Thoracic duct\n>> Blood",
      "### 2. The fat store is active\n| Releases fat (**hormone-sensitive lipase** on) | Stores fat |\n| Sympathetic nerves and adrenaline | **Insulin** |\n| Glucagon | |\n| Growth hormone | |\n| Cortisol | |\n| Low insulin, as in fasting | |\n!! This is why more sympathetic activity, as in exercise or cold, mobilises fat for fuel."
    ],
    "1": [
      "==Protein is *not* a fuel store. Every protein has a job, and is always being broken down and rebuilt.==",
      "### 1. Why we need amino acids all the time\n- To make new protein, in growth, repair and pregnancy.\n- To replace protein that is damaged or worn out.\n- **Essential** amino acids cannot be made in the body. They must come from the diet.",
      "### 2. Nitrogen balance\nNitrogen is found in the body essentially only in amino acids. So it is a good measure of protein turnover. ==Balance is the nitrogen *eaten* against the nitrogen *lost*, mostly as urea in the urine.==\n| Balance | When |\n| **Equal** | A healthy adult |\n| **Positive** | Growth, pregnancy and recovery |\n| **Negative** | Starvation, wasting disease or a protein-free diet. Tissue protein is being burnt. |"
    ],
    "2": [
      "==The **hypothalamus** sets appetite.==",
      "### 1. The two centres\n:: Lateral hypothalamus | The **feeding** centre.\n:: Ventromedial nucleus | The **satiety** centre. | It switches feeding off when enough has been eaten.",
      "### 2. What they listen to\n| Signal | Effect |\n| **Blood glucose and amino acids** | They show the state of the body |\n| **Stretch of the stomach** | It shows how full it is |\n| **Leptin**, from fat cells in proportion to the fat store | It *reduces* **appetite** and raises energy use |\n| **Ghrelin**, from the empty stomach | It *increases* appetite |\n| **A cold environment** | Appetite *increases*, because more heat is needed |\n| **A hot environment** | Appetite tends to fall |",
      "### 3. Weight\n@@ Intake is more than use | The extra is stored as fat, and weight rises\n@@ Use is more than intake | The stores are used, and weight falls"
    ],
    "3": [
      "==Between meals the **liver** holds the blood glucose.==",
      "### 1. As fasting goes on\n>> Insulin falls and glucagon rises\n>> The liver breaks down **glycogen** :: It runs out in about a day\n>> The liver makes *new* glucose :: From amino acids, lactate and glycerol\n>> Most tissues burn **fatty acids** :: This saves glucose for the brain and red cells\n>> (prolonged starvation) The liver makes **ketone bodies** :: The brain uses them in place of much of its glucose",
      "### 2. Why ketone bodies save life\nLess body protein has to be broken down for gluconeogenesis. This is why a person can survive *weeks* without food. Protein loss still goes on slowly. When the fat is gone, body protein is consumed, with fatal results."
    ]
  },
  "metabolism-and-temperature-3": {
    "0": [
      "==The **core** stays at about **37 °C**. The **shell** changes with the surroundings.==",
      "### 1. Core and shell\n| | Core | Shell |\n| **What** | The brain, thorax and abdominal organs | The skin and limbs |\n| **Temperature** | Constant, on average about **36.9 °C** | Cooler, and it varies |\n- Rectal temperature is a little *higher* than oral.\n- Axillary temperature is *lower*.\nThe body’s ability to control its own temperature is called **thermoregulation**.",
      "### 2. The **core temperature** is not perfectly fixed\n- **Daily (circadian) rhythm:** About 0.5 to 1 °C. It is lowest in the early morning and highest in the late afternoon.\n- **It rises in** exercise, in the second half of the menstrual cycle, and in fever.",
      "### 3. Why 37 °C?\nNerve cells and enzymes work best close to it.\n@@ Too high | Proteins are denatured\n@@ Too low | Metabolism and nerve conduction slow down"
    ],
    "1": [
      "==**Cellular respiration** is the most important heat source in the body.==",
      "### 1. Where heat is made\n:: At rest | The liver, brain and heart. | The skeletal muscles, by their sheer mass.\n:: In exercise | Muscle can multiply heat **production** many-fold.",
      "### 2. Three ways to make more heat\n1. Muscular activity.\n2. Hormones. **Thyroxine** and **adrenaline** raise metabolism. This is **chemical thermogenesis**.\n3. Eating.",
      "### 3. In the cold: shivering\n==Shivering is the most potent way to make more heat.==\n- It is a rapid, involuntary, rhythmic tremor of skeletal muscle, driven from the **hypothalamus**.\n- The muscle does no external work, so *all* the energy becomes heat.\n- Heat production can rise **four- to five-fold**.",
      "### 4. Infants use brown fat\nThey can hardly shiver. Brown fat has more mitochondria and a large blood supply. Its mitochondria are **uncoupled**, so oxidation gives heat instead of ATP."
    ],
    "2": [
      "==Heat leaves the skin in **four** ways.==",
      "### 1. The four ways\n| Way | How | Needs cooler surroundings? |\n| **Radiation** | Infrared rays to cooler objects. It is the greater part, about **60%**, in a comfortable room. | Yes |\n| **Conduction** | Directly to objects or air that touch the skin | Yes |\n| **Convection** | Warmed air moves away | Yes |\n| **Evaporation** | Each gram of water takes away about **0.58 kcal** | **No** |",
      "### 2. When it is hot\n>> The surroundings get warmer\n>> Radiation, conduction and convection fall :: They stop at about skin temperature\n>> Evaporation increases\n>> (above about **34 °C**) Evaporation is the *only* way left\n!! In very humid air, sweat cannot evaporate, and cooling fails.",
      "### 3. Evaporation has two parts\n- **Insensible loss** from the skin and lungs, all the time. It is about 600 to 700 ml a day.\n- **Sweating**, when needed.",
      "### 4. What else changes heat loss\n@@ Dilated skin vessels | More warm blood reaches the skin, so *more* heat is lost\n@@ Constricted skin vessels | Heat loss is cut off\n@@ Clothing and fat | They insulate. Clothing traps a layer of air."
    ],
    "3": [
      "==**Sweating** is controlled by sympathetic nerves that release **acetylcholine**.== This is unusual. Most sympathetic fibres release noradrenaline.",
      "### 1. How it works\n>> The body is too warm\n>> The hypothalamus sends signals\n>> **Cholinergic sympathetic** fibres\n>> Sweat glands :: They make a dilute solution of sodium chloride\n>> Sweat evaporates and removes heat",
      "### 2. Getting used to heat (**acclimatisation**)\nIt takes one to several weeks. It protects against heat illness.\n- The maximal sweating rate *increases*.\n- Sweating starts at a *lower* body temperature.\n- **Aldosterone** lowers the salt in sweat, so less sodium is lost."
    ]
  },
  "metabolism-and-temperature-4": {
    "0": [
      "==Body temperature works like a thermostat. The control centre is the **hypothalamus**.==",
      "### 1. The thermostat\n>> **Preoptic area** of the anterior hypothalamus :: Its neurons sense the temperature of the blood\n>> **Posterior hypothalamus** :: It adds information from the skin and spinal cord\n>> (compares with the **set point**, about 37 °C) Too hot :: Heat-loss mechanisms || Too cold :: Save heat and make heat",
      "### 2. The sensors\nThermoreceptors are in the skin, the deep tissues and the hypothalamus.\n- The skin has *more cold* receptors than warm receptors.\n- Warm receptors respond up to about **45 °C**. Above that, pain receptors are excited and tissue damage begins.\n!! Signals from the skin let the body respond *before* the core temperature has changed at all."
    ],
    "1": [
      "==Too hot: skin blood flow rises and sweating starts. Too cold: skin vessels close and shivering starts.==",
      "### 1. The **responses**\n| | Overheated | Overcooled |\n| **Skin vessels** | Sympathetic tone is switched off, so they open and blood flow *increases* | Sympathetic nerves constrict them, so heat loss is cut |\n| **Sweating** | Activated | Reduced |\n| **Heat production** | Reduced | Shivering and chemical thermogenesis |\n| **Hairs** | | **Piloerection**. It is of little use in humans, but it traps air in furry animals. |\n| **Behaviour** | Seek shade, remove clothes | Curl up, put on clothes |",
      "!! **Note:** In the cold, only *shivering* and *increased muscle tone* use muscle contraction. Reduced sweating does not."
    ],
    "2": [
      "==**Fever** is a rise in the **set point**. The thermostat has *not* failed.==",
      "### 1. How fever starts\n>> **Pyrogens** :: Such as bacterial endotoxin, or interleukin-1 from white cells\n>> **Prostaglandin E₂** acts on the hypothalamus\n>> The set point rises :: Perhaps to 39 or 40 °C\n>> The body acts as if it were too *cold* :: Shivering, closed skin vessels and the “**chill**”\n>> The new temperature is reached and then regulated normally",
      "### 2. How it ends\n>> The cause is removed, or pyrogens are blocked\n>> The set point returns to normal\n>> The body acts as if it were too *hot* :: Skin vessels open and sweating begins, the “**crisis**”",
      "### 3. Aspirin\nIt blocks prostaglandin synthesis, which restores the set point. So it lowers fever."
    ],
    "3": [
      "==In **heat stroke** temperature control fails. In **hypothermia** the body cools below about 35 °C.==",
      "### 1. Heat stroke or heat exhaustion?\n| | Heat stroke | Heat exhaustion |\n| **Cause** | Heat made or gained is more than heat lost | Loss of water and salt |\n| **Skin** | **Hot and dry**, as sweating has stopped | Sweating continues |\n| **Signs** | High metabolic rate. The core may exceed **41 °C**. Brain and other organ cells are damaged. | Weakness and a fall in blood pressure |\n| **How serious** | A medical emergency. *Cool at once.* | Milder |",
      "### 2. Hypothermia\n>> Prolonged cold\n>> Below about 35 °C :: Shivering and thinking are impaired\n>> Colder still :: Metabolic rate and heart rate fall, and the person may lose consciousness\n>> Very cold :: The heart can stop",
      "!! **Most at risk:** People who are very old, very young or drunk. Their thermoregulation is poorer."
    ]
  }
};
