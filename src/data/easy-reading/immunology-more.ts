// The easy-reading text of this topic (Settings → Easy reading, data/easy-reading/index.ts): lesson id → section index → paragraphs.
// The notes everyone else reads are in data/teaching/. Line syntax: data/lesson-marks.ts. Written with scripts/reading/apply.mjs.
import type { Teaching } from '@/data/teaching/types';

export const teaching: Teaching = {
  "immunology-11": {
    "0": [
      "==**Hypersensitivity** is an immune response that is too strong, or against harmless things or the body’s own tissues.== It causes damage. **Gell and Coombs** divide it into four types.",
      "### 1. The four types\n| Type | Caused by | How | Examples |\n| **I**, immediate | **IgE** on mast cells | It reacts with an allergen within *minutes* | Hay fever, asthma, food allergy, **anaphylaxis** |\n| **II** | **IgG or IgM** on *cell surfaces* | Complement or phagocytes destroy the cells | Wrong blood transfusion, haemolytic disease of the newborn, some autoimmune diseases |\n| **III** | **Antigen–antibody complexes** | They settle in tissues such as kidney and joints, and activate complement | Serum sickness, **lupus** |\n| **IV**, delayed | **T cells** and the macrophages they activate | Damage comes *a day or two* later | Contact dermatitis, tuberculin skin test, graft rejection |",
      "!! Types I to III need **antibody**. Type IV needs **T cells**."
    ],
    "1": [
      "==A **type I** reaction needs *two* exposures. The first only *prepares* the body.==",
      "### 1. First exposure: **sensitisation**\n>> Antigen-presenting cells take up the allergen\n>> They activate **Th2** cells\n>> (**IL-4 and IL-13**) B cells switch to **IgE**\n>> IgE binds **FcεRI** on mast cells and basophils :: Mast cells are in tissues. Basophils are in blood.\n>> The person is primed. *Nothing is noticed.*",
      "### 2. Second exposure\n>> The allergen joins two neighbouring IgE :: It **cross-links** FcεRI\n>> The mast cell degranulates within minutes\n>> **Histamine**, already made || Leukotrienes, prostaglandins and cytokines, newly made",
      "### 3. What histamine does\n| Action | Result |\n| Small vessels open and leak | Swelling and redness |\n| Bronchial smooth muscle contracts | Narrow airways |\n| Sensory nerves are stimulated | Itching |\n**Where it happens:** Hay fever in the nose, asthma in the airways, urticaria in the skin.",
      "### 4. Anaphylaxis\n>> A lot of allergen reaches the whole body :: A bee sting, a drug or a food\n>> Mast cells everywhere degranulate together\n>> Blood pressure falls dangerously || Airways narrow || The larynx may swell\n!! **Adrenaline** given *at once* reverses this. It is the emergency treatment."
    ],
    "2": [
      "==**Atopy** is an *inherited* tendency to immediate hypersensitivity against common things around us.== Not everybody who meets pollen, house dust mites or foods becomes allergic.",
      "### 1. What atopic people have\n- A strong **Th2** response\n- High **IgE** and many **eosinophils**\n- A family history. A child with *two* atopic parents has a much higher risk.",
      "### 2. The atopic conditions\nAllergic rhinitis (hay fever), atopic eczema, allergic asthma and food allergy. They often appear in one person one after another. This is the “**atopic march**”.",
      "### 3. Genes are not everything\nThe environment helps to decide whether the tendency shows. One example is early exposure to infections and microbes."
    ],
    "3": [
      "==In a **cytokine cascade**, one **cytokine** makes cells release others, which act on more cells.==",
      "### 1. An example\n>> A T helper cell makes **TNF** :: Tumour necrosis factor\n>> A macrophage makes more TNF and **interleukin-1** (and IL-6)\n>> Endothelial cells :: Local inflammation || Hypothalamus :: Fever",
      "### 2. Good and bad\n:: Good | It turns a weak local signal into a strong response. | This helps against infection.\n:: Bad | It can go too far. | In severe **sepsis**, too much TNF and IL-1 causes wide vasodilation, low blood pressure and organ failure (**septic shock**).",
      "!! **TNF blockers** are used in rheumatoid arthritis, because TNF drives this amplification."
    ]
  }
};
