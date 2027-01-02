// The easy-reading text of this topic (Settings → Easy reading, data/easy-reading/index.ts): lesson id → section index → paragraphs.
// The notes everyone else reads are in data/teaching/. Line syntax: data/lesson-marks.ts. Written with scripts/reading/apply.mjs.
import type { Teaching } from '@/data/teaching/types';

export const teaching: Teaching = {
  "biochemistry-practicals-1": {
    "0": [
      "==A **spectrophotometer** compares the light that goes in with the light that comes out. The difference is the **absorbance**.== Dissolved coloured molecules take up some of the light.",
      "### 1. What makes absorbance bigger?\n:: More concentrated | Twice the concentration has twice as many molecules in the beam. | So it absorbs *twice* as much.\n:: Wider cuvette | Twice the width gives the light twice as many molecules to meet. | So it absorbs *twice* as much.",
      "### 2. The Beer–Lambert law\n==Absorbance = absorptivity × concentration × path length==\n@@ ε (**molar absorptivity**) | A property of the compound at *one* wavelength. So each assay is read where its coloured product absorbs best.\n@@ Path length | A standard cuvette is **1 cm**, so it drops out. The law becomes **A = εc**.",
      "!! The straight line breaks down at *high* concentrations. Standards and unknown must all be in the range where the law is valid."
    ],
    "1": [
      "==There is more than one way to turn an absorbance into a concentration. A **calibration curve** is the most reliable when the absorptivity is not known.==",
      "### 1. Which way to choose\n| Way | When | How |\n| **Beer–Lambert equation** | The absorptivity *is* known | It gives the answer directly |\n| **Calibration curve** | It is *not* known | Measure standards, plot absorbance against concentration, and read the unknown from the line |\n| **Calibration factor** | A shortcut | Divide each standard’s concentration by its absorbance. Average them. Multiply the unknown’s absorbance by the factor. |\n| **Single standard** | A quick shortcut | C2 = A2 × C1 ÷ A1, from C1 : A1 = C2 : A2 |",
      "### 2. Why a graph is more convincing\n- A straight line through the points *proves* that Beer’s law is valid over that range.\n- The single standard relies on **one** point. It assumes that the line passes through zero."
    ],
    "2": [
      "==Standards are made by **diluting** a stock solution. The amount of glucose is the same before and after.==",
      "### 1. The equation\n@@ CiVi = CfVf | Initial concentration × initial volume = final concentration × final volume\n@@ **Dilution factor**, d | Final volume ÷ initial volume. It is also initial concentration ÷ final concentration.",
      "### 2. Example: 5 mL of a 20-fold dilution\n>> Stock = 5 ÷ 20 = **0.25 mL**\n>> Diluent = 5 − 0.25 = **4.75 mL**",
      "### 3. The four standards\nThe stock is 10.0 g/L. The molar mass of glucose is **180.16** g/mol. To get mmol/L, divide g/L by 180.16 and multiply by 1000.\n| g/L | mmol/L |\n| 0.5 | 2.78 |\n| 1.0 | 5.55 |\n| 2.0 | 11.10 |\n| 4.0 | 22.20 |\n!! Plot the **mmol/L** values. Clinical glucose results are reported in mmol/L."
    ],
    "3": [
      "==Glucose has *no colour*, so **two linked enzyme reactions** turn it into a red dye.==",
      "### 1. The two reactions\n>> Glucose + oxygen + water\n>> (**GOD**, glucose oxidase) Gluconic acid || **Hydrogen peroxide**\n>> (**POD**, peroxidase, joins 4-aminophenazone with phenol) **Red quinonimine dye**",
      "### 2. Why it works\n- *One* glucose gives *one* hydrogen peroxide. So the red colour is proportional to the glucose.\n- The absorbance rises in a straight line with concentration.\n- The enzyme is **specific for glucose**. Older reducing-sugar tests also respond to other sugars, so this is more reliable for blood glucose."
    ],
    "4": [
      "==Every tube is treated the same, so the *only* difference is the amount of glucose.==",
      "### 1. The steps\n>> **20 µL** of standard or sample\n>> (+ **2 mL** of enzyme reagent) Mix\n>> (**10 minutes** at room temperature) The colour develops fully\n>> Read at **520 nm**\nThe unknown X1 is treated exactly like the standards. This makes the graph a fair comparison.",
      "### 2. The blank\nIt has reagent but *no* glucose. Set the spectrophotometer to zero with it. This removes the absorbance of the reagent and the tube.",
      "!! Pipette the small 20 µL very carefully. Any error is *multiplied* when you read the graph."
    ],
    "5": [
      "==Draw *one* best-fit straight line, with about as many points above it as below. Do not join the dots.==",
      "### 1. The axes\n@@ Horizontal | Concentration, the thing you chose\n@@ Vertical | Absorbance, the thing you measured\n@@ **Gradient** | Absorbance per mmol/L\n@@ Equation | A = gradient × concentration + intercept\n@@ Intercept | Near zero if the blank was set correctly",
      "### 2. Finding X1\n- Find its absorbance, move across to the line, then down to the concentration axis.\n- *Or* divide its absorbance by the gradient.",
      "### 3. If the sample was diluted first\n**Example:** 2 mL of glucose solution is added to 10 mL of diluent.\n>> Total volume = 12 mL\n>> Dilution factor = 12 ÷ 2 = **6**\n>> The original solution is *six times* stronger than the reading",
      "### 4. A worked example\n>> Absorbance 0.30, gradient 0.030 per mmol/L\n>> 0.30 ÷ 0.030 = **10 mmol/L** in the tube\n>> 10 × 6 = **60 mmol/L** in the original solution"
    ]
  },
  "biochemistry-practicals-2": {
    "0": [
      "==Fats do not dissolve in water, so they travel with proteins in particles called **lipoproteins**.==",
      "### 1. The lipoproteins\n| Particle | What to know |\n| **Chylomicrons** | The *largest and lightest*. They carry dietary triglyceride from the gut. |\n| **VLDL** | It takes triglyceride made in the liver to the tissues |\n| **IDL** | VLDL that has given up some fat |\n| **LDL** | It comes from IDL. It is *rich in cholesterol*. |\n| **HDL** | The *smallest and densest* |",
      "### 2. The **lipid profile**: four measurements\n1. Total cholesterol\n2. HDL cholesterol\n3. LDL cholesterol\n4. Triglycerides",
      "!! The sample is taken after **fasting**. A meal raises the triglyceride in chylomicrons, and this would distort both the triglyceride and the calculated LDL."
    ],
    "1": [
      "==Both lipid assays end in the same **red quinonimine dye** as the glucose assay.==",
      "### 1. The reactions\n| Cholesterol | Triglyceride |\n| An **esterase** frees cholesterol from its esters | **Lipase** breaks it into glycerol and fatty acids |\n| **Cholesterol oxidase (CHOD)** makes hydrogen peroxide | **Glycerol kinase** makes glycerol-3-phosphate |\n| | An **oxidase** makes hydrogen peroxide from it |\n| **Peroxidase** makes the red dye | **Peroxidase** makes the red dye |\nThe depth of colour is proportional to the lipid in the sample.",
      "### 2. The procedure\n>> **20 µL** of serum + **2 mL** of working reagent\n>> (exactly **20 minutes** at room temperature) Colour\n>> Read at **500 nm**\nA standard of **200 mg/dL** is run alongside."
    ],
    "2": [
      "==The unknown is found by **proportion** to the standard.==",
      "### 1. The formula\nResult in mg/dL = (sample absorbance ÷ standard absorbance) × 200.",
      "### 2. Example: cholesterol\n>> (0.40 ÷ 0.495) × 200 ≈ **162 mg/dL**\n>> (× 0.0258) About **4.2 mmol/L**",
      "### 3. Changing to mmol/L\n@@ Cholesterol | The factor is 1 ÷ **38.67**\n@@ Triglyceride | The factor is 1 ÷ **88.5**\nThey differ because the molar masses differ.",
      "### 4. LDL: the **Friedewald equation**\nLDL is rarely measured directly. VLDL carries about one fifth of the triglyceride as cholesterol.\n@@ In mg/dL | LDL = TC − HDL − TG ÷ 5\n@@ In mmol/L | LDL = TC − HDL − TG ÷ **2.2**\n**Example:** TC 5.6, HDL 1.4, TG 1.7 mmol/L gives 5.6 − 1.4 − 0.77 ≈ **3.4 mmol/L**.",
      "!! It fails if the patient has *not fasted*, or if TG is above **4.5 mmol/L**. Chylomicrons then add cholesterol that VLDL does not explain."
    ],
    "3": [
      "==High total cholesterol, high LDL and *low* HDL all raise the risk of **atherosclerosis**.==",
      "### 1. What happens\n>> Plaques full of cholesterol\n>> The arteries narrow\n>> Coronary heart disease || Stroke",
      "### 2. HDL is judged the other way round\nA high HDL *protects*. Low values are poor.\n@@ Men | Below **1.0 mmol/L** is low\n@@ Women | Below **1.3 mmol/L** is low",
      "### 3. Lipids you can see on the body\n| Sign | Where |\n| **Corneal arcus** | Cholesterol round the cornea |\n| **Xanthelasma** | Flat yellow plaques on the eyelids |\n| **Xanthomata** | Fatty nodules over tendons |",
      "### 4. Other points\n- Triglycerides above about **10 mmol/L** are a risk for acute **pancreatitis**.\n- Abnormal lipids also come with liver disease.\n- **Management:** Diet and exercise first. Then drugs such as **statins** if the risk is high."
    ]
  },
  "biochemistry-practicals-3": {
    "0": [
      "==A **free radical** has an *unpaired* electron, which makes it very reactive.== Most molecules have their electrons in pairs.",
      "### 1. What it does\n>> A radical takes an electron from its neighbour\n>> The neighbour is now a radical too",
      "### 2. **Reactive oxygen species (ROS)**\nMany important radicals contain oxygen. Examples are the superoxide anion, the hydroxyl radical and the peroxyl radical.\n:: Made all the time | In small amounts. | By the mitochondrial electron transport chain. | By white cells killing bacteria.\n:: Extra comes from | Smoking and pollution. | Radiation. | Inflammation. | Some drugs.",
      "### 3. Oxidative stress\n>> Radicals are more than the defences :: Vitamins C and E, superoxide dismutase and catalase\n>> **Oxidative stress**\n>> Membranes, proteins and DNA are damaged\n>> Cardiovascular disease, cancer, neurodegeneration and ageing"
    ],
    "1": [
      "==**Lipid peroxidation** is a chain reaction in membranes, in three stages.== Membranes are rich in polyunsaturated fatty acids. Their hydrogens next to a double bond are easily removed.",
      "### 1. The three stages\n>> **Initiation** :: A radical such as hydroxyl pulls a hydrogen off. A **carbon radical** is left.\n>> **Propagation** :: It reacts with oxygen to form a **peroxyl radical**. This takes a hydrogen from the next fatty acid. A **lipid hydroperoxide** and a fresh carbon radical form, and it repeats.\n>> **Termination** :: Two radicals meet and pair, *or* an antioxidant such as **vitamin E** gives up a hydrogen and becomes a stable radical",
      "### 2. What is left behind\n>> Lipid hydroperoxides build up. They are unstable.\n>> They break into shorter aldehydes :: **Malondialdehyde** and **4-hydroxynonenal**\n>> These damage proteins and DNA || They can be *measured* as markers of peroxidation"
    ],
    "2": [
      "==Radicals are too short-lived to measure. We measure **malondialdehyde (MDA)**, a stable product they leave.==",
      "### 1. The colour reaction\n>> Lipid hydroperoxides decompose\n>> **1 MDA** + **2 TBA** (thiobarbituric acid)\n>> (heat and acid) A **pink-red** compound\n>> It absorbs strongly at about **535 nm**",
      "### 2. Why we say “TBARS”\nOther aldehydes in serum give a similar colour. So the result is **thiobarbituric acid reactive substances**, not MDA alone.",
      "### 3. What the result means\n@@ Normal here | About **41 to 261.5 nmol/dL**\n@@ Raised | More lipid peroxidation has occurred\n@@ Found in | Alzheimer’s and Parkinson’s disease, atherosclerosis and other cardiovascular disease, where oxidised lipids damage the vessel wall"
    ],
    "3": [
      "==Each reagent has a job. Together they give a clear **pink** layer to read at **535 nm**.==",
      "### 1. The steps and why\n| Step | Why |\n| **Trichloroacetic acid** | It precipitates the serum proteins, and gives the acid that MDA and TBA need |\n| **Heat at 100 °C for 30 minutes** | It drives the reaction to the pink product |\n| **Cool, add n-butanol and mix** | The pink product dissolves in this organic solvent |\n| **Centrifuge** | A clear upper layer forms, free of protein and cloudy material |\n| **Read at 535 nm** | This is the absorbance |",
      "### 2. The calculation\nConcentration = absorbance ÷ (ε × path length)\n@@ ε | 1.56 × 10⁵ L mol⁻¹ cm⁻¹\n@@ Cuvette | 1 cm\n>> 0.32 ÷ 156 000\n>> 2.05 × 10⁻⁶ mol/L\n>> **2.05 µmol/L** or **2050 nmol/L**, in the mixture read",
      "!! The serum was *diluted* in the mixture. Correct for the dilution before you compare with the reference range."
    ]
  },
  "biochemistry-practicals-4": {
    "0": [
      "==**Vitamin C** readily gives up electrons. So it is a reducing agent and an **antioxidant**.== It is a small, water-soluble molecule with a ring and several –OH groups.",
      "### 1. How it works\n>> Vitamin C gives electrons\n>> **Dehydroascorbic acid** :: It can be reduced back again\n- It neutralises free radicals in the watery parts of cells.\n- It regenerates **vitamin E** in membranes.",
      "### 2. Why we must eat it\nMost animals make it from glucose. Humans lack the last enzyme, **L-gulonolactone oxidase**.",
      "### 3. What it is needed for\n- Adding –OH to proline and lysine in **collagen**\n- Absorbing non-haem **iron**\n- Making **carnitine** and some neurotransmitters",
      "### 4. Sources and amounts\n@@ Good sources | Citrus fruit, guava, peppers and fresh vegetables\n@@ Destroyed by | Heat and long storage. Overcooked food supplies little.\n@@ Men | **90 mg** a day\n@@ Women | **75 mg** a day"
    ],
    "1": [
      "==Without vitamin C, collagen is weak. This explains **scurvy**.==",
      "### 1. Why\n>> No vitamin C\n>> The hydroxylase enzymes do not stay active\n>> Too little **hydroxyproline and hydroxylysine**\n>> No stable triple helix\n>> Weak collagen",
      "### 2. The signs\n- Swollen, bleeding gums and loose teeth\n- Easy bruising\n- Poor wound healing\n- Painful joints\n- **Anaemia**, because bleeding goes on and iron absorption is poor",
      "### 3. Good to know\n- It takes **weeks to months** to develop.\n- It was once common in sailors with no fresh food.\n- Vitamin C cures it *quickly*.\n- The practical also mentions **furunculosis**, a skin infection with repeated boils. Low vitamin C may play a part, and the vitamin is used as supportive treatment.\n- Measuring serum vitamin C shows whether the diet supplies enough."
    ],
    "2": [
      "==The assay turns vitamin C into a red **osazone**, read at **520 nm**.==",
      "### 1. The three chemical steps\n>> **1. Remove proteins** :: Ice-cold trichloroacetic acid. Proteins would make it cloudy and react with the reagent.\n>> **2. Oxidise and couple** :: Vitamin C becomes dehydroascorbic acid, then joins **2,4-dinitrophenylhydrazine** to form a **hydrazone**\n>> **3. Strong sulphuric acid** :: The hydrazone becomes a red **osazone**\nThe red colour is proportional to the vitamin C.",
      "### 2. Two details\n@@ Thiourea | It keeps the reaction specific, and prevents other substances from oxidising\n@@ Cold | Ascorbic acid is unstable. It is lost quickly at room temperature and in light."
    ],
    "3": [
      "==Follow the sequence: precipitate, spin, react, add acid, read.==",
      "### 1. The steps\n>> 1 mL serum + 1 mL ice-cold **10% TCA**\n>> (spin at **3500 rpm** for 20 minutes) Clear **supernatant**\n>> 0.5 mL of supernatant + 1 mL of **DNPH** reagent\n>> (**incubation** at **37 °C for 3 hours**) Oxidation and coupling finish\n>> Add 0.75 mL of ice-cold **65% sulphuric acid**\n>> (10 minutes) Red colour\n>> Read at **520 nm**",
      "### 2. The calculation\nConcentration = absorbance ÷ (**extinction coefficient** × path length)\n@@ ε | 4.14 × 10⁴ L mol⁻¹ cm⁻¹\n@@ Cuvette | 1 cm\n>> Absorbance 0.414 gives **10 µmol/L**\n>> (× 176.13 g/mol) **1.76 mg/L**",
      "!! Compare the result with what the recommended intake suggests. A *very low* value points to poor diet and a risk of scurvy."
    ]
  }
};
