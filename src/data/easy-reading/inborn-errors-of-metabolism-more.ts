// The easy-reading text of this topic (Settings → Easy reading, data/easy-reading/index.ts): lesson id → section index → paragraphs.
// The notes everyone else reads are in data/teaching/. Line syntax: data/lesson-marks.ts. Written with scripts/reading/apply.mjs.
import type { Teaching } from '@/data/teaching/types';

export const teaching: Teaching = {
  "inborn-errors-of-metabolism-7": {
    "0": [
      "==Most inborn errors are enzyme defects. But some come from a faulty **receptor**.== The hormone is normal or even *high*, but the cell cannot respond. So it looks like a hormone deficiency.",
      "### 1. Achondroplasia\nIt is the *commonest* cause of dwarfism, and is a **receptor defect**.\n>> Gain-of-function mutation in **FGFR3** :: Fibroblast growth factor receptor 3\n>> The receptor is always switched *on*\n>> Cartilage at the epiphyseal plates stops growing\n>> Short limbs with a normal trunk\nIt is **autosomal dominant**.",
      "### 2. Other receptor defects\n| Disease | Faulty receptor | Result |\n| **Laron syndrome** | Growth hormone | Growth hormone is high and IGF-1 is low. The child is short. |\n| **Nephrogenic diabetes insipidus** | | The kidney does not respond to ADH |\n| **Androgen insensitivity** | Androgen | An XY person with testes has female external genitalia |\n| **Familial hypercholesterolaemia** | LDL | |"
    ],
    "1": [
      "==**HMG-CoA lyase** makes the first ketone body. Without it, fasting is dangerous.==",
      "### 1. The normal pathway, when glucose is short\n>> Fatty acids\n>> Acetyl-CoA\n>> HMG-CoA\n>> (**HMG-CoA lyase**) **Acetoacetate** :: The first ketone body. The brain can use it.\nThe same enzyme helps to break down the amino acid **leucine**.",
      "### 2. When the enzyme is lacking\nIt is **autosomal recessive**.\n>> Fasting or an infection\n>> No ketone bodies as an alternative fuel || HMG-CoA and its derivatives build up :: 3-hydroxy-3-methylglutaric acid\n>> **Hypoketotic hypoglycaemia** :: Vomiting, lethargy and fits || **Metabolic acidosis**",
      "### 3. Diagnosis and management\n@@ Diagnosis | Organic acids in the urine\n@@ Prevent | Frequent feeds, so there is no fasting\n@@ In an illness | Give glucose *at once*\n@@ Diet | Restrict leucine and fat",
      "!! A question may call it HMG-CoA *dehydrogenase* **deficiency**. The enzyme of this disease is the **lyase**."
    ],
    "2": [
      "==Lipoproteins are classified by **density**. More protein means more dense. More fat means less dense.==",
      "### 1. From least to most dense\n>> **Chylomicrons** :: Mostly triglyceride. Made in the intestine after a meal.\n>> **VLDL**\n>> **IDL**\n>> **LDL**\n>> **HDL** :: The most dense\nFrom most to least dense: HDL, LDL, IDL, VLDL, chylomicrons.\n!! Chylomicrons appear after a fatty meal. They make a *non-fasting* sample different from a fasting one.",
      "### 2. Two diseases\n| | Type I | Type IIa (familial hypercholesterolaemia) |\n| **Lacking** | **Lipoprotein** lipase, or its activator **apoC-II** | The **LDL receptor** |\n| **So** | Chylomicrons cannot be broken down | Less LDL is taken in by receptor-mediated endocytosis |\n| **Blood** | Very high **triglyceride**, even milky plasma | High LDL and **cholesterol**, for example 360 mg/dL. Normal is below 200. |\n| **Signs** | Eruptive xanthomas and attacks of **pancreatitis** | **Tendon** xanthomas and early coronary disease |",
      "### 3. Treatment\n**Statins** lower cholesterol by blocking its synthesis in the liver."
    ],
    "3": [
      "==In **sickle cell haemoglobin (HbS)**, **valine** replaces **glutamate** at position **6** of the β chains.==",
      "### 1. The vicious cycle\n>> HbS gives up its oxygen\n>> Valine sticks to a hydrophobic patch on the next molecule\n>> Haemoglobin joins into long fibres\n>> The red cell is sickle-shaped, rigid and fragile\n>> Small vessels are blocked\n>> Less oxygen (**hypoxaemia**), so *more* cells sickle",
      "### 2. Treatments that try to break it\n| Treatment | How it works |\n| **Isocyanic acid derivatives**, such as cyanate | They enter the red cell and **carbamylate** the amino end of the globin chains. HbS holds oxygen more tightly and joins less. It is an **anti-sickling** agent, but *too toxic* for routine use. |\n| **Hydroxyurea** | It raises fetal haemoglobin (**HbF**), which does not join the fibres. So there are fewer crises. |\n| **Anti-sickling oligopeptides** | Short peptides, often of aromatic amino acids. They fit the contact sites in a stereo-specific way and stop the gelation of deoxy-HbS. |",
      "!! **In a crisis:** give hydration, oxygen and pain relief."
    ]
  }
};
