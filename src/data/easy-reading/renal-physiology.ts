// The easy-reading text of this topic (Settings → Easy reading, data/easy-reading/index.ts): lesson id → section index → paragraphs.
// The notes everyone else reads are in data/teaching/. Line syntax: data/lesson-marks.ts. Written with scripts/reading/apply.mjs.
import type { Teaching } from '@/data/teaching/types';

export const teaching: Teaching = {
  "renal-physiology-1": {
    "0": [
      "==The **kidneys** keep the fluid round our cells *almost constant*.== That fluid needs the right amount of water, sodium, potassium and hydrogen ions, and no build-up of waste. The kidneys filter the blood all the time. Then, for each substance, they decide how much to *keep* and how much to *let go* in the urine.",
      "### 1. What they control\n| They decide how much of this leaves | So they control |\n| **Water and salt** | The **volume of the blood**, and so **blood pressure** |\n| **Acid and bicarbonate** | The **pH** of the blood |\n| **Water alone** (urine very *dilute* or very *concentrated*) | The **osmolarity** of the body fluids |",
      "### 2. They are also **endocrine organs**\nThey make **three hormone-related products**.\n| Product | When | What it does |\n| **Renin** | Blood pressure or flow to the kidney falls | It starts a hormone chain that *raises pressure* |\n| **Erythropoietin** | The blood has too little oxygen | It tells the bone marrow to make more *red cells* |\n| Active **vitamin D** | The kidney does the *final step* | The gut needs it to absorb *calcium* |",
      "### 3. After the kidney\n>> **Ureters** :: They carry urine down\n>> **Bladder** :: It stores urine until we can empty it\n>> **Urethra** :: It lets urine out\n!! The rest is only plumbing. Renal physiology is mostly about *how the kidney decides what goes into the urine*."
    ],
    "1": [
      "==Urine travels from the *outside in*. It is made in the cortex, concentrated in the medulla and collected in the pelvis.==",
      "### 1. Where the kidneys are\n- High on the back wall of the abdomen, behind the **peritoneum**, one on each side of the spine.\n- The right kidney is a little *lower*, because the liver takes up room.\n- Each is bean-shaped. A thin, tough **capsule** wraps it and holds its shape.",
      "### 2. The **hilum**\nIt is the dip on the inner side, where everything enters and leaves.\n@@ **Renal artery** | Brings blood in\n@@ **Renal vein** | Takes blood out\n@@ **Ureter** | Carries urine away",
      "### 3. Follow the urine\n>> **Cortex** :: The outer layer. It looks granular, because it is packed with filtering units.\n>> **Medulla** :: Deeper. Cone-shaped **pyramids**, with bases to the cortex and tips pointing in. Parallel tubes make them look striped.\n>> **Minor calyx** :: A small cup. Urine drips in from the tip of a pyramid.\n>> **Major calyx** :: Several minor calyces join\n>> **Renal pelvis** :: A funnel\n>> **Ureter**"
    ],
    "2": [
      "==The working unit of the kidney is the **nephron**: a *tiny filter* on a *long tube*.== Each kidney has about **a million**. Each one can make urine on its own. So if you understand one nephron, you understand the kidney.",
      "### 1. The **two kinds**\n| | **Cortical nephrons** | **Juxtamedullary nephrons** |\n| **How many** | About **85%** | About **15%** |\n| **Filter** | In the outer cortex | Deep in the cortex, *next to the medulla* |\n| **Loop** | *Short*. It barely enters the medulla. | *Long*. It goes far down into the pyramids. |\n| **Job** | Everyday filtering and reabsorbing | The power to *save water* |",
      "### 2. Why long loops matter\nThey let the kidney make **concentrated urine**, by the **countercurrent mechanism**. They have their own blood supply, the **vasa recta**. It follows the loops down into the medulla and back."
    ],
    "3": [
      "==Each nephron has **two capillary beds**, one after the other. Blood is *first filtered*, then used to *take things back*.==",
      "### 1. The path of the blood\n>> Renal artery\n>> **Afferent arteriole** :: Blood arrives\n>> **Glomerulus** :: The *first* bed. A knot of capillaries full of pores. Fluid is pushed out into the tubule.\n>> **Efferent arteriole** :: Blood leaves. It is an arteriole, *not* a vein.\n>> **Peritubular capillaries** :: Round most tubules || **Vasa recta** :: Beside the long loops",
      "### 2. Why two arterioles?\n- With an arteriole at *both* ends, the pressure in the glomerulus stays **high**. Filtration needs this.\n- The kidney can make either arteriole narrower or wider to change the pressure.\n!! The first bed is for filtering, *not* for supplying tissue.",
      "### 3. The second bed\n| | Peritubular capillaries | Vasa recta |\n| **Shape** | They wrap the tubule | Long *hairpins*, down into the medulla and up again |\n| **Job** | **Low pressure**. They take back water and solutes, and supply the kidney tissue. | They go with the loops of juxtamedullary nephrons |"
    ],
    "4": [
      "==The **filtrate** flows along *one tube*. Each part has cells shaped for its own job.== The order of the parts is also the order of the work.",
      "### 1. The path from the **glomerulus**\n>> **Bowman’s capsule** :: A double-walled cup that catches the filtrate. Capsule + glomerulus = **renal corpuscle**.\n>> **Proximal convoluted tubule** :: Coiled, in the cortex. The *heavy lifting*. It takes back most of the water and salt, and *all* the useful nutrients.\n>> **Loop of Henle** :: U-shaped. It dips into the medulla and returns. It makes the medulla *salty*.\n>> **Distal convoluted tubule** :: Coiled, in the cortex. *Hormones* fine-tune what is kept.\n>> **Collecting duct** :: Several nephrons share one. It runs down a pyramid to the renal pelvis.",
      "### 2. Two details\n- The loop has a thin descending limb. Then it has thin and thick parts of the ascending limb.\n- The collecting ducts give the pyramids their stripes.\n!! The collecting duct makes the **final decision** about water, under the control of **ADH**."
    ],
    "5": [
      "==The **distal tubule** comes back and *touches its own glomerulus*. Here the tubule senses salt and the arteriole responds.== The place is where the **afferent arteriole** enters. The special cells there form the **juxtaglomerular apparatus**.",
      "### 1. The three kinds of cell\n| Cells | Where | Job |\n| **Macula densa** | A patch of crowded *tubule* cells | It checks the **sodium chloride** coming from the loop |\n| **Juxtaglomerular (granular) cells** | Wall of the *afferent arteriole*. Changed smooth muscle. | They store and release **renin** |\n| **Extraglomerular mesangial (lacis) cells** | *Between* them | They probably pass messages, by gap junctions |",
      "### 2. What the salt says\n@@ *Too much* salt | Filtration is probably too fast\n@@ *Too little* salt | Filtration or blood pressure is probably too low",
      "### 3. When renin is released\n>> Pressure in the arteriole falls || The macula densa signals low salt\n>> Granular cells release **renin**\n>> The **renin–angiotensin system** starts\n!! This is how the kidney controls its own filtration *and* the body’s blood pressure."
    ]
  },
  "renal-physiology-2": {
    "0": [
      "==Urine is made in **three steps**: *filter*, *take back*, *add*.==",
      "### 1. The three steps\n>> **Glomerular filtration** :: A large volume of plasma is pushed out of the blood into the tubule\n>> **Tubular reabsorption** :: The body takes back what it wants\n>> **Tubular secretion** :: A few extra substances go from blood into the tubule\n>> Urine :: What is left",
      "### 2. The filter has **three layers**\nFiltration is only physical, like water squeezed through a sieve. It does *not* choose what is useful. It only lets through what is *small enough*.\n| Layer | What it does |\n| **Capillary endothelium** | Full of pores (**fenestrations**). It stops *blood cells*. |\n| **Basement membrane** | A mesh that holds back *large proteins* |\n| **Podocytes** | Cells of Bowman’s capsule. Their foot processes lock together and leave narrow **filtration slits**. |",
      "### 3. Charge matters too\nEach layer has **negative charges**. They push away negative molecules such as **albumin**. So even small **plasma proteins** hardly pass.",
      "### 4. What comes through\nThe filtrate is **plasma without its proteins**. It has water, salts, glucose, amino acids and wastes, at about the same concentration as plasma.\n!! **Protein in the urine** means this barrier is *damaged*."
    ],
    "1": [
      "==Filtration is a balance. *One* force pushes out and *two* push back.==",
      "### 1. The forces\n| Force | Direction | Size |\n| **Blood pressure inside the glomerulus** | *Out* | About **55 mmHg** |\n| Osmotic pull of **plasma proteins** | *Back* | About **30 mmHg** |\n| Pressure of fluid in **Bowman’s capsule** | *Back* | About **15 mmHg** |\n**Net filtration pressure** = 55 − (30 + 15) = **10 mmHg**.",
      "### 2. Why is the push so high?\nThe **efferent arteriole** (way out) is *narrower* than the way in. So blood backs up, and the pressure stays high along the whole capillary.",
      "### 3. Is 10 mmHg enough?\nYes. The glomeruli have so many pores, and there are so many of them, that a small push filters a huge volume.",
      "### 4. Filtration is **vulnerable**\n| Change | Effect |\n| **Blocked ureter** | Capsule pressure rises. Filtration can *stop*. |\n| **Fall in blood pressure** | The push is *weaker* |\n| **Rise in plasma protein** | The pull back is *stronger* |"
    ],
    "2": [
      "==The **glomerular filtration rate** (GFR) is how much filtrate all the glomeruli make *each minute*.==",
      "### 1. What it depends on\n@@ The push | **Net filtration pressure**\n@@ The barrier | Its **surface area** and **permeability**. Together these are the **filtration coefficient Kf**.\n**GFR = Kf × net filtration pressure**.",
      "### 2. The numbers\n| Measure | Healthy adult |\n| **GFR** | About **120–125 mL** a minute |\n| **In a day** | About **180 litres** |\n| **Plasma volume** | Only about **3 litres**. So all of it is filtered about *60 times a day*. |\nThis looks wasteful, because almost all is taken back. But it lets the kidneys clear waste fast and adjust the body fluids minute by minute.",
      "### 3. In the clinic\n!! GFR is the **best single measure of kidney function**.\n>> Kidneys are damaged\n>> Fewer working nephrons\n>> GFR falls\n>> Wastes such as **creatinine** rise in the blood\nDoctors usually estimate GFR from blood creatinine."
    ],
    "3": [
      "==The kidney keeps GFR *nearly steady* while blood pressure changes between about **80** and **180 mmHg**.== It does this by itself, without nerves or hormones from elsewhere. So it is called **autoregulation**. Without it, a rise in pressure would flood the tubules, and a fall would stop urine.",
      "### 1. **Myogenic** mechanism: the muscle reacts to *stretch*\n| Blood pressure | Afferent arteriole | Result |\n| *Rises* | It is stretched, so its muscle contracts. It gets *narrow*. | Less of the extra pressure reaches the glomerulus |\n| *Falls* | Its muscle relaxes. It gets *wide*. | More blood comes in |",
      "### 2. **Tubuloglomerular feedback**: the tubule reacts to *salt*\nIt uses the **juxtaglomerular apparatus**.\n>> GFR *rises*\n>> Fluid moves faster, and more salt reaches the **macula densa**\n>> It releases **ATP** and **adenosine**\n>> The afferent arteriole *narrows*\n>> GFR comes back down",
      "When GFR falls, the opposite happens.\n>> GFR *falls*\n>> Less salt arrives, so the signal falls\n>> The arteriole *widens* :: **Nitric oxide** and **prostaglandins** help",
      "!! Both use the same lever: the **width of the afferent arteriole**."
    ],
    "4": [
      "==In an emergency, such as heavy bleeding, nerves and hormones *override* the kidney. They protect **blood pressure** and save fluid, *not* GFR.==",
      "### 1. The **sympathetic** system\n>> Stress, exercise or bleeding\n>> Sympathetic nerves and **adrenaline**\n>> **Afferent arterioles** narrow || Renin is released\n>> GFR falls, so there is less urine\n>> Fluid is saved, and blood goes to the brain and heart",
      "### 2. The **renin–angiotensin system**\n>> Pressure or salt delivery to the kidney falls\n>> **Granular cells** release **renin**\n>> **Angiotensinogen** from the liver → **angiotensin I**\n>> (**angiotensin-converting enzyme**, mostly in the lungs) **Angiotensin II** :: The active hormone",
      "### 3. How **angiotensin II** raises pressure\n- It narrows arterioles throughout the body.\n- It makes us *thirsty*.\n- It increases **ADH** release.\n- It makes the kidney keep sodium and water.\n- Over the next hours it stimulates **aldosterone**. The distal tubule takes back more sodium, and water follows.\nMore fluid means more blood volume. Pressure rises and GFR returns.",
      "### 4. Local substances\n| *Widen* renal vessels | *Narrow* them |\n| **Prostaglandins** | **Adenosine** |\n| **Nitric oxide** | **Endothelin** |",
      "### 5. Thirst\n@@ Sets it off | **High plasma osmolality** (above about 295 mOsm/kg), **ADH** release, a **dry mouth**, angiotensin II\n@@ Switches it off | **Hypervolaemia**, too much body fluid"
    ]
  },
  "renal-physiology-3": {
    "0": [
      "==We filter about **180 litres** a day but pass only about **1.5 litres** of urine. About **99%** is taken back by **tubular reabsorption**.==",
      "### 1. It is **selective**\n| Taken back | Left behind |\n| Glucose, amino acids, most salt and water | Urea and extra ions |\nThis is the opposite of filtration, which does not choose.",
      "### 2. **Two routes** across the wall\n>> Fluid in the tubule\n>> **Transcellular** :: *Through* the cell. In by the membrane facing the lumen, across the cytoplasm, out by the membrane facing the blood. || **Paracellular** :: *Between* the cells, through the junctions\n>> **Peritubular capillary**\n**Tight junctions** usually limit the paracellular route. In the **proximal tubule** they are **leaky**. So a lot of water and some ions slip between the cells there.",
      "### 3. What drives it\n@@ **Active transport** | It uses energy\n@@ **Diffusion** | Down concentration and electrical gradients\n@@ **Osmosis** | For water"
    ],
    "1": [
      "==**Sodium** is the key to *all* reabsorption.== It is the most common positive ion in the filtrate. Water, glucose, amino acids and chloride all move with it. Moving sodium uses about **80%** of the kidney’s energy.",
      "### 1. The engine: the **sodium–potassium pump** (**Na⁺/K⁺-ATPase**)\nIt sits on the **basolateral** side of the cell, which faces the *blood*. It pumps sodium *out* of the cell, and sodium then goes into the capillaries.\n>> Sodium is pumped out on the blood side\n>> **Sodium inside the cell is low** || The inside of the cell is **negative**\n>> Sodium in the tubule flows in **passively**, by channels and carriers\n!! The pump on one side makes a *downhill slope* that pulls sodium in from the other side.",
      "### 2. No maximum\nThe pump is *not* saturated in normal life. So sodium reabsorption has **no maximum**. The more is filtered, the more can be taken back."
    ],
    "2": [
      "==**Glucose** and amino acids *ride on **sodium***. All the filtered glucose is taken back in the **proximal tubule**.== So normal urine has **no glucose**.",
      "### 1. How glucose gets back\n>> The pump keeps sodium low in the cell\n>> A carrier in the luminal membrane takes sodium *and* glucose in together\n>> Sodium goes downhill and drags glucose *uphill*\n>> Glucose leaves by another carrier in the **basolateral membrane** :: It just diffuses. No energy is needed.\n>> Blood\nThis is **secondary active transport**. The **sodium pump** spends the energy, *not* the glucose carrier.",
      "### 2. The limit: **transport (tubular) maximum**, **Tm**\nCarriers are limited in number. Each moves only so many molecules a second. **Tm** is the *fastest* rate at which the tubule can take a substance back.\n>> Blood glucose is very high\n>> More is filtered than the carriers can take\n>> The extra goes into the *urine*\n!! In uncontrolled **diabetes mellitus** the kidney is *normal*. The carriers are full.\nThe **renal threshold** is the plasma level at which a substance starts to spill into the urine."
    ],
    "3": [
      "==When **sodium** moves, *water, chloride and urea* follow without extra energy.== The first movement has changed the gradients.",
      "### 1. Three followers\n| Substance | Why it follows |\n| **Water** | By **osmosis**, through **aquaporins**. The space round the tubule is now slightly more concentrated. |\n| **Chloride** | By **electrical attraction**. Sodium (+) has left, so the lumen is slightly negative and pushes chloride (−) out. |\n| **Urea** | Water has left, so urea in the tubule is *more* concentrated than in blood. Some diffuses out. |",
      "### 2. Two points\n- This water reabsorption is **obligatory**. It happens by itself wherever solute is taken back and the wall lets water through, mainly in the **proximal tubule**.\n- About **half** of the filtered urea is taken back. The kidney later uses it to concentrate urine."
    ],
    "4": [
      "==Think of a *production line*: **bulk recovery**, then **specialised work**, then **fine-tuning**.==",
      "### 1. The three stages\n| | **Proximal convoluted tubule** | **Loop of Henle** | **Distal tubule** and **collecting duct** |\n| **Stage** | Bulk recovery | Specialised work | Fine-tuning |\n| **Sodium** | About **two-thirds** | About a quarter | About **10%** arrives |\n| **Water** | About **two-thirds** | Only a tenth | About a quarter arrives |\n| **Changes with need?** | *No* | It builds the concentrated medulla | *Yes*, by hormones |",
      "### 2. The proximal tubule\nIts cells have a dense brush border of microvilli and many mitochondria. It also takes back:\n- *All* the **glucose**, amino acids and vitamins\n- Most of the **bicarbonate**\n- About **half** of the chloride and potassium\n!! The fluid that leaves has less volume, but the **same osmolarity as plasma**.",
      "### 3. The loop: two opposite limbs\n@@ **Descending limb** | Water leaves, *not* salt\n@@ **Ascending limb** | Sodium, potassium and chloride are pumped out. It is **watertight**.",
      "### 4. Hormones at the end\n| Hormone | Effect |\n| **Aldosterone** | More *sodium* taken back |\n| **ADH** | More *water* taken back |\n| **Parathyroid hormone** | More *calcium* taken back |\n| **ANP** | More sodium *lost* |"
    ],
    "5": [
      "==**Secretion** is reabsorption *in reverse*. It gives the kidney a *second chance* to get rid of things.==\n>> **Peritubular capillaries**\n>> Tubule cells\n>> **Tubular fluid**\nFiltration takes only about **a fifth** of the plasma that passes. Secretion can clear the rest.",
      "### 1. What it is for\n- To remove unwanted substances, such as some drugs (**penicillin**), extra hormones, **creatinine** and ammonium.\n- To remove things that were taken back but are not needed, such as urea.\n- Most of all, to control **potassium** and **hydrogen ions**.",
      "### 2. **Potassium**\n>> Almost all is taken back early, in the proximal tubule and loop :: At a steady rate\n>> The distal tubule and collecting ducts *secrete* it :: This part is *regulated*, and sets the amount in the urine\n>> The **Na⁺/K⁺ pump** brings potassium into the cell\n>> It leaks into the lumen by potassium channels\n**Aldosterone** adds more pumps and more channels. So it *increases* potassium secretion.\n!! High plasma potassium itself stimulates aldosterone. This closes the loop.",
      "### 3. **Hydrogen ions**\nThe proximal tubule, distal tubule and collecting ducts secrete them. The rate depends on how acidic the body is. This is how the kidney gets rid of acid."
    ]
  },
  "renal-physiology-4": {
    "0": [
      "==The kidneys keep body fluids at about **300 mOsm**, by making urine *dilute* or *concentrated*.==",
      "### 1. Two situations\n| | We drank *too much* | We are *short* of water |\n| **The kidney must** | Lose water without salt | Lose wastes and salt, but keep water |\n| **Urine** | **Dilute** | **Concentrated** |",
      "### 2. The salty medulla\nWater leaves the tubule only by osmosis. So the tissue round the collecting ducts must be *more* concentrated than the urine.\n>> Cortex :: About 300 mOsm\n>> **Medulla** :: The **gradient** rises\n>> Tips of the pyramids :: About **1200 mOsm**",
      "### 3. Two **countercurrent** systems\nCountercurrent means two tubes side by side, with flow in **opposite directions**, like a hairpin.\n| | **Loop of Henle** | **Vasa recta** |\n| **Name** | **Countercurrent multiplier** | **Countercurrent exchanger** |\n| **Job** | It *makes* the gradient | It *keeps* the gradient, and still feeds the medulla |\n| **Energy** | It uses energy | |"
    ],
    "1": [
      "==The multiplier works because the two limbs of the loop have **opposite properties**.==",
      "### 1. The two limbs\n| | **Descending limb** | **Thick ascending limb** |\n| **Water** | Leaves | *Cannot* leave (**watertight**) |\n| **Salt** | *Cannot* leave | Pumped out by the **Na⁺-K⁺-2Cl⁻ co-transporter** |",
      "### 2. Follow the fluid\n>> Ascending limb pumps salt out. Water cannot follow. :: The tissue gets *saltier*\n>> Fluid in the descending limb loses water by osmosis :: It gets more concentrated as it goes down\n>> **Bend** :: Most concentrated, about **1200 mOsm**\n>> This strong fluid enters the ascending limb :: Even more salt is pumped out, at the deep end\n>> It leaves the loop **dilute** :: About **100 mOsm**, weaker than plasma\nEach pass adds a little. The small difference at each level is **multiplied** along the loop, into a large gradient from top to bottom.",
      "### 3. **Urea** helps\n>> Water leaves the **collecting ducts** in the cortex :: Urea is concentrated\n>> In the **inner medulla**, urea leaves by **facilitated diffusion** :: **ADH** helps\n>> Some enters the loop again\nUrea **recycles**, and is **trapped in the medulla**."
    ],
    "2": [
      "==The **medulla** needs blood, but ordinary capillaries would *wash the gradient away*. The **vasa recta** solve this because they are **hairpins** too.==\nTheir walls let water and salt pass freely.",
      "### 1. Down and up\n| | Going *down* | Coming *up* |\n| **Tissue** | Saltier and saltier | Less and less salty |\n| **Blood** | Loses water, gains salt | Gains water, loses salt |\n@@ Arrives | 300 mOsm\n@@ Leaves | About **325** mOsm, only a little stronger",
      "### 2. What stays and what goes\n@@ **Salt** and **urea** | They pass from the ascending to the descending vessels, and *stay* in the medulla\n@@ Water from the ducts | It is *carried away*\nThis is **countercurrent exchange**. It creates nothing, but it protects what the multiplier built.\n!! Flow is **slow**. If it became too fast, the gradient would be *washed out*."
    ],
    "3": [
      "==The gradient makes strong urine *possible*. One hormone decides if it *happens*: **antidiuretic hormone** (**ADH**), or **vasopressin**.== Nerve cells in the **hypothalamus** make it. The **posterior pituitary** releases it.",
      "### 1. How ADH works\n*Without* ADH, the walls of the **collecting ducts** are almost **watertight**.\n>> ADH binds to **principal cells**\n>> **cAMP** rises inside\n>> **Aquaporins** stored in the cell move to the membrane facing the urine\n>> Water flows out into the salty medulla\n>> Urine is *small and concentrated*",
      "### 2. When it is released\n| More ADH | Less ADH |\n| **Osmoreceptors** in the hypothalamus sense *concentrated* blood, after sweating or not drinking | The blood is *dilute* |\n| **Angiotensin II** | |\n| Small, strong urine | Large, weak urine |",
      "### 3. **Diabetes insipidus**\nADH is *absent*, or the kidney cannot respond to it.\n- Huge volumes of dilute urine\n- Intense thirst\nThe name means “tasteless” urine. In **diabetes mellitus** the urine is *sweet*."
    ],
    "4": [
      "==A **diuretic** is anything that *increases* urine. Each kind blocks one step of saving water.==",
      "### 1. How each one works\n| Diuretic | How it works |\n| **Osmotic**, such as **glucose** in **diabetes mellitus** | It goes over its **tubular maximum** and stays in the tubule. **Water follows solute**. This is **osmotic diuresis**. |\n| **Caffeine** and other **xanthines** | Less **sodium reabsorption**, so less water follows |\n| **Furosemide** (**Lasix**) | It blocks the **Na⁺-K⁺-2Cl⁻ co-transporter** in the **thick ascending limb** |\n| **Alcohol** | It **suppresses ADH release**. The collecting ducts become watertight. |",
      "### 2. Why furosemide is so powerful\n>> The co-transporter is blocked\n>> Salt stays in the tubule || The multiplier stops and the gradient collapses\n>> The kidney *cannot concentrate* urine",
      "### 3. What doctors use them for\n- To remove extra fluid in **heart failure** and fluid retention.\n- To lower blood pressure in **hypertension**."
    ]
  },
  "renal-physiology-5": {
    "0": [
      "==**Clearance** is the **volume of plasma** that the kidneys *completely clear* of a substance in **one minute**.== We cannot look inside a kidney, but we can measure what goes *in* and what comes *out*.",
      "### 1. An example\n>> Plasma has **1 mg per mL** of a substance\n>> The kidneys excrete **100 mg** a minute\n>> They must have emptied **100 mL** of plasma\n>> Clearance = 100 mL/min\nIn reality the kidney takes a *little* from a *lot* of plasma. The sum treats it as cleaning a smaller volume completely.",
      "### 2. The formula\n**clearance = (U × V) / P**.\n@@ **U** | Concentration in *urine*\n@@ **V** | Urine *flow* per minute\n@@ U × V | The amount excreted per minute\n@@ **P** | Concentration in *plasma*",
      "### 3. What it tells us\nClearance shows everything the kidney does to a substance: filter, take back and secrete. With the right substance we can measure **GFR** or **renal blood flow**."
    ],
    "1": [
      "==To measure **GFR** we need a substance that is *only* filtered, and **neither reabsorbed nor secreted**.== Then the amount excreted = the amount filtered.",
      "### 1. **Inulin**, the perfect one\nIt is a plant sugar. Its clearance is about **125 mL**/min, the **normal GFR**.\n| Clearance of another substance | It means |\n| **Less** than inulin’s | Some was *reabsorbed* |\n| **Greater** | The tubules *secrete* it |\n| The same | **No net reabsorption or secretion** |\n| **Zero**, as for glucose normally | *All* of it was reabsorbed |",
      "### 2. **Creatinine**, the everyday one\n| | Inulin | Creatinine |\n| **From** | *Not* in the body. It must be infused. | Muscle makes it steadily |\n| **Filtered freely?** | Yes | Yes |\n| **Secreted?** | No | A *little* |\n| **Clearance** | 125 mL/min | About **140 mL**/min |\n!! Creatinine makes GFR look about **10%** too high. But it needs only a blood and a urine sample."
    ],
    "2": [
      "==To measure **plasma flow** we need a substance that the kidney removes *almost completely*: **para-aminohippuric acid** (PAH).==",
      "### 1. How the kidney handles PAH\n>> About **a fifth** is filtered\n>> The tubules **secrete** nearly all the rest from the peritubular capillaries\n>> None is reabsorbed\n>> Almost all leaves in the urine\n- *Only* the kidneys remove PAH. So a vein in the arm has the same level as the **renal artery**. This makes it easy to sample.\n- The kidney clears only about **90%**, so the formula corrects for it.",
      "### 2. From plasma flow to blood flow\n@@ **Renal plasma flow** | (U_PAH × V) / (0.9 × P_PAH)\n@@ **Renal blood flow** | renal plasma flow / (1 − haematocrit)\nThe **haematocrit** is the fraction of blood made up of red cells. The rest is plasma.",
      "### 3. An example\n@@ Plasma flow | **650 mL**/min\n@@ Haematocrit | **0.45**\n@@ Blood flow | About **1180 mL**/min\n!! Two small organs get about **a fifth of the cardiac output**."
    ],
    "3": [
      "==Urine is a *window into the body*. Testing it is one of the oldest medical tests.==",
      "### 1. Normal urine\n| Feature | Normal | What changes it |\n| **Water** | About **95%** | |\n| **Solutes** | **Urea** is the most (from protein), then chloride, sodium, potassium and creatinine | |\n| **Yellow colour** | Pigments from broken-down haemoglobin | Pale if we drink a lot, darker if we are short of water |\n| **Specific gravity** | About **1.001** to **1.035** | How much is dissolved, compared with water |\n| **pH** | Slightly acidic, about **6** | High protein: *more acidic*. Vegetarian: *more alkaline*. |\n| **Smell** | Only slight when fresh | On standing, bacteria turn urea into *ammonia* |",
      "### 2. Abnormal findings\n| Finding | Think of |\n| **Glucose** | **Diabetes mellitus** |\n| **Protein** | A damaged filtration barrier |\n| **Blood or pus** | Bleeding or infection |\n| **Bile pigments** | Liver or bile duct disease |\n| **Fruity smell** | **Ketones**, as in uncontrolled diabetes |\n| **Cloudiness** | Cells, crystals, bacteria or mucus. Common in urinary infection. |"
    ]
  },
  "renal-physiology-6": {
    "0": [
      "==The bladder is a **muscular bag**. It *stores* urine until a good moment, then *empties* completely.== The act of emptying is **micturition**.",
      "### 1. Its wall\n| Layer | What it does |\n| **Transitional epithelium** | Thick and folded when empty, thin and flat when full. Its **rugae** open out. |\n| **Submucosa** | Thin |\n| **Detrusor muscle** | Smooth muscle in many directions. It squeezes from *all sides*. |\n| **Outside** | Peritoneum on the dome, loose connective tissue elsewhere |",
      "### 2. Two sphincters\n| | **Internal sphincter** | **External sphincter** |\n| **Muscle** | Smooth | **Skeletal** |\n| **Where** | **Bladder neck** | Round the urethra, in the pelvic floor |\n| **Control** | *Not* voluntary | *Voluntary* |",
      "### 3. Two states\n@@ **Continence** | Sphincters *closed*, bladder relaxed and filling\n@@ **Voiding** | Sphincters *open*, **detrusor contracts**"
    ],
    "1": [
      "==**Three sets of nerves** control the bladder. Remember them by what they want: to **store** or to **empty**.==",
      "### 1. The three sets\n| | **Sympathetic** | **Parasympathetic** | **Somatic** |\n| **From** | **T12–L2** | **S2–S4** | S2–S4, **Onuf’s nucleus** |\n| **Nerve** | **Hypogastric nerve** | **Pelvic nerves** | **Pudendal nerve** |\n| **Wants to** | **Store** | **Empty** | Hold on, by choice |\n| **Detrusor** | Relaxes, by **β receptors** | *Contracts* | |\n| **Outlet** | Bladder neck contracts, by **α receptors**. Internal sphincter shut. | Relaxes | **External sphincter** closed |\n**Memory aid:** **p**arasympathetic helps you “**p**ee”.",
      "### 2. Feeling full\n**Sensory fibres** from the wall report how stretched it is. The brain feels this as the need to urinate."
    ],
    "2": [
      "==As the bladder fills, its **pressure hardly rises**.== There are two reasons.\n- **Smooth muscle** relaxes as it is stretched.\n- **Nerves** control it actively.",
      "### 1. How it stays closed\n>> **Stretch receptors** send a low signal by the **pelvic nerves**\n>> A **storage centre** in the pons answers\n>> Parasympathetic is held back || **Sympathetic outflow** rises || **Pudendal nerve** stays active\n>> Detrusor does not contract || Detrusor relaxes and the bladder neck is closed || External sphincter is closed",
      "### 2. The result\n**Continence** is a relaxed, filling bladder behind **two closed sphincters**.\n!! This is the normal state. To pass urine, the body must *actively* switch it off."
    ],
    "3": [
      "==Emptying is a **reflex** of the brainstem, but the **cerebral cortex** normally gives *permission*.==",
      "### 1. The reflex\n>> The bladder fills, and **stretch receptors** fire strongly\n>> **Periaqueductal grey** of the midbrain\n>> **Pontine micturition centre** :: **Barrington’s centre**\n>> **Sacral cord**\n>> Sympathetic and pudendal go *off* :: **Both sphincters relax** || Parasympathetic goes *on* :: The **detrusor contracts**\n>> Pressure rises sharply :: It was only **5–10 cm** H₂O while filling",
      "### 2. **Positive feedback** makes it complete\n>> Detrusor contracts\n>> Stretch receptors fire more\n>> The pontine centre works harder\n>> Detrusor contracts more\nAn adult bladder holds about **500 mL**. Normally only a little is left.",
      "### 3. The **cortex** decides *when*\nIt keeps the **external sphincter** closed until the time and place are right.\n| Who | Why they empty by reflex |\n| **Infants** | This control has not developed yet |\n| **Spinal cord injury** | The link between the brain and sacral cord can be lost |"
    ]
  },
  "renal-physiology-7": {
    "0": [
      "==**Acid–base balance** means keeping the **hydrogen ion** concentration right.== There is very little in arterial blood, about **40 nanomoles per litre**. This is a millionth of the sodium. But it matters a lot, because hydrogen ions change the shape and charge of proteins. Enzymes, channels and receptors need the right amount.",
      "### 1. pH\n*Lower* **pH** means *more* hydrogen ions.\n| | pH of arterial blood | Hydrogen ions |\n| **Acidosis** | Below about **7.36** | Too *many* |\n| **Normal** | About 7.36 to **7.44** | |\n| **Alkalosis** | Above about 7.44 | Too *few* |\n@@ **Acid** | It *releases* hydrogen ions\n@@ **Base** | It *takes them up*",
      "### 2. Two kinds of acid\n| | **Volatile acid** | **Non-volatile acids** |\n| **What** | **Carbon dioxide**. In water it makes carbonic acid. | Sulphuric and phosphoric acid, from proteins |\n| **Removed by** | The **lungs** | *Only* the **kidneys** |",
      "### 3. **Three lines of defence**\n>> **Chemical buffers** :: At once\n>> **Respiratory system** :: In minutes\n>> **Kidneys** :: In hours to days. The *only* ones that really remove extra acid or base from the body."
    ],
    "1": [
      "==A **buffer** is a pair of chemicals that *soaks up* added acid or base, so the pH changes much less.== It is usually a **weak acid** and its partner **base**.\n@@ **Strong acid** is added | The base takes the hydrogen ions and becomes the weak acid\n@@ **Strong base** is added | The weak acid gives hydrogen ions to neutralise it",
      "### 1. The body’s buffers\n| Buffer | Where it matters most | What to know |\n| **Bicarbonate buffer** | Blood and the fluid round cells | The *most important* there |\n| **Phosphate buffer** | Inside cells, and in urine | Phosphate is concentrated there |\n| **Proteins** | | The *most plentiful*. They have acid groups and amino groups. |\n| **Haemoglobin** | Red cells | It binds hydrogen ions |",
      "### 2. Why bicarbonate is so powerful\n>> Strong acid, such as hydrochloric acid, is added\n>> **Bicarbonate** turns it into **carbonic acid**, a weak acid\n>> Carbon dioxide + water\n>> We breathe the carbon dioxide out\n!! The *lungs* remove its acid part. The *kidneys* control its base part.",
      "### 3. **Haemoglobin** in the red cell\n>> Carbon dioxide enters\n>> (**carbonic anhydrase**) Carbonic acid\n>> Hydrogen ions :: Haemoglobin binds them, especially after it has given up oxygen || Bicarbonate :: It goes to plasma in exchange for chloride, the **chloride shift**\n!! Buffers only hold acid *for a time*. The lungs or kidneys must remove it in the end."
    ],
    "2": [
      "==The lungs control acid–base balance by controlling **carbon dioxide**. *More* carbon dioxide means *more* acid.== Carbon dioxide + water = **carbonic acid**, which releases hydrogen ions.",
      "### 1. The fast control system\n>> Carbon dioxide or hydrogen ions rise\n>> **Chemoreceptors** notice :: In the **brainstem**, and in the **carotid and aortic bodies**\n>> **Respiratory centre**\n>> Faster, deeper breathing\n>> Carbon dioxide is blown off, and pH rises towards normal\nWhen carbon dioxide *falls*, breathing slows and carbon dioxide is kept.\n- It works within **minutes**.\n- It can handle about **twice as much acid** as all the chemical buffers together.",
      "### 2. When breathing is the *problem*\n| Under-breathing: **acidic** | **Over-breathing**: **alkaline** |\n| **Pneumonia** | **Anxiety** |\n| Heart failure | Fever |\n| Holding the breath | **Aspirin overdose** |\n| **Morphine** and **alcohol**, which depress the centre | |\n!! The lungs *cannot* remove **non-volatile acids**. So they never correct a metabolic problem completely."
    ],
    "3": [
      "==The kidneys are the *slowest* but *most complete* defence.== Only they remove **non-volatile acids**, and only they correct **alkalosis** well. They do it by controlling **bicarbonate**.\n!! Keep one bicarbonate = lose one hydrogen ion. Lose one bicarbonate = gain one hydrogen ion.",
      "### 1. First job: **reclaim** the filtered bicarbonate\nTubule cells cannot take it up directly. They do it in a roundabout way.\n>> The cell **secretes a hydrogen ion** into the lumen\n>> It joins filtered bicarbonate :: **Carbonic acid**\n>> Carbon dioxide + water\n>> Carbon dioxide enters the cell\n>> (**carbonic anhydrase**) Bicarbonate :: To the blood || Hydrogen ion :: Secreted again",
      "### 2. Second job: **excrete the day’s acid** and make **new bicarbonate**\n**Intercalated cells** in the collecting ducts do this.\n>> Carbon dioxide in the cell\n>> Hydrogen ions :: Pumped into the urine || New bicarbonate :: Sent to the blood\nFree hydrogen ions would soon make urine too acidic to take more. So they leave bound to a buffer.\n@@ **Phosphate** | It binds them in urine\n@@ **Ammonia** | Made from **glutamine**. It leaves as **ammonium**. One glutamine gives two ammonium ions and two new bicarbonates.",
      "### 3. In alkalosis\nAnother type of intercalated cell **secretes bicarbonate** into the urine.\nThe kidneys take hours to days. They *finish* what the buffers and lungs begin."
    ],
    "4": [
      "==Two questions name every acid–base disorder. Is the pH *low or high*? Did it start with *breathing* or with the body’s *acids and bicarbonate*?==\n@@ Low pH | **Acidosis**\n@@ High pH | **Alkalosis**\n@@ Breathing | **Respiratory**. The *carbon dioxide* is abnormal.\n@@ Acids and bicarbonate | **Metabolic**. The *bicarbonate* is abnormal.",
      "### 1. The four disorders\n| Disorder | What happens | Causes |\n| **Respiratory acidosis** | **Under-breathing**. Carbon dioxide builds up. | Lung disease, weak breathing muscles, drugs that depress breathing |\n| **Respiratory alkalosis** | **Over-breathing**. Carbon dioxide is blown off. | Most often **anxiety** |\n| **Metabolic acidosis** | Too much acid, or bicarbonate is lost | **Diabetic ketoacidosis**, lactic acid from lack of oxygen, kidney failure, **diarrhoea** |\n| **Metabolic alkalosis** | Acid is lost, or base is gained | Repeated **vomiting** of stomach contents |",
      "### 2. How the body **compensates**\nIt changes the system that was *not* the cause.\n| Problem | Help |\n| **Metabolic acidosis** | **Faster breathing** blows off carbon dioxide |\n| **Respiratory acidosis** | The kidneys slowly **retain more bicarbonate** |\nThe aim is the normal ratio of bicarbonate to carbon dioxide, **20 to 1**.\n!! Compensation moves pH towards normal, but **rarely all the way**.",
      "### 3. The limits are narrow\n| pH | Effect |\n| Below about **7.0** | The nervous system is *depressed*. Confusion, coma and death. |\n| Above about **7.8** | Nerves are *too excitable*. Tingling, muscle spasms (**tetany**) and convulsions. |\nTo read the pattern of pH, carbon dioxide and bicarbonate is one of the most useful skills in medicine."
    ]
  }
};
