// The easy-reading text of this topic (Settings → Easy reading, data/easy-reading/index.ts): lesson id → section index → paragraphs.
// The notes everyone else reads are in data/teaching/. Line syntax: data/lesson-marks.ts. Written with scripts/reading/apply.mjs.
import type { Teaching } from '@/data/teaching/types';

export const teaching: Teaching = {
  "physiology-practicals-1": {
    "0": [
      "==The **haematocrit** is the percentage of the blood volume that is red cells.== It is also called the **packed cell volume (PCV)**, because the cells are packed by centrifuging.",
      "### 1. What the number means\nBlood is cells suspended in plasma. By volume, nearly all the cells are red cells.\n@@ 45% | In every 100 mL of blood, **45 mL** is red cells. **55 mL** is plasma and everything else.",
      "### 2. Why it matters\n- Each red cell is a bag of haemoglobin. More red cells in a volume of blood can carry more oxygen.\n- It is a quick and cheap screening test.\n- **Women have a lower value than men.** They lose blood in menstruation, and lack the androgen drive to make red cells.",
      "!! It measures a *proportion*, not a count. **Dehydration** lowers plasma, so it can raise the value with no real increase in red cells."
    ],
    "1": [
      "==The aim is a clean sample of free-flowing blood that will not clot.==",
      "### 1. The steps and why\n| Step | Why |\n| **Palpate** the finger | To choose a fleshy site with good blood flow |\n| **Disinfect and let it dry** | The alcohol would dilute the blood and sting |\n| **Prick** with a sterile lancet | |\n| **Wipe away the first drop** | It is mixed with tissue fluid and disinfectant |\n| **Fill a heparinised tube**, tilted to about 45° | **Heparin** stops clotting. The tilt lets blood run in by capillary action without trapping air. |\n| **Stop at about three quarters full** | |\n| **Push the empty end into Cristaseal clay** | It makes a plug |\n| **Lancet into the sharps box, plaster on the finger** | Safety |"
    ],
    "2": [
      "==Spin the tube with the **sealed end outward**, so that the cells pack against the plug.== Spinning drives heavier parts away from the centre. If the open end pointed outward, the cells would escape.",
      "### 1. Spinning\n- Note the **groove number**, so that you can find the tube again, and keep the centrifuge balanced.\n- Spin for **5 minutes at 5000 rpm**.",
      "### 2. The three layers\n>> **Plasma** :: Straw-coloured, at the top\n>> **Buffy coat** :: Thin and grey-white. White cells and platelets.\n>> **Packed red cells** :: Dark red, at the sealed end",
      "### 3. Reading the result\n:: With the special reader | Put the bottom of the red cells on the base line. | The top of the plasma meets the top line. | The line across the top of the red cells gives the percentage.\n:: With a ruler | Red cell length ÷ whole blood length × 100. | 18 mm ÷ 40 mm × 100 = **45%**."
    ],
    "3": [
      "==Too low means **anaemia**. Too high means **polycythaemia**, *or* dehydration.==",
      "### 1. Low or high?\n| | Below normal: anaemia | Above normal: polycythaemia |\n| **Causes** | Blood loss, too little iron, vitamin B12 or folate, destruction of red cells, or bone marrow failure | Living at altitude, smoking, **polycythaemia vera** |\n| **Effects** | Pale, tired, and breathless on exertion, because less oxygen is carried | Thicker blood (more **viscous**) and a risk of clotting |",
      "!! **False alarm:** Dehydration lowers plasma and raises the percentage, without more red cells.",
      "### 2. Do not read it alone\nUse it together with the haemoglobin concentration, the red cell count and the doctor’s examination of the patient."
    ]
  },
  "physiology-practicals-2": {
    "0": [
      "==The heart starts its own beat, in the **SA node**. Nerves only change its *speed*.==",
      "### 1. The SA node\n- It is a small patch of special muscle in the wall of the right atrium.\n- It depolarises *faster* than any other part, so it sets the rate.\n- Left alone, it would fire about **100** times a minute.",
      "### 2. The two nerves\n| | Vagus (cranial nerve X) | Sympathetic |\n| **Type** | Parasympathetic | From the spinal cord |\n| **Goes to** | SA node and AV node | The heart |\n| **Releases** | **Acetylcholine** | **Noradrenaline** |\n| **Effect** | *Slows* the heart | *Speeds* it up |\n| **Strongest** | At rest | In exercise and fear |",
      "!! The resting heart rate is about **70**, lower than the SA node’s own 100. The heart is held back by **vagal tone**."
    ],
    "1": [
      "==Strong **vagus** stimulation first *stops* the frog heart. Then the heart starts again.==",
      "### 1. The set-up\n@@ Oscilloscope | It shows each beat\n@@ Baseline | **61** contractions a minute\n@@ Stimulator | It sends strong, repeated electrical pulses to the vagus\n@@ Prediction | The heart will slow. The vagus does carry signals that decrease the rate.",
      "### 2. What was recorded\n>> One contraction near **1.6** seconds\n>> Flat line from about **2 to 5** seconds :: The heart stands still\n>> It restarts :: Contractions about every **1.5** seconds",
      "!! It restarts *even though the stimulation continues*. The nerve cannot hold the heart still for long."
    ],
    "2": [
      "==Strong vagal stimulation can **stop** the heart for a few seconds. Then **vagal escape** starts it again.==",
      "### 1. How the vagus stops it\n>> Acetylcholine opens **potassium** channels in the SA node\n>> The node is hyperpolarised\n>> It takes longer to reach threshold :: The heart slows\n>> (very strong stimulation) It never reaches threshold :: The heart **stops**\nThis can happen with a blow to the neck, violent vomiting or a vagal reflex.",
      "### 2. Vagal escape\n>> The heart stands still, and blood pressure falls\n>> Sympathetic reflexes || Other pacemaker cells\n>> They take over from the silent SA node\n>> The heart beats again\nThis is a *protection* against a fatal arrest.",
      "!! Do not confuse it with **fibrillation**, which is random, useless twitching of heart muscle."
    ]
  },
  "physiology-practicals-3": {
    "0": [
      "==Drugs that change the heart rate *copy* or *block* **acetylcholine** or **noradrenaline**.==",
      "### 1. The two systems\n| | Cholinergic | Adrenergic |\n| **Messenger** | Acetylcholine | Noradrenaline, and adrenaline (epinephrine) from the adrenal medulla |\n| **Nerves** | Parasympathetic | Sympathetic |\n| **Heart** | *Slows* | *Faster and stronger* |",
      "### 2. How adrenaline speeds the heart\n>> It binds **β1-adrenergic receptors**\n>> The SA node reaches threshold faster\n>> More action potentials :: The heart beats faster || The force of contraction also increases",
      "### 3. Two words to know\n@@ Agonist | It *activates* a receptor\n@@ Antagonist | It *blocks* a receptor"
    ],
    "1": [
      "==**Epinephrine** and **atropine** raised the rate. **Pilocarpine** and **digitalis** lowered it.==",
      "### 1. The results\n| Drug | What it is | Beats a minute |\n| **Start** | | **59** |\n| **Epinephrine** | β1 agonist. It copies the sympathetic system. | **78** |\n| **Atropine** | Acetylcholine *antagonist*. It blocks muscarinic receptors. | **69** |\n| **Pilocarpine** | Acetylcholine *agonist*. It copies the vagus. | **44** |",
      "### 2. Two roads to a faster heart\n:: Epinephrine | It pushes the **accelerator**.\n:: Atropine | It takes the foot off the **brake**. | Without the vagus, the SA node runs faster."
    ],
    "2": [
      "==**Digitalis** makes each beat *stronger* and the heart rate *slower*.== It comes from the **foxglove** plant. It is also known as digoxin or digitoxin, and is a **cardiac glycoside**.",
      "### 1. In the experiment\n- The rate fell from **59** to **41**, the *lowest* of all the chemicals.\n- The beats were large and widely spaced.",
      "### 2. Why this helps a failing heart\n| Effect | Benefit |\n| **Slower rate** | More time to fill, so more venous blood returns |\n| **Stronger beat** | A bigger stroke volume |",
      "!! The lab report left this question unanswered. The correct choice is **increased force of contraction and decreased heart rate**."
    ]
  }
};
