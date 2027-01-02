// The easy-reading text of this topic (Settings → Easy reading, data/easy-reading/index.ts): lesson id → section index → paragraphs.
// The notes everyone else reads are in data/teaching/. Line syntax: data/lesson-marks.ts. Written with scripts/reading/apply.mjs.
import type { Teaching } from '@/data/teaching/types';

export const teaching: Teaching = {
  "central-nervous-system-10": {
    "0": [
      "==The **hypothalamus** is a small region at the base of the brain. It controls the internal environment through the pituitary and the autonomic nervous system.==",
      "### 1. Its nuclei\n| Nucleus or area | Job | If it is destroyed |\n| **Suprachiasmatic**, above the optic chiasm | The biological **clock**. It gets light information from the retina. | Loss of circadian rhythm |\n| **Supraoptic and paraventricular** | They make **ADH and oxytocin**, which pass down axons to the posterior pituitary | |\n| **Preoptic area and anterior** | Temperature-sensitive neurons start heat *loss* | |\n| **Posterior** | It integrates the responses and *saves* heat | |\n| **Lateral** | **Feeding** centre | Loss of appetite |\n| **Ventromedial** | **Satiety** centre | Overeating |\n| **Arcuate** | It makes releasing hormones for the anterior pituitary, and helps to control appetite | |\n| **Mammillary bodies** | Part of the memory circuit (**Papez circuit**) | |"
    ],
    "1": [
      "==The **limbic system** is a ring of structures round the brain stem. It deals with emotion, drives and memory.==",
      "### 1. The main parts\n- **Amygdala**, in the temporal lobe\n- **Hippocampus**\n- Cingulate gyrus\n- Septal area\n- Hypothalamus",
      "### 2. What they do\n| Part | Job | If it is damaged |\n| **Amygdala** | It links what we sense with an *emotion*, especially fear and aggression. It connects to the hypothalamus and brain stem for the body’s response. | Loss of fear and emotion. A wild animal becomes docile and placid. |\n| **Hippocampus** | It moves short-term memory into *long-term* memory | The person remembers old events but cannot form *new* memories, as in **Alzheimer’s disease** |\n| **Hypothalamus** | The autonomic and hormonal effects of emotion, such as a fast heart in fear | |"
    ],
    "2": [
      "==The **blood–brain barrier** is made of the capillary endothelium with **astrocytes**.== The brain needs a very stable chemical environment.",
      "### 1. What makes brain capillaries different\n- **Tight junctions** join the endothelial cells. There are no gaps.\n- There are few pinocytotic vesicles.\n- There are special transporters, for example for **glucose**.\n- Outside lie a basement membrane and the **end-feet of astrocytes**. These are believed to cause and maintain the **barrier**.",
      "### 2. What can cross?\n| Crosses freely | Mostly kept out |\n| Oxygen and carbon dioxide | Most ions |\n| Water | Proteins |\n| Lipid-soluble drugs and anaesthetics | Many drugs, including some antibiotics |\nIt protects neurons from toxins and from changes in plasma potassium. But it also keeps out useful drugs.",
      "### 3. Where the barrier is open: the circumventricular organs\n- Area postrema\n- Posterior pituitary\n- Organum vasculosum of the lamina terminalis\n- Pineal gland\nTheir capillaries are **fenestrated**. So neurons can *sense* the blood, as in vomiting and thirst, and neurohormones can *enter* it."
    ]
  }
};
