// The easy-reading text of this topic (Settings → Easy reading, data/easy-reading/index.ts): lesson id → section index → paragraphs.
// The notes everyone else reads are in data/teaching/. Line syntax: data/lesson-marks.ts. Written with scripts/reading/apply.mjs.
import type { Teaching } from '@/data/teaching/types';

export const teaching: Teaching = {
  "endocrinology-8": {
    "0": [
      "==The **thymus** lies in the front of the chest, above the heart. It *shrinks* in adulthood.==",
      "### 1. Its life\n>> Fetus and child :: Relatively large\n>> Grows until **puberty**\n>> Adult :: It slowly shrinks (**involutes**) and is replaced by fat",
      "### 2. What it does\nIt is both a **lymphoid organ** and an **endocrine gland**.\n>> Precursor cells come from the bone marrow\n>> (**thymosin** and **thymopoietin** from the epithelial cells) They mature into **T lymphocytes** :: They can tell self from foreign\n>> The suitable cells leave for the lymph nodes and spleen\nThis is most active before and soon after birth.",
      "!! If the thymus of a newborn animal is removed, it has few T cells and a weak defence against infection."
    ],
    "1": [
      "==The **pineal body** releases **melatonin** in the *dark*.== It is a small, cone-shaped gland that hangs from the roof of the third ventricle. Its cells are **pinealocytes**. They make melatonin from **serotonin**.",
      "### 1. How light controls it\n>> Light reaches special **retinal ganglion cells**\n>> **Suprachiasmatic nucleus** of the hypothalamus :: The body’s master clock\n>> Spinal cord\n>> Sympathetic ganglia in the neck\n>> (**noradrenaline** is released at night) Pinealocytes\n>> **Melatonin**",
      "### 2. Night and day\n@@ Dark | Melatonin is high\n@@ Daylight | Melatonin is low",
      "### 3. What melatonin does\n- It tells the body that it is *night*.\n- It lowers body temperature and prepares the body for sleep. So it is used for **jet lag**.\n- It tells the body how long the night is. In some animals this times the breeding season.",
      "!! A lesion of the **suprachiasmatic nuclei** causes loss of circadian rhythm."
    ]
  }
};
