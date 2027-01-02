// The easy-reading text of this topic (Settings → Easy reading, data/easy-reading/index.ts): lesson id → section index → paragraphs.
// The notes everyone else reads are in data/teaching/. Line syntax: data/lesson-marks.ts. Written with scripts/reading/apply.mjs.
import type { Teaching } from '@/data/teaching/types';

export const teaching: Teaching = {
  "central-nervous-system-1": {
    "0": [
      "==The **nervous system** is the body’s *fast* communication network.==\n| **Nerves** | **Hormones** |\n| *Milliseconds* | Seconds to hours |\nSpeed lets us pull a hand from a flame, keep our balance and follow a conversation.",
      "### 1. Three basic parts\n>> **Sensory** :: It gathers information from outside and inside the body\n>> **Integrative** :: It processes this, compares it with memories, and decides\n>> **Motor** :: It acts. Muscles contract or glands secrete.",
      "### 2. Two divisions\n| **Central (CNS)** | **Peripheral** |\n| Brain and spinal cord | Nerves that join the CNS to the rest of the body |\n==Integration happens in the **CNS**.==\n- It interprets what we sense, so we perceive the world.\n- It organises reflexes and behaviour.\n- Its highest levels do learning, memory, thought, emotion and the *planning of movement*."
    ],
    "1": [
      "==Four words tell you *what* you are looking at and *where* it is.== Each **neuron** has a *cell body* and long fibres (**axons**).",
      "### 1. The four words\n| | **Outside the CNS** | **Inside the CNS** |\n| **Group of cell bodies** | **Ganglion** | **Nucleus** |\n| **Bundle of fibres** | **Nerve** | **Tract** |",
      "### 2. More about each\n@@ **Ganglion** | Example: the **dorsal root ganglion**, a swelling on each spinal nerve root. It holds the cell bodies of *sensory* neurons.\n@@ **Nucleus** | Its cells share one job. Do not confuse it with the nucleus *of a cell*.\n@@ **Nerve** | Only fibres, *no* cell bodies\n@@ **Tract** | Fibres that travel together from one place to another. Fatty **myelin** looks white, so tracts form the **white matter**."
    ],
    "2": [
      "==The **sensory system** brings information *in*.==\n>> **Receptors** detect the stimulus\n>> **Nerve pathways** carry it\n>> **Brain areas** interpret it",
      "### 1. Do we notice it?\n| *We notice* | *We never notice* |\n| Sight, hearing, taste, smell | Blood pressure |\n| Touch, temperature, pain | How full the lungs are |\n| Position of joints | Acidity, concentration and glucose of blood |\n| Movement of the head | |\nThe brain still uses the second group to adjust the body.",
      "### 2. Receptors are **transducers**\nThey turn one form of energy into *electrical signals*. The energy may be mechanical, thermal, chemical or electromagnetic.\n@@ **Adequate stimulus** | The type a receptor is *most sensitive* to. Light for the eye, sound for the ear.\n@@ A strong stimulus of another kind | It may still work. So a blow to the eye makes us “see stars”.\n@@ **Receptive field** | The area of the body, or of what we see, that *one* sensory neuron covers\n@@ **Special senses** | Vision, hearing, smell, taste and balance. They have complex organs in the head."
    ],
    "3": [
      "==We can sort receptors by *what they detect*, or by *where the stimulus comes from*.==",
      "### 1. By what they detect\n| Receptor | Responds to | Examples |\n| **Mechanoreceptors** | Pressing, stretching, bending | Touch and pressure in skin, stretch in muscles and vessels, hair cells of the ear |\n| **Thermoreceptors** | Change in *temperature* | Some for cold, others for warmth |\n| **Nociceptors** | *Damage*, physical or chemical | Pain receptors |\n| **Electromagnetic receptors** | *Light* | Rods and cones of the retina |\n| **Chemoreceptors** | *Chemicals* | Taste and smell. Inside: oxygen, carbon dioxide, acidity, concentration of body fluids. |",
      "### 2. By where the stimulus is\n| Receptor | Senses | Examples |\n| **Teleceptors** | Things *far away* | Eye, ear |\n| **Exteroceptors** | What is *right outside* | Touch in skin |\n| **Interoceptors** | The *inside*, the organs | |\n| **Proprioceptors** | *Position and movement* of the body | Muscles, tendons, joints |"
    ],
    "4": [
      "==A stimulus does *not* fire the nerve directly. It first makes a small local change, the **generator potential** (or receptor potential).==",
      "### 1. Compare the two\n| | **Generator potential** | **Action potential** |\n| **Size** | *Graded*. A stronger stimulus makes it larger. | *All-or-none*, always the same |\n| **Travels?** | *No*. It stays and fades. | *Yes*, to the CNS |",
      "### 2. From stimulus to signal\n>> Generator potentials add together (**summate**)\n>> The total reaches **threshold** at the start of the nerve fibre\n>> An action potential fires\n>> It fires *again and again* while the potential stays above threshold",
      "### 3. How does the brain know how *strong* it is?\nAll action potentials are the same size. So the nerve uses two other ways.\n:: More often | A bigger generator potential makes the nerve fire *more frequently*\n:: More fibres | A strong stimulus spreads, and *more receptors* are activated"
    ],
    "5": [
      "==If a stimulus stays the same, many receptors slowly respond *less*. This is **adaptation**.== So we stop noticing our clothes, or a smell in a room.",
      "### 1. Fast or slow?\n| | **Rapidly adapting (phasic)** | **Slowly adapting (tonic)** |\n| **Fire** | When a stimulus *starts or changes*, then silent | *As long as* it lasts |\n| **Good for** | Change and movement, such as a brush on the skin | Things the body must always control |\n| **Examples** | Touch, smell | Stretch receptors for *blood pressure* and lung inflation. Some temperature and pain receptors. |\n!! If pressure receptors adapted fast, the brain would *lose track* of the blood pressure. Pain hardly adapts, because it warns of *continuing damage*.",
      "### 2. Touch is not equally sharp everywhere\n| *Most* sensitive, very many receptors | *Least* sensitive, few |\n| Lips, fingertips | Back of the neck, back of the calf |"
    ],
    "6": [
      "==All nerve impulses are the *same*. What we feel depends on **where the signal arrives in the brain**.==\nThis is **Müller’s doctrine of specific nerve energies**, or the **labelled-line** principle. Each pathway goes to its own area. Activity there always gives the same feeling, whatever started it.",
      "### 1. What follows from this\nIf you stimulate a pathway *anywhere* along its length, it feels as if it came from the *receptors*. Surgeons have seen this.\n| They stimulate | The patient |\n| Visual cortex | Sees flashes of light |\n| Touch area | Feels touch on one part of the body |",
      "### 2. Two things it explains\n@@ A blow to the eye | Flashes of light\n@@ After an **amputation** | The person feels the *missing limb*. Its nerves still reach the same part of the brain."
    ]
  },
  "central-nervous-system-2": {
    "0": [
      "==A **reflex** is an *automatic, fast* response. It is the same each time, and we do not think about it.==\nExamples are pulling your hand from a hot pan, blinking when something comes near the eye, and the **knee jerk**. Reflexes protect us and leave the brain free.",
      "### 1. The **reflex arc** has five parts\n>> **Receptor** :: It detects the stimulus\n>> **Afferent neuron** :: Sensory, to the CNS\n>> **Integrating centre** :: Brain or cord. One synapse or many interneurons.\n>> **Efferent neuron** :: Motor, out\n>> **Effector** :: A muscle or gland responds",
      "### 2. The **Bell–Magendie law**\n| | **Dorsal root** (back) | **Ventral root** (front) |\n| **Fibres** | *Sensory* in | *Motor* out |\n| **If damaged** | Loss of *sensation* | *Paralysis* |"
    ],
    "1": [
      "==The **muscle spindle** is a sense organ *inside* the muscle. It measures **length**.==",
      "### 1. Two kinds of muscle fibre\n| **Extrafusal** | **Intrafusal** |\n| Most fibres. They do the *work*. | A few, in a capsule. They form the *spindle*. |\n| Large **α** motor neurons | Small **γ** motor neurons |\nSpindles lie *in parallel* with ordinary fibres, attached at each end. Stretch the muscle, and you stretch the spindle too.",
      "### 2. Two kinds of intrafusal fibre\nThey are named by their nuclei.\n@@ **Nuclear bag** | Nuclei in a cluster, in a swollen middle\n@@ **Nuclear chain** | Nuclei in a row",
      "### 3. Two kinds of sensory ending, round the middle\n| | **Primary (Ia)** | **Secondary (II)** |\n| **On** | *Both* kinds, in a spiral | Chain fibres |\n| **Sense** | Stretch, above all *how fast* length changes | The *length* itself |\n!! The γ supply lets the brain *adjust the sensitivity* of the spindle."
    ],
    "2": [
      "==The **stretch reflex** is the *simplest* reflex. A stretched muscle **contracts**.== It is the basis of the knee jerk.",
      "### 1. The knee jerk, step by step\n>> Tap the tendon below the kneecap\n>> The **quadriceps** is stretched for a moment, and its spindles too\n>> Primary endings fire\n>> **Ia fibres** to the spinal cord\n>> (one synapse) **α motor neurons** of the *same* muscle\n>> Quadriceps contracts, and the leg kicks",
      "### 2. Why it is so fast\nThere is only *one synapse*, so it is **monosynaptic**.",
      "### 3. What it is for\nIt keeps **muscle length steady**. If a load is added or the body sways, the muscle contracts against the stretch. This keeps our *posture*.",
      "### 4. What doctors test\nThe knee jerk and ankle jerk check every part of the arc.\n- Sensory nerve\n- Segment of the spinal cord\n- Motor nerve\n- Muscle"
    ],
    "3": [
      "==The **γ motor neurons** let the brain set *how sensitive* the spindles are.==",
      "### 1. How they work\n>> γ neurons fire\n>> The *two ends* of each intrafusal fibre contract\n>> The *middle* cannot contract, so it is pulled tight\n>> The sensory endings are stretched, as if the whole muscle was\n>> The spindle is *more sensitive*\nNow a further stretch makes it fire more, and the muscle contracts more strongly.\nγ activity also keeps the spindle tight as the muscle *shortens*. So it can report length all through a movement.",
      "### 2. Who controls them?\n*Descending tracts* from the brain. Activity rises with **anxiety** or alertness. So some anxious people have brisk reflexes.\n@@ **Jendrassik manoeuvre** | The patient clenches the teeth or pulls hooked hands apart. γ discharge rises, and weak reflexes are *easier to see*."
    ],
    "4": [
      "==When one muscle contracts, its *opponent must relax*. This is **reciprocal innervation**.== The opponent is called the **antagonist**. Without this, the two would fight each other.",
      "### 1. Example: biceps and triceps\n@@ **Biceps** | Bends the elbow\n@@ **Triceps** | Straightens it\n>> Ia fibres from a stretched biceps\n>> They excite biceps motor neurons || They excite **inhibitory interneurons** :: These hold back triceps motor neurons\n>> Biceps contracts || Triceps relaxes",
      "### 2. Why it matters\nIt is part of many reflexes and voluntary movements. It makes them *smooth and efficient*.\n!! Disease of the brain or cord upsets this balance. Movements become *stiff and clumsy*."
    ],
    "5": [
      "==The **Golgi tendon organ** measures **tension**, the *force* of the muscle.== It lies in the tendon, where it joins the muscle. It is *in series* with the fibres, like a link in a chain. So it is stretched whenever the muscle pulls.",
      "### 1. The **inverse stretch reflex**\n>> Very high tension :: A strong contraction or a powerful stretch\n>> Tendon organs fire strongly\n>> **Inhibitory interneurons** in the cord\n>> Motor neurons of the *same* muscle are held back\n>> The muscle *relaxes*\nIt protects muscle and tendon from tearing. It also shares the force evenly among the fibres.",
      "### 2. Compare the two sense organs\n| | **Muscle spindle** | **Golgi tendon organ** |\n| **Arranged** | In *parallel* | In *series* |\n| **Senses** | *Length* | *Tension* |\n| **Muscle** | *Contracts* | *Relaxes* |"
    ],
    "6": [
      "==**Muscle tone** is the slight, steady resistance you feel when you move a *relaxed* limb.==\nIt comes partly from the elastic muscle. But mostly it comes from *reflexes*. Spindles always send signals that keep a few motor units active.",
      "### 1. Too little or too much\n| | **Hypotonia** (flaccidity) | **Hypertonia** |\n| **Limb** | *Floppy* | *Stiff* |\n| **Why** | The reflex arc is *broken*, or disease of the cerebellum | In **spasticity**, the brain’s control is lost and stretch reflexes are *overactive* |\n| **Example** | Damaged peripheral nerve or motor neurons | After a *stroke* |\nNormal tone is called **normotonic**.",
      "### 2. The **withdrawal reflex**\n>> You touch something painful\n>> A chain of interneurons\n>> Muscles that *bend* the limb are excited || Muscles that *straighten* it are held back\n>> The limb pulls away\nIt uses several synapses, so it is **polysynaptic**."
    ]
  },
  "central-nervous-system-3": {
    "0": [
      "==**Somatic sensations** come from the *body*, not from the special senses of the head.==",
      "### 1. Three groups\n| Group | From | Examples |\n| **Cutaneous** | Skin | Touch, pressure, vibration, warmth, cold, pain |\n| **Deep** | Muscles, tendons, joints | Position, movement, deep pain |\n| **Visceral** | Organs | Full stomach or bladder, visceral pain |\nEach kind has its own receptors, its own pathway and its own brain area. All of them enter the cord by the **dorsal roots** and **dorsal horn**.",
      "### 2. Three kinds of fibre\n| Fibre | Size and myelin | Speed | Carries |\n| **Aβ** | Large, myelinated | *Fastest* | Touch, pressure |\n| **Aδ** | Small, myelinated | Slower | Some touch, temperature, *sharp* pain |\n| **C** | Thinnest, *no* myelin | *Slowest* | *Slow* pain, temperature |\n!! Stub your toe, and you feel a *sharp* pain first, then a slow ache."
    ],
    "1": [
      "==The **dorsal column pathway** (lemniscal pathway) carries *precise* sensation. It crosses in the **medulla**.==\nThere are two main pathways to the brain. They carry different things and cross at different levels. This is the first.",
      "### 1. What it carries\n- **Fine touch**: exactly where, and how strong\n- **Vibration**\n- **Proprioception**: where our joints and limbs are",
      "### 2. Its route\n>> Large sensory fibres enter the cord\n>> **Dorsal columns** :: Up on the *same* side, no crossing\n>> **Medulla** :: Synapse. The second neurons *cross*.\n>> **Medial lemniscus**\n>> **Thalamus** :: Third neurons start\n>> Somatic sensory cortex",
      "### 3. Why it matters for movement\nWe must know where our limbs are to move well. Much of this also goes to the **cerebellum**.\n@@ **Sensory ataxia** | The pathway is damaged. Movements are clumsy and unsteady. It is *worse in the dark*, when the eyes cannot help."
    ],
    "2": [
      "==The **spinothalamic pathway** (anterolateral) carries *less precise* sensation. It crosses in the **spinal cord**.==",
      "### 1. What it carries\n- Pain and temperature\n- Crude touch and pressure\n- Itch and tickle\n- Sexual sensations",
      "### 2. Its route\n>> Fibres enter the **dorsal horn** :: They synapse almost at once\n>> The second neurons *cross* within a segment or two\n>> Up in the **anterolateral** white matter\n>> Thalamus\n>> Cortex",
      "### 3. Its two parts\n| **Lateral** tract | **Ventral (anterior)** tract |\n| *Pain and temperature* | *Crude touch* |",
      "### 4. Touch travels in *both* pathways\nFine touch is in the dorsal columns, and crude touch is here.\n!! So damage to *one* pathway usually leaves some touch. Only extensive cord damage takes it all away."
    ],
    "3": [
      "==The two pathways cross at *different levels*. So the pattern of loss tells us *where the cord is damaged*.==",
      "### 1. Damage to the **right half** of the cord\nThis is **Brown-Séquard syndrome**. Below the injury we find:\n| Lost | Side | Why |\n| **Fine touch, vibration, position** | *Right*, same side | They have *not yet* crossed |\n| **Pain, temperature** | *Left*, opposite side | They crossed *soon after entering* |\n| **Movement** (weakness) | *Right*, same side | Motor fibres *already* crossed in the brainstem |\n!! *Same side*: fine touch, vibration, position, movement. *Opposite side*: pain and temperature."
    ],
    "4": [
      "==The **somatic sensory cortex** is in the **postcentral gyrus** of the parietal lobe, just behind the central sulcus. It feels the *opposite* side of the body.==\nThere are two areas. **Area I** is the main one, and **area II** is smaller.",
      "### 1. The body map: **sensory homunculus**, “little man”\nIt is *upside down*. Feet are at the top and the face at the bottom. It is also distorted, because size depends on the *number of receptors*.\n| *Huge* areas | *Small* areas |\n| Lips, tongue, fingers | Back, trunk |",
      "### 2. If it is damaged\nFeeling is still there, but *crude*, because the **thalamus** can detect it. The person cannot:\n- Say exactly where it is\n- Judge fine differences in pressure or weight\n- Know an object by its shape and texture in the hand. This is **astereognosis**.",
      "### 3. If the **somatic association areas** behind it are damaged\nThese areas join the information into one meaning.\n@@ **Amorphosynthesis** | The person is not aware of the *opposite side* of their body, and may not wash or dress it. Mostly with *right-sided* damage."
    ],
    "5": [
      "==Two kinds of skin receptor sense temperature. The brain *compares* them.== They lie just under the surface.\n| **Cold receptors** | **Warm receptors** |\n| Excited *below* normal skin temperature | Excited *above* it |\nTheir signals travel in the **lateral spinothalamic tract**.",
      "### 1. They adapt only *partly*\n@@ Moderate temperatures | A warm bath feels hot at first, then less so\n@@ Extremes | The feeling *stays*, as a warning",
      "### 2. When it becomes pain\n>> Skin above about **45 °C**\n>> Tissue begins to be damaged\n>> **Pain receptors** take over\n>> *Burning pain*, not heat\nExtreme cold becomes painful too."
    ]
  },
  "central-nervous-system-4": {
    "0": [
      "==**Pain** is unpleasant but *essential*. It warns us that tissue is being damaged, and makes us stop it.==\nPeople born without pain have injuries and burns again and again. Some paralysed patients cannot feel discomfort from sitting still, so they get **pressure sores**.",
      "### 1. Two types of pain\n| | **Fast pain** | **Slow pain** |\n| **Starts** | In a *fraction of a second* | A *second or more* later, then grows |\n| **Feels** | Sharp, pricking | Burning, aching, throbbing |\n| **Where** | *Well localised* | *Poorly* localised |\n| **Fibres** | **Aδ**, small, myelinated | **C**, thin, unmyelinated |\n| **From** | Mainly skin | Skin, *deep tissues and organs* |\n| **Example** | Needle prick, cut | Ongoing damage and *inflammation*. It can last long. |",
      "### 2. Pain is also an *emotion*\nIt upsets us and makes us anxious. Its pathways connect to the **thalamus** and the areas for emotion."
    ],
    "1": [
      "==Pain receptors are just **free nerve endings**, with no special structure.==",
      "### 1. Where they are\n| *Many* | *Fewer* |\n| Skin | Covering of bones, joint surfaces, artery walls, capsules of organs |\nIn deep tissues, extensive damage activates many endings and gives an *aching* pain.",
      "### 2. They hardly adapt\nThey often become *more sensitive*, so pain can get worse with time. This makes sense, because it must protect us while the damage goes on.",
      "### 3. What activates them\n- Mechanical damage\n- Extreme temperatures\n- Chemicals from damaged or inflamed tissue\n@@ The chemicals | **Bradykinin**, histamine, potassium, acids, proteolytic enzymes, **prostaglandins**\n!! **Aspirin** blocks the making of *prostaglandins*. So it relieves pain.",
      "### 4. Two other causes\n@@ **Ischaemia** | Too little blood. Acid and other chemicals build up. A tight blood-pressure cuff hurts in this way.\n@@ **Muscle spasm** | It also squeezes the vessels and causes ischaemia"
    ],
    "2": [
      "==Pain from the *skin* and pain from the *organs* feel very different.==",
      "### 1. Compare them\n| | **Superficial** | **Deep and visceral** |\n| **Feels** | *Sharp* | *Dull, aching* |\n| **Where** | We know exactly | Hard to say |\n| **Comes with** | | Nausea, sweating, changes in blood pressure and heart rate |\nThe extra signs come because organ fibres travel with **autonomic nerves** and connect with autonomic centres.",
      "### 2. What makes organs hurt?\n| *Not very sensitive* to | *Very sensitive* to |\n| Cutting, burning | Stretching |\n| | Spasm of smooth muscle |\n| | Chemical irritation |\n| | Ischaemia |\nSurgeons can cut the gut without pain. Organs have few pain endings, so the stimulus must be *widespread*.",
      "### 3. Two more features\n- Muscles around contract by reflex. This gives the *rigid, guarded abdomen* of an inflamed organ.\n- It is often felt far from the organ. This is **referred pain**."
    ],
    "3": [
      "==**Fast pain** has its own *direct* route with *few synapses*. So it is quick and precise.==",
      "### 1. The route\n>> Pain receptor\n>> **Aδ fibre**, by the dorsal root\n>> **Dorsal horn** :: Synapse. The second neuron *crosses at once*.\n>> **Neospinothalamic tract** :: Part of the lateral spinothalamic tract. A few branches go to the **reticular formation**.\n>> **Thalamus**\n>> **Somatic sensory cortex** :: It locates the pain *exactly*",
      "### 2. What follows from this\n@@ Few synapses | It is *fast*\n@@ The cortex | It is *precise*, so we know exactly where it hurts"
    ],
    "4": [
      "==**Slow pain** uses an *older, more spread-out* route with *many relays*.==",
      "### 1. The route\n>> **C fibres** end in the *superficial* layers of the dorsal horn\n>> Relay neurons pass it to deeper layers\n>> The second neurons *cross*\n>> **Paleospinothalamic tract**\n>> *Most* end in the **brainstem** :: Reticular formation, roof of the midbrain, grey matter round the cerebral aqueduct || *Few* go straight to the **thalamus**",
      "### 2. What follows from this\n@@ Many relays | The pain is *poorly localised*\n@@ Wide links in the brainstem | It *wakes* us and distresses us. So chronic pain disturbs sleep.",
      "### 3. Its transmitter: **substance P**\n| Substance P | Slow pain |\n| Released slowly, builds up | Starts gradually and grows |\n| Removed slowly | *Lasts* after the stimulus stops |"
    ],
    "5": [
      "==The nervous system can **turn pain up or down**. So pain does not always match the injury.==\n| *Less* pain | *More* pain |\n| Soldiers wounded in battle may feel little until later | Anxiety |",
      "### 1. The **gate control theory**\n>> You rub the sore area\n>> Large **touch fibres** are stimulated\n>> **Inhibitory interneurons** in the dorsal horn are active\n>> The “gate” *closes* on pain signals from the same area\n>> Less pain",
      "### 2. What it explains\n- A child rubs or blows on a bump.\n- **Counter-irritants**, such as liniment, help.\n- **Acupuncture** and electrical nerve stimulation (**TENS**) help."
    ],
    "6": [
      "==The brain makes its own *morphine-like* substances, the **endogenous opioids**.== They are **endorphins, enkephalins and dynorphins**. They bind the *same receptors* as morphine.",
      "### 1. The chain that switches off pain\n>> Higher brain centres\n>> **Periaqueductal grey** :: Midbrain and upper pons\n>> **Raphe magnus nucleus** :: Lower pons and upper medulla\n>> **Dorsal horn** :: A pain-inhibiting complex of local interneurons\n>> They release **enkephalin**",
      "### 2. What **enkephalin** does\n- It acts on the *incoming* pain fibres, so they release less transmitter.\n- It acts on the neurons that *receive* them.\n!! So the brain can stop pain *where it enters the cord*.",
      "### 3. What this explains\n@@ Stress or excitement | Pain can be suppressed\n@@ **Morphine** | It works on the same receptors in the brainstem and cord\n@@ **Placebo effect** | A dummy treatment helps, and this system seems to be involved"
    ],
    "7": [
      "==Pain from an *organ* is often felt on the *body surface*, some distance away. This is **referred pain**.==",
      "### 1. Examples\n| Organ | Felt in |\n| *Heart attack* | Left arm, jaw or neck |\n| *Gallbladder* | Right shoulder |",
      "### 2. Why it happens\n>> Fibres from the organ and the skin enter the *same segment* of the cord\n>> They meet on the *same neurons*\n>> The brain is used to pain from skin\n>> It reads the signal as *skin* pain\n@@ **Dermatome** | The skin supplied by *one* spinal nerve root. Each organ develops with one segment, so its pain goes to that dermatome. The maps help to find the source.",
      "### 3. **Headache** is usually referred pain too\nThe brain itself *cannot feel pain*. But the meninges, venous sinuses, tentorium and blood vessels can.\n| Causes *inside* the skull | Causes *outside* |\n| Inflammation of the meninges | Spasm of scalp and neck muscles |\n| Low CSF pressure, as after a lumbar puncture | Infection of the nasal sinuses |\n| Migraine | Eye problems |"
    ]
  },
  "central-nervous-system-5": {
    "0": [
      "==The CNS has two kinds of tissue: **grey matter** *processes*, and **white matter** *carries*.==",
      "### 1. Compare them\n| | **Grey matter** | **White matter** |\n| **Made of** | Cell bodies, dendrites, *synapses* | Nerve *fibres*, mostly with **myelin**, which is pale |\n| **Job** | Neurons connect here: sensory, inter- and motor | Signals travel from place to place |\n| **In the brain** | Mostly *outside*, the **cerebral cortex** | Inside |\n| **In the spinal cord** | *Inside*, like a butterfly | *Outside*, the **tracts** |",
      "### 2. Protection\nThree membranes, the **meninges**, wrap the brain and cord. **Cerebrospinal fluid** lies between them."
    ],
    "1": [
      "==The **spinal cord** is a *pathway* and a *reflex centre*.==\n@@ Pathway | Sensory news goes *up* from most of the body below the head. Motor commands go *down* to the muscles.\n@@ Reflex centre | It can work *without the brain*",
      "### 1. Where it ends\nIt starts at the base of the brainstem and ends at about **L2**. Below this there are only *nerve roots*.\n!! So a **lumbar puncture** needle goes in *below* this level, and the cord is safe.",
      "### 2. In and out at each level\n>> Sensory cell body in the **dorsal root ganglion**, just outside the cord\n>> **Dorsal root**\n>> Grey matter :: Directly, or through interneurons\n>> Motor cell body in the **ventral horn**\n>> **Ventral root**\n>> Muscle"
    ],
    "2": [
      "==Each **spinal nerve** is *mixed*. A dorsal (sensory) and a ventral (motor) root join to form it.==",
      "### 1. There are **31 pairs**\n| Region | Pairs |\n| **Cervical** | 8 |\n| **Thoracic** | 12 |\n| **Lumbar** | 5 |\n| **Sacral** | 5 |\n| **Coccygeal** | 1 |\nEach leaves through a gap between two vertebrae.",
      "### 2. The trick in the numbers\nThere are *7* cervical vertebrae but *8* cervical nerves.\n@@ **C1 to C7** | They leave *above* their vertebrae. C1 is between the first vertebra and the skull.\n@@ **C8** | It leaves below the seventh cervical vertebra\n@@ All the rest | *Below* the vertebra with the same number"
    ],
    "3": [
      "==The *name* of a tract tells you **where it starts** and then **where it ends**.==",
      "### 1. Two patterns\n| | **Name begins with “spino”** | **Name begins with a brain part** |\n| **Starts in** | Spinal cord | Brain |\n| **Direction** | *Up* (ascending) | *Down* (descending) |\n| **Type** | *Sensory* | *Motor* |\n| **Example** | **Spinothalamic**: cord to thalamus | **Corticospinal**: cortex to cord |"
    ],
    "4": [
      "==Many spinal nerves first join in a network, a **plexus**, before they form the *named* nerves.==\nSo most named nerves carry fibres from *several* segments. Damage to one root rarely paralyses a whole muscle.",
      "### 1. The four plexuses\n| Plexus | Main nerves | To |\n| **Cervical** | **Phrenic** | *Diaphragm* |\n| **Brachial** | Five nerves, below | Arm |\n| **Lumbar** | **Femoral**, **obturator**, genitofemoral | Front and inside of the thigh |\n| **Sacral** | **Gluteal**, **sciatic** | Buttock and most of the leg |\n!! A neck injury high enough to damage the phrenic roots can *stop breathing*.",
      "### 2. Brachial plexus: five nerves\n| Nerve | To |\n| **Axillary** | Shoulder |\n| **Musculocutaneous** | Elbow flexors |\n| **Radial** | Extensors at the *back* of the arm |\n| **Median** and **ulnar** | Flexors of forearm and hand |",
      "### 3. Lower limb\n@@ **Femoral** | Quadriceps\n@@ **Obturator** | Adductors\n@@ **Sciatic** | The *largest nerve in the body*. It divides into **tibial** and **common peroneal**."
    ],
    "5": [
      "==The **dorsal horn** is where sensation *first enters* the CNS. It is *not* a simple relay.== It has layers, the **laminae**, numbered from the back forwards.",
      "### 1. Which fibres go where?\n| Lamina | Receives or does |\n| **I** | *Pain* (Aδ, C). Its large neurons help to form the spinothalamic tract. |\n| **II**, substantia gelatinosa | *Pain* (Aδ, C). Small *inhibitory interneurons* that control what passes. |\n| **III to VI** | *Ordinary touch* (large Aβ) |",
      "### 2. Three kinds of neuron\n| Neuron | Responds to |\n| **Nociceptive-specific** | *Only* painful stimuli |\n| **Low-threshold** | *Only* harmless touch |\n| **Wide dynamic range**, mostly lamina V | *Both*. It fires more as the stimulus gets stronger. Its dendrites reach up to the layers with pain fibres. |",
      "### 3. What changes the pain signal here\n- Its own interneurons\n- Touch fibres\n- Signals from the brain\nThis is the basis of *gate control* and of the brain’s *own pain relief*."
    ]
  },
  "central-nervous-system-6": {
    "0": [
      "==Every movement uses the *motor neurons* of the cord and cranial nerves. They are the **final common pathway**, the *only* way from the CNS to muscle.==",
      "### 1. What they listen to\n>> Sensory fibres (reflexes) || Interneurons || Brainstem || Motor cortex\n>> The **motor neuron** adds up everything\n>> It fires, or it does not\nHigher centres act *directly*, or through *interneurons*, or through **γ motor neurons**, which adjust the spindles.",
      "### 2. Three tasks of the motor system\n:: Voluntary movement | Produce it\n:: Posture | Adjust it, to give a *stable base*\n:: Coordination | Make many muscles work smoothly and accurately"
    ],
    "1": [
      "==The **primary motor cortex** sends the commands. It lies in the **precentral gyrus**, just in *front* of the central sulcus.==",
      "### 1. Its map\n- It is upside down, with feet at the top and face at the bottom.\n- Hands, fingers, lips and tongue have the *largest* areas, for fine control.\n- It controls the *opposite* side. Parts of the face are controlled from *both* sides.\n- Cells are in **columns**. Each controls a small group of muscles, and gets sensation from the area it moves.",
      "### 2. The areas that plan\n| Area | Job |\n| **Supplementary motor area** | It plans *sequences*, and sends them to the primary cortex |\n| **Premotor area** | It sets the *posture* for a movement, through brainstem, basal ganglia and thalamus |\n| **Parietal cortex**, behind the central sulcus | It guides movement with *sensory* information |\nThe first two lie in front of the primary motor cortex."
    ],
    "2": [
      "==Some motor areas control *one special skill*. Damage there gives a *special problem*.==",
      "### 1. The special areas\n| Area | Controls | If damaged |\n| **Broca’s area**, frontal lobe, usually *left* | Making *speech*: lips, tongue, larynx | *No sentences*. Maybe single words. The person still *understands*. |\n| Area near it | *Breathing* with speech | |\n| Eye movement area | *Voluntary* eye movements, and the head movements that go with them | |\n| Hand skills area, near the hand region | *Skilled* hand movements | **Apraxia**: no paralysis, but movements are uncoordinated and without purpose |"
    ],
    "3": [
      "==The **cortex**, **cerebellum** and **basal ganglia** work *together* to make a smooth movement.==\n>> Motor areas of the cortex *plan*\n>> **Corticospinal tracts** to the cord || **Corticobulbar tracts** to the brainstem || *Copies* to the **cerebellum**\n>> The cerebellum compares and corrects",
      "### 1. Two parts of the cerebellum\n| **Middle and intermediate** | **Lateral** |\n| They compare the *plan* with what *really happens*, and adjust force and timing of each muscle | A feedback loop with motor and premotor areas. It plans the *sequence* before it starts. |"
    ],
    "4": [
      "==The **corticospinal tract** (pyramidal tract) is the *main* pathway for voluntary movement.==\nIt starts mainly in the precentral gyrus, premotor and supplementary areas. Some fibres come from the sensory cortex.",
      "### 1. The route\n>> Motor cortex\n>> **Cerebral peduncles** of the midbrain\n>> Pons\n>> Medulla :: Two ridges in front, the **pyramids**\n>> **Decussation of the pyramids** :: At the lower end\n>> *Most* cross :: **Lateral** tract || *Few* do not :: **Ventral (medial)** tract\n!! This crossing is why each side of the brain controls the *opposite* side of the body.",
      "### 2. Two tracts\n| | **Lateral** | **Ventral** |\n| **Controls** | *Limbs*, most of all hands and fingers | *Trunk and neck* |\n| **Reaches motor neurons** | Many *directly* | Mostly by interneurons |\n| **Crossing** | In the medulla | Many cross *at the level where they end*, as trunk muscles of both sides work together |\nBoth help with the shoulders and hips."
    ],
    "5": [
      "==The **brainstem** keeps us *upright*. It controls the **antigravity muscles**, the extensors of the legs and back.==\nIt also has centres for breathing, heart and circulation, digestion, eye movements and balance.",
      "### 1. Push and hold back\n| Nuclei | Effect | Tract |\n| **Pontine reticular** | *Excite*, naturally very active | Reticulospinal |\n| **Medullary reticular** | *Inhibit* | |\n| **Vestibular** | *Excite*, to keep balance. The inner ear tells them about the head. | Vestibulospinal |",
      "### 2. When the cortex is cut off\nThe cortex normally keeps these in balance.\n>> Severe brain injury\n>> Lower centres are *released* from control\n>> The exciting centres win\n>> *Rigid extension* of the limbs"
    ],
    "6": [
      "==Damage to the motor pathway gives *weakness or paralysis*. The level and side tell us where.==",
      "### 1. Motor cortex or corticospinal pathway\nThe commonest cause is a **stroke**.\n- Weakness is on the *opposite* side.\n- Fine movements of hands and fingers suffer *most*.\n- If nearby areas are damaged too, muscles are first *floppy*, then *stiff* (**spastic**). The brain no longer holds back the spinal reflexes.",
      "### 2. The cord is cut *completely*\nBelow the cut there is paralysis and no sensation.\n>> **Spinal shock** :: At first *all* spinal reflexes are gone too\n>> About two weeks\n>> Reflexes return and are *exaggerated*, with spasticity\n@@ Why the shock? | Not fully understood. It seems to be the sudden loss of the brain’s constant *stimulating* influence.\n@@ Why too strong later? | Neurons may become oversensitive, or new connections sprout\nThese people face muscle and protein loss, **pressure sores** that heal poorly, and trouble with bladder and bowel.",
      "### 3. *Half* the cord: **Brown-Séquard syndrome**\n| *Same* side | *Opposite* side |\n| Paralysis | Loss of pain |\n| Loss of fine touch, vibration, position | Loss of temperature |"
    ],
    "7": [
      "==**Upper** motor neurons are in the *brain*. **Lower** motor neurons go *directly to muscle*. Damage to each looks different.==",
      "### 1. Compare the damage\n| | **Lower motor neuron** | **Upper motor neuron** |\n| **Cell body** | Spinal cord and cranial nerve nuclei | Brain. Example: corticospinal tract. |\n| **Muscle** | Paralysed, *floppy* (**flaccid**) | Weak, *stiff* (**spastic**) |\n| **Reflexes** | *Lost*, the arc is broken | *Exaggerated*, no control from the brain |\n| **Wasting** | *Yes* (**atrophy**) | *Little*, impulses still come |\n| **Twitching** | **Fibrillation**. Fibres are oversensitive to stray acetylcholine. | |\n| **Example** | **Poliomyelitis**, nerve injury | **Stroke**, the commonest |\n!! This tells you if the damage is in the *brain or cord*, or in the *peripheral nerves*."
    ],
    "8": [
      "==A **myotome** is the group of muscles supplied by *one* spinal segment.== It is nearly the same in everyone. So each movement tests one level.",
      "### 1. Arm and breathing\n| Segment | Movement |\n| **C3, C4, C5** | *Diaphragm* |\n| **C5** | Bends the elbow |\n| **C6** | Bends the wrist back |\n| **C7** | Straightens the elbow |\n| **C8** | Bends the fingers |\n| **T1** | Spreads the fingers |\n| Thoracic | Chest wall and abdomen |\n!! An injury *above C3* is very dangerous. The person cannot breathe alone.",
      "### 2. Leg and pelvis\n| Segment | Movement |\n| **L2** | Bends the hip |\n| **L3** | Straightens the knee |\n| **L4** | Pulls the foot up |\n| **L5** | Moves the toes |\n| **S1** | Pulls the foot down |\n| **S3 to S5** | Bladder, bowel, sexual organs |\nMyotomes and dermatomes *together* show the exact level of a spinal injury."
    ]
  },
  "central-nervous-system-7": {
    "0": [
      "==The **cerebellum** does not *start* movements. It makes them **smooth, accurate and coordinated**.==\nIts name is Latin for “little brain”. It lies at the back of the skull, below the occipital lobes and behind the brainstem. Three pairs of stalks join it to the brainstem. It is only about a *tenth* of the brain’s volume, but has more than *half* of its neurons.",
      "### 1. What it does\n- Balance\n- Timing and force of muscles\n- *Learned skills*, such as riding a bicycle or playing an instrument, so they become automatic\n**Purkinje cells** are large neurons that give its output. They are central to this.",
      "### 2. How it is divided\n@@ Three **lobes** | Anterior, posterior, flocculonodular\n@@ Two **hemispheres** | Joined by a narrow middle, the **vermis**",
      "| Zone, lengthwise | Controls |\n| **Vermis** | Trunk, neck, shoulders, hips: *posture and balance* |\n| **Intermediate** | *Limbs*, mostly hands and feet |\n| **Lateral**, the largest | *Planning* of sequences, with the cortex |",
      "### 3. Its output\nIt leaves by **deep nuclei**. The largest is the **dentate nucleus**, for *skilled* movements. If it is damaged, smooth movements become jerky and must be learned again."
    ],
    "1": [
      "==The cerebellum must know two things: what the brain **wants**, and what the body is **really doing**.==",
      "### 1. What the brain wants\n>> Motor, premotor and some sensory areas\n>> **Pons**\n>> Cerebellar hemisphere of the *other* side\nThis is the **corticopontocerebellar** pathway.\nThe **inferior olive** in the brainstem also sends news. It gets signals from motor cortex, basal ganglia and spinal cord.",
      "### 2. What the body is doing\n| From | By | What |\n| Spindles, tendon organs, joints, touch | **Spinocerebellar tracts**, among the *fastest* in the body | Position and movement of limbs. Also which motor commands *reached* the cord. |\n| Inner ear | **Vestibular** system, to the flocculonodular lobe | Position and movement of the *head*, for balance |"
    ],
    "2": [
      "==After it compares, the cerebellum sends **corrections** through its *deep nuclei*.==\n>> Deep nuclei of the cerebellum\n>> Vestibular and reticular nuclei :: *Balance and posture* || Red nucleus and reticular formation || **Thalamus** :: Then motor cortex and basal ganglia",
      "### 1. The result: good timing\nIt controls when *opposing* muscles contract and relax. One stops at just the right moment as the other takes over."
    ],
    "3": [
      "==The cerebellum is an **error-correcting** system. It compares the *plan* with the *performance*.==\n>> The motor cortex sends a command to muscle\n>> A *copy* goes to the cerebellum :: The plan for the next fraction of a second || Muscles and joints send *feedback* :: What is really happening\n>> Compare\n>> Too fast, too slow or wrong direction?\n>> Correcting signals to motor cortex and brainstem\n>> Muscles that drive *and* oppose the movement are adjusted",
      "### 1. It also **predicts**\nIt works out where each body part *will be* in a fraction of a second. So it switches muscles on and off *before* errors appear.\n- It controls fast changes in posture.\n- It helps the cortex with timing and order."
    ],
    "4": [
      "==The cerebellum stops a limb **on target**. This is called **damping**.== A moving limb has momentum, like a pendulum. It tends to overshoot, swing back and overshoot again. The cerebellum activates the *opposing* muscles at the right time.",
      "### 1. When damping is lost: **intention tremor**\n| | **Intention tremor** | **Parkinson’s tremor** |\n| **At rest** | *Absent* | *Present* |\n| **In movement** | It appears, and is *worse near the target* | |",
      "### 2. **Ballistic movements**\nThese are so fast that feedback comes too late. Examples are typing, playing the piano and flicking the eyes. The cerebellum must *plan* how far to go and when to stop.\nWithout it, these movements:\n- Start slowly\n- Are weak\n- *Overshoot*, because the brake comes too late"
    ],
    "5": [
      "==The **lateral** cerebellum plans the *next* movement while this one is still going on.==\nWriting, running and speaking are series of movements. Each must begin just as the last one ends. It does this with the premotor and sensory areas of the cortex.",
      "### 1. When it is damaged\nEach single movement is still possible. But the next one comes *too early or too late*. The action is disjointed and clumsy.",
      "### 2. It also predicts the *world*\nFrom sight and sound it judges how fast things move.\n- Can we cross before the car comes?\n- How fast are we coming near an object?\nPeople with cerebellar damage may find this hard."
    ],
    "6": [
      "==Cerebellar damage gives *loss of coordination*, not loss of strength. The signs are on the **same side**.== Causes are stroke, tumour, alcohol and inherited disease.",
      "### 1. The signs\n| Sign | What you see |\n| **Dysmetria** | The person overshoots or undershoots. In the finger–nose test they miss and correct (**past-pointing**). |\n| **Ataxia** | Unsteady, *wide-based*, staggering walk |\n| **Intention tremor** | Tremor *during* movement, as damping is lost |\n| **Nystagmus** | The eyes jerk, mostly when looking to one side |\n| **Dysdiadochokinesia** | No rapid alternating movements, such as turning the hand over and back |\n| **Dysarthria** | Slurred, irregular speech. The muscles of lips, tongue, larynx and breathing do not work together. |\n| **Scanning speech** | Words broken into separate syllables |\n| **Hypotonia** | Floppy muscles |\n| **Pendular reflexes** | The limb swings several times after the tap |\nPatients may also feel dizzy."
    ]
  },
  "central-nervous-system-8": {
    "0": [
      "==The **basal ganglia** are *nuclei deep in each hemisphere*. They help to **control movement**.== They lie beside the thalamus, under the white matter. They also take part in learning, habits and emotions.",
      "### 1. The five structures\n- **Caudate nucleus**\n- **Putamen**\n- **Globus pallidus**\n- **Subthalamic nucleus**\n- **Substantia nigra**, in the midbrain\n@@ **Striatum** | Caudate + putamen. It looks *striped*.\n@@ **Lentiform nucleus** | Putamen + globus pallidus",
      "### 2. They work in a loop\n>> Cerebral cortex\n>> Basal ganglia\n>> Thalamus\n>> Motor areas of the cortex\nSo they *change* the commands of the cortex. They are not part of the pyramidal tract, so they were once called the **extrapyramidal system**."
    ],
    "1": [
      "==There are two main circuits: **putamen** for *skills*, and **caudate** for *decisions*.==",
      "### 1. Compare them\n| | **Putamen circuit** | **Caudate circuit** |\n| **Controls** | Complex, *learned and practised* movement | *Thinking*: what to do about what we see |\n| **Examples** | Writing letters, throwing or passing a ball, cutting with scissors | You see a snake. It helps to choose “turn and run”, and to start it. |\nBoth help us to learn and remember movements. In time they become *automatic*."
    ],
    "2": [
      "==Movement is normal when the **transmitters are in balance**, above all *dopamine* and *acetylcholine* in the striatum.==",
      "### 1. The three main ones\n| Transmitter | From → to | Effect |\n| **Dopamine** | Substantia nigra → caudate and putamen (**nigrostriatal pathway**) | *Inhibits* the striatum, as taught in this course |\n| **GABA** | Caudate and putamen → globus pallidus and substantia nigra | *Inhibits*. It is the brain’s main inhibitory transmitter. |\n| **Acetylcholine** | In the striatum, and from the cortex | *Excites* |\nNoradrenaline, serotonin and enkephalin also take part.\n!! When the balance is upset, *disease* begins. This also explains the treatment."
    ],
    "3": [
      "==The basal ganglia work like a **brake**. They stop *unwanted* movements, and let the *wanted* one go.==",
      "### 1. Sitting still, then moving\n| | Brake *on* | Brake *off* |\n| **Sitting still** | All movements | The postural reflexes that keep you upright |\n| **You move** | Some postural reflexes, so they do not oppose you. All other movements. | The movement you want |",
      "### 2. Two groups of disorder\nThe balance is delicate, so small faults have large effects.\n| **Hypokinetic** | **Hyperkinetic** |\n| *Too little* movement, hard to start | *Too much*. Unwanted movements break through. |\n| **Akinesia**: sparse movement. **Bradykinesia**: slow movement. | |"
    ],
    "4": [
      "==In **Parkinson’s disease** the *dopamine* neurons of the **substantia nigra** slowly die.== Symptoms come only when *most* of them are lost.",
      "### 1. How it works, as taught in this course\n>> Less dopamine\n>> Caudate and putamen are no longer held back\n>> They are *overactive*, and their exciting output wins\n>> Overactive muscles and **rigidity**\nOnce an activity has started, it is hard to *stop* it.",
      "### 2. Three classic features\n| Feature | What you see |\n| **Tremor** *at rest* | Shaking, mostly of the hands, like *rolling a pill*. It often lessens with deliberate movement. |\n| **Rigidity** | Stiff through the whole movement. Smooth is **lead-pipe**. Jerky is **cogwheel**. |\n| **Bradykinesia** | Slow, and very hard to start. Mask-like face, shuffling walk, small handwriting. |",
      "### 3. Treatment: restore the balance\n@@ **Levodopa** | The most common. The brain turns it into dopamine.\n@@ Drugs that *mimic* dopamine | They act like it\n@@ Drugs that *block acetylcholine* | They can help the tremor"
    ],
    "5": [
      "==In **hyperkinetic** disorders, *unwanted movements break through*. The type tells you which nucleus is damaged.==",
      "### 1. Compare them\n| | **Chorea** | **Athetosis** | **Hemiballismus** |\n| **Movement** | *Rapid, jerky*, flowing from part to part | *Slow, writhing*, without a stop, mostly hands and fingers | *Sudden, violent flinging* of one arm and leg |\n| **Damage** | **Caudate** | **Lentiform nucleus** | **Subthalamic nucleus** of the *opposite* side, often a small stroke |",
      "### 2. **Huntington’s disease**, the main cause of chorea\nIt is inherited as a **dominant** trait. It usually appears between **30 and 50** years.\n>> Neurons with **GABA** and **acetylcholine** in caudate and putamen die\n>> The brake is lost\n>> Dance-like movements of face and limbs, all the time || **Dementia** that gets worse"
    ]
  },
  "central-nervous-system-9": {
    "0": [
      "==The **brain** is the body’s *control centre*. It takes in information, processes it and sends commands.== Most commands go down the spinal cord. Brain and cord together are the **CNS**.",
      "### 1. Its cells\n| **Neurons** | **Glial cells** |\n| *Billions*. They carry signals. | *Even more*. They feed, insulate and protect neurons. |",
      "### 2. Its protection\n- The **skull**\n- Three thin **meninges**\n- **CSF**, which cushions it and carries nutrients and wastes\n@@ **Tentorium** | A fold of the meninges, like a tent. It separates the cerebrum above from cerebellum and brainstem below.\n@@ **Supratentorial** | A lesion *above* it\n@@ **Infratentorial** | A lesion *below* it, in cerebellum or brainstem",
      "### 3. Its main parts\n| **Cerebrum**, the largest | **Cerebellum** |\n| Two hemispheres. Movement, sensation, thought, memory, emotion, speech. Each controls the *opposite* side. | Below and behind. Balance and coordination. |",
      "### 4. The **ventricles**\nThese are fluid-filled spaces where CSF is made.\n>> Ventricles\n>> Central canal of the cord || Space round the brain, under the meninges\n>> CSF circulates round the *whole* CNS"
    ],
    "1": [
      "==The **frontal lobe** is the largest. It makes us *who we are*: personality, judgement, planning, behaviour and control of emotion.==",
      "### 1. Its parts\n| Part | Job |\n| Front, the **prefrontal cortex** | Complex thought, planning, showing emotion |\n| Lower part | Smell, instinctive drives and emotions |\n| Back part | *Motor areas*, and the area for speech |",
      "### 2. When it is damaged\nCommon causes are head injury, stroke and tumour.\n| Where | What happens |\n| *Motor areas* | Paralysis on the *opposite* side |\n| **Broca’s area**, usually left | **Broca’s aphasia**. They know what to say and understand others, but *cannot get the words out*. |\n| *Further forward* | See below |\nDamage further forward gives:\n- No planning. They cannot do a task in order, such as making coffee.\n- **Perseveration**. They are stuck on one idea or action.\n- Less flexible thinking, and poor attention.\n- A changed *personality*. Unstable emotions, and behaviour that does not fit the situation.\n- Poor control of behaviour, and poor problem solving."
    ],
    "2": [
      "==The **temporal lobes**, at the sides, are for **hearing, memory and language**.== They tell one sound from another and help to form memories.",
      "### 1. Left and right\n| *Left* | *Right* |\n| Memory for *words* | Memory for what we *see* |\n| Understanding language | Recognising objects and faces, and music |",
      "### 2. Deep inside: the **limbic system**\nIt includes the **hippocampus** and **amygdala**, for emotion and memory. So *emotional memories* are stored here. Abnormal activity, as in some epilepsy, can give strange feelings such as *déjà vu*.",
      "### 3. When it is damaged\n- **Prosopagnosia**: trouble recognising *faces*\n- **Wernicke’s aphasia**: trouble understanding speech. The person speaks *fluently but makes little sense*.\n- Loss of short-term memory, and disturbed long-term memory\n- Trouble attending to what is seen and heard, and naming objects\n- Changed behaviour, with sexual interest and aggression"
    ],
    "3": [
      "==The **parietal lobes** *feel* and *understand* the body and the space around it.== They are at the top and back, behind the central sulcus. They join touch, shape, size, texture and weight, so we know objects in three dimensions.",
      "### 1. Left and right\n| *Left* | *Right* |\n| Language: reading, writing, naming | *Space* around us |\n| Well-practised sequences of movement | Directing *attention* |",
      "### 2. When it is damaged\n| Word | The person cannot |\n| **Anomia** | Name objects |\n| **Agraphia** | Write |\n| **Alexia** | Read |\n| **Dyscalculia** | Do arithmetic well |\nThey may also have trouble with:\n- Drawing\n- Telling left from right\n- Working hands with eyes\n- Attending to more than one thing\n!! Damage on the *right*, above all, can make a person *ignore one side* of their body or of space. Caring for themselves is then very hard."
    ],
    "4": [
      "==The **occipital lobes**, at the back, are for **vision**.==",
      "### 1. Seeing and understanding\n| | **Primary visual cortex** | **Visual association areas** |\n| **Job** | It gives *conscious vision* from the eyes | They *interpret* it |\n| **If damaged** | *Blind*, with perfect eyes and optic nerves | They see, but it makes *no sense*. They may not know objects, colours, movement or written words. |\n@@ **Agnosia** | A failure to *recognise*",
      "### 2. Other effects of damage\n- Loss of part of the field of vision\n- Hallucinations or visual illusions\n- Trouble finding where objects are"
    ],
    "5": [
      "==The **brainstem** joins the brain to the cord, and controls what *keeps us alive*.== All pathways between brain and body pass through it. So damage is often *life-threatening*.",
      "### 1. Three parts, from the top\n| Part | Controls |\n| **Midbrain**, smallest | *Visual reflexes*, such as the pupil and light. Some hearing reflexes. Some unconscious movement. |\n| **Pons** | It relays from cerebrum to *cerebellum*. Here is part of the reticular formation, with the **reticular activating system**: sleep and waking, consciousness, alertness. |\n| **Medulla** | *Heart, blood pressure, breathing, swallowing*. Main motor pathways *cross* here. |",
      "### 2. What damage can do\n- Coma or altered consciousness\n- Disturbed heart rate, blood pressure and breathing\n- Trouble with speaking and swallowing\n- Problems with balance and movement, and dizziness\n- Disturbed sleep and poor attention"
    ],
    "6": [
      "==The **cerebral cortex** is the *highest level*: complex thought, perception and voluntary action.== The two hemispheres look alike, but their jobs differ. Each controls the *opposite* side.",
      "### 1. Left and right, in most people\n| *Left* | *Right* |\n| **Language** and skilled movement | **Space** |\n| **Broca’s area** makes speech. **Wernicke’s area** understands it. | |\nAbout *seven in eight* people are right-handed, with a *dominant left* hemisphere.",
      "### 2. A stroke on the *left* often gives\n- **Aphasia**, trouble with language\n- **Apraxia**, trouble with skilled movement\n- Weakness on the *right* side",
      "### 3. The **corpus callosum**\nThis thick bundle of fibres lets the two sides share information. It was once cut to treat severe epilepsy. These are “**split-brain**” patients.\n- Each half still sees and acts, but the two *cannot talk*.\n- Each hand draws only what its *own* hemisphere sees.\n- The left half does not know what the right half saw. So the patient *cannot name it*."
    ],
    "7": [
      "==*Deep* in the brain, a few structures link the cortex with the rest of the body.==",
      "### 1. Compare them\n| Structure | Main job |\n| **Thalamus** | Relay and *filter* for sensation |\n| **Hypothalamus** | *Homeostasis* |\n| **Limbic system** | *Emotion* and drives |\n| **Hippocampus** | *New long-term memories* |",
      "### 2. **Thalamus**\nAlmost every sense passes through it, *all except smell*. It turns attention to what is important, and screens out distractions.",
      "### 3. **Hypothalamus**, just below, small but vital\nIt keeps these at the right level:\n- Temperature and blood pressure\n- Fluid and salt\n- Hunger, thirst and body weight\n- Daily (**circadian**) rhythms\nIt works mostly through the **autonomic nervous system** and the **pituitary gland**. It also has a part in emotions.",
      "### 4. **Limbic system**, a ring round the deep part of each hemisphere\n@@ Parts | Hippocampus, amygdala, cingulate gyrus, parts of thalamus and hypothalamus, olfactory cortex\n@@ Jobs | Emotion, drives, motivation, mood, pleasure and pain, smell, memory\n@@ If damaged | Too much eating, more sexual activity, unusual *docility*",
      "### 5. **Hippocampus**, curved, in the temporal lobe\nOne famous patient had both removed.\n| *Lost* | *Kept* |\n| New memories of facts and events | Old memories |\n| | Short-term memory |\n| | Learning new motor skills |\n!! So *different kinds of memory* need *different parts* of the brain."
    ]
  }
};
