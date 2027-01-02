// The easy-reading text of this topic (Settings → Easy reading, data/easy-reading/index.ts): lesson id → section index → paragraphs.
// The notes everyone else reads are in data/teaching/. Line syntax: data/lesson-marks.ts. Written with scripts/reading/apply.mjs.
import type { Teaching } from '@/data/teaching/types';

export const teaching: Teaching = {
  "cardiovascular-physiology-1": {
    "0": [
      "==The **heart** is the *pump* that keeps blood moving.== Every cell needs blood to bring **oxygen and nutrients** and to take away **wastes**. **Diffusion** alone reaches only a fraction of a millimetre. So in a large body, blood must move all the time.",
      "### 1. Two kinds of tissue\n| **Cardiac muscle** | **Conducting system** |\n| *Most* of the heart | A *small* part, made of modified muscle cells |\n| It contracts and squeezes blood out | It makes the electrical signal, and spreads it in the right order |",
      "### 2. Two phases that repeat\n>> **Systole** :: The muscle *contracts* and pushes blood out\n>> **Diastole** :: It *relaxes* and the chambers fill again",
      "### 3. The **cardiac cycle**\nVolume and pressure rise and fall in a regular pattern in each beat. They change in the chambers and in the great vessels.\n!! Understand this cycle, and you understand *pulses, heart sounds and many heart diseases*."
    ],
    "1": [
      "==The heart does *not* need nerves to beat. The **SA node** fires fastest, so it sets the pace for the whole heart.== It is the **pacemaker**. Every part of the conducting system can fire by itself. If the SA node fails, a slower part takes over.",
      "### 1. The path of the signal\n>> **SA node** :: Wall of the right atrium, where the superior vena cava enters\n>> Both **atria** contract :: **Internodal pathways** carry it on\n>> **AV node** :: Bottom of the wall between the atria. It is *slow*, so there is a **delay**.\n>> **Bundle of His** :: Down the wall between the ventricles\n>> *Right* branch || *Left* branch\n>> **Purkinje fibres** :: *Very fast*\n>> The **ventricles** contract almost together :: From the *apex* up to the outflow valves",
      "### 2. Why the AV node is special\n- It is the *only* electrical link between atria and ventricles. A ring of fibrous tissue insulates the rest.\n- Its **delay** is essential. The atria finish emptying *before* the ventricles contract.\n!! In each cell the *electrical signal comes first*, and the contraction follows."
    ],
    "2": [
      "==In **diastole** the heart relaxes and **fills**.==",
      "### 1. The valves\n| | **Mitral** (left) and **tricuspid** (right) | **Aortic** and **pulmonary** |\n| **State** | *Open* | *Closed* |\n| **Result** | Blood flows from veins through atria into ventricles | Blood cannot come back from the arteries |\nFilling is fast at first, then slow. Pressure stays *low*, because relaxed heart muscle stretches easily.",
      "### 2. Two stages of filling\n>> **Passive filling** :: About **70%**, *before* the atria contract\n>> **Atrial systole** :: The last **30%** or so, at the end of diastole",
      "### 3. Do we need the last 30%?\n| *At rest* | *In exercise* |\n| No | *Yes*. The heart is fast, and there is less time for passive filling. |\nSo in **atrial fibrillation**, when the atria do not contract properly, people can manage at rest."
    ],
    "3": [
      "==In **systole** pressure decides everything. Valves open and close because of *pressure differences*.==",
      "### 1. The steps\n>> Ventricles start to contract\n>> Ventricular pressure goes *above atrial* :: **Mitral and tricuspid close**\n>> **Isovolumetric contraction** :: *All four valves closed*. Pressure rises steeply.\n>> Pressure goes *above* aorta and pulmonary artery :: **Aortic and pulmonary open**\n>> **Ejection** :: Fast, then slow. Left ventricular pressure reaches its **peak**, and aortic pressure rises with it.\n>> Ventricles relax :: Blood moves on for a moment by momentum\n>> Blood starts to flow back :: **Aortic and pulmonary snap shut**\n>> **Isovolumetric relaxation** :: *All four valves closed*. Pressure falls quickly.\n>> Pressure goes *below atrial* :: **Mitral and tricuspid open**, and filling begins again",
      "### 2. What **isovolumetric** means\nThe *volume stays the same*. Blood cannot be compressed, and no valve is open.\n| | **Contraction** | **Relaxation** |\n| **Valves** | All closed | All closed |\n| **Volume** | Same | Same |\n| **Pressure** | *Rises* | *Falls* |\nIn contraction the closed valves bulge a little into the atria. This gives a small rise in atrial pressure."
    ],
    "4": [
      "==**Stroke volume** = end-diastolic volume − end-systolic volume.==",
      "### 1. The volumes\n| Volume | What it is | Normal at rest |\n| **End-diastolic volume** | Blood in the ventricle when it is *full* | About **130 mL** |\n| **Stroke volume** | Blood *pumped* in each beat | About **70–90 mL** |\n| **End-systolic volume** | Blood *left behind* | |\nThe ventricle does *not* empty completely. What is left is a **reserve**. When the heart contracts harder, it can pump more of it out.",
      "### 2. **Ejection fraction**\nIt is the part of the end-diastolic volume that is pumped out. Normal is about **two-thirds**.\n!! A *low* ejection fraction is a sign of a weak heart, as in **heart failure**."
    ],
    "5": [
      "==The two sides work together, but *not* in perfect step.==",
      "### 1. Who starts, who ejects first?\n| | **Left ventricle** | **Right ventricle** |\n| **Contracts** | *First*, slightly | Second |\n| **Ejects** | Second | *First* |\nPressure in the pulmonary artery is much *lower* than in the aorta. So the right valve opens sooner.",
      "### 2. Breathing changes the closing\n| **Breathing out** | **Breathing in** |\n| Both outflow valves close *almost together* | The **pulmonary** valve closes clearly *later* |\n>> You breathe in\n>> Chest pressure is more *negative*\n>> More blood returns to the right heart || Pulmonary vessels resist less\n>> Right ventricular ejection lasts longer\n>> The pulmonary valve closes *later*\n!! So the **second heart sound splits** when we breathe in."
    ],
    "6": [
      "==When the heart is fast, **diastole** is cut *much more* than systole.== Each cycle must be shorter. Systole gets only a little shorter.",
      "### 1. Two problems from a short diastole\n1. **Filling**. There is less time to fill, so **stroke volume falls**. At very high rates **cardiac output** can drop.\n2. **Feeding the heart**. Heart muscle gets most of its blood in diastole. In systole the muscle squeezes the **coronary arteries** shut.\n!! A fast heart needs *more* oxygen and has *less* time to get it. So it can cause **chest pain** when coronary arteries are narrow.",
      "### 2. Heart muscle **cannot be tetanised**\nIt cannot be held contracted by fast stimulation, as skeletal muscle can.\n>> The action potential has a long **refractory period**, almost as long as the contraction\n>> The muscle must *relax* before it can be excited again\n>> There is always time to *refill*"
    ],
    "7": [
      "==Every beat starts as an electrical event. **Calcium** gives heart muscle a *long plateau*, and a long plateau means a long, strong squeeze.==",
      "### 1. Which ions do what\n| Channel opens | Charge | Inside becomes | Name |\n| **Sodium or calcium** | Positive comes *in* | *Positive* | **Depolarisation** |\n| **Potassium** | Positive goes *out* | *Negative* again | **Repolarisation** |",
      "### 2. Two kinds of cell\n| | **Ventricular muscle** | **Pacemaker cell** |\n| **At rest** | *Quiet*, very negative. It waits for a neighbour. | *Never rests*. The voltage drifts up alone. |\n| **Upstroke** | **Fast sodium channels**, in a fraction of a millisecond | *Calcium* |\n| **Special** | **Plateau**: calcium comes in by **L-type channels** and potassium leaks out. They balance for about a **quarter of a second**. | Drift by the **funny current**, then **T-type calcium channels**, up to threshold |\nThe calcium of the plateau is also the *trigger for contraction*.",
      "### 3. The drift sets the **heart rate**\n| **Noradrenaline** | **Acetylcholine** |\n| Steeper drift | Flatter drift, and a more negative start |\n| *Faster* | *Slower* |",
      "### 4. Why the heart always relaxes\nThe plateau keeps the muscle **refractory** until it has almost finished contracting. So contractions cannot pile up as in skeletal muscle.\n!! Add up these events over millions of cells, and you have the **ECG**."
    ]
  },
  "cardiovascular-physiology-2": {
    "0": [
      "==The **pulse** is a *wave of pressure*, not the blood itself.==\n>> The left ventricle ejects blood into the aorta\n>> A pressure wave runs along all arteries\n>> It expands their walls as it passes\n>> We feel the pulse\nThe wave is much faster than the blood. So we feel it at the wrist a fraction of a second after the heartbeat, long before that blood arrives.",
      "### 1. Stiff vessels make it *faster*\n- It speeds up from the aorta into smaller, stiffer arteries.\n- It is faster in **older people**, whose arteries are more rigid.",
      "### 2. What doctors check\n| Feature | Meaning |\n| **Rate** | Beats per minute |\n| **Rhythm** | Regular or not |\n| **Volume and strength** | How much the artery expands. It shows the stroke volume and pulse pressure. |\n| **Character** | The *shape* of the wave. Valve disease can change it. |",
      "### 3. Where we feel it\nAnywhere an artery is *near the surface* over something *firm*."
    ],
    "1": [
      "==The **jugular venous pulse (JVP)** is *seen*, not felt. It is a *window on the right side of the heart*.==\nThe **internal jugular veins** join the **right atrium** with *no valves* between. So pressure changes there show as a gentle flicker in the neck.\n!! The level *falls when we breathe in*, because the negative chest pressure draws blood into the heart.",
      "### 1. The waves of each beat\n| Wave | What happens | Pressure |\n| **a wave** | The *atria contract*. Some blood goes back and inflow stops for a moment. | Up |\n| **x descent** | The atria relax | Down |\n| **c wave** | The ventricles start to contract. The closed tricuspid *bulges* into the atrium. | Up |\n| **v wave** | The atrium *fills* while the tricuspid is closed | Up |\n| **y descent** | The tricuspid *opens* and blood goes to the ventricle | Down |"
    ],
    "2": [
      "==The JVP shows what happens in the *right atrium*. So its changes help us find disease.==",
      "### 1. How to examine it\n>> The patient leans back at about **45 degrees**\n>> Measure the height straight up from the **sternal angle**\n>> Very full veins? Sit the patient upright to see the top",
      "### 2. What the changes mean\n| Disease | Why | JVP |\n| **Tricuspid incompetence** | The valve leaks. Each contraction pushes blood back. | *Large waves in systole* |\n| **Complete heart block** | Atria and ventricles beat separately. Sometimes the atrium contracts on a *shut* valve. | Very large **“cannon” a waves** |\n| **Heart failure** | The right heart cannot cope | *Raised* |\n==A raised JVP is a sign of *congestion* in the veins.=="
    ],
    "3": [
      "==**Heart sounds** are made by *valves snapping shut*, and the vibrations in blood and heart walls.== We hear “lub-dub”.",
      "### 1. Compare the two main sounds\n| | **First (S1)**, “lub” | **Second (S2)**, “dub” |\n| **Valves that close** | **Mitral and tricuspid** | **Aortic and pulmonary** |\n| **When** | *Start* of systole | *End* of systole, start of diastole |\n| **Sound** | Fairly long, low | Shorter, sharper |\n| **Changes** | *Softer* in a slow heart. The ventricles fill fully, and the valves have drifted almost shut. | *Louder* with high pressure in the aorta or pulmonary artery |",
      "### 2. **Splitting** of the second sound\nIt is *normal* when we breathe in. The *aortic* part is first, then the *pulmonary*.\n>> You breathe in\n>> More blood in the right ventricle, and less resistance in the lungs\n>> Ejection takes longer\n>> The pulmonary valve closes later",
      "### 3. **Third and fourth** sounds\nThey are softer, in *diastole*. Blood rushes into the ventricles in rapid filling and in atrial contraction."
    ],
    "4": [
      "==A **murmur** is the sound of *turbulent* blood in the heart. Its **timing** is the best clue to its cause.==\n| **Laminar flow** | **Turbulent flow** |\n| Smooth layers | Swirls |\n| *Silent* | *Heard*. **Murmur** in the heart, **bruit** in a vessel. |",
      "### 1. What causes turbulence\n- A narrow or damaged valve\n- Very fast flow\n- Blood leaking back through a valve that does not close\nWe listen over the area of the chest where each valve is heard best.",
      "### 2. Work out the timing\nAsk when blood *should* flow through the valve.\n| Valve | Open in | Narrow (**stenosis**) | Leaking (**incompetence**) |\n| **Aortic, pulmonary** | Systole | *Systolic* | *Diastolic* |\n| **Mitral, tricuspid** | Diastole | *Diastolic* | *Systolic* |\n@@ **Systolic** | Between the first and second sounds\n@@ **Diastolic** | After the second sound",
      "### 3. Turbulence away from the valves\n- A widened artery (**aneurysm**)\n- An abnormal link between artery and vein\n- A hole between the ventricles\n- Very fast flow: a **thyroid gland** with much blood, or **anaemia**, where blood is thin and fast"
    ],
    "5": [
      "==The **shape** of the pulse points to the disease.== It depends on how *much* blood is ejected, how *fast*, and how *stiff* the arteries are.",
      "### 1. Pulse and disease\n| Pulse | Disease | Why |\n| **Collapsing (water-hammer)** | Aortic valve *leaks* | A big volume fills the artery hard. Much runs back in diastole, so it empties suddenly. |\n| **Slow rising and small** | Aortic valve is *narrow* | Blood comes out slowly, a little at a time |\n| **Strong and weak beats in turn** | *Failing left ventricle* | |\n| **Much weaker with each breath in** | **Cardiac tamponade** | The right side fills at the cost of the left |",
      "### 2. **Pulse deficit**\n>> **Atrial fibrillation** :: Ventricles beat at random\n>> Some beats come too early, with little filling\n>> Heard at the *apex*, but too weak to reach the *wrist*\n>> Apex count − radial count = **pulse deficit**",
      "### 3. Compare both sides\nCompare left with right, and arm with leg. A difference can show a narrowing, such as **coarctation of the aorta**."
    ]
  },
  "cardiovascular-physiology-3": {
    "0": [
      "==**Cardiac output = heart rate × stroke volume.**== It is the blood each ventricle pumps in *one minute*.",
      "### 1. At rest\n>> **70** beats a minute\n>> × **70–80 mL** a beat\n>> = about **5 litres** a minute\n!! Both ventricles must pump the *same* amount. If not, blood would pile up on one side.\n@@ **Cardiac index** | Cardiac output for each *square metre* of body surface. It lets us compare big and small people.",
      "### 2. Two ways to change it\n| | **Heart rate** | **Stroke volume** |\n| **Up** | **Sympathetic** nerves | Stronger contraction, as with sympathetic stimulation |\n| **Down** | **Parasympathetic (vagus)** nerves | Weaker contraction |\n| **Name of the effect** | **Chronotropic** | **Inotropic**. *Positive* is stronger, *negative* is weaker. |"
    ],
    "1": [
      "==**Frank–Starling law**: within limits, the *more the heart is stretched*, the *harder it contracts*.==",
      "### 1. Two loads\nThink of a **catapult**. How far did you pull back the elastic? How heavy is the stone?\n| | **Preload** | **Afterload** |\n| **What** | How much the muscle is *stretched* before it contracts | The *resistance* it must push against |\n| **Depends on** | Blood in the ventricle at the end of diastole | Mainly aortic pressure, which depends on vessel resistance. Also a narrow aortic valve. |\n| **Catapult** | The pull | The weight |",
      "### 2. Why the law is so useful\n>> More blood returns\n>> The ventricle stretches more\n>> It contracts harder\n>> It pumps *more* out\nIt needs no nerves and no hormones. It also keeps both ventricles *equal*. The graph of stroke volume against end-diastolic volume is the **Frank–Starling curve**.",
      "### 3. Two kinds of regulation\n| **Heterometric** | **Homometric** |\n| By *stretch*, a change in length | *Not* by stretch. Example: sympathetic nerves. |\n| | Also called a change in **contractility** |"
    ],
    "2": [
      "==What changes **filling** changes the stroke volume, by the Frank–Starling mechanism.== So we must know what changes the **end-diastolic volume**.",
      "### 1. More or less filling\n| *Increases* it | *Decreases* it |\n| Larger **blood volume** | **Standing up**: blood pools in the legs |\n| Veins contract (**venous tone**) and push stored blood to the heart | **Fluid in the pericardial sac**: it squeezes the heart, so it cannot expand |\n| **Skeletal muscles** squeeze the veins | A **stiff ventricle**: disease, scar after a heart attack, or something in the muscle |\n| **Breathing in** draws blood to the heart | |\n| Stronger contraction of the **atria** | |"
    ],
    "3": [
      "==**Contractility** is the strength of contraction *at the same stretch*. More contractility means more blood per beat, though the heart is *no fuller*.==",
      "### 1. How **adrenaline and noradrenaline** (catecholamines) do it\n>> **β1 receptors** on heart muscle :: Also from sympathetic nerves\n>> **Adenylyl cyclase**\n>> **Cyclic AMP**\n>> More **calcium** enters\n>> *Stronger* contraction :: **Positive inotropic** effect",
      "### 2. What raises and lowers it\n| *Raises* | *Lowers* |\n| Sympathetic nerves, adrenaline, noradrenaline | High **carbon dioxide**, low **oxygen**, **acidosis** |\n| **Xanthines**, such as **caffeine** and **theophylline**. They stop the breakdown of cyclic AMP. | Some **drugs**, such as some for abnormal rhythms |\n| | **Heart failure** itself |\n@@ **Vagus** | It slows the heart (**negative chronotropy**), and slightly weakens the atria (**negative inotropy**)"
    ],
    "4": [
      "==In **exercise** cardiac output can rise *four to five times*.==",
      "### 1. Three things work together\n:: Nerves and hormones | **Sympathetic** nerves and **catecholamines** raise rate and contractility\n:: More blood returns | Muscles squeeze the veins and breathing is deeper. **Frank–Starling** raises stroke volume.\n:: Less afterload | Vessels in working muscle **dilate**. Peripheral resistance falls and ejection is easier.",
      "### 2. Other things that raise it\n| Situation | Why |\n| **Eating** | More blood to the gut |\n| **Hot place** | More blood to the skin |\n| **Pregnancy** | |\n| **Anxiety, excitement** | Sympathetic system |\n| **Overactive thyroid** | Higher metabolism |\n| **Adrenaline** | |"
    ],
    "5": [
      "==**Fick’s principle** lets us find *blood flow* from what an organ takes up.==",
      "### 1. The rule\n**Uptake each minute = blood flow × (concentration in − concentration out)**.\nWe know the uptake and the difference, so we can calculate the flow.",
      "### 2. Use it for **cardiac output**\nIn each minute the lungs add as much oxygen as the body uses.\n**Cardiac output = oxygen used ÷ (arterial oxygen − mixed venous oxygen)**.",
      "### 3. Where each number comes from\n| Need | From | Why |\n| **Oxygen used** | The air breathed | |\n| **Arterial blood** | *Any* artery | It is the same everywhere |\n| **Mixed venous blood** | The **pulmonary artery**, by a catheter through the right heart | Venous blood *differs* from organ to organ |"
    ],
    "6": [
      "==The heart already takes *most* of the oxygen from its blood. So it can get more only by **more coronary blood flow**.== This is why narrow coronary arteries are so dangerous.",
      "### 1. Work and oxygen\n**Work of one beat = stroke volume × pressure** it is ejected against. This is the mean pressure in the aorta or pulmonary artery.\n**Oxygen use** depends mainly on:\n- **Tension** in the wall\n- **Contractility**\n- **Heart rate**",
      "### 2. Pressure costs more than volume\n| | **Pressure work** | **Volume work** |\n| **What** | Pumping against *high pressure* | Pumping *more blood* at normal pressure |\n| **Oxygen** | *Much more* | Less |\n| **Example** | **Aortic stenosis**: very high pressure through a narrow valve | **Aortic incompetence** |\n| **Chest pain (angina)** | *Common* | Less common |"
    ],
    "7": [
      "==Put a known amount of **dye** in a stream. The *faster* the stream, the *lower* the concentration downstream.== Fick’s method needs oxygen measurements and a catheter, so other methods were made with this idea.",
      "### 1. **Dye dilution**\n>> Inject the dye into a large vein\n>> Follow it in arterial blood :: It rises, peaks and falls\n>> Dye comes round *again*, and the curve rises before it reaches zero\n>> So **extrapolate** the tail of the first pass\n>> **Output = dose ÷ area under the first-pass curve**",
      "### 2. **Thermodilution**\nIt uses *cold* instead of dye.\n>> Inject a known volume of **cold saline** into the right atrium, by a **pulmonary artery catheter**\n>> A sensor further along measures how much the blood *cools*",
      "### 3. Why cold is better\n| **Dye** | **Cold** |\n| It *comes round again* | It is lost to the tissues and does *not* come back |\n| | It can be *repeated* many times at the bedside |\n| | The standard in **intensive care** |"
    ],
    "8": [
      "==The heart’s **work = pressure × volume moved**. *Pressure* and *rate* cost far more oxygen than *volume*.==",
      "### 1. Left and right\n| | **Left ventricle** | **Right ventricle** |\n| **Volume each beat** | About **70 mL** | The *same* |\n| **Pressure** | About **100 mmHg** | Several times *lower* |\n| **Work** | *Far more* | Less |\nWork of one beat × heart rate = work per minute.",
      "### 2. Most energy is lost as **heat**\nMost oxygen is spent to hold tension in the wall. A healthy heart turns only **a fifth to a quarter** of its energy into useful work. A failing heart does much worse.",
      "### 3. **Laplace’s law**\nFor the same pressure inside, the tension in the wall:\n| *Grows* with | *Shrinks* with |\n| **Radius** | **Wall thickness** |\n@@ **Dilated** ventricle | It works harder for *every* beat. So a dilated failing heart is inefficient.\n@@ **Hypertrophy** | After long high pressure the wall *thickens*, to share the load"
    ]
  },
  "cardiovascular-physiology-4": {
    "0": [
      "==Blood moves in a **closed circuit**, and the **heart** is the main driving force.==\n>> Heart\n>> Arteries\n>> Capillaries\n>> Veins\n>> Back to the heart",
      "### 1. Three helpers\n:: Elastic arteries | They stretch in systole and *recoil* in diastole. Blood moves even while the heart fills.\n:: **Skeletal muscle pump** | Muscles of the limbs, mostly the legs, squeeze the veins. *Valves* stop it going back.\n:: Breathing in | Chest pressure falls and *sucks* blood from the veins of the abdomen",
      "### 2. What makes flow easy or hard?\n| Most important | Much less important |\n| **Width** of the vessel (**calibre**). Narrow it, and resistance rises *greatly*. | **Thickness** of blood (**viscosity**) |"
    ],
    "1": [
      "==Each vessel is built for its *job*. The **arterioles** control flow to each tissue and make *most of the resistance*.==",
      "### 1. Compare them\n| Vessel | Wall | Job |\n| **Large arteries** | Much **elastic** tissue | They store energy in systole and recoil in diastole. Flow is smoother. |\n| **Arterioles** | Less elastic, much **smooth muscle**, sympathetic nerves | The main controllers of *blood pressure* |\n| **Metarterioles, precapillary sphincters** | Muscle | They let blood into single capillary beds. They obey mainly *local chemicals*. |\n| **Capillaries** | *One layer* of endothelial cells | *Exchange*. Red cells pass in single file. |\n| **Venules, veins** | Thin, little muscle, stretchy | They *hold most of the blood* |\n| **Lymph vessels** | With valves | They take extra fluid through lymph nodes to the large veins at the base of the neck |",
      "### 2. Two details\n- Some capillaries have small pores, **fenestrations**, for larger molecules. Examples are kidney, gut and endocrine glands.\n- Sympathetic nerves easily **constrict veins** and push blood to the heart. Many veins, mostly in the limbs, have **valves**."
    ],
    "2": [
      "==**Flow = pressure difference ÷ resistance.**==\nA bigger pressure difference gives *more* flow. A bigger resistance gives *less*.\n@@ **Perfusion pressure** | The pressure difference between the arterial and venous ends",
      "### 1. What sets resistance? **Poiseuille’s law**\n| Resistance goes *up* with | Resistance goes *down* with |\n| **Viscosity** | **Radius**, by its **fourth power** |\n| **Length** | |",
      "### 2. The fourth power is huge\n| Radius | Resistance | Flow |\n| *Doubled* | One-sixteenth | **16 times more** |\n| *Halved* | 16 times more | **One-sixteenth** |\n==A *small* change in width makes a *very large* change in flow.==",
      "### 3. How the body uses it\nLength and viscosity change little. So the body changes the **radius** of the **arterioles**.\n@@ Wider | *More* flow to that organ\n@@ Narrower | *Less* flow"
    ],
    "3": [
      "==Smooth flow is *silent*. Turbulent flow is *noisy*. This is what we hear as **murmurs** and **bruits**.==",
      "### 1. Compare them\n| | **Laminar** | **Turbulent** |\n| **Pattern** | Layers. *Fastest in the centre*, almost still at the wall. | Swirls and eddies |\n| **When** | Normal | Blood is too fast |\n| **Energy** | Efficient | Wasted |\n| **Sound** | None | *Yes* |",
      "### 2. The **Reynolds number** predicts it\nIt uses density, diameter, speed and viscosity. Turbulence is likely when it is *high*.\n- *Fast* flow\n- *Wide* vessel\n- *Thin* blood",
      "### 3. In the clinic\n| Finding | Why |\n| Murmurs in **anaemia** | Fewer red cells, so *thin* blood |\n| **Bruit** over a *narrow* artery | Blood must speed up |\n| **Korotkov sounds** | The cuff squeezes the artery and blood spurts through |"
    ],
    "4": [
      "==**Velocity = flow ÷ area.** Blood is *fastest* in the aorta and *slowest* in the capillaries.==",
      "### 1. Flow is not velocity\n| **Flow** | **Velocity** |\n| *Volume* that passes each second | *How fast* it moves |\n| mL per second | cm per second |",
      "### 2. Why it slows in the capillaries\nThe same volume passes every level each minute. So velocity depends on the **total cross-sectional area** there.\n>> **Aorta** :: Small area, *fastest*\n>> **Capillaries** :: Each is tiny, but there are so many. *Huge* area, *slowest*.\n>> **Large veins** :: Veins join, area falls, *faster* again\n!! Slow flow is useful. It gives *time* to exchange oxygen, nutrients and wastes.\n@@ **Circulation time** | Time for blood to go from one point to another. Arm to tongue is about **15 seconds**."
    ],
    "5": [
      "==**Viscosity** is how *thick or sticky* blood is. It depends mostly on the **haematocrit**, the part of blood made up of red cells.==\nMore viscosity means more resistance and harder work for the heart.",
      "### 1. Large and small vessels\n| **Large** | **Very small** |\n| It matters *most* | Red cells line up in the centre, and blood flows *more easily* |\nSo only *large* changes in viscosity affect peripheral resistance much.",
      "### 2. In disease\n| | **Polycythaemia** | **Anaemia** |\n| **Red cells** | Too many | Too few |\n| **Blood** | *Thick* | *Thin* |\n| **Resistance** | Up | Down |\n| **Heart** | Works harder against more **afterload** | *Still* works harder. It must pump more to bring enough oxygen. |",
      "### 3. Other things that make blood thicker\n- Too many **plasma proteins**\n- Red cells that cannot change shape: **sickle cell disease**, **hereditary spherocytosis**"
    ],
    "6": [
      "==About **half** of all the blood is in the *systemic veins*.==",
      "### 1. Arteries and veins\n| | **Artery** | **Large vein** |\n| **Wall** | Thick, elastic | Thin, floppy, like an empty *plastic bag* |\n| **More blood in** | Pressure rises *steeply* | Pressure hardly changes |",
      "### 2. Two names\n| **Resistance vessels** | **Capacitance vessels** |\n| Small arteries and arterioles | Veins |\n| Their width sets *resistance* | They *store* blood |",
      "### 3. Where is the rest?\nIt is in the heart, lungs, arteries and capillaries. Capillaries hold only a small part.\n- When blood is **transfused**, nearly all goes to the veins, lungs and right heart. Very little goes to arteries.\n- **Constricting the veins** is a good way to send more blood to the heart."
    ],
    "7": [
      "==Blood pressure is written as **systolic over diastolic**, for example **120/80 mmHg**.==\n| **Systolic** | **Diastolic** |\n| *Highest*, when the heart ejects | *Lowest*, at the end of diastole |",
      "### 1. Why it does not fall to zero: the **Windkessel effect**\n>> Systole :: Large elastic arteries *stretch*\n>> Diastole :: They *recoil* and push blood on\nIt is named after an air chamber in old fire engines, which made the flow from the pump smooth.",
      "### 2. Two other measures\n| | **Pulse pressure** | **Mean arterial pressure** |\n| **Is** | Systolic − diastolic | The average over the whole cycle |\n| **Meaning** | What we *feel* as the pulse | It *drives* blood through the tissues |\n| **Know** | Wider with a bigger stroke volume or stiff arteries | *Closer to diastolic*, as diastole lasts longer |\n**Mean pressure = diastolic + one-third of the pulse pressure**.",
      "### 3. Gravity and distance\n- We always give pressure at the **level of the heart**. Standing, it is *lower* in the head and *higher* in the feet.\n- It falls along the arteries, most sharply in the **arterioles**."
    ],
    "8": [
      "==We measure blood pressure **directly** in an artery, or **indirectly** with a *cuff*.==\n| **Direct** | **Indirect** |\n| A cannula in an artery, joined to a pressure sensor | A cuff round the upper arm |\n| *Intensive care* | *Usual* |",
      "### 1. Using the cuff\n>> Inflate until the **brachial artery** is shut\n>> Let it down slowly and listen\n>> Tapping sounds start :: **Korotkov sounds**, from turbulence. This is the **systolic** pressure.\n>> Sounds become muffled, then *disappear* :: Flow is smooth. This is the **diastolic** pressure.",
      "### 2. To get it right\n| Mistake | Reading |\n| Cuff too *small* | Falsely *high* |\n| Cuff too *large* | Falsely *low* |\n| **Obese** arm. Fat takes some of the pressure. | Can be falsely *high* |\n- Keep the cuff at the **level of the heart**.\n- First find the systolic pressure by **feeling the pulse**. Then you inflate high enough.\nA normal reading is around **120/70 mmHg**."
    ],
    "9": [
      "==*Flow* is harder to measure than pressure. There are three common ways.==\n| Method | How it works | Use |\n| **Electromagnetic flowmeter** | Blood conducts electricity. In a magnetic field it makes a small **voltage**, which grows with speed. | |\n| **Doppler flowmeter** | **Ultrasound** bounces off moving red cells. The **pitch** changes, like a passing ambulance. It shows speed *and direction*. | Widely used: leg arteries, heart |\n| **Plethysmography** | It measures the **volume** of a limb | Flow into a limb |",
      "### 1. How **plethysmography** works\n>> A cuff blocks the *veins* for a short time\n>> Arterial blood still comes in\n>> The limb swells\n>> ==*Rate of swelling* = arterial blood flow=="
    ],
    "10": [
      "==**Pulse pressure** depends on the *stroke volume* and on how *stiff* the aorta is.==\n>> The left ventricle ejects into an aorta that is already full\n>> The aorta stretches :: Pressure rises to **systolic**\n>> The wall recoils and blood leaves through the arterioles\n>> Pressure falls slowly to **diastolic**",
      "### 1. What makes the swing bigger\n:: Bigger stroke volume | More blood enters in each beat\n:: Stiffer aorta | It cannot stretch, so pressure rises *sharply*\n!! So **older people** with stiff arteries often have *high systolic* but *normal or low diastolic* pressure.",
      "### 2. What changes **diastolic** pressure\nIt depends on how fast blood drains away between beats.\n@@ Arterioles **constrict** | Slow drainage, so it stays *higher*\n@@ Heart is **faster** | Less time to drain, so it stays *higher*",
      "### 3. **Mean pressure**\nIt drives flow to the organs. It depends on **cardiac output** *and* **total peripheral resistance**."
    ],
    "11": [
      "==**Laplace’s law** for a tube: wall **tension** rises with *pressure* and with *radius*.== The wall must pull back as hard as the pressure pushes out.",
      "### 1. Small and large tubes\n| **Capillary** | **Aorta** |\n| Radius of a few micrometres | Large radius |\n| Wall *one cell* thick is enough | It needs a *thick* wall for the same pressure |",
      "### 2. **Critical closing pressure**\n>> Pressure falls\n>> The vessel narrows :: A narrow vessel needs less pressure to balance the same muscle tension\n>> Below a **critical pressure** the muscle *wins*\n>> The vessel *snaps shut* and flow stops\nStrong **sympathetic tone** makes this happen at a *higher* pressure. This is one reason tissues get no blood in severe **shock**.",
      "### 3. **Aneurysm**: the law works against us\n>> Part of an artery bulges\n>> Larger *radius*\n>> More *tension* at the same blood pressure\n>> It stretches more, again and again\n>> It may **rupture**\n!! So *high blood pressure* is very dangerous with an aneurysm."
    ],
    "12": [
      "==Flow to *one organ* = **amount removed each minute ÷ difference in concentration**.== This is **Fick’s idea** again.",
      "### 1. Two uses\n| Organ | Substance | Gives |\n| **Kidney** | **PAH**, nearly all removed in one pass. Rate in urine ÷ plasma concentration (**clearance**). | *Plasma flow* through the kidney |\n| **Brain** | A low dose of **nitrous oxide** is breathed. How fast does the brain take it up? | **Cerebral blood flow** |",
      "### 2. Devices\n| Device | How | Note |\n| **Electromagnetic flowmeter** | Blood is a conductor in a magnetic field | The vessel must be *exposed* |\n| **Venous occlusion cuff** | It stops veins but not arteries. The limb swells. | Rate of swelling = arterial inflow |\n| **Doppler ultrasound** | Change of pitch gives the speed | *No break in the skin* |"
    ]
  },
  "cardiovascular-physiology-5": {
    "0": [
      "==The **capillaries** do the *real work*. Here blood and tissues *exchange*.== Everything before them delivers, and everything after them returns.\n>> Oxygen and nutrients :: Blood to tissues\n>> Carbon dioxide and wastes :: Tissues to blood\nThey hold only about **5%** of the blood. But their number and surface area are *huge*.",
      "### 1. Four ways across the wall\n| Way | What crosses |\n| **Diffusion** through the cells | Small, *fat-soluble*: oxygen, carbon dioxide |\n| **Gaps between cells**, or pores (**fenestrations**) | Water, and small *water-soluble*: glucose, salts |\n| **Filtration**, pushed by pressure | Fluid, with what is dissolved in it |\n| Small **vesicles** | Some *large* molecules |",
      "### 2. Measuring capillary pressure\nFind the outside pressure that just squeezes the capillary *shut*."
    ],
    "1": [
      "==Four **Starling forces** decide if fluid *leaves* or *enters* a capillary.==",
      "### 1. The four forces\n| | **Push or pull OUT** | **Pull or push IN** |\n| **Most important** | **Capillary hydrostatic pressure**, the blood pressure inside | **Plasma oncotic pressure**, the pull of plasma proteins, mainly **albumin** |\n| **Smaller** | **Osmotic pressure** of the little protein in tissue fluid | **Hydrostatic pressure of tissue fluid** |\nProteins cannot easily cross the wall, so they *hold water* in the blood.",
      "### 2. Along the capillary\n>> **Arterial end** :: Blood pressure is high, so fluid goes *out*\n>> Blood pressure falls\n>> **Venous end** :: Oncotic pull wins, so fluid comes *in*",
      "### 3. The balance\n==A little *more* leaves than returns.== Many litres are filtered each day.\n@@ Most | Taken back into the capillaries\n@@ The rest | **Lymph vessels** return it to the blood\nIn resting tissue many capillaries are *closed*. They open when the vessels before them dilate and raise the pressure."
    ],
    "2": [
      "==**Oedema** is *too much fluid in the tissues*. Fluid leaves faster than it can return.== Ask which Starling force, or the lymph, has gone wrong.",
      "### 1. Four causes\n| Cause | Why | Examples |\n| **High capillary pressure** | More fluid is pushed *out* | Arterioles dilate. High pressure in the veins: heart failure, bad valves in leg veins, a blocked vein. |\n| **Leaky capillaries** | Protein leaks out, and the pull is lost | **Inflammation, allergy**: **histamine**, **bradykinin** |\n| **Low plasma protein** | Less fluid is pulled back | *Liver disease* (cannot make albumin). *Kidney disease* (lost in urine). *Malnutrition*. |\n| **Blocked lymphatics** | Extra fluid is not removed | **Filariasis**, which causes **elephantiasis**. Lymph nodes removed, as in breast cancer surgery. |",
      "### 2. Why ankles swell\nLong **standing** without using the leg muscles raises pressure in the veins. So does a **pregnant uterus** that presses on the pelvic veins."
    ],
    "3": [
      "==The **lymphatic system** takes away the *extra fluid*, so tissues do not swell.==",
      "### 1. The path of lymph\n>> **Blind-ended capillaries** :: They collect fluid, and **proteins** that leaked out\n>> Larger lymph vessels\n>> **Lymph nodes**\n>> **Large veins at the base of the neck**",
      "### 2. What moves it?\nLymph has *no pump*.\n- **Muscles** around squeeze it\n- **Suction** from breathing and the large veins\n- The vessels’ own walls **contract** in rhythm\n**Valves** keep it going one way.",
      "### 3. Its three jobs\n:: Return | Fluid and protein go back to the blood\n:: Absorb | *Fat* from the intestine\n:: Filter | Nodes trap microbes, and the immune system responds",
      "### 4. **Lymphoedema**\n| **Most oedema** | **Lymphoedema** |\n| It *pits* when pressed | It does **not pit** |\n| | Fluid is rich in protein and thick, and the tissue becomes *fibrous* |"
    ],
    "4": [
      "==Pressure in the veins is **low**. So blood needs *help* to go up to the heart.==",
      "### 1. Four helpers\n- **Breathing in** draws blood from the abdomen to the chest.\n- The **skeletal muscle pump** squeezes the veins, and valves keep the direction.\n- **Movements of the heart** draw blood into the atria.\n- **Pulsing arteries** beside the veins squeeze them.",
      "### 2. **Central venous pressure**\nIt is the pressure where the veins enter the *right atrium*, only a few mmHg. It changes with breathing and heartbeat, and shows *how much blood returns*.\nNear the heart the veins join into fewer, larger vessels. So pressure *falls*, but velocity *rises*.",
      "### 3. Gravity\n| When you stand | What happens |\n| **Legs** | Blood *pools* |\n| **Head and neck** | Pressure may fall to zero, and thin veins **collapse** |\n| **Venous sinuses** in the skull | *Rigid* walls. They stay *open*, even below atmospheric pressure. |\n!! In a head operation with the patient *sitting up*, an open sinus can suck in air: **air embolism**."
    ],
    "5": [
      "==How a molecule crosses depends on what it *dissolves in*.==",
      "### 1. Compare them\n| | **Fat-soluble** | **Water-soluble** |\n| **Examples** | Oxygen, carbon dioxide | Glucose, salts, urea |\n| **Path** | Straight through the cells, *anywhere* | Only the narrow **gaps between cells** |\n| **Speed** | *Very fast*, so gas exchange is fast | The gaps are a **sieve**: small is easy, larger is slower |\n!! **Albumin** hardly passes. So *plasma proteins stay in the blood* and make oncotic pressure.\nIn the kidney, gut, liver and marrow, capillaries have windows or wide gaps. Much larger molecules pass there.",
      "### 2. Arteriole and venule set the pressure\nCapillary pressure lies between the two.\n| Change | Capillary pressure | Fluid | Example |\n| *Arteriole constricts* | Falls | Comes *in* | The body fills up its blood after a *bleed* |\n| *Venous pressure rises* | Rises | Goes *out* | Oedema in heart failure. **Pulmonary oedema** when the left heart fails. |"
    ],
    "6": [
      "==When you stand still, the *weight of blood* adds about **90 mmHg** to the veins of the feet.== Veins above the heart **collapse**, as their pressure falls to about zero.",
      "### 1. **Walking** lowers it\n>> Leg muscles squeeze the deep veins\n>> **Valves** let blood go only to the heart\n>> The column is broken into short parts\n>> Foot pressure falls *a lot*",
      "### 2. **Varicose veins**: the valves fail\n>> Pressure stays high\n>> Fluid leaks out of capillaries\n>> The lower leg swells, and the skin gets *ulcers*",
      "### 3. **Central venous pressure**\nIt balances the blood that *returns* and how well the right heart *pumps it on*.\n| *Rises* | *Falls* |\n| Heart failure, too much fluid | Blood loss |\nVeins hold most of the blood. So when **sympathetic** nerves constrict them, a large volume moves to the heart, with no new blood added."
    ]
  },
  "cardiovascular-physiology-6": {
    "0": [
      "==**Blood pressure = cardiac output × total peripheral resistance.**==\nSo the body can change the heart rate, the stroke volume, or the width of the arterioles.",
      "### 1. Three levels of control\n| Level | How |\n| **Local** | Each tissue adjusts its *own* flow |\n| **Systemic** | *Hormones* in blood act on vessels and heart everywhere |\n| **Central** | The brain, mostly the **medulla**, uses *nerves* to join it all |",
      "### 2. Which vessels change?\n| **Resistance vessels** (arterioles) | **Capacitance vessels** (veins) |\n| *Flow and pressure* | How much blood is *stored*, and how much *returns* |\n**Nerves**, **local chemicals** and **hormones** dilate or constrict both."
    ],
    "1": [
      "==**Autoregulation** keeps blood flow *steady* when blood pressure changes.== It protects the **brain, heart and kidneys**.\n| Pressure *rises* | Pressure *falls* |\n| Vessels *constrict* | Vessels *dilate* |",
      "### 1. The **metabolic theory**\n>> Flow falls\n>> Waste products build up, and oxygen falls\n>> Arterioles **dilate**\n>> Flow returns\n>> Blood **washes the waste away**\n>> Vessels constrict again\nSo flow always fits the need of the tissue.",
      "### 2. Local **dilators**\n- Low **oxygen**\n- High **carbon dioxide**\n- Acid (low **pH**), and **lactic acid**\n- Higher **temperature**\n- **Potassium** from active cells\n- In the heart, **adenosine** and ADP from ATP\n- **Nitric oxide** from the lining of vessels, a *powerful* dilator. Bradykinin works through it.\n- **Histamine** and **ANP**",
      "### 3. Local **constrictors**\n@@ **Serotonin** | From platelets. It helps to stop bleeding.\n@@ **Angiotensin** | A strong constrictor\n@@ **Cold** | It narrows vessels"
    ],
    "2": [
      "==The **myogenic theory**: smooth muscle *contracts when it is stretched*.== This is the second explanation of autoregulation.\n>> Blood pressure rises\n>> The arteriole wall is **stretched**\n>> The muscle **contracts**\n>> The arteriole **narrows**\n>> Flow does *not* rise\nWhen pressure falls, there is less stretch, and the muscle relaxes.",
      "### 1. The **Law of Laplace**\n**Tension = pressure × radius** for a hollow structure. For a cylinder, pressure = tension ÷ radius.\n| **Capillary** | **Dilated, large heart** |\n| *Tiny* radius | *Large* radius |\n| Very small tension, so a thin wall does not burst | Much more tension for the same pressure, so it is *inefficient* |",
      "### 2. Two examples of autoregulation\n| **Reactive hyperaemia** | **Active hyperaemia** |\n| A surge of flow *after the supply was cut off* | More flow when a tissue is *more active*, such as muscle in exercise |"
    ],
    "3": [
      "==**Sympathetic nerves** fire *all the time* and keep vessels partly constricted. This is **vasomotor tone**.==",
      "### 1. One nerve works both ways\n| *More* firing | *Less* firing |\n| Vessels constrict | Vessels dilate |",
      "### 2. What **noradrenaline** does\nSympathetic nerves supply almost all vessels, *except* capillaries and venules.\n| On **arterioles** | On **veins** |\n| More resistance, less flow, *higher blood pressure* | Less stored blood, *more to the heart* |\nNerves give the *fastest* control.",
      "### 3. Hormones that **dilate**\n- **Kinins**, such as **bradykinin**, by **nitric oxide**\n- **VIP**\n- **Atrial natriuretic peptide (ANP)**",
      "### 4. An exception\nSome sympathetic fibres release **acetylcholine**. They *dilate* vessels in **skeletal muscle**, for example just before exercise."
    ],
    "4": [
      "==The **vasomotor centre** in the **medulla** controls *heart and vessels* together.==",
      "### 1. Two parts\n| **Pressor area** | **Depressor area** |\n| *Raises* blood pressure | *Lowers* it, by holding back the pressor area |",
      "### 2. What it does\n>> Pressor area\n>> Sympathetic neurons in the **spinal cord** :: Always active\n>> *Arterioles* :: Resistance and blood pressure || *Veins* constrict :: More blood returns || *Heart* :: More output",
      "### 3. Control of the heart\n| **Sympathetic** | **Vagus** |\n| Faster and stronger | Slower |\n!! *At rest the vagus wins.* The SA node alone would beat at about **100 per minute**. So if you cut the vagus or give **atropine**, the heart goes *faster*."
    ],
    "5": [
      "==The **baroreceptor reflex** is the main *short-term* control of blood pressure. It works in *seconds*.==",
      "### 1. The sensors\n**Baroreceptors** are *stretch* receptors. More pressure means more stretch and *faster* firing.\n| Where | Nerve |\n| **Carotid sinus**, where the carotid divides | Branch of the **glossopharyngeal** |\n| **Arch of the aorta** | **Vagus** |\nBoth go to the **nucleus of the tractus solitarius** in the medulla. It controls the vasomotor centre and the vagal nuclei.\n@@ **Low-pressure receptors** | In the atria and great veins. They watch the *volume* that returns.",
      "### 2. What happens\n| | Pressure *rises* | Pressure *falls* |\n| **Example** | | Standing up suddenly, blood loss |\n| **Baroreceptors** | Fire *more*. Depressor area on, pressor area off. | Fire *less* |\n| **Sympathetic** | Down | *Up* |\n| **Vagus** | *Up* | Down |\n| **Heart** | Slower, weaker | *Faster, harder* |\n| **Vessels** | Dilate | *Constrict* |\n| **Result** | Pressure falls to normal | Pressure rises to normal |\n!! So a person who is *bleeding* has a **fast pulse**."
    ],
    "6": [
      "==The **atria** have receptors for blood **volume**. Extra blood makes the heart beat *faster*, not slower.==",
      "### 1. Two types\n| **Type A** | **Type B** |\n| Fire when the atria *contract* | Fire later, when they *fill*, and more with extra blood |",
      "### 2. What type B does\n>> More blood volume stretches the atria\n>> Vessels **dilate** and pressure *falls* || The heart beats *faster* || Less **ADH** and **ACTH**, by the hypothalamus :: The kidneys lose more water and salt\nThis makes sense. The extra blood must be *pumped out*, or it causes congestion.",
      "### 3. The usual rule, and two exceptions\nThe rule is: pressure *up*, heart *slow*. Pressure *down*, heart *fast*.\n| Exception | Pressure | Heart |\n| **Atrial stretch receptors** | Falls | *Faster* |\n| **Cushing’s reflex**, high pressure in the skull | Rises | *Slower* |\n@@ **Oculocardiac (Aschner–Dagnini) reflex** | Press on the eyeballs, or pull the eye muscles. The *vagus slows the heart*."
    ],
    "7": [
      "==The vasomotor centre listens to *many* inputs, not only the baroreceptors.==",
      "### 1. Up or down?\n| *Raises* blood pressure | *Lowers* blood pressure |\n| Low **oxygen**, high **carbon dioxide**, directly | **Full lungs**: stretch receptors by the vagus, a slight fall |\n| **Anger, sexual excitement**, by the hypothalamus | **Fear and grief**: slow heart, sometimes **fainting** |\n| *Sharp, sudden* **pain** | *Severe, long* **pain**: vessels dilate, and the person may **faint** |\n| | **Baroreceptors** in the carotid sinus, aortic arch and lungs |\n!! Pain and emotion can go *both ways*. It depends on the type."
    ],
    "8": [
      "==**Cushing’s reflex**: high pressure in the skull gives **high blood pressure** and a **slow heart**.==",
      "### 1. How it happens\n>> Tumour, bleeding or too much CSF in a **rigid skull**\n>> Brain vessels are squeezed, and brain flow *falls*\n>> The vasomotor centre itself lacks blood :: Low oxygen, high carbon dioxide\n>> *Strong* **sympathetic** activity\n>> Vessels constrict everywhere, and **blood pressure rises**\n>> Blood is forced into the brain",
      "### 2. Why is the heart slow?\n>> High blood pressure\n>> Baroreceptors fire\n>> Vagus slows the heart",
      "### 3. What you see\n- High blood pressure\n- *Slow* heart rate\n- Often irregular breathing\n!! In a patient with a **head injury** this is a *warning*. The brainstem is in danger."
    ],
    "9": [
      "==Tissues *call for blood* when they need it.==",
      "### 1. Two kinds of **hyperaemia**\n| | **Active** (functional) | **Reactive** |\n| **When** | The tissue *works* | Blood was *stopped*, then returns |\n| **Why** | Carbon dioxide, acid, potassium and adenosine *dilate arterioles* | The same substances built up, and oxygen ran out |\n| **Flow** | Rises *in step* with work | *Surges* far above normal, until waste is washed away and oxygen debt is paid |\n| **Example** | Working muscle | Red skin after you take off a tight band |\nThe *longer* the block, the bigger and longer the surge.",
      "### 2. Autoregulation on a graph\nIt is a **flat** part. Over a wide range of pressure, flow hardly changes.\n@@ Pressure up | Vessels *narrow*\n@@ Pressure down | Vessels *widen*\nIt is strongest in the **brain, heart and kidneys**, which cannot wait for blood."
    ],
    "10": [
      "==Hormones in the blood change *heart and vessels*. The effect depends on the **receptor**.==",
      "### 1. Adrenaline and noradrenaline\n| | **Adrenaline** | **Noradrenaline** |\n| **From** | Adrenal medulla | |\n| **Receptors** | **β2** and **α** | Mainly **α** |\n| **Vessels** | *Relaxes* skeletal muscle, liver and heart (β2). *Constricts* skin and gut (α). | *Constricts* nearly everywhere |\n| **Heart** | Faster and stronger | Usually *slower* |",
      "### 2. Why does noradrenaline *slow* the heart?\n>> Blood pressure rises\n>> Baroreceptors notice\n>> The vagus slows the heart\n>> This beats its β1 effect\n!! Classic exam point: an infusion of **noradrenaline** usually *slows* the heart.",
      "### 3. Other signals\n| Signal | Effect |\n| **Angiotensin II, antidiuretic hormone** | Strong *constrictors*, when blood volume falls. They also keep salt and water. |\n| **Histamine, bradykinin, prostacyclin** | Mostly *dilate*, and make venules leaky |\n| **Serotonin, thromboxane** | *Constrict*, and help to seal a damaged vessel |"
    ],
    "11": [
      "==When the **brainstem** itself lacks blood, it makes the *strongest sympathetic discharge* of all. It is the *last defence* of the brain.==",
      "### 1. Two emergency systems\n| | **Carotid and aortic bodies** | **Brainstem itself** |\n| **Best known for** | Driving *breathing* | |\n| **When** | Pressure is *very low*. Their own blood falls and they lack oxygen. | Flow to it is too low. Carbon dioxide builds up. |\n| **Effect** | More sympathetic drive holds pressure up | The *most powerful* drive. **Cushing’s reflex** is one form. |",
      "### 2. Receptors in the heart\n| **Atrial stretch** | **Unmyelinated vagal fibres** in the ventricles |\n| *Speeds* the heart, to pump away extra blood | Strong stimulation *slows* it and drops pressure. This may cause some **fainting**. |",
      "### 3. **Higher centres**\n@@ **Hypothalamus** | It can start *fight-or-flight*\n@@ **Cortex** | Emotion can *raise* pressure, or cause a *faint*"
    ],
    "12": [
      "==*Seconds*: reflexes. *Hours*: hormones. *Days*: the **kidney**, the most important in the long run.==",
      "### 1. The three time scales\n| Time | Who | How |\n| **Seconds** | **Reflexes** | Best for sudden changes, such as standing |\n| **Minutes to hours** | **Hormones and fluid shifts** | Below |\n| **Days** | **Kidney** | It removes or keeps *salt and water* |",
      "### 2. Why not baroreceptors for ever?\nThey **adapt**. If pressure stays at a new level for a day or two, they *reset* and treat it as normal.",
      "### 3. Minutes to hours\n- **Renin** from the kidney makes **angiotensin II**. It constricts vessels and releases **aldosterone**.\n- **Antidiuretic hormone** saves water.\n- Capillary pressure falls, so **fluid moves from tissues to blood**.",
      "### 4. Days\n>> Pressure is *higher* than the kidney needs\n>> It removes more **salt and water**\n>> Blood volume falls\n>> Pressure comes *down*\nIf pressure is low, it *keeps* them. It works until pressure is back at its set point.\n!! Most long-standing **hypertension** has a kidney *reset* to need a higher pressure."
    ]
  },
  "cardiovascular-physiology-7": {
    "0": [
      "==When you stand up, blood *falls to the legs*. The body corrects this in **seconds**.==",
      "### 1. The problem\n>> **Gravity** pulls blood into veins of legs and abdomen :: *Several hundred mL* pool. Fluid also leaks into the tissues.\n>> Less blood returns\n>> Stroke volume and cardiac output fall\n>> Blood pressure falls, and the **brain** is in danger",
      "### 2. The answer\n>> **Baroreceptors**, above the heart, notice\n>> The vasomotor centre raises **sympathetic** activity\n>> *Arterioles* constrict :: More resistance || *Veins* constrict :: Blood goes back || *Heart* :: Faster and harder\nThe kidneys also release **renin**. It leads to **angiotensin II**, which constricts, and **aldosterone**, which keeps salt and water.",
      "### 3. The brain has extra protection\n- Pressure in the **neck veins** falls too. So the **perfusion pressure** stays the same.\n- Pressure **inside the skull** falls too.\n- Brain vessels **dilate** when carbon dioxide rises or oxygen falls.",
      "### 4. **Fainting**\n>> You stand still for long, mostly in the heat\n>> No leg muscles pump blood back\n>> Too much blood pools\n>> You **faint**\n>> You lie flat, with the head level with the heart\n>> Brain flow *recovers*\n!! Fainting *corrects itself*."
    ],
    "1": [
      "==In **orthostatic (postural) hypotension**, blood pressure *falls on standing*, because the *reflexes fail*.== The person is dizzy and may faint.",
      "### 1. Why the **sympathetic** system fails\n- During and after **surgery**\n- **Drugs** that block it, with some for high blood pressure\n- Damaged autonomic nerves: **diabetes**, **syphilis**\n- Failure of the **autonomic system**",
      "### 2. What goes wrong\n| Should happen | In these patients |\n| **Vasoconstrictor nerves** respond | They do *not* |\n| **Noradrenaline** rises on standing | It does *not* |\n| **Baroreceptor reflex** works | It does *not* |\nSo nothing stops blood pooling in the legs."
    ],
    "2": [
      "==Fast **acceleration** acts like standing up, but *much stronger*.== Fighter pilots and astronauts feel it.",
      "### 1. Two directions\n| | **Positive g** | **Negative g** |\n| **Blood goes to** | *Feet*, as when a pilot pulls out of a dive | *Head* |\n| **Brain** | *Too little* blood | Head and neck are *congested*, with high arterial pressure |\n| **What happens** | Vision fails, then **blackout** and loss of consciousness | Sees **red**. Throbbing headache, bleeding round the eyes, confusion. |",
      "### 2. What protects the brain?\n@@ In positive g | At first, pressure in veins and skull falls too. The heart beats faster and harder. At very high g this is *not enough*.\n@@ In negative g | Brain vessels do *not* burst. Skull pressure rises too and supports them.",
      "### 3. How pilots and astronauts cope\n- **Pressure suits** squeeze legs and abdomen, so less blood pools.\n- Acceleration **across the body** is much easier. So astronauts *lie flat* at launch."
    ],
    "3": [
      "==In **shock** the *tissues get too little blood* for their needs.== It is *not* emotional shock. Cardiac output is **too low**, in itself or for what the body needs. If it goes on, cells fail and die.",
      "### 1. Types of shock\n| Type | Problem | Causes |\n| **Hypovolaemic** | *Too little blood* | **Bleeding, burns**, severe **diarrhoea and vomiting** |\n| **Distributive (low-resistance)** | Vessels *dilate massively*, and blood pools | **Neurogenic**: fainting from strong emotion. **Anaphylactic**: severe allergy. **Septic**: toxins from infection. |\n| **Cardiogenic** | The *heart* cannot pump | Large heart attack, severe heart failure, abnormal rhythms |\n| **Obstructive** | Something *blocks* flow through heart or lungs | **Cardiac tamponade, tension pneumothorax, pulmonary embolism** |"
    ],
    "4": [
      "==After a bleed, most signs come from the body *trying to help itself*.==\n>> Less **blood volume**\n>> Less blood **returns**\n>> **Cardiac output falls**\n>> Tissues get less blood",
      "### 1. Each sign explained\n| Sign | Why |\n| **Low blood pressure** | Low cardiac output |\n| **Fast, weak pulse** | Baroreceptors fire less, so **sympathetic activity rises**. Stroke volume is small. |\n| **Pale, cold, clammy skin** | Skin vessels constrict. Blood goes to heart and brain. |\n| **Fast breathing** | **Chemoreceptors** sense too little oxygen carried. They also stimulate the vasomotor centre. |\n| **Thirst** | **Angiotensin II** and **ADH** |\n| *Little urine* | Less blood to the **kidneys** and less filtration. **Renin–angiotensin–aldosterone** keeps salt and water. |\n| *Restless, then drowsy and apathetic* | The brain lacks blood |",
      "### 2. Other help\n- The adrenals release **adrenaline**.\n- Blood moves out of stores in the gut and lungs.\n- Capillary pressure is low, so **fluid moves from tissues into blood**.",
      "### 3. The harm\n>> Too little oxygen\n>> **Anaerobic metabolism**\n>> **Lactic acid**\n>> The heart is weaker, and vessels respond less to adrenaline",
      "### 4. If the bleeding stops\n>> Plasma volume is back in a few days :: Red cells and proteins are *diluted*\n>> The **liver** replaces proteins\n>> The **bone marrow** replaces red cells"
    ],
    "5": [
      "==If shock is severe or too long, it becomes **irreversible**. Even if you replace the blood, the patient *dies*.== Shock begins to *feed itself*, in **vicious circles**.",
      "### 1. The vicious circles\n| Part | What fails | Result |\n| **Vasomotor centre** | It lacks blood, and sympathetic activity *falls* | Slow heart, dilated vessels, even lower pressure |\n| **Heart muscle** | It lacks blood and weakens | Even lower output |\n| **Small vessels** | Arteries before the capillaries *relax*. Venules after them stay *constricted*. | Blood enters, cannot leave, and **stagnates** |",
      "### 2. In the capillaries\n>> Blood stagnates\n>> Pressure rises\n>> Fluid leaks into the tissues\n>> Even *less* blood volume\n!! Treat shock *as early as possible*."
    ],
    "6": [
      "==Blood loss is *not always easy to see*.==",
      "### 1. Hidden losses\n| Cause | What happens |\n| **Inside the body** | Broken **femur**, ruptured **ectopic pregnancy**, ruptured **spleen** |\n| **Crushing injury** | Muscle releases **myoglobin**, which can damage the *kidneys* |\n| Severe **burns** | *Plasma* leaks, so blood is concentrated |\n| **Diabetes, diarrhoea** | Fluid loss |\n| **Adrenal insufficiency** | It can also cause shock |",
      "### 2. **Low-resistance shock**\nBlood volume is *normal*. But vessels dilate massively and blood pools.\n| Type | Cause |\n| **Neurogenic** | Strong emotion, such as fear or grief |\n| **Septic** | Bacterial toxins *dilate* vessels and make them *leak* |\n| **Anaphylactic** | Allergy releases much **histamine**, which dilates and makes them leak all over the body |",
      "### 3. **Fainting (syncope)**\n==It is a *short* loss of consciousness, from a short fall in blood flow to the brain.== It is usually harmless.\n| Type | Trigger |\n| **Vasovagal**, the commonest | Strong emotion, pain, sight of blood. Vessels dilate, pressure falls, *heart slows*. |\n| **Postural** | Standing up |\n| **Micturition** | After passing urine |\n| **Carotid sinus** | Pressure on it, such as a tight collar. It starts the baroreceptor reflex. |"
    ],
    "7": [
      "==In **heart failure** the heart *cannot pump enough*, though *enough blood returns*.== Think of what is *in front of* and *behind* the weak pump.",
      "### 1. Forward and backward\n| | **Left side fails** | **Right side fails** |\n| **Forward**: too little goes *on* | Organs lack blood. Weak, tired muscles, poor gut, little urine. | Too little to the lungs, so poor gas exchange. Less to the left heart. |\n| **Backward**: blood *backs up* | Into the **lungs**: **pulmonary oedema** | Into the **systemic veins** |",
      "### 2. Left side, backward: the *lungs*\n- **Breathless**, mostly when lying flat\n- Breathless at night: **paroxysmal nocturnal dyspnoea**\n- Fast breathing, maybe wheezing\n- Low blood oxygen",
      "### 3. Right side, backward: the *body*\n- **Raised JVP**\n- **Swollen ankles**\n- A large, congested **liver**\n- Fluid in the abdomen (**ascites**)\n- *More urine at night*. When the person lies down, fluid returns to the blood."
    ],
    "8": [
      "==Early shock can be *put right*. Late shock cannot, because **poor blood flow damages tissues, and damaged tissues make blood flow worse**.==\nEarly on, sympathetic constriction and fluid shifts can restore flow, if the cause is treated.",
      "### 1. What happens in the cells\n>> No oxygen\n>> **Anaerobic glycolysis** :: Little energy, much **lactic acid**\n>> The sodium–potassium **pumps** fail\n>> Cells **swell** with water and leak **potassium**\n>> **Lysosomes** release enzymes and toxic products into the blood",
      "### 2. How this makes flow worse\n| Change | Effect |\n| **Capillary walls** are injured | Fluid leaks, and blood volume falls |\n| **Acidosis** | Weak heart. Vessels respond less to catecholamines. |\n| Arteriolar sphincters relax, venules stay constricted | Blood **pools in the capillaries** |\n!! Once this circle is going, *giving back the blood does not reverse it*."
    ],
    "9": [
      "==In the *first hour* after a bleed, the **haemoglobin** can look *normal*, even after a dangerous loss.== Red cells and plasma are lost *together*. So the concentration does not change.\n!! Judge early loss by **pulse**, **blood pressure** and how the patient looks. *Not* by haemoglobin.",
      "### 1. What happens with time\n| Time | Change |\n| **First hour** | Haemoglobin *the same* |\n| **Hours** | Fluid moves into the blood and the kidneys keep salt and water. No new red cells, so haemoglobin and haematocrit *fall*. Now you see the size of the bleed. |\n| **Days** | **Erythropoietin** from the kidney. The marrow works faster, and *young red cells* appear. |\n| About **a month** | Full recovery |",
      "### 2. Loss of **plasma alone**, as in burns\nIt is the opposite. The cells become *more* concentrated."
    ]
  },
  "cardiovascular-physiology-8": {
    "0": [
      "==The brain gets blood from *two pairs* of arteries. They meet in a ring, the **circle of Willis**.==\n>> **Internal carotids**, front || **Vertebrals**, back :: They join as the **basilar artery**\n>> **Circle of Willis**, at the base of the brain\n>> **Anterior** cerebral || **Middle** cerebral || **Posterior** cerebral",
      "### 1. How much does the ring protect?\n| Blocked *slowly*, before the ring | Blocked *suddenly*, beyond the ring |\n| Blood can go round | Each cerebral artery is almost the *only* supply to its area |\n| | **Stroke**. The signs depend on the area. |",
      "### 2. Three **meninges**, from outside in\n>> **Dura mater** :: Tough, fibrous\n>> **Arachnoid**\n>> **Subarachnoid space** :: CSF and the large vessels\n>> **Pia mater** :: Thin. It follows every fold of brain and cord."
    ],
    "1": [
      "==**Cerebrospinal fluid (CSF)** is a *clear* fluid round the brain and cord, and in the **ventricles**.==\nThe **choroid plexuses** make most of it. These are tufts of capillaries covered by special cells, in the walls of the ventricles. The cells *actively secrete* it from blood.",
      "### 1. It flows *one way*\n>> Two **lateral ventricles** :: One in each hemisphere\n>> (**interventricular foramina**) **Third ventricle** :: In the midline\n>> (**cerebral aqueduct**, narrow) **Fourth ventricle** :: In front of the cerebellum\n>> (three small openings) **Subarachnoid space** :: Round brain and cord\n>> **Arachnoid villi** :: Into the large venous sinuses\n>> Blood\n!! CSF is made all the time. So *any block* makes it build up."
    ],
    "2": [
      "==There is only about **150 mL** of CSF, but it is *renewed several times a day*.== It has **little protein** and some glucose, like the fluid round brain cells. A **lumbar puncture** measures its pressure. Its contents show infection or bleeding.",
      "### 1. What it does\n:: Cushion | A blow makes the brain float, not hit the skull\n:: **Buoyancy** | The brain weighs **1.4 kg**, but only about **50 g** in CSF. Its own weight does not crush it.\n:: Cleaning | It carries wastes and drugs *to the blood*\n:: Transport | It takes some hormones from one part of the brain to another",
      "### 2. **Hydrocephalus**: too much CSF\nThe ventricles enlarge and pressure rises. In **babies** the skull bones are not fused, so the *head grows*.\n| **Communicating** | **Non-communicating** |\n| The arachnoid villi cannot *absorb* it | Flow is *blocked* inside the ventricles, such as in the narrow aqueduct |"
    ],
    "3": [
      "==The **blood–brain barrier** protects neurons. Its capillary cells are joined by **tight junctions**.== Nothing can pass *between* the cells, as it can elsewhere. It must go *through* them.",
      "### 1. What gets in?\n| *Easily* | *With difficulty* | *By a transporter* |\n| Small, fat-soluble: water, oxygen, carbon dioxide, **alcohol, anaesthetics**, steroid hormones | Large or charged: **proteins**, and what is bound to them | **Glucose** and some other nutrients, quickly |",
      "### 2. Why it matters\n- It keeps the environment of the neurons *constant*.\n- It keeps out **toxins** and changes in blood chemistry.\n- Many **drugs**, with many antibiotics, *cannot* get in. So brain infections and diseases are harder to treat.\n- **Inflammation and injury** can make it *leaky*."
    ],
    "4": [
      "==The brain is only **2%** of body weight, but it gets **15%** of the cardiac output.== Blood goes to the areas that are most *active*. Its vessels have **pain fibres**, so stretching them gives headache.",
      "### 1. The **Monro–Kellie doctrine**\nThe rigid skull holds brain, blood and CSF. Their total volume is about constant.\n>> One increases :: Tumour, bleeding\n>> Something else is squeezed :: Vessels\n>> Pressure in the skull rises\n>> **Cushing’s reflex** raises blood pressure",
      "### 2. It cannot wait for oxygen\n| Blood stops for | Result |\n| *A few seconds* | Unconscious |\n| *A few minutes* | *Permanent* damage |\nSo **autoregulation** keeps flow very steady.\n| *Most* easily damaged | *More* resistant |\n| Cortex, basal ganglia, thalamus | Brainstem centres for breathing and heart |",
      "### 3. Its fuel is **glucose**\n- It does *not need insulin*.\n- It stores very little energy, so it needs glucose all the time.\n- **Hypoglycaemia** gives confusion, maybe fits or coma.",
      "### 4. **Stroke**: brain tissue dies without blood\n| **Haemorrhagic** | **Ischaemic** |\n| A vessel *bursts*, often an aneurysm | A vessel is *blocked*: fatty plaque, a clot made there, or a clot from elsewhere |"
    ],
    "5": [
      "==The **heart muscle** gets most of its blood in **diastole**.== In systole the muscle squeezes the coronary vessels, mostly in the *left* ventricle. Flow almost stops.\n!! A **fast heart** shortens diastole, and can starve itself.",
      "### 1. Its vessels\n@@ **Right and left coronary arteries** | From the aorta, just above the aortic valve. Right larger, left larger, or equal.\n@@ Veins | Most blood goes by the **coronary sinus** and **anterior cardiac veins** to the right atrium. A little goes straight into the chambers.",
      "### 2. What controls flow?\nMainly the heart’s own **metabolism**.\n>> The heart works harder\n>> **Adenosine**, carbon dioxide, hydrogen ions, potassium, lactate\n>> Coronary arteries **dilate**\n>> More flow\nSympathetic **α receptors** can *constrict* them.",
      "### 3. **Coronary artery disease**: fatty plaques\n| | **Angina pectoris** | **Myocardial infarction** |\n| **Artery** | *Narrow* | *Suddenly blocked*, often by a clot on a plaque |\n| **When** | In **exercise**. Flow is enough at rest. | Any time |\n| **Muscle** | Short of oxygen, so chest pain | *Dies* |\nThese make a plaque worse:\n- Spasm of the artery\n- Blood clots, and clumping platelets\n- Bleeding into the plaque"
    ],
    "6": [
      "==The **lungs** have *low* capillary pressure, *lower than the oncotic pull*. So fluid stays in the blood and the **alveoli stay dry**.==",
      "### 1. Two circulations\n| **Pulmonary** | **Bronchial** |\n| The *whole* cardiac output, for gas exchange | Much smaller, from branches of the aorta |\n| | It feeds the lung tissue, and drains partly into the pulmonary veins |",
      "### 2. Gravity\n@@ *Upright* | The tops are above the heart and get *less* blood\n@@ *Lying flat* | The whole lung is level with the heart, so *more* blood\n>> **Left heart failure** :: Lung capillary pressure is already high\n>> The patient lies flat, and more blood comes\n>> Fluid leaks in\n>> Breathless when flat :: **Orthopnoea**\nThe lung is also a **reservoir**. It takes *several hundred mL* more when we lie down.",
      "### 3. What changes the vessels?\nNerves and **nitric oxide** do. But one thing is *special to the lung*.\n>> *Low oxygen* in the alveoli :: Carbon dioxide and acid do the same\n>> Vessels **constrict**\n>> Blood goes to well-ventilated parts\nIf this lasts, as in chronic lung disease, the result is **pulmonary hypertension**."
    ],
    "7": [
      "==Blood from the *gut* goes to the **liver first**, by the **hepatic portal vein**.== This is the **splanchnic circulation**. It also supplies the spleen and pancreas.\n>> **Coeliac** || **Superior mesenteric** || **Inferior mesenteric**\n>> Gut\n>> **Hepatic portal vein**\n>> Liver :: It gets the nutrients first\n>> **Hepatic veins**\n>> Inferior vena cava",
      "### 1. The liver has two supplies\n| | **Portal vein** | **Hepatic artery** |\n| **Oxygen** | Poor | *Rich* |\n| **Nutrients** | *Rich* | |\n| **Pressure** | *Low* | *High* |",
      "### 2. The **acinus**\n>> Portal areas\n>> Past the liver cells\n>> **Central vein**\n!! Cells nearest the *central vein* get the least oxygen. They are damaged *first*.",
      "### 3. Blood in the gut\n- Vessels are well connected, so one block is often made up by others.\n- Most blood goes to the **lining**. Flow rises for hours **after a meal**.\n- In **shock**, sympathetic nerves cut it strongly, to save heart and brain. If this is long, the *gut is damaged*.\n- The veins hold a **large store** of blood for when it is needed.",
      "### 4. **Ascites**: fluid in the abdomen\n>> Pressure in the **hepatic veins** rises :: Heart failure, liver disease\n>> Pressure in the **sinusoids** rises\n>> They are very leaky, so fluid rich in **protein** escapes\n>> It oozes from the liver surface\n>> The protein **draws more fluid** from gut and mesentery"
    ],
    "8": [
      "==The **skin** gets far more blood than it needs, because it controls **body temperature**.==\n| *Hot* | *Cold* |\n| Vessels **dilate** | Vessels **constrict** |\n| Warm blood at the surface loses heat | Heat is kept |\nMany links between arterioles and venules let blood *miss the capillaries*. In **shock** the skin vessels constrict strongly, to save the vital organs.",
      "### 1. Stroke the skin\n| | **White reaction** | **Triple response** |\n| **Stroke** | *Light* | *Firm* |\n| **See** | A pale line, for a short while | Red line, wheal, flare |\n| **Why** | **Precapillary sphincters** contract, and blood drains away | Mainly **histamine** |",
      "### 2. The **triple response**\n>> **Red line** :: Capillaries dilate\n>> **Wheal** :: Capillaries and venules leak, and the skin swells\n>> **Flare** :: Arterioles around dilate\n@@ **Axon reflex** | It makes the flare. A signal runs along a sensory nerve to its branches, which release dilating substances."
    ],
    "9": [
      "==**Fetal haemoglobin** holds oxygen *more strongly* than adult haemoglobin.== The fetus does not breathe. It gets oxygen from the mother by the **placenta**, where the partial pressure of oxygen is *low*.\n>> It binds **2,3-DPG** *less* strongly\n>> It has *higher* affinity for oxygen\n>> It takes oxygen from the mother’s haemoglobin",
      "### 1. Before and after birth\n| | **Before** | **After** |\n| **Oxygen from** | Placenta | *Lungs*, which expand |\n| **Shunts** round the lungs | Open | *Close* |\n| **Haemoglobin** | Fetal | Adult replaces it. Fetal is mostly gone in **a few months**. |"
    ],
    "10": [
      "==The brain is soft and heavy, but **CSF** makes it almost *weightless*.== Fine strands from the arachnoid hold it like **guy ropes**. Together they stop it from hitting the bone when the head is jolted.",
      "### 1. Headache after **lumbar puncture**\n>> Some CSF is taken out\n>> Less buoyancy, so the brain *sags* a little\n>> It pulls on vessels and coverings that feel pain\n>> Headache\n| *Worse* | *Better* |\n| Sitting up | Lying flat |",
      "### 2. When the **blood–brain barrier** opens\n| *For a short time* | *For a long time* |\n| No lasting harm | Water and proteins enter, and the brain **swells** |\n| | Round tumours, infection, inflammation |",
      "### 3. Fuel in long fasting\nThe liver turns fat into **ketone bodies**. They enter the brain and replace much of its **glucose**."
    ],
    "11": [
      "==The **left** ventricle feeds itself mostly in **diastole**. The **right** is fed *all through* the cycle.== The coronary arteries run on the surface, then dive into the wall.",
      "### 1. Compare them\n| | **Left ventricle** | **Right ventricle** |\n| **Pressure** | *High*. It squeezes its vessels shut. | Much lower |\n| **Blood comes** | In **diastole** | *Throughout* |\n!! The **innermost layer**, next to the cavity, is squeezed hardest. It suffers *first*.",
      "### 2. More work needs more *flow*\n>> At rest the heart already takes *most* of the oxygen\n>> It cannot take out more\n>> It must **increase flow**\n>> **Adenosine** is the main local signal when oxygen is short",
      "### 3. A **fast heart** is a double danger\n- It uses *more* oxygen.\n- **Diastole** is shorter, so it gets *less*.\nSo **tachycardia** can bring on **angina** when the coronary arteries are narrow."
    ],
    "12": [
      "==Before birth, blood **bypasses the lungs**. The *best* blood goes to the **brain and heart**.== The lungs are full of fluid, and the **placenta** does the gas exchange.",
      "### 1. Three shortcuts\n| Shunt | It bypasses |\n| **Ductus venosus** | Liver |\n| **Foramen ovale** | Lungs, from right atrium to left |\n| **Ductus arteriosus** | Lungs, from pulmonary trunk to aorta |",
      "### 2. The best blood\n>> Placenta\n>> **Umbilical vein**\n>> **Ductus venosus**\n>> Right atrium\n>> **Foramen ovale**\n>> Left heart\n>> *Head*",
      "### 3. The rest\n>> Right ventricle\n>> Pulmonary trunk :: The collapsed lungs *resist* flow\n>> **Ductus arteriosus**\n>> Aorta\n>> Lower body, then placenta",
      "### 4. At birth\n>> First breaths **expand the lungs** :: Lung resistance falls sharply || The **cord is clamped** :: Systemic resistance rises\n>> More blood to the lungs, so *left atrial pressure rises*\n>> The flap of the **foramen ovale** shuts\nThen *more oxygen* and *less* **prostaglandin** make the **ductus arteriosus constrict**.\nOver the next weeks the channels close for good and become fibrous."
    ],
    "13": [
      "==The **kidneys** get much blood *all the time*. **Skeletal muscle** gets much only *when it works*.==",
      "### 1. Compare them\n| | **Kidney** | **Skeletal muscle** |\n| **At rest** | About **a fifth** of the cardiac output | Low, many capillaries *closed* |\n| **Why** | To **filter and clean plasma**, not to feed itself | To feed the muscle |\n| **Changes** | *Steady* over a wide range of pressure | *More than 15 times* in hard exercise |",
      "### 2. Kidney: two sets of capillaries\n>> **Glomerular capillaries** :: *High* pressure, for filtration\n>> **Capillaries round the tubules** :: *Low* pressure, to take fluid back\n@@ What keeps it steady | Arterioles respond to stretch. Signals from the tubules reach the **juxtaglomerular apparatus**.\n@@ In **shock** | Sympathetic nerves clamp the vessels to save brain and heart. So *urine falls*.",
      "### 3. Muscle in exercise\n- **Metabolites** open arterioles and capillaries.\n- Contraction squeezes the vessels, so in rhythmic exercise flow comes in **pulses**.\n- A **strong, held contraction** can *stop* flow, and the muscle tires fast."
    ],
    "14": [
      "==Skin blood flow is about **body temperature**, and **sympathetic nerves** control it.==\nFingers, toes, ears and lips have *direct channels* between small arteries and veins.\n| | Channels *open* | Channels *close* |\n| **Blood** | Near the surface | In the core |\n| **Heat** | *Lost* | *Kept* |\n| **Sympathetic tone** | *Falls*, in heat | *Rises*, in cold |\n| **Skin** | Flushed | Pale |",
      "### 1. **Emotions** use the same vessels\n@@ Embarrassment | We **blush**\n@@ Fear | We turn **white**",
      "### 2. Keep cool, or keep pressure?\n!! In **shock**, *blood pressure wins*. Skin vessels clamp down, so the skin is pale and cold.\nOn a **hot day** much blood is already in the skin. So **fainting** is more likely, on standing or after blood loss."
    ]
  },
  "cardiovascular-physiology-9": {
    "0": [
      "==An **ECG** records the heart’s *electrical currents* from the skin.==\n>> Heart muscle **depolarises** and **repolarises**\n>> Currents spread, as body fluids conduct electricity\n>> **Electrodes on the skin** pick them up\n>> **Electrocardiogram (ECG)**\nIt is quick and painless. It tells us much about rhythm and health.",
      "### 1. The standards\n@@ Paper speed | **25 mm per second**\n@@ Height | **1 millivolt = 10 mm**\nThese let us measure ECGs and compare them.",
      "### 2. The **leads**: 12 views of the heart\nEach lead looks from a *different angle*. Together they give a picture in three dimensions.\n| Leads | Record between | Type |\n| **Standard limb leads** | Two limbs | **Bipolar** |\n| **Augmented limb leads** and **chest leads** | One electrode and a reference point | **Unipolar** |"
    ],
    "1": [
      "==The **six chest leads** look from the *front and left*. Put them in the *right place*, or the trace changes.==",
      "### 1. Where they go\n| Lead | Place |\n| **V1** | 4th intercostal space, *right* of the sternum |\n| **V2** | 4th intercostal space, *left* of the sternum |\n| **V3** | Halfway between V2 and V4 |\n| **V4** | 5th intercostal space, below the *middle of the clavicle* |\n| **V5** | Level with V4, below the *front of the armpit* |\n| **V6** | Level with V4, below the *middle of the armpit* |",
      "### 2. What they see\n@@ **V1, V2** | *Right ventricle*, and the wall between the ventricles\n@@ **V3, V4** | *Front* of the heart\n@@ **V5, V6** | *Left side*"
    ],
    "2": [
      "==Each wave is *one electrical event* in the heart.==",
      "### 1. The waves\n| Wave | Event | Know |\n| **P wave** | *Atria depolarise*, from the SA node | Small, rounded |\n| **QRS complex** | *Ventricles depolarise* | **Large**, as there is much muscle. **Narrow**, as Purkinje fibres are fast. |\n| **T wave** | *Ventricles repolarise* | |\n| **U wave** | | Small, only sometimes |\nThe atria repolarise too, but the QRS *hides* it.",
      "### 2. The gaps\n| Gap | From → to | Meaning |\n| **PR interval** | Start of P → start of QRS | Atria to ventricles, with the **AV delay**. *Longer* if the AV node is slow. |\n| **ST segment** | QRS → T | Normally **flat**. The whole ventricle is depolarised, so no current flows. It is the *plateau*. |\n| **QT interval** | Start of QRS → end of T | All of ventricular depolarisation and repolarisation. *Shorter* when the heart is fast. |\n!! The **ST segment** goes *up or down* when heart muscle lacks oxygen. This is how the ECG shows *heart attacks* and ischaemia."
    ],
    "3": [
      "==**Heart rate = 1500 ÷ small squares** between two R waves, or **300 ÷ large squares**.==",
      "### 1. The squares\n| | **Small square** | **Large square** |\n| **Size** | 1 mm | 5 small squares |\n| **Time** | **0.04 s** | **0.2 s** |\n| **Height** | **0.1 mV** | |\nThere are 1500 small squares in one minute.",
      "### 2. An example\n>> R waves are 22 small squares apart\n>> 1500 ÷ 22\n>> About **68 per minute**",
      "### 3. What an ECG can show\n- **Position** of the heart, and **enlarged** chambers\n- Problems of **rhythm and conduction**\n- **Damage from lack of blood**, new or old\n- **Electrolytes**, such as potassium\n- Effects of **drugs**"
    ],
    "4": [
      "==**Sinus rhythm** is the *normal* rhythm. The SA node sets it, at about **70 a minute** at rest.==",
      "### 1. Too fast or too slow\n| **Tachycardia** | **Bradycardia** |\n| *Above 100* | *Below 60* |\n| Normal in exercise, fever, anxiety | Normal in trained athletes at rest |\nDrugs also change the rate.",
      "### 2. **Sinus arrhythmia** is *normal*\nAn **arrhythmia** is any abnormal rhythm. But this one is normal, mostly in *young people*.\n| | **Breathing in** | **Breathing out** |\n| **Vagus** | Less | More |\n| **Heart** | *Faster* | *Slower* |"
    ],
    "5": [
      "==In **heart block**, signals from atria to ventricles are *slow or blocked*. The place is usually the **AV node** or **bundle of His**.==",
      "### 1. The degrees\n| Degree | What happens | ECG |\n| **First** | *All* get through, but slowly | **Long PR** |\n| **Second, Mobitz I (Wenckebach)** | Slower with each beat, until one fails. Then it starts again. | PR *grows beat by beat*, then a QRS is missing |\n| **Second, Mobitz II** | Some are dropped *without warning*, often in a regular ratio, such as 2 to 1 | PR *stays the same*, then a QRS is missing |\n| **Third (complete)** | *None* get through | P and QRS are each regular, but have *no relation* |",
      "### 2. How serious?\n@@ First degree | Rarely any symptoms or treatment\n@@ Mobitz II | *More dangerous*. It can become complete block.\n@@ Complete | The ventricles use their own slow pacemaker, about **30–40 a minute**",
      "### 3. **Stokes–Adams attack**\n>> Complete block begins\n>> The ventricles do not beat yet, or beat too slowly\n>> Too little blood to the brain\n>> Sudden faint or dizziness\nTreatment of complete block is usually an **artificial pacemaker**."
    ],
    "6": [
      "==**Lead II = lead I + lead III**, always.== An ECG records the *difference in voltage* between two points. The three standard limb leads form a closed **triangle** round the heart.",
      "### 1. Where the leads look\n| | **Six limb leads** | **Chest leads** |\n| **Plane** | *Vertical* (frontal) | *Horizontal*, from right round to left |\n| **Made of** | Three standard and three **augmented** | V1 to V6 |\nAn augmented lead compares *one* limb with the *average of the other two*.",
      "### 2. The **electrical axis**\nIt is the *overall direction* of the electrical activity. We find it from the size and direction of waves in each lead.\n| Thick **left** ventricle | Thick **right** ventricle |\n| Axis goes *left* | Axis goes *right* |\nSo a strip of paper tells us about the heart’s *shape and size*."
    ],
    "7": [
      "==We see a wave only when *some* cells are depolarised and *others are not*.== Only then does current flow.\n| Whole ventricle *at rest* | Whole ventricle *at plateau* |\n| Flat line | Flat line: the **ST segment** |\n!! **Injured** muscle cannot hold its plateau like its neighbours. So the ST segment *shifts*.",
      "### 1. Each wave is a moving front\n>> **Atria** depolarise\n>> Pause :: The signal crawls through the **AV node**\n>> **Ventricles** depolarise, fast\n>> **Recovery**, slower\nAtrial recovery is small, and hidden in the large ventricular complex.",
      "### 2. An **early beat** from outside the SA node\n| From the **atria** | From the **ventricles** |\n| Early **P wave** with an *odd shape* | **Wide, bizarre** complex. It spreads slowly through ordinary muscle, not Purkinje fibres. |\n| | The next SA beat is usually blocked, so there is a **pause** |",
      "### 3. **Potassium**\nIt changes repolarisation. So look at the **T wave**."
    ],
    "8": [
      "==In **re-entry** a signal finds a way *back to muscle that has recovered*, and goes round and round.== Normally it dies out, because every cell behind it is **refractory**.",
      "### 1. What makes re-entry likely\n- A **long** path, as in a dilated heart\n- **Slow** conduction\n- A **short** refractory period",
      "### 2. In the atria\n| | **Atrial flutter** | **Atrial fibrillation** |\n| **Pattern** | *One* large loop, very fast and regular | *Countless* small waves. The atria only **quiver**. |\n| **AV node** | It passes only some, so ventricles beat at a fraction of the atrial rate | It passes signals at random |\n| **Pulse** | | *Completely irregular* |\nPeople can live with atrial fibrillation for years, as the ventricles still pump. But:\n- The atrial top-up is lost.\n- **Clots** can form in the atria and travel to the **brain**.",
      "### 3. In the ventricles\n| **Ventricular flutter** | **Ventricular fibrillation** |\n| Very fast, but *organised* | *Chaos*. The heart *stops pumping*. |\n| It often turns into fibrillation | ==This is **cardiac arrest**== |\n>> **Electric shock**\n>> Every cell depolarises at once\n>> The SA node takes control again\n!! Without the shock, the brain is damaged in *minutes*."
    ]
  }
};
