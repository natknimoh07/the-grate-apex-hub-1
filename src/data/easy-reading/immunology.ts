// The easy-reading text of this topic (Settings → Easy reading, data/easy-reading/index.ts): lesson id → section index → paragraphs.
// The notes everyone else reads are in data/teaching/. Line syntax: data/lesson-marks.ts. Written with scripts/reading/apply.mjs.
import type { Teaching } from '@/data/teaching/types';

export const teaching: Teaching = {
  "immunology-1": {
    "0": [
      "==**Immunity** comes from the Latin *immunis*, “exempt”. An immune person is *exempt from a disease*.==",
      "### 1. The old observation\nIn the plague of Athens, **430 BC**, the historian **Thucydides** wrote that people who had recovered could nurse the sick without falling ill again.\n!! Surviving an infection gives *protection*. This is the foundation of **immunology**.",
      "### 2. The **immune system**\nIt is all the molecules, cells, tissues and organs that protect us from:\n- Microorganisms\n- Their toxins\n- Abnormal body cells, such as tumour cells",
      "### 3. Two kinds of protection\n@@ **Non-specific** | General. It acts against *any* invader.\n@@ **Specific** | It targets one *particular* microbe",
      "### 4. It can also do harm\n- **Allergies**\n- **Autoimmune diseases**, when the body attacks itself\n- **Rejection** of transplanted organs\nSo we must learn how it protects us *and* how it goes wrong."
    ],
    "1": [
      "==People learned to protect themselves *long before* they understood the immune system.==",
      "### 1. Three great steps\n>> **Lady Mary Wortley Montagu**, early 1700s :: **Variolation**\n>> **Edward Jenner**, 1798 :: The first **vaccination**\n>> **Louis Pasteur** :: **Attenuated** vaccines",
      "### 2. Variolation\nLady Montagu saw it in Constantinople (Istanbul). Material from *smallpox sores* was put into small cuts in the skin, or inhaled. It gave a usually mild infection that protected from severe disease. She had her own children treated, and helped to bring it to England. But it carried a *real risk* of serious illness.",
      "### 3. Jenner, the father of immunology\n>> Milkmaids who had **cowpox**, a mild disease, did not catch smallpox\n>> He gave a boy material from a cowpox sore\n>> Later he gave him smallpox\n>> The boy did *not* fall ill\n!! This led in the end to the *worldwide eradication of smallpox*.",
      "### 4. Pasteur\n>> By chance, an *old* culture of chicken cholera made chickens only mildly ill\n>> They were then protected from fresh, virulent bacteria\n>> Ageing had **weakened (attenuated)** the bacteria\nHe called these “**vaccines**”, from Latin *vacca*, cow, to honour Jenner.\n| Vaccine | Event |\n| **Anthrax**, 1881 | Vaccinated sheep lived after a deadly dose. Unvaccinated sheep died. |\n| **Rabies**, 1885 | The boy **Joseph Meister**, bitten by a rabid dog, survived |"
    ],
    "2": [
      "==Is it *cells* or *substances in blood* that protect us? In the end, **both**.==",
      "### 1. The two sides\n| | **Cell-mediated immunity** | **Humoral immunity** |\n| **Who** | **Elie Metchnikoff**, 1883 | **Emil von Behring** and **Shibasaburo Kitasato**, 1890 |\n| **What they saw** | Cells that ate and digested microbes, **phagocytes** (“eating cells”) | *Serum* from animals immunised against diphtheria protected other animals |\n| **Name** | Cells are the main defenders | An **antitoxin** neutralised the toxin. Carried in body fluids, once called “humors”. |",
      "### 2. What came next\n>> Other serum activities were named **precipitins** and **agglutinins**\n>> 1930s :: The active part is the **gamma-globulin** (immunoglobulin) fraction: **antibodies**\n>> 1940s :: **Merrill Chase**: white blood cells, *not serum*, transfer immunity to tuberculosis\n>> 1950s :: The **lymphocyte** is responsible for *both*\nSerum is the fluid part of blood.",
      "### 3. Two kinds of lymphocyte, from work in chickens\n| **T lymphocytes** | **B lymphocytes** |\n| Mature in the *thymus* | |\n| *Cellular* immunity | They make *antibodies* |\nLater work showed how T cells develop, how B cells secrete antibody, and how **dendritic cells** activate T cells."
    ],
    "3": [
      "==How can the body make antibodies against *almost anything*, even what it has never met? The answer is **clonal selection**.==",
      "### 1. Two kinds of theory\n| | **Selective** | **Instructional** |\n| **Who** | **Paul Ehrlich** | **Linus Pauling** and others, 1930s and 1940s |\n| **Idea** | Cells already have many receptors (“side chains”), each fixed. The antigen binds the one that fits, like a *key in a lock*. The cell then makes more. | The antigen is a *template*. A general antibody folds round it. |\n| **Result** | Refined, and accepted | *Wrong*. Antibodies have fixed amino acid sequences, set by *genes*. |",
      "### 2. Clonal selection, the theory we accept\n>> Each lymphocyte has receptors for *one* antigen :: Fixed *before* it meets it\n>> The body has millions of different lymphocytes\n>> An antigen *selects* those that fit\n>> They multiply into a large **clone** of identical cells\n>> All of them attack that antigen"
    ]
  },
  "immunology-2": {
    "0": [
      "==**Infection** is not the same as **disease**.==\n| **Infection** | **Disease** |\n| A microbe enters, multiplies and provokes an immune response | The infection causes *signs and symptoms* |\nMany infections never cause disease, because the immune system controls them.",
      "### 1. Active or passive immunity\n| | **Active** | **Passive** |\n| **Who makes the antibodies?** | *Your own* immune system | *Someone else*. You receive them ready-made. |\n| **Starts** | It takes time | *At once* |\n| **Lasts** | *Long* | Weeks to months. The antibodies are broken down. |\n| **Memory cells** | *Yes* | *No* |\n| **Natural** | Having an *infection* | Mother’s antibodies by the *placenta* or *breast milk* |\n| **Artificial** | *Vaccination* | *Injected antibodies*: antitoxin for tetanus or snake bites, immunoglobulin for hepatitis or rabies |"
    ],
    "1": [
      "==**Innate immunity** is the *first, fast* line of defence.==",
      "### 1. Its features\n- Present from *birth*\n- Acts in *minutes to hours*\n- *No memory*. It is the same each time.\n- **Non-specific**. It does not know single microbes. It knows broad classes by shared features, the **PAMPs** (pathogen-associated molecular patterns).",
      "### 2. First, barriers keep microbes out\n| Barrier | Examples |\n| **Anatomical** | Skin sheds its outer layer. Mucus traps microbes and cilia sweep them away. Coughing, sneezing, vomiting and diarrhoea expel them. Tears, saliva and urine flush them. |\n| **Physiological** | Body temperature. *Acid* of the stomach, skin and vagina. |\n| **Chemical** | **Lysozyme** in tears breaks bacterial walls. **Defensins**, antimicrobial peptides. *Surfactant proteins* in the lungs coat microbes for phagocytes. |",
      "### 3. Then, cells take over\n| Cell | Job |\n| **Neutrophils and macrophages** | They engulf microbes |\n| **Dendritic cells** | They capture them and *show* them to adaptive immunity |\n| **NK cells** | They kill infected cells |\n| **Mast cells** | They release inflammatory signals |",
      "### 4. Helpers\n@@ **Cytokines** | Chemical messengers that bring more cells\n@@ **Complement** | More than 30 blood proteins, mostly from the liver. They can kill microbes directly.\nThe immune system is also closely linked with the nervous and endocrine systems."
    ],
    "2": [
      "==**Adaptive immunity** develops *after* exposure to an antigen. It has three special features: *specific, diverse, memory*.== The first time, it takes days to weeks.",
      "### 1. The three features\n| Feature | Meaning |\n| **Specific** | It recognises particular antigens exactly |\n| **Diverse** | At least a *billion* different antigens |\n| **Memory** | The next time it is *faster and stronger*. So we usually get measles once, and *vaccines work*. |",
      "### 2. Lymphocytes do the work\n>> Stem cells in the **bone marrow**\n>> **B cells** mature in the bone marrow || **T cells** mature in the **thymus** :: Helper or cytotoxic\n>> **Naive** cells :: They have not met their antigen. They circulate, and wait in lymph nodes, spleen and other lymphoid tissue.\n>> A cell meets its antigen\n>> **Clonal expansion** :: It multiplies fast\n>> **Effector cells** :: They fight || **Memory cells** :: They stay for years",
      "### 3. Two arms\n| | **Humoral** | **Cell-mediated** |\n| **Cells** | B cells become **plasma cells** | T cells |\n| **Weapon** | *Antibodies* | **CD4⁺ helper** cells direct others. **CD8⁺ cytotoxic** cells kill infected cells. |\n| **What happens** | Antibodies neutralise toxins and microbes, coat microbes (**opsonisation**) and activate complement | T cells recognise *fragments* of antigen on **MHC molecules** |\n!! T cells see antigen *only on MHC*. So they can tell the body’s own cells from foreign or infected ones."
    ]
  },
  "immunology-3": {
    "0": [
      "==The innate system recognises **PAMPs**, *patterns shared by whole groups of microbes*.== A PAMP is like a fingerprint that says “foreign”.",
      "### 1. Why are they good targets?\n- They are on microbes but *not on human cells*. So the system does not attack itself.\n- The microbe *needs them to live*. So it cannot easily change them by mutation.\n- *Many* microbes share them. So a few receptors detect many invaders.",
      "### 2. Examples\n| PAMP | Found in |\n| **Lipopolysaccharide (LPS)** | Outer wall of *gram-negative* bacteria |\n| **Peptidoglycan** | Bacterial cell walls |\n| **Flagellin** | Bacterial flagella |\n| **Double-stranded RNA** | Many viruses as they replicate |\n| **Unmethylated CpG DNA** | Bacterial and viral DNA. Rare in ours. |"
    ],
    "1": [
      "==**Pattern recognition receptors (PRRs)** detect PAMPs. They are *on* and *inside* innate immune cells.==",
      "### 1. What happens next\n>> A PRR binds its PAMP\n>> Adaptor proteins :: **MyD88** or **TRIF**\n>> Transcription factors :: **NF-κB** or **IRF**\n>> Cytokine genes are switched on\n>> Inflammation || More immune cells || Fever || Start of adaptive immunity",
      "### 2. The families\n| Family | Where | Detects |\n| **Toll-like receptors (TLRs)** | Cell surface and endosomes | See below |\n| **NOD-like receptors (NLRs)** | Cytoplasm | Bacterial fragments |\n| **RIG-I-like receptors** | Cytoplasm | Viral RNA |\n| **C-type lectin receptors** | Cell surface | Fungal sugars |",
      "### 3. Toll-like receptors to know\n@@ **TLR2** | Peptidoglycan and lipoteichoic acid\n@@ **TLR4**, with CD14 | *LPS*\n@@ **TLR5** | Flagellin\n@@ **TLR9** | CpG DNA",
      "### 4. Receptors that help phagocytes to grab\n- For **mannose**, a sugar common on microbes\n- **Scavenger receptors**, which also recognise dying body cells\n- **Fc receptors** (for antibody) and complement receptors, for microbes that are coated (**opsonised**)",
      "### 5. Why doctors care\n- Substances that stimulate PRRs are used as vaccine **adjuvants**.\n- Too much signalling, as with a lot of LPS in blood, causes *septic shock* and the “cytokine storm”.\n- Recognising our own molecules may add to *autoimmune* disease such as lupus.\n- Drugs that act on PRRs are used in *cancer* treatment."
    ],
    "2": [
      "==**Inflammation** is the local response to injury or infection. It brings defenders to the site and starts *repair*.==",
      "### 1. The classic signs\n| Sign | Why |\n| **Redness and heat** | More blood flow and metabolism |\n| **Swelling** | Fluid leaks out of vessels |\n| **Pain** | Pressure on nerves, and **kinins** and **prostaglandins** |\n| **Loss of function** | Sometimes |\nAcute inflammation usually ends in days. If the cause stays, it may become *chronic*.",
      "### 2. First, the blood vessels change\n>> Small arteries *dilate* :: More blood\n>> Capillaries become *leaky* :: Histamine and others\n>> Fluid and proteins escape :: **Exudate**\n>> The vessel lining shows **adhesion molecules** :: They catch white cells",
      "### 3. Then, white cells come, mainly **neutrophils**\n>> **Margination** :: They move to the edge and *roll*\n>> They stick firmly\n>> **Diapedesis** :: They squeeze between the lining cells\n>> **Chemotaxis** :: They follow signals from mast cells, damaged tissue and microbes\n>> They engulf and kill microbes, and clear debris"
    ]
  },
  "immunology-4": {
    "0": [
      "==**Blood** is *plasma* and *cells*. All blood cells come from **stem cells**, mainly in the bone marrow.==\n| **Plasma**, about 55% | **Cells**, the rest |\n| Mostly water, with proteins (antibodies, complement), salts and nutrients | *Red cells* carry oxygen. *Platelets* help clotting. *White cells* defend. |",
      "### 1. **Haematopoiesis**, making blood cells\nCells multiply, specialise and mature. Cytokines and growth factors tell stem cells what to become.\n>> **Stem cell**\n>> **Myeloid lineage** :: Neutrophils, eosinophils, basophils. Monocytes, which become macrophages. Dendritic cells. || **Lymphoid lineage** :: T cells, B cells, NK cells",
      "### 2. Innate or adaptive?\n| **Innate** | **Adaptive** |\n| Monocytes, macrophages, granulocytes, dendritic cells, *NK cells* | *B and T lymphocytes* |\n!! NK cells are *lymphoid* by origin but *innate* by function."
    ],
    "1": [
      "==Many immune cells look the same. So we identify them by surface molecules, the **CD markers**.== CD means **cluster of differentiation**, a system from 1982. A particular group of monoclonal antibodies recognises each one. More than 300 are known.",
      "### 1. Markers to know\n| Cell | Marker |\n| *All* white blood cells | **CD45** |\n| All T cells | **CD3**, part of the antigen receptor complex |\n| Helper T cells | CD3 and **CD4** |\n| Cytotoxic T cells | CD3 and **CD8** |\n| B cells | **CD19** |\n| NK cells | **CD16 and CD56**, but *not* CD3 |\n| Monocytes and macrophages | **CD14** |\n| Granulocytes | **CD15** |\n| Some dendritic cells | **CD1c** |",
      "### 2. How they are used\nWe count and identify cells, for example by **flow cytometry**.\n!! Counting **CD4⁺ cells** is essential in *HIV*, because HIV destroys them."
    ],
    "2": [
      "==**Macrophages** and **neutrophils** are the main *phagocytes*.==",
      "### 1. From monocyte to macrophage\n>> **Monocyte** :: A short time in blood\n>> It enters a tissue\n>> **Macrophage** :: Much larger, more organelles, engulfs and digests far better",
      "### 2. Three jobs of macrophages\n- They *engulf and destroy* microbes and debris (**phagocytosis**).\n- They *present antigens* to T cells. This links innate and adaptive immunity.\n- They *secrete cytokines* and others that direct inflammation and repair.",
      "### 3. How phagocytes kill\n| **Oxygen-dependent** | **Oxygen-independent** |\n| The **respiratory burst** | Lysozyme and other digestive enzymes |\n| Toxic forms of oxygen and nitrogen | **Defensins**, antimicrobial peptides |\n>> Oxygen\n>> (**NADPH oxidase**) Superoxide\n>> Hydrogen peroxide and hydroxyl radicals\nMacrophages also make **nitric oxide**. With superoxide it forms **peroxynitrite**, another strong killer.",
      "### 4. Neutrophils\n- The *most numerous* white cells, **50–70%**.\n- The *first* to reach inflammation, led by chemical signals.\n- They live only a few days.\n- Their respiratory burst is *stronger* than in macrophages.\n- Granules have collagenase, lysozyme, and **lactoferrin**, which binds the iron that bacteria need.\n!! Dead neutrophils are the main part of **pus**."
    ],
    "3": [
      "==Four other innate cells have *special roles*.==",
      "### 1. Compare them\n| Cell | Where and how many | Job |\n| **Eosinophils** | 1–3% of white cells | Granules damage *parasites* such as worms, which are too large to engulf. Also in allergy. |\n| **Basophils** | Blood, under 1% | They do *not* engulf. Granules of **histamine**, and **leukotrienes**: *allergy* symptoms. |\n| **Mast cells** | *Tissues*, under the skin and mucous membranes | Like basophils. An allergen binds **IgE** on them, and they release histamine and others. |\n| **Dendritic cells** | Tissues, then lymph nodes | They show antigen to T cells |",
      "### 2. Dendritic cells, the key link\nThey have long branches, like a tree.\n>> They capture antigen in tissue\n>> They process it\n>> They carry it to the lymph node\n>> They present it to T cells\n!! They have a lot of **MHC class II** and co-stimulatory molecules. So they are the *best* at activating **naive T cells**."
    ],
    "4": [
      "==**Natural killer (NK) cells** kill *virus-infected* cells and *tumour* cells, early on.== They act before antibodies and T cells are ready.",
      "### 1. What they are\n- Large lymphocytes with granules\n- *No* antigen-specific receptors\n- They do not need the thymus. Mice born without one still have NK cells.\n- Markers: **CD16**, which binds the Fc part of IgG, and **CD56**",
      "### 2. How they kill\n| Way | How |\n| **Perforin and granzymes**, the main way | Perforin makes holes. Granzymes enter and make the cell die. |\n| **Fas–Fas ligand** | Another death pathway |\n| **ADCC** (antibody-dependent cell-mediated cytotoxicity) | CD16 binds antibody that coats the target |",
      "### 3. How do they choose? “**Missing self**”\n>> A healthy cell shows **MHC class I** :: Inhibitory receptors, such as **KIRs**, see it. *Not killed*.\n>> Many viruses and tumours reduce MHC class I, to hide from cytotoxic T cells\n>> No inhibitory signal\n>> The NK cell *kills* it\nNK cells weigh activating signals against inhibitory ones. KIRs are killer-cell immunoglobulin-like receptors.",
      "### 4. **NKT cells**\nA small group with features of both. They have a T-cell receptor for *lipid* antigens on **CD1** molecules. They also kill tumour and virus-infected cells."
    ]
  },
  "immunology-5": {
    "0": [
      "==**Cytokines** are small proteins that immune cells use to *talk to each other*.== They set the type, strength and length of the response. They bind receptors on target cells and change what they do.",
      "### 1. The families\n| Family | What to know |\n| **Interleukins** | Messengers “between leukocytes”. Numbered in order of discovery. |\n| **Interferons** | They *interfere* with viruses. **Type I** (IFN-α, IFN-β) from virus-infected cells. **Type II** (IFN-γ) from T and NK cells. |\n| **Tumour necrosis factors** | Such as **TNF-α**. They drive *inflammation*. |\n| **Colony-stimulating factors** | The bone marrow makes white cells |\n| **Transforming growth factors** | They control growth and *calm* immune responses |\n| **Chemokines** | They *attract* cells. **CXCL8 (IL-8)** brings neutrophils. |",
      "### 2. Names by source\n@@ **Lymphokines** | Made by lymphocytes\n@@ **Monokines** | Made by monocytes and macrophages"
    ],
    "1": [
      "==Cytokines are *made when needed*, act at very low amounts, and do *not last long*.==",
      "### 1. Their properties\n- Not stored. So a response takes *hours*.\n- Short-lived.\n- They bind receptors very tightly.\n- Many cells make them, but mainly *helper T cells and macrophages*.",
      "### 2. How far they act\n| Action | Acts on | Example |\n| **Autocrine** | The *same* cell | |\n| **Paracrine** | *Nearby* cells | |\n| **Endocrine**, less often | *Distant* cells, by blood | IL-1, IL-6 and TNF cause fever, and the liver makes acute-phase proteins |",
      "### 3. Words for the cytokine network\n| Word | Meaning | Example |\n| **Pleiotropy** | One cytokine, *many effects* | IL-4 acts on B cells, T cells, mast cells and macrophages |\n| **Redundancy** | *Several* cytokines, the same effect | |\n| **Synergy** | They *strengthen* each other | |\n| **Antagonism** | They *oppose* each other | IFN-γ holds down Th2. IL-10 holds down Th1. |\n| **Cascade** | One releases others | |",
      "### 4. Shared receptor parts\nThe **common γ chain** is in the receptors for IL-2, IL-4, IL-7, IL-9, IL-15 and IL-21.\n!! Without it there is **X-linked severe combined immunodeficiency**."
    ],
    "2": [
      "==Cytokine receptors are grouped by *structure*. Each family uses its own *signal pathway*.==",
      "### 1. The families\n| Family | Pathway |\n| **Class I** (haematopoietin) and **class II** (interferon), the largest | **JAK–STAT** |\n| **Immunoglobulin superfamily**, such as IL-1 receptor | Kinases, such as the Src family |\n| **TNF receptor family**, with Fas | **NF-κB** (inflammation, survival) or **caspases** (cell death) |\n| **Chemokine receptors** | G proteins |\n| **TGF-β receptors** | SMAD proteins |",
      "### 2. How **JAK–STAT** works\n>> The cytokine brings two receptor subunits together\n>> **Janus kinases (JAKs)** on them phosphorylate each other :: Now active\n>> They phosphorylate the receptor\n>> **STATs** dock, and are phosphorylated\n>> STATs pair up\n>> They enter the nucleus\n>> Genes are switched on\nSTAT = signal transducer and activator of transcription.\n!! The signal goes *straight from the surface to the genes*."
    ],
    "3": [
      "==**Helper T cells (CD4⁺)** become different *subsets*, each for a different threat.== It depends on the cytokines present when the cell is activated.",
      "### 1. The five subsets\n| Subset | Made by | Master switch | It produces | Job |\n| **Th1** | IL-12, IFN-γ | T-bet | IFN-γ, TNF, IL-2 | Activates macrophages. *Intracellular* microbes, such as TB. |\n| **Th2** | IL-4 | GATA-3 | IL-4, IL-5, IL-13 | Helps B cells, mostly IgE. *Worms*, and allergy. |\n| **Th17** | TGF-β with IL-6, kept by IL-23 | RORγt | IL-17, IL-22 | Brings neutrophils. *Fungi* and some bacteria. |\n| **Treg** | TGF-β, IL-2 | FoxP3 | IL-10, TGF-β | *Suppresses*. Prevents autoimmunity. |\n| **Tfh** | | Bcl-6 | | Helps B cells in *germinal centres* |",
      "### 2. Th1 against Th2\nEach helps itself and holds down the other. So one type usually wins.\n| In leprosy | Result |\n| Strong *Th1* | The infection is contained: **tuberculoid** leprosy |\n| Strong *Th2* | The infection spreads: **lepromatous** leprosy |",
      "### 3. How cytokines are kept in check\n- They are made briefly and are short-lived.\n- Receptors are only on certain cells at certain times.\n- Some are anti-inflammatory: *IL-10 and TGF-β*.\n- There are natural blockers. The **IL-1 receptor antagonist** binds the receptor but does not switch it on.\nSome viruses, such as *poxviruses*, make proteins that block cytokines. This helps them to escape."
    ],
    "4": [
      "==*Too much* or *too little* cytokine causes disease.==",
      "### 1. Too much\n| Disease | What happens |\n| **Septic shock** | LPS activates *TLR4* on macrophages and dendritic cells. Massive IL-1 and TNF-α. Fever, low blood pressure, widespread clotting, organ failure. |\n| **Toxic shock syndrome** | A **superantigen** such as *TSST-1* joins MHC class II to part of the T-cell receptor. Up to a *fifth* of all T cells are activated, not a tiny part. |\n| **Severe COVID-19** | A “**cytokine storm**” of IL-6, IL-1, IFN-γ and TNF-α. Damage to lungs and other organs, and clotting. |\n| **Some tumours** | Too much IL-6 |",
      "### 2. Too little, or a faulty receptor\n| Disease | What happens |\n| **X-linked SCID** | The common γ chain is faulty. No T or NK cells, and B cells do not work well. |\n| **Faulty IFN-γ receptor** | Very open to *mycobacteria* |\n| **Chagas disease** | The parasite destroys most of the IL-2 receptor on T cells |",
      "### 3. Treatment\nIt is hard, because cytokines are short-lived and have many effects.\n| Approach | Example |\n| *Give* the cytokine | **Interferon-β** for multiple sclerosis, **erythropoietin** for anaemia |\n| *Neutralise* it with an antibody | **Adalimumab** (anti-TNF) for rheumatoid arthritis and inflammatory bowel disease |\n| *Block the receptor* | **Tocilizumab** (IL-6), **dupilumab** (IL-4) |\n| *Receptor antagonist* | **Anakinra**, like the natural IL-1 receptor antagonist |\n| *Block JAK* in the cell | **Baricitinib, ruxolitinib** |"
    ]
  },
  "immunology-6": {
    "0": [
      "==An **immunogen** *provokes* a response. An **antigen** *binds* to its products.== The products are antibodies and T-cell receptors.\n!! Every immunogen is an antigen. But *not every antigen is an immunogen*.",
      "### 1. Four words to know\n| Word | Meaning | Example |\n| **Immunogen** | It provokes a response *by itself* | |\n| **Hapten** | A small molecule that can bind antibody but *cannot* provoke a response alone | *Penicillin* |\n| **Allergen** | It provokes an *allergic* reaction | Pollen, peanut protein |\n| **Tolerogen** | It produces **tolerance**, a specific failure to respond | The body’s own molecules |",
      "### 2. How a hapten causes drug allergy\n>> **Hapten** :: The drug\n>> It joins a large **carrier**, such as a body protein\n>> Antibodies against *both*\n>> Allergy to the drug"
    ],
    "1": [
      "==**Four properties** decide how strongly a substance provokes a response.==",
      "### 1. The four properties\n| Property | Rule |\n| **Foreignness** | More *different from self* = stronger |\n| **Size** | Under about 1000 daltons: no. Moderate: maybe. Over about 6000: usually. |\n| **Complexity** | *Many different* building blocks (a protein) beat one repeated unit |\n| **Degradability** | Cells must be able to *break it down* and show it to T cells. Polymers of D-amino acids cannot be digested, so they are poor. |",
      "### 2. Other factors\n- **Form**: particles, such as whole bacteria, beat soluble ones. Denatured proteins beat native ones. Phagocytes take them up more easily.\n- **Route**: under the skin is stronger than into a vein, and that is stronger than swallowing.\n- **Genes**: some people respond strongly and others poorly.",
      "### 3. Types of molecule, best to worst\n>> **Proteins** :: The best\n>> **Polysaccharides** :: Usually good\n>> **Nucleic acids and lipids** :: Poor, unless joined to a carrier protein"
    ],
    "2": [
      "==An antibody does not see the whole antigen. It sees a small part, the **epitope**.== It is also called the antigenic determinant.\n@@ **Epitope** | On the *antigen*\n@@ **Paratope** | The binding site on the *antibody*, formed by its hypervariable regions\n@@ **Polyvalent** | Many epitopes. Most natural antigens, such as proteins and bacteria.\n@@ **Monovalent** | One epitope, as in a *hapten*",
      "### 1. Two types of epitope\n| | **Conformational** | **Linear** |\n| **Made of** | Amino acids brought together by *folding*, even if far apart in the sequence | A short *continuous* stretch |\n| **Where** | On the surface | Surface or buried |\n| **If the protein unfolds** | *Lost* | |\n| **Recognised by** | B cells and antibodies | Mainly T cells |",
      "### 2. B cells and T cells see different things\n| | **B cells** | **T cells** |\n| **Antigen** | *Intact* | *Broken down* in cells |\n| **Kind** | Proteins or polysaccharides | Short *peptides* only |\n| **Epitope** | Conformational or linear | Linear |\n| **Needs MHC?** | *No* | *Yes* |"
    ],
    "3": [
      "==We sort antigens by *where they come from*, by *their relation to the body*, and by *whether they need T-cell help*.==",
      "### 1. Inside or outside the cell?\n| | **Exogenous** | **Endogenous** |\n| **From** | *Outside*: bacteria, toxins, inhaled, swallowed or injected | *Inside*: viral proteins in an infected cell |\n| **Shown on** | **MHC class II** | **MHC class I** |\n| **To** | *Helper* T cells | *Cytotoxic* T cells, which kill the cell |",
      "### 2. Relation to the body\n| Type | From | Example |\n| **Xenoantigen** | *Another species* | |\n| **Alloantigen** | *Another person* | Blood groups, HLA (transplant rejection) |\n| **Autoantigen** | *Yourself* | Autoimmune disease |\n| **Hidden antigen** | Normally not seen by the immune system | Lens proteins. Injury releases them and can start autoimmunity. |\n| **Heterophile antigen** | *Similar* molecules in different species | A streptococcal protein is like molecules in heart and kidney: **rheumatic fever** |",
      "### 3. Tumours and toxins\n| Type | What to know |\n| **Tumour-specific** | Only on tumour cells |\n| **Tumour-associated** | A lot on tumours, a little on normal cells. **α-fetoprotein** and **carcinoembryonic antigen** are *tumour markers*. |\n| **Exotoxins** | Strongly antigenic |\n| **Toxoids** | Exotoxins treated with chemicals. *Not toxic*, but still give antitoxins. Vaccines for *tetanus and diphtheria*. |",
      "### 4. With or without T-cell help\n| | **T-dependent** | **T-independent** |\n| **Usually** | *Proteins*, many different epitopes | *Polysaccharides*, many identical repeats |\n| **Helper T cells** | Needed | Not needed |\n| **Antibody** | IgG, IgA and IgM | Mainly *IgM* |\n| **Memory** | *Yes*, and cell-mediated immunity | Little or none |\n!! So polysaccharide vaccines work poorly in *young children*, unless they are **conjugated** to a protein."
    ],
    "4": [
      "==An **adjuvant** *boosts or changes* the response to an antigen. It is not an antigen itself.== Many vaccines have one.",
      "### 1. How adjuvants work\n- They make the antigen into *particles*, so phagocytes take it up.\n- They help macrophages process and present it.\n- They stimulate lymphocytes in a non-specific way.\n- They *hold* the antigen at the site and release it slowly.",
      "### 2. Examples\n| Adjuvant | What it is |\n| **Alum**, aluminium salts | The *most used* in human vaccines |\n| **BCG** | Tuberculosis vaccine bacteria |\n| **Poly I:C** | Synthetic double-stranded RNA, like a virus |\n| **Freund’s** | For animal research. Antigen in mineral oil. The *complete* form also has killed mycobacteria, which stimulate macrophages strongly. |",
      "### 3. **Mitogens** make many lymphocytes divide, whatever their antigen\n| Mitogen | Acts on |\n| **Concanavalin A**, **phytohaemagglutinin** | *T* cells |\n| **Pokeweed mitogen** | *T and B* cells |\n| **LPS** | *B* cells |\nLaboratories use them to test if lymphocytes can respond.\n!! **Superantigens** are the strongest T-cell mitogens. They cause *toxic shock*."
    ]
  },
  "immunology-7": {
    "0": [
      "==**Antibodies** (immunoglobulins) are proteins shaped like a **Y**. *Plasma cells*, the mature form of B cells, make them.==\n@@ **γ-globulin** | *Where* most of them appear when serum is separated by electrophoresis\n@@ **Immunoglobulin** | Their *function*",
      "### 1. Four chains\nDisulphide bonds and other forces hold them together.\n| | **Two heavy chains** | **Two light chains** |\n| **Variable domain** | One, **VH** | One, **VL** |\n| **Constant domains** | Three or four, **CH1–CH4** | One, **CL** |\n@@ **Hinge** | It bends, so the arms can reach antigens at different distances\n@@ **Antigen-binding site** | VH and VL together, at the *tip of each arm*\n@@ **CDRs** (complementarity-determining regions) | Short *hypervariable* parts that touch the antigen",
      "### 2. Cut by enzymes\n| Enzyme | Pieces |\n| **Papain** | *Two* **Fab** (each binds antigen) and *one* **Fc** (binds cells, activates complement) |\n| **Pepsin** | **F(ab′)₂**, both arms still joined |",
      "### 3. Two forms\n- On the B cell membrane, as the **B-cell receptor**\n- Secreted into blood and body fluids",
      "### 4. Three ways antibodies differ\n| Word | Difference |\n| **Isotype** | The *class*: IgG, IgA, IgM, IgD, IgE. Set by the heavy chain. |\n| **Allotype** | Small differences between *people*, by different alleles |\n| **Idiotype** | The *binding site*. It sets the specificity. |"
    ],
    "1": [
      "==There are **five classes** of antibody: *G, A, M, D, E*.==",
      "### 1. Compare them\n| Class | Shape | Main facts |\n| **IgG** | Single unit (**monomer**) | The *most* in serum, about three-quarters. The *memory* response. The *only* one that **crosses the placenta**. Four subclasses. |\n| **IgA** | Monomer in serum. **Dimer** in secretions, with a J chain. | *Surfaces*: tears, saliva, breast milk (mostly colostrum), gut, airways |\n| **IgM** | **Pentamer**, five units with a J chain, *ten* binding sites | The *first* in a new infection. It stays in blood, because it is large. |\n| **IgD** | | Very little in serum. A *receptor* on naive B cells, with IgM. |\n| **IgE** | | The *least*. *Allergy* and worms. |",
      "### 2. What they do\n- **IgG** neutralises toxins and viruses, coats microbes and activates complement.\n- **IgA** stops microbes from attaching to mucous membranes. A **secretory component** protects it from digestion.\n- **IgM** is very good at clumping (**agglutination**), and the *best* activator of the classical complement pathway.\n- **IgE** sits by its Fc part on mast cells and basophils. Antigen links the IgE, and *histamine* is released.\n!! IgM against a microbe suggests a *recent infection*."
    ],
    "2": [
      "==An antibody fits its epitope like a *hand in a glove*. A better fit gives *stronger* binding.==",
      "### 1. The forces\nThey are weak and non-covalent, but there are many.\n- Hydrogen bonds\n- Electrostatic attraction\n- Van der Waals forces\n- Hydrophobic interactions",
      "### 2. Three words\n| Word | Meaning |\n| **Affinity** | Strength of *one* site with *one* epitope |\n| **Avidity** | *Overall* strength: affinity and number of sites |\n| **Cross-reactivity** | Binding to a *similar* epitope on a different antigen |\n!! IgM has ten sites. So its avidity can be *high* even if each affinity is modest.",
      "### 3. How antibodies protect\n| Way | What happens |\n| **Agglutination** | Microbes are clumped |\n| **Neutralisation** | Toxins and viruses cannot bind to cells |\n| **Complement** | It kills microbes and attracts phagocytes |\n| **Opsonisation** | Microbes are coated. Phagocytes hold the Fc part and engulf. |\n| **ADCC** | NK cells hold the Fc part and kill infected cells |"
    ]
  },
  "immunology-8": {
    "0": [
      "==A **monoclonal antibody** is *one pure antibody*, from *one clone*, for *one epitope*.==\n| **Polyclonal** | **Monoclonal** |\n| Many B-cell clones | One clone |\n| Many epitopes | One epitope |\n| What an immunised animal makes | Better for many uses in medicine and research |",
      "### 1. The problem and the answer\nB cells do not live long in culture. In **1975** the answer was the **hybridoma**.\n>> Immunise a mouse several times\n>> Take **B cells** from its spleen :: They make the antibody || **Myeloma cells** :: Cancerous plasma cells that divide for ever\n>> Fuse them\n>> **HAT medium** :: Only hybridomas live\n>> Screen for the antibody you want\n>> Grow them in large amounts",
      "### 2. How HAT medium selects\nIt has **aminopterin**, which blocks the main way to make nucleotides. Cells must use the *salvage* pathway, which needs **HGPRT**.\n| Cell | Has HGPRT? | Lives for ever? | Result |\n| Myeloma cell | *No* | Yes | Dies |\n| B cell | Yes | *No* | Dies naturally |\n| **Hybridoma** | Yes | Yes | **Survives** |"
    ],
    "1": [
      "==The *ending* of the drug’s name tells you **how human it is**.==",
      "### 1. The problem with mouse antibodies\n>> All mouse protein\n>> The patient sees it as *foreign*\n>> The antibody is destroyed, and there may be reactions\nSo antibodies were made more and more human. They last longer and provoke less, but keep their specificity.",
      "### 2. From mouse to human\n| Type | Ending | What is mouse | Example |\n| **Murine** | **-omab** | *All* | |\n| **Chimeric** | **-ximab** | *Variable* regions | Rituximab |\n| **Humanised** | **-zumab** | Only the small *CDRs* | Trastuzumab |\n| **Fully human** | **-umab** | *None*. Made in genetically modified mice or by other methods. | Adalimumab |"
    ],
    "2": [
      "==In cancer, antibodies work in **three ways**: *naked, conjugated, bispecific*.==",
      "### 1. Compare them\n| Type | How it works | Examples |\n| **Naked**, the most common | Nothing attached. It *marks* the cell for the immune system, or *blocks* something the cancer needs. | **Alemtuzumab** marks chronic lymphocytic leukaemia cells. **Trastuzumab** (Herceptin) blocks **HER2** in some breast and stomach cancers. |\n| **Conjugated** | It *carries* a drug or radioactive substance to the cancer, and mostly spares normal cells | See below |\n| **Bispecific** | Parts of *two* antibodies. It binds *two* targets. | **Blinatumomab**: *CD19* on leukaemia cells and *CD3* on T cells. The T cell is brought close and kills. |",
      "### 2. Conjugated antibodies\n| Antibody | Carries | To |\n| **Ibritumomab tiuxetan** | Radioactive *yttrium* (radioimmunotherapy) | CD20 |\n| **Brentuximab vedotin** | A toxic *drug* | CD30 |\n| **Ado-trastuzumab emtansine** | A toxic *drug* | HER2 |"
    ],
    "3": [
      "==Monoclonal antibodies are important **medicines** and **tests**.==",
      "### 1. What they are used for\n| Use | Examples |\n| **Cancer** | |\n| **Autoimmune and inflammatory disease** | Rheumatoid arthritis, multiple sclerosis, lupus, Crohn’s disease, ulcerative colitis, psoriasis |\n| **Transplants** | To prevent rejection |\n| **Diagnosis** | Cell markers. Immunoassays of hormones, drugs and infection. The origin of a tumour in tissue. |",
      "### 2. Their limits\n>> Mouse antibody is given\n>> The patient makes **HAMA**, human anti-mouse antibodies\n>> The drug is neutralised or cleared || Reactions such as *serum sickness*\nHumanised and human antibodies do this much less.",
      "### 3. Side effects\n- Reactions at the injection site, flu-like symptoms, sores\n- High blood pressure, heart failure\n- Inflammation of the lungs\n- Allergic reactions\n- **Cytokine release syndrome**: fever, low blood pressure, hard breathing"
    ]
  },
  "immunology-9": {
    "0": [
      "==**Complement** is a group of more than *30 proteins* that destroy microbes and promote inflammation.== They are in the blood and on cell surfaces. They circulate *inactive*. They are a good part of serum protein. The **liver** makes most, with help from macrophages and the gut lining.",
      "### 1. How it was found, late 1800s\n>> Fresh serum can kill bacteria\n>> **Jules Bordet** finds two parts\n>> *Specific*, survives heat :: **Antibody** || *Non-specific*, destroyed at 56 °C for 30 minutes :: **Complement**\nIt *complements* the action of antibody.",
      "### 2. It works as a **cascade**\n>> An enzyme cuts a component in two\n>> “**a**” :: Small, released, a *signal* || “**b**” :: Large, binds the microbe, and often becomes an *enzyme*\n>> It cuts the next component\n>> Each enzyme activates many molecules :: *Fast amplification*\nC2 is the exception to this naming."
    ],
    "1": [
      "==**Three pathways** start complement, and all meet at one step: *cutting C3*.==",
      "### 1. Compare the starts\n| | **Classical** | **Lectin** | **Alternative** |\n| **Started by** | *Antibody* on antigen | **Mannose-binding lectin (MBL)**, from the liver, on *mannose* of microbes | *Nothing*. Always on at a low level. |\n| **First steps** | **C1q** binds at least two Fc regions, then C1 cuts C4 and C2 | **MASPs** act like C1 and cut C4 and C2 | C3 breaks slowly by itself and gives C3b. Factor B joins and factor D cuts it. |\n| **C3 convertase** | **C4b2** | **C4b2** | **C3bBb** |\n| **Note** | One *IgM* is enough. IgG must be close together. | *Salmonella*, *Neisseria*, *Candida*. More MBL in infection. | **Properdin** makes it last longer |",
      "### 2. Why the alternative pathway spares us\n>> C3b lands\n>> On a *host* cell :: Quickly inactivated. **Sialic acid** helps. || On a *microbe* :: It survives and forms C3bBb\n>> More C3b, *millions* in minutes",
      "### 3. The common end\n>> C3 convertase\n>> **C3a** + **C3b**\n>> C3b joins the convertase :: C4b2 + C3b, or C3bBb + C3b\n>> **C5 convertase**\n>> It cuts C5, and the final steps begin"
    ],
    "2": [
      "==Complement fights infection in **four ways**: *holes, coating, inflammation, cleaning*.==",
      "### 1. The **membrane attack complex** makes holes\n>> C5 convertase cuts C5\n>> C5b + C6 + C7 :: They enter the membrane\n>> + C8\n>> + several **C9** :: A pore\n>> Water and salts rush in\n>> The microbe *bursts* (lysis)\nIt matters most against *Neisseria*.",
      "### 2. All four ways\n| Way | By | What happens |\n| **Lysis** | C5b–C9 | See above |\n| **Opsonisation** | **C3b** | Phagocytes have receptors for it, and engulf far better |\n| **Inflammation** | **C3a, C4a, C5a** (anaphylatoxins) | Mast cells release histamine and vessels leak. **C5a** strongly attracts neutrophils. |\n| **Clearing immune complexes** | C3b | It fixes them to *red cells*, which take them to the liver and spleen |\nComplement also helps B cells to make antibodies.\n!! **Opsonisation** is probably its *most important* job.",
      "### 3. Too little, or too much\n@@ No early parts, such as C3 | Immune complex disease and repeated infections\n@@ Massive activation, as in gram-negative sepsis | Damage to our own tissues\n@@ Against our own cells, in autoimmune disease | Damage to our own tissues"
    ],
    "3": [
      "==Complement is so strong that it must be *tightly controlled*.==",
      "### 1. Regulators\n| Where | Regulator | Job |\n| **Blood** | **C1 inhibitor** | It inactivates C1 |\n| **Blood** | **C4b-binding protein** | No convertase |\n| **Blood** | **Factor H** | No convertase. It stops factor B from binding C3b. |\n| **Blood** | **Factor I** | It breaks down C3b and C4b |\n| **Blood** | **S protein** (vitronectin) | The attack complex cannot enter membranes |\n| **Our cells** | **DAF (CD55)** and **MCP** | They break up convertases |\n| **Our cells** | **CD59** (protectin) | C9 cannot form a pore |\nDAF is decay-accelerating factor. MCP is membrane cofactor protein.",
      "### 2. Receptors\n| Receptor | On | Job |\n| **CR1** | Red cells and phagocytes | Clears immune complexes |\n| **CR2** | B cells | More antibody |\n| **CR3, CR4** | Phagocytes | Opsonisation |",
      "### 3. When control fails\n| Disease | Fault | What happens |\n| **Hereditary angio-oedema**, autosomal dominant | *C1 inhibitor* is low or faulty | C1 uses up C4 and C2. Attacks of *painless swelling* of skin and mucous membranes. Dangerous in the throat. **C3 is normal**. Treatment: replace C1 inhibitor. |\n| **Membranoproliferative glomerulonephritis type II** | No *factor H* | C3 is out of control. Blood and protein in urine. |\n| **Paroxysmal nocturnal haemoglobinuria** | Mutation in blood stem cells. No **GPI anchor**, so no CD59 or DAF. | Red cells burst in the vessels, haemoglobin in urine, *blood clots*. Flow cytometry shows no CD59. |"
    ],
    "4": [
      "==**CH50**, **C3** and **C4** are the main tests of complement.==",
      "### 1. CH50\nIt tests the *whole classical pathway*, to the membrane attack complex.\n>> Dilute the patient’s serum\n>> Add *sheep red cells* coated with antibody\n>> Find the dilution that bursts *half* of them\n@@ Low CH50 | A part is missing, or complement is being used up",
      "### 2. C3 and C4\n**Nephelometry** measures them, by the light scattered from antigen–antibody complexes.\n| **C3** | **C4** |\n| Classical *and* alternative pathways | Only classical (and lectin) |\n@@ Low | It is being used up: active infection, or active disease such as *lupus*\n@@ High | The *acute-phase* response to inflammation\n!! The pattern of C3 and C4 shows *which pathway* is active.",
      "### 3. Immune complexes\n- Binding to **C1q**\n- **Raji cells**, a cell line with complement receptors but no surface antibody. They bind complexes coated with complement."
    ]
  },
  "immunology-10": {
    "0": [
      "==**Many kinds of microbe** infect us, and the *type of microbe* decides the type of response.==\n- Viruses, bacteria, fungi, protozoa, helminths (worms)\n- Unusual agents: **prions** (infectious proteins) and **viroids**",
      "### 1. How infection develops\n>> It enters :: Through skin, wounds or insect bites, or mucous membranes: inhaled, swallowed or sexual\n>> It invades and colonises\n>> It escapes the immune system\n>> Damage",
      "### 2. Two kinds of damage\n| **Direct**, by the microbe | **Indirect**, by our immune response |\n| Viruses kill cells (**cytopathic effect**) | Antibodies attack our own tissues |\n| **Exotoxins**, secreted by living bacteria | Immune complexes lodge in vessels and kidneys |\n| **Endotoxin (LPS)**, from walls of gram-negative bacteria | T cells destroy tissue as they fight |",
      "### 3. General rules\n- Innate and adaptive immunity work *together*.\n- *Intracellular* microbes need **cell-mediated** immunity.\n- *Extracellular* microbes and toxins are mostly handled by **antibodies**.\n- A microbe survives if it *evades* the immune system well.\n- Some stay for life in a **latent** state.\n- The immune response itself can cause disease.\n- A defect in immunity opens the door to *particular* infections."
    ],
    "1": [
      "==**Viruses** live *inside cells*. So we need both antibodies and killer cells.==",
      "### 1. The first response\n>> A cell detects viral RNA\n>> **Type I interferons** (IFN-α, IFN-β)\n>> Neighbour cells enter an *antiviral state* || **NK cells** are activated\n>> NK cells kill infected cells early, *without MHC*",
      "### 2. The adaptive response\n| Virus is | Defence |\n| *Outside* cells | **Antibodies** block attachment. This is how polio, measles, mumps and rubella vaccines work. **IgA** acts at mucosal surfaces. They also clump, coat, activate complement and direct NK cells. |\n| *Inside* cells | **CD8⁺ T cells** see viral peptides on MHC class I and kill. **CD4⁺ T cells** help and activate macrophages. |",
      "### 3. How viruses escape\n| Trick | Example |\n| Change surface antigens | **HIV** mutates fast. Influenza: see below. |\n| Mimic or block cytokines, interferon, complement or chemokines | |\n| Less MHC class I | They hide from cytotoxic T cells |\n@@ **Antigenic drift** | Small mutations of haemagglutinin, *slow*\n@@ **Antigenic shift** | Whole genes swapped with other strains, *sudden*. It can cause a **pandemic**.",
      "### 4. When the response does harm\n| Infection | Harm |\n| Chronic infections | Immune complexes damage tissue |\n| **Dengue** | Antibodies from another strain help the virus to infect: **antibody-dependent enhancement**. Severe disease. |\n| **Chronic hepatitis B** | Cytotoxic T cells damage the liver |\n| **Coxsackie B virus** | **Molecular mimicry**. Viral antigens look like heart muscle. |"
    ],
    "2": [
      "==Bacteria *outside* cells are fought by **antibodies, complement and phagocytes**. Bacteria *inside* cells need **T cells**.==",
      "### 1. Compare them\n| | **Extracellular** | **Intracellular** |\n| **First defence** | Peptidoglycan, LPS and mannose activate complement. TLRs start inflammation. | **NK cells** make IFN-γ, which activates macrophages |\n| **Adaptive defence** | *Antibodies* neutralise toxins, coat bacteria and activate complement | **Th1 cells** activate macrophages by CD40 ligand and IFN-γ. **CD8⁺ T cells** kill cells that cannot clear them. |\n| **Note** | Capsule polysaccharides are *T-independent* antigens | Hidden from antibodies |",
      "### 2. How extracellular bacteria escape\n| Trick | Example |\n| **Capsule** against phagocytosis | Many |\n| Toxins that kill phagocytes | |\n| They bind our factor H and C4-binding protein | Complement is off on their surface |\n| Enzymes that destroy C5a | |\n| Changing surface antigens | *Neisseria*, *Borrelia* |\n| Enzymes that destroy IgA | *Haemophilus influenzae* |",
      "### 3. Tuberculosis as an example\n>> Th1 cells release **IFN-γ**\n>> Macrophages kill bacilli, mainly with **nitric oxide**\n>> If they cannot, cytotoxic T and NK cells destroy the macrophage\n>> Bacilli are released\n>> Fresh macrophages engulf them",
      "### 4. How intracellular bacteria survive\n| Bacterium | Trick |\n| *Mycobacterium tuberculosis*, *Legionella* | Their vesicle does *not fuse with lysosomes* |\n| *Listeria* | It *escapes* into the cytoplasm |\n| *Mycobacterium leprae* | It neutralises reactive oxygen and nitric oxide |"
    ],
    "3": [
      "==The immune response can also *do harm*. And *fungi, protozoa and worms* each need their own defence.==",
      "### 1. Harm from the response to bacteria\n| Name | What happens |\n| **Endotoxic shock** | LPS releases massive cytokines. Vessels widen, blood pressure falls, blood clots widely. |\n| **Shwartzman reaction** | Local tissue death when endotoxin is injected *twice* close together |\n| **Koch phenomenon** | An exaggerated reaction to TB bacteria in someone *already infected* |\n| **Toxic shock** | **Superantigens** activate huge numbers of T cells |",
      "### 2. Fungi, protozoa and worms\n| Microbe | Main defence | How it escapes |\n| **Fungi** | *Neutrophils and macrophages*. Too few neutrophils: candidiasis, aspergillosis. *T cells* for *Cryptococcus* and *Histoplasma*, as in AIDS. | Capsule (*Cryptococcus*), or resists digestion in macrophages (*Histoplasma*) |\n| **Protozoa inside cells**: *Plasmodium*, *Trypanosoma* | *Th1 cells* and macrophages | *Plasmodium* sheds surface antigens. Trypanosomes keep changing their coat. |\n| **Protozoa outside cells**: *Entamoeba*, *Giardia* | *Antibodies* | |\n| **Worms (helminths)** | *Th2*: IgE coats the worm, and eosinophils and mast cells release toxic substances. CD4⁺ T cells are critical for schistosomes. | They wear *host molecules*. **Concomitant immunity**: adult worms live on, though the host resists new infection. |",
      "### 3. **Allergy** (immediate, type I hypersensitivity)\nIt is the same IgE machinery in the *wrong place*.\n>> **First contact**: sensitisation, *silent*\n>> Th2 cells push B cells to make **IgE**\n>> IgE sits by its Fc part on **FcεRI** of mast cells and basophils :: They are primed\n>> **Next contact**: the allergen *cross-links* the IgE\n>> The cells degranulate within *minutes* :: Histamine and others\n>> Itching, swelling, wheeze, or at worst **anaphylaxis**\n@@ **Atopy** | An inherited tendency to make IgE against ordinary things. It runs in families, and lies behind *hay fever, atopic eczema and many cases of asthma*."
    ]
  }
};
