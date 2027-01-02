// The easy-reading text of this topic (Settings → Easy reading, data/easy-reading/index.ts): lesson id → section index → paragraphs.
// The notes everyone else reads are in data/teaching/. Line syntax: data/lesson-marks.ts. Written with scripts/reading/apply.mjs.
import type { Teaching } from '@/data/teaching/types';

export const teaching: Teaching = {
  "nucleic-acids-1": {
    "0": [
      "==DNA and RNA are built from **nucleotides**. The **nitrogenous base** is the part that carries the genetic information.==",
      "### 1. What the bases are like\n- They are flat rings that contain nitrogen and carbon (**heterocyclic**).\n- Alternating double bonds make them **aromatic**.\n- So they can *stack* on top of one another in DNA.",
      "### 2. The two families\n| | Purines | Pyrimidines |\n| **Which** | **Adenine (A)** and **guanine (G)** | **Cytosine (C)**, **thymine (T)** and **uracil (U)** |\n| **Size** | Larger | Smaller |\n| **Rings** | *Two*, fused: one with six members and one with five | *One*, with six members |\n| **Memory aid** | “Pure As Gold” (A and G) | They have a “y”, like cytosine and thymine |",
      "### 3. How the atoms are numbered\n@@ In the base | Plain numbers: 1, 2, 3\n@@ In the sugar | Numbers with a prime: 1′, 2′, 3′\nThis lets us tell the two apart."
    ],
    "1": [
      "==A **nucleoside** is a base plus a sugar. A **nucleotide** is a nucleoside plus phosphate.==",
      "### 1. Build it up\n>> Base\n>> (+ sugar) **Nucleoside** :: The sugar makes it more soluble in water\n>> (+ one or more phosphates, usually on carbon 5′) **Nucleotide**\nThe base is joined to carbon **1′** of the sugar by an **N-glycosidic bond**. The nitrogen is **N9** in purines and **N1** in pyrimidines.",
      "### 2. The two sugars\n| | Ribose | Deoxyribose |\n| **Found in** | RNA | DNA |\n| **Carbon 2′** | Has an oxygen | *No* oxygen (“de-oxy”) |\n| **Nucleotide is called** | Ribonucleotide | Deoxyribonucleotide, written with a “d”, such as dAMP |\nBoth sugars have five carbons (**pentoses**).",
      "### 3. How many phosphates?\n@@ One | Monophosphate, such as AMP\n@@ Two | Diphosphate, such as ADP\n@@ Three | Triphosphate, such as ATP",
      "### 4. Which bases are where?\n- **Both DNA and RNA:** Adenine, guanine and cytosine.\n- **Only RNA:** Uracil.\n- **Only DNA:** Thymine.",
      "### 5. The names\n| | Purines | Pyrimidines |\n| **Nucleoside ends in** | “-osine”: adenosine, guanosine | “-idine”: cytidine, uridine, thymidine |\nNucleotides add “-ylate” or “monophosphate”. So **AMP** is adenylate, or adenosine monophosphate."
    ],
    "2": [
      "==Nucleotides do much more than build DNA and RNA.==",
      "### 1. Their jobs\n| Job | Nucleotide | What it does |\n| **Energy** | **ATP** | The cell’s main energy currency. Breaking its phosphate bonds powers muscle, active transport and many reactions. |\n| **Energy** | **GTP** | Similar roles, for example in protein synthesis |\n| **Second messengers** | **Cyclic AMP and cyclic GMP** | They relay hormone signals inside cells |\n| **Coenzymes** | **NAD⁺, NADP⁺, FAD and coenzyme A** | All contain AMP |\n| **Activated carriers** | **UDP-glucose** | Used to make glycogen |\n| | **SAM** (S-adenosylmethionine) | The main donor of methyl groups |\n| | **PAPS** | It donates sulphate groups |\n| **Control** | Several | They are allosteric regulators of enzymes |",
      "### 2. Special roles in the body\n- **ADP** from platelets helps them to clump together.\n- **Adenosine** helps to control blood flow in the heart.\n- **GTP** is the starting point for **tetrahydrobiopterin**, a cofactor for making neurotransmitters.",
      "### 3. Unusual bases\nA few occur naturally. **Methylated cytosine** in the DNA of animals and plants helps to control gene activity."
    ],
    "3": [
      "==Cells get nucleotides in two ways: **de novo** synthesis and **salvage**.==",
      "### 1. The two ways\n:: De novo | Made from simple starting materials. | Almost all organisms can do it.\n:: Salvage | Bases from broken-down nucleic acids are *recycled*. | Many organisms can do it.",
      "### 2. No energy from the rings\nThe body can use the *sugar* of nucleotides for energy. It cannot break open the purine and pyrimidine rings for energy. It simply excretes their products.",
      "### 3. Why drugs target these pathways\nCells that divide fast need many nucleotides to copy their DNA. This includes cancer cells, bacteria and viruses.\n@@ Anticancer drugs | Many block nucleotide synthesis\n@@ Antiviral drugs | Many are altered nucleosides that disrupt the copying of viral genes\n@@ For HIV | Zidovudine and lamivudine\n@@ For herpes viruses | Valaciclovir"
    ]
  },
  "nucleic-acids-2": {
    "0": [
      "==The **purine** ring is built *step by step on the sugar*, mainly in the liver.== The first complete purine nucleotide is **IMP** (inosine monophosphate). Its base is **hypoxanthine**.",
      "### 1. The start of the pathway\n>> Ribose-5-phosphate :: From the pentose phosphate pathway\n>> (**PRPP synthetase** adds pyrophosphate from ATP) **PRPP** :: 5-phosphoribosyl-1-pyrophosphate, the activated sugar\n>> (**glutamine phosphoribosyl amidotransferase**) 5-Phosphoribosylamine :: The **committed step**\n>> (more steps, **eleven** altogether) **IMP**\nThe ring atoms come from amino acids, carbon dioxide and one-carbon units on tetrahydrofolate.",
      "### 2. The committed step\n- An amino group from **glutamine** replaces the pyrophosphate of PRPP.\n- The released pyrophosphate is broken down, so the step is *irreversible*.\n- It is the **main control point**. IMP, AMP and GMP strongly inhibit it.\n- Drugs that look like glutamine, such as **azaserine**, block it.",
      "### 3. Other uses of PRPP\nPyrimidines, the amino acids histidine and tryptophan, and salvage pathways.",
      "### 4. What the pathway costs\nIt uses several ATP. Two steps need a **formyl** group from tetrahydrofolate.\n!! Drugs that interfere with folate stop purine synthesis and cell division: **methotrexate** in humans and **sulphonamides** in bacteria."
    ],
    "1": [
      "==Labelling experiments show where each atom of the **purine ring** comes from.==",
      "### 1. The sources\n| Source | Gives |\n| **Glycine** | A whole piece: **C4, C5 and N7** |\n| **Glutamine** | **N3 and N9**, from its amide group |\n| **Aspartate** | **N1** |\n| **Carbon dioxide** | **C6** |\n| **Formyl groups on tetrahydrofolate** | **C2 and C8** |",
      "### 2. How to remember\nThe ring is built from cheap, plentiful materials: *three amino acids, carbon dioxide and folate carbon*.",
      "!! Folate deficiency slows DNA synthesis and causes **anaemia**. This is why."
    ],
    "2": [
      "==**IMP** is the branch point. It becomes **AMP** or **GMP**.==",
      "### 1. The two branches\n| | To AMP | To GMP |\n| **Step 1** | **Adenylosuccinate synthetase** joins aspartate to IMP | **IMP dehydrogenase** oxidises IMP with NAD⁺ to **XMP** (xanthosine monophosphate) |\n| **Step 2** | **Adenylosuccinate lyase** releases fumarate. The amino group stays. | **GMP synthetase** adds an amino group |\n| **Energy from** | **GTP** | **ATP** |",
      "!! Notice the cross-over. AMP needs *GTP*, and GMP needs *ATP*. So plenty of one helps to make the other, and the two stay in balance.",
      "### 2. Drugs that block these steps\n:: 6-Mercaptopurine | It blocks IMP to *both* AMP and XMP. | Used for leukaemia.\n:: Mycophenolic acid | It blocks **IMP dehydrogenase**, the route to GMP. | Lymphocytes depend heavily on this route. | So it suppresses the immune system after organ transplants.",
      "### 3. Adding more phosphates\n>> Monophosphates\n>> (specific **kinases**) Diphosphates :: Adenylate kinase turns AMP + ATP into two ADP\n>> (**nucleoside diphosphate kinase**, for any base) Triphosphates\nAMP and GMP can also be turned back into IMP. This helps to keep their levels balanced."
    ],
    "3": [
      "==Purine synthesis is controlled at **two levels**: how much is made, and the balance between AMP and GMP.==",
      "### 1. Level 1: making IMP from PRPP\n| Enzyme | Inhibited by |\n| **PRPP synthetase** | Plenty of ADP and GDP |\n| **The amidotransferase** (committed step) | IMP, AMP and GMP |\nAMP and GMP bind at *different sites*, so their effects add up. ==When both are plentiful, the enzyme is almost completely shut down.==",
      "### 2. Level 2: each branch stops itself\n| Product | Inhibits |\n| **AMP** | Adenylosuccinate synthetase, the first step to AMP |\n| **GMP** | IMP dehydrogenase, the first step to GMP |\nSo with too much AMP, more IMP goes to GMP. With too much GMP, more goes to AMP."
    ]
  },
  "nucleic-acids-3": {
    "0": [
      "==The **salvage pathway** recycles free purine bases into nucleotides.== It is much cheaper. De novo synthesis uses several ATP. Salvage needs only **PRPP**, to attach the base to a sugar-phosphate.",
      "### 1. The two enzymes\n| Enzyme | Base | Makes |\n| **APRT**, adenine phosphoribosyltransferase | Adenine | AMP |\n| **HGPRT**, hypoxanthine–guanine phosphoribosyltransferase | Hypoxanthine | IMP |\n| **HGPRT** | Guanine | GMP |",
      "### 2. Some tissues cannot do without it\n- White blood cells\n- The brain\n- Bone marrow\nThey can make few purines from scratch. ==This is why a defect in HGPRT causes severe problems in the *nervous system*.=="
    ],
    "1": [
      "==In humans, purines are broken down to **uric acid**.==",
      "### 1. Nucleic acids in food\nMost dietary nucleotides are broken down and excreted. They are not built into our own nucleic acids.\n>> DNA and RNA in the small intestine\n>> (pancreatic **nucleases**) Nucleotides\n>> (more enzymes) Phosphate, sugar and bases",
      "### 2. Both roads lead to xanthine\n| From AMP | From GMP |\n| Remove phosphate → **adenosine** | Remove phosphate → **guanosine** |\n| Remove amino group (**adenosine deaminase**) → **inosine** | Remove sugar → **guanine** |\n| Remove sugar → **hypoxanthine** | Remove amino group → **xanthine** |\n| **Xanthine oxidase** → **xanthine** | |",
      "### 3. The last step\n>> Hypoxanthine\n>> (**xanthine oxidase**) Xanthine\n>> (**xanthine oxidase**) **Uric acid** :: It leaves in the urine\nOne enzyme does *both* steps. The ribose that is released can be used again to make PRPP.",
      "### 4. Other animals\n@@ Birds and reptiles | They excrete uric acid as a paste, which saves water\n@@ Most other mammals | They break it down further to **allantoin**, which is more soluble",
      "### 5. The purine nucleotide cycle, in muscle\nAMP becomes IMP and then AMP again, using aspartate and GTP. It makes two things, which are especially useful in exercise.\n- **Fumarate**, which feeds the citric acid cycle\n- **Ammonia**"
    ],
    "2": [
      "==**Gout** is caused by too much **uric acid** in the blood.==",
      "### 1. How it causes pain\n>> Uric acid is high :: It is not very soluble\n>> **Sodium urate** crystals form in cool parts, such as the joints of the toes\n>> Intense inflammation :: **Gouty arthritis**\nCrystals can also form stones in the kidneys and urinary tract.",
      "### 2. Why uric acid is high\n:: Too much is made | Foods rich in purines, such as liver and other organ meats. | Alcohol, especially beer.\n:: Too little is excreted | The *more common* cause. | The kidneys excrete less. | **Lead poisoning** is one example.",
      "### 3. A typical case\nA middle-aged man has a rich meal with alcohol. He wakes in the night with a hot, swollen, very painful **big toe**. His blood uric acid is high.",
      "### 4. Treatment\n@@ Acute attack | Anti-inflammatory drugs and rest. **Colchicine** can reduce the inflammation.\n@@ Prevention | **Allopurinol**, so less uric acid is made",
      "### 5. How allopurinol works\n>> It looks like hypoxanthine\n>> Xanthine oxidase changes it\n>> The product binds the enzyme tightly and inactivates it :: A “**suicide**” inhibitor\n>> Less uric acid"
    ],
    "3": [
      "==**Lesch–Nyhan syndrome** is a rare **X-linked** disease with a *complete* lack of **HGPRT**.==",
      "### 1. Why uric acid is so high\n>> No HGPRT, so no salvage\n>> Hypoxanthine and guanine become uric acid || PRPP builds up :: It strongly stimulates de novo purine synthesis\n>> Very high **uric acid**",
      "### 2. Features\n- **From uric acid:** Gout-like symptoms and kidney stones.\n- **Movement:** Muscle stiffness and involuntary movements.\n- **Behaviour:** Aggression and **compulsive self-injury**, such as biting their own lips and fingers.\n- **Also:** Intellectual disability.\n!! It was the first condition in which a *specific behaviour* was linked to the lack of one enzyme. The brain probably suffers because it depends on salvage.",
      "### 3. Adenosine deaminase (ADA) deficiency\n>> No **ADA**\n>> Deoxyadenosine builds up\n>> **dATP** :: It blocks the enzyme that makes the building blocks of DNA\n>> B *and* T lymphocytes do not develop\n>> **Severe combined immunodeficiency (SCID)** :: Life-threatening infections in children"
    ]
  },
  "nucleic-acids-4": {
    "0": [
      "==For **pyrimidines**, the ring is built *first*, and then it is attached to the sugar.== This is the opposite of purines.",
      "### 1. Purines or pyrimidines?\n| | Purines | Pyrimidines |\n| **Ring is built** | On the sugar | *Before* the sugar |\n| **Steps** | 11 | 6 |\n| **First nucleotide** | IMP | **UMP** |",
      "### 2. Where the ring atoms come from\n@@ Aspartate | Most of it: N1, C4, C5 and C6\n@@ Bicarbonate | C2\n@@ Glutamine | N3, from its amide nitrogen",
      "### 3. The six steps\n| Step | Enzyme | Product |\n| **1** | **Carbamoyl phosphate synthetase II** | Carbamoyl phosphate, from glutamine, bicarbonate and two ATP |\n| **2** | **Aspartate transcarbamoylase** | It joins aspartate |\n| **3** | **Dihydroorotase** | Dihydroorotate. The ring is *closed*. |\n| **4** | **Dihydroorotate dehydrogenase** | **Orotate**. The only step in the *mitochondria*. |\n| **5** | **Orotate phosphoribosyltransferase** | **OMP** (orotidine monophosphate), with PRPP |\n| **6** | **OMP decarboxylase** | **UMP**, from which the others are made |",
      "### 4. Do not confuse the two synthetases\n| | Synthetase I | Synthetase II |\n| **Where** | Mitochondria | Cytosol |\n| **For** | Urea cycle | Pyrimidines |\n| **Nitrogen from** | Free ammonia | Glutamine |",
      "### 5. Joined enzymes in animals\nThe first three enzymes are one large protein, called **CAD**. Steps five and six are also done by one protein. The intermediates pass directly from one active site to the next and do not escape."
    ],
    "1": [
      "==In *animals* the control is at **step 1**. In *bacteria* it is at **step 2**.==",
      "### 1. Compare the two\n| | Animals | Bacteria, such as *E. coli* |\n| **Enzyme** | **Carbamoyl phosphate synthetase II** | **Aspartate transcarbamoylase (ATCase)** |\n| **Inhibited by** | UDP and UTP | **CTP**, the end product |\n| **Activated by** | ATP and PRPP | ATP |\n| **Also** | **Azaserine** and other glutamine analogues block it | A classic allosteric enzyme |\nUMP and CMP also inhibit **OMP decarboxylase**.",
      "### 2. What the signals mean\n- **ATP** says that energy is available.\n- **PRPP** says that the sugar-phosphate needed later is available.\n- ATP is a *purine*. When purines are plentiful, the cell should make pyrimidines too, for a balanced supply to copy DNA.\n- When **CTP** is plentiful, the cell should stop.",
      "### 3. How CTP inhibits ATCase\nIt lowers the *affinity* for the substrates. It does *not* change the maximum rate. ATP competes with CTP for the regulatory sites.",
      "### 4. Two kinds of subunit\n>> **Mercury** compounds separate the catalytic and regulatory subunits\n>> The enzyme still *works*, but no longer responds to CTP or ATP\n>> (mercury is removed) The subunits join again, and control returns\nThis shows that regulation depends on the **regulatory subunits**."
    ],
    "2": [
      "==**Orotic aciduria** is the only known inherited defect of pyrimidine synthesis.== Defects in earlier steps are probably fatal before birth.",
      "### 1. The two types\n| | Missing |\n| **Type I** | *Both* orotate phosphoribosyltransferase and OMP decarboxylase |\n| **Type II** | *Only* OMP decarboxylase |\nThe anticancer drug **6-azauridine** can cause a similar block.",
      "### 2. What happens\n>> Orotate cannot become UMP\n>> **Orotic acid** builds up and leaves in the urine || Too few pyrimidines, so cells cannot make DNA well\n>> Cells that divide fast suffer most\n>> Severe anaemia, poor growth and frequent infections\nThe red cells are *large*, because their precursors cannot divide.",
      "### 3. Treatment: give **uridine** or **cytidine**\n>> Uridine goes round the block\n>> UMP, then **UTP**\n>> Pyrimidines are supplied || UTP inhibits carbamoyl phosphate synthetase II :: Less orotic acid is made"
    ],
    "3": [
      "==DNA needs *deoxy*ribonucleotides. **Ribonucleotide reductase** makes them from ribonucleotides.==",
      "### 1. Removing the oxygen\n- It works on nucleoside **diphosphates**.\n- It replaces the oxygen on carbon **2′** with hydrogen.\n- The electrons come from **NADPH**, through the small proteins **thioredoxin** or **glutaredoxin**.",
      "### 2. Making thymine nucleotides\n>> dUTP\n>> (**dUTPase**) **dUMP** :: This also keeps uracil out of DNA\n>> (**thymidylate synthase**, with N⁵,N¹⁰-methylene-tetrahydrofolate) **dTMP** || Dihydrofolate\nThe folate must be used again.\n>> Dihydrofolate\n>> (**dihydrofolate reductase**, NADPH) Tetrahydrofolate\n>> (a carbon from **serine**) Methylene-tetrahydrofolate",
      "### 3. Drugs that act here\n| Drug | Blocks |\n| **Fluorouracil**, which becomes fluorodeoxyuridylate | **Thymidylate synthase**, irreversibly |\n| **Methotrexate and aminopterin** | **Dihydrofolate reductase**, so tetrahydrofolate runs out |\n| **Trimethoprim** | The *bacterial* dihydrofolate reductase |",
      "!! These drugs also harm normal cells that divide fast. This explains hair loss, damage to bone marrow and the immune system, and gut ulcers."
    ],
    "4": [
      "==Pyrimidines are broken down to small, **soluble** products, so they do *not* cause crystal diseases like gout.==",
      "### 1. The steps\n>> The nucleotide loses phosphate and sugar\n>> Cytosine loses its amino group and becomes uracil\n>> (in the liver, the ring opens, starting with a *reduction*) **β-Alanine** :: From uracil and cytosine || **β-Aminoisobutyrate** :: From thymine\n>> Malonyl-CoA || Methylmalonyl-CoA\n>> Central metabolism\nAmmonia and carbon dioxide are also made.",
      "### 2. Purines or pyrimidines?\n| | Purines | Pyrimidines |\n| **Ring** | *Not* opened in humans. It is oxidised. | *Opened*, starting with a reduction |\n| **Product** | Uric acid, poorly soluble | Small soluble molecules |\n| **Crystal disease** | Gout | None |"
    ]
  },
  "nucleic-acids-5": {
    "0": [
      "==**DNA** is a **double helix**: two strands wound around each other, running in opposite directions.==",
      "### 1. Who discovered it\n| Person | What they did |\n| **Rosalind Franklin** | X-ray photographs of DNA fibres in 1952 showed a helix |\n| **Erwin Chargaff** | He had found earlier that A equals T, and G equals C. This was the key clue. |\n| **James Watson and Francis Crick**, working with **Maurice Wilkins’s** group | They built the double helix model in 1953 |",
      "### 2. The structure\n- **Backbone:** Sugar and phosphate take turns, on the *outside*. The phosphates give DNA a strong negative charge.\n- **Phosphodiester bonds** join the **3′** carbon of one sugar to the **5′** carbon of the next.\n- **Bases** point *inwards* and pair with the other strand.\n- **Antiparallel:** One strand runs 5′ to 3′. The other runs 3′ to 5′.",
      "### 3. Base pairing\n| Pair | Hydrogen bonds |\n| **A – T** | **2** |\n| **G – C** | **3** |\nThis explains **Chargaff’s rules**. ==Each strand has all the information to make the other. This is the basis of DNA copying.==",
      "### 4. What holds the helix together\n:: Stacking | The bases are hydrophobic and hide inside. | They stack like coins, held by van der Waals forces. | This gives *more* stability than the hydrogen bonds.\n:: Hydrogen bonds | They add **specificity**.\n:: Positive ions | Such as **magnesium**. | They neutralise the repulsion between the phosphates."
    ],
    "1": [
      "==**RNA** differs from DNA in three main ways: its **sugar**, its **uracil** and its **single strand**.==",
      "### 1. Compare them\n| | DNA | RNA |\n| **Sugar** | Deoxyribose | Ribose, with –OH on carbon 2′ |\n| **Base** | Thymine | **Uracil** |\n| **Strands** | Double | Usually single. It can fold back and form short double-stranded regions. |\n| **Where** | It stays in the nucleus | It is made in the nucleus. Most of it moves to the cytoplasm. |",
      "### 2. Why does DNA use thymine?\nThymine is uracil with an extra **methyl** group.\n>> Cytosine can lose its amino group by itself\n>> It becomes **uracil**\n>> In DNA, *any* uracil must be damage\n>> Repair enzymes remove it\nThis protects the accuracy of the genetic information. RNA is short-lived and not repaired, so it uses the cheaper uracil.",
      "### 3. When RNA pairs with DNA\nFor example in transcription, **uracil** in RNA pairs with **adenine** in DNA, just as thymine would."
    ],
    "2": [
      "==Nucleic acids absorb **ultraviolet light** most at **260 nm**. Heat *melts* the double helix.==",
      "### 1. Measuring DNA and RNA\n@@ 260 nm | Nucleic acids absorb most here, because of their alternating double bonds. It is used to measure concentration.\n@@ 280 nm | Proteins absorb most here\n@@ 260/280 ratio | It shows how *pure* a DNA sample is",
      "### 2. Other properties\n- They are acidic, because of their phosphate groups.\n- **Ethanol** precipitates them from solution.\n- DNA solutions are very **viscous**, because the molecule is so long.",
      "### 3. Melting (denaturation)\n>> DNA is heated\n>> Hydrogen bonds and stacking are broken\n>> The strands separate\n>> Absorbance at 260 nm *rises* :: Stacked bases absorb less than unstacked ones || Less viscous || Biological function is lost\n>> (cooled slowly) The strands can pair again",
      "### 4. The melting temperature (Tm)\nIt is the temperature at which **half** of the DNA is single-stranded. It depends on length and base composition.\n:: Rich in G–C | Three hydrogen bonds and stronger stacking. | *Higher* Tm.\n:: Rich in A–T | Two hydrogen bonds. | *Lower* Tm.\nThis is used in **PCR** and many laboratory techniques."
    ],
    "3": [
      "==DNA has several shapes, and it is **packaged** tightly to fit in the nucleus.==",
      "### 1. The three shapes\n| | B-form | A-form | Z-form |\n| **Turn** | Right-handed | Right-handed | **Left-handed** |\n| **Look** | The Watson and Crick helix | Shorter and wider | Zigzag, with almost no major groove |\n| **When** | The main form in cells | Double-stranded RNA, and DNA when water is scarce | Regions rich in alternating G and C |",
      "### 2. Bacteria or eukaryotes?\n| | Bacteria | Eukaryotes |\n| **DNA** | Usually one **circular** molecule | **Linear** |\n| **Packaging** | **Supercoiled**, like a twisted rubber band. It has none of the packaging proteins of eukaryotes. | Packed with proteins into chromosomes |\n**Negative supercoiling** (underwinding) makes the strands easier to separate. It can also let special shapes form, such as cross-shaped **cruciforms** at palindromic sequences.",
      "### 3. How human DNA is packed\nThe DNA in one cell is about **2 metres** long. The nucleus is a few micrometres wide.\n>> DNA\n>> (wound round *eight* **histones**, like thread on a spool) **Nucleosomes**\n>> (coiled and folded) Higher levels of structure\n>> **Chromatin** :: DNA with its proteins\n- **Histones:** H1, H2A, H2B, H3 and H4.\n- **Non-histone proteins:** They help to control gene expression.",
      "### 4. Reading the sequence\n@@ Sanger method | **Dideoxynucleotides** stop DNA synthesis at specific bases\n@@ Maxam–Gilbert | An older chemical method\n@@ Pyrosequencing | Another method\n@@ Next-generation | Modern methods that read *millions* of sequences at once"
    ]
  },
  "nucleic-acids-6": {
    "0": [
      "==DNA replication follows **three rules**: semiconservative, bidirectional and semidiscontinuous.==",
      "### 1. Semiconservative\nEach new DNA has *one old* strand and *one new* strand. **Meselson and Stahl** proved it.\n>> Bacteria grow in heavy nitrogen, ¹⁵N :: All DNA is heavy\n>> (moved to normal ¹⁴N, one generation) All DNA is *intermediate* :: Half heavy, half light\n>> (two generations) Half intermediate, half light",
      "### 2. Bidirectional\n- It starts at a specific site, the **origin of replication**.\n- Two **replication forks** move away from each other.\n- Origins are rich in **A–T** pairs, which have only two hydrogen bonds and separate easily.",
      "### 3. Semidiscontinuous\nDNA polymerase adds only to the **3′** end. So it makes DNA only in the **5′ to 3′** direction. But the two strands are antiparallel.\n| | Leading strand | Lagging strand |\n| **Direction** | The way the fork moves | The opposite way |\n| **Made** | In one continuous piece | In short pieces, **Okazaki fragments**, joined later |\n**Length of Okazaki fragments:** 1000–2000 nucleotides in bacteria, and 150–200 in eukaryotes."
    ],
    "1": [
      "==In *E. coli*, replication starts at a single origin, **oriC**, and many proteins work together.==",
      "### 1. What is needed\n- A **template** strand to copy\n- The four **dNTPs** (deoxynucleoside triphosphates)\n- **Magnesium** ions\n- A **primer**. DNA polymerase can only *extend* a chain. It cannot start one.",
      "### 2. Who does what at the fork\n| Protein | Job |\n| **Helicase** | It unwinds the double helix |\n| **DNA gyrase**, a topoisomerase | It cuts and rejoins DNA, to relieve the overwinding ahead of the fork |\n| **Single-strand binding proteins** | They keep the strands apart and protect them |\n| **Primase** | It makes short **RNA primers**: one for the leading strand, and one for *each* Okazaki fragment |\n| **DNA polymerase III** | It makes most of the DNA. It also **proofreads**, with its 3′ to 5′ exonuclease. |\n| **DNA polymerase I** | It removes the RNA primers with its unique 5′ to 3′ exonuclease, and fills the gaps |\n| **DNA ligase** | It seals the nicks in the backbone |",
      "### 3. How it ends\nThe two forks meet at the termination region, on the opposite side of the circular chromosome. A protein called **Tus** binds there and stops the helicase."
    ],
    "2": [
      "==Replication in **eukaryotes** follows the same rules, but it is more complex.==",
      "### 1. What is different\n- The chromosomes are much larger and the forks move more slowly. So each has *many* origins.\n- **Nucleosomes** are taken apart in front of the fork and put together behind it.\n- Okazaki fragments are shorter.",
      "### 2. The polymerases\n| Polymerase | Job |\n| **α** | It has primase activity. It starts replication with a short RNA–DNA primer. |\n| **δ** | The main enzyme. It copies *both* strands, in this course’s description. |\n| **ε** | It helps to fill gaps and repair DNA |\n| **β** | It repairs DNA, but is not very accurate |\n| **γ** | It copies **mitochondrial** DNA |",
      "### 3. Other proteins\n@@ Replication protein A | It binds single strands, like the bacterial single-strand binding protein\n@@ PCNA | A ring-shaped “**sliding clamp**” that holds the polymerase on the DNA\n@@ Replication factor C | It loads the clamp\n@@ RNase H and flap endonuclease 1 | They remove the RNA primers"
    ],
    "3": [
      "==Linear chromosomes would get shorter at every copy. **Telomeres** and **telomerase** solve this.==",
      "### 1. The problem\n>> The last RNA primer sits at the very end of the lagging strand\n>> It is removed\n>> The gap cannot be filled, because polymerase needs a primer\n>> The chromosome is a little shorter each time\n>> In the end, important genes would be lost",
      "### 2. Telomeres\n- They are long stretches of a short repeat, **TTAGGG** in humans, repeated hundreds or thousands of times.\n- Special proteins cap them.\n- They are like the plastic tips of shoelaces. They can be slowly lost without harm.",
      "### 3. Telomerase\nIt carries its own short **RNA template**. It uses this to add new repeats to the end, so that the end can be completed.\n| Cells | Telomerase | Result |\n| **Germ cells and stem cells** | Active | Telomeres are kept |\n| **Most body cells** | Low | They shorten at each division. This is linked to **ageing**. |\n| **Most cancer cells** | *Reactivated* | They can divide for ever |"
    ]
  },
  "nucleic-acids-7": {
    "0": [
      "==DNA is damaged all the time, from *inside* the cell and from *outside*.==",
      "### 1. From inside\n| Cause | Damage |\n| **Reactive oxygen species** | They attack the bases |\n| **DNA polymerase** | It sometimes puts in the wrong base |\n| **Deamination** | A base loses its amino group |\n| **Depurination** | A base is lost from the backbone |\n| **Alkylation** | Bulky groups attach. Guanine can become **O⁶-methylguanine**. |",
      "### 2. From outside\n| Cause | Damage |\n| **Ultraviolet light** from the sun | Neighbouring thymines on the same strand join. **Thymine dimers** distort the helix. |\n| **X-rays and γ-rays** | They break the strands |\n| **Heat and water** | They can break bonds |\n| **Intercalators** | Chemicals that slip between the bases |\n| **Plant toxins and viruses** | They also cause damage |",
      "### 3. Chemicals that cause mutations (**mutagens**)\n| Chemical | Where it is found |\n| **Polycyclic aromatic hydrocarbons**, such as benzopyrene | Tobacco smoke and burnt food |\n| **Nitrosamines** | They form from the nitrites that preserve meat |\n| **Aromatic amines** | |\n| **Aflatoxin** | Moulds on stored grains and nuts. It causes **liver cancer**. |\n| **Alkylating drugs**, such as cyclophosphamide | Cancer treatment |"
    ],
    "1": [
      "==A **mutation** is a *permanent* change in the DNA sequence that is passed on when the cell divides.==",
      "### 1. Where it happens\n:: Somatic | In a body cell. | It affects only that person. | It may lead to cancer.\n:: Germ-line | In an egg or sperm. | It can pass to the next generation.\nMost mutations destroy the function of a gene. They are usually **recessive**, because one working copy is enough.",
      "### 2. How mutations arise\n- **By themselves:** Errors in replication, slipping of the polymerase on repeats, deamination, depurination, and **transposons** (“jumping genes”).\n- **Caused by mutagens.**\n- **While copying past damage** that cannot be repaired (**translesion synthesis**).\n- **Mistakes during repair.**",
      "### 3. A tautomeric shift\nBases can briefly change into a rare form that pairs differently.\n>> Guanine is in its rare form\n>> It pairs with **thymine**, not cytosine\n>> (copied again) T pairs with A\n>> G–C has become **A–T** for good :: A **transition**",
      "### 4. What a mutation can do\n| Type | Effect |\n| **Silent** | The amino acid does not change |\n| **Missense** | The amino acid changes, as in **sickle cell disease** |\n| **Nonsense** | A stop codon is made. The protein is cut short. |\n| **Insertion or deletion** | It can shift the **reading frame**. Every amino acid after it changes. |\nThe first three are **point mutations**, a change in one base.",
      "!! Mutations cause disease. But they are also the raw material of *evolution* and of normal variation between people."
    ],
    "2": [
      "==Cells have several **repair systems**, each for a different kind of damage.==",
      "### 1. The systems\n| System | Repairs | How |\n| **Base excision repair** | One abnormal base, such as uracil | A **DNA glycosylase** removes the base. Other enzymes remove the sugar. Polymerase and ligase fill and seal. |\n| **Nucleotide excision repair** | Large distortions, such as **thymine dimers** | The strand is cut on *both sides*. A short stretch is removed. Polymerase copies the good strand, and ligase seals. |\n| **Photoreactivation** | Thymine dimers | **Photolyase** uses visible light to split the dimer. Placental mammals do *not* have it. |\n| **Recombination** | A gap left when replication skips damage | It uses the matching sequence from the other copy of the DNA |",
      "### 2. When repair fails: **xeroderma pigmentosum**\n>> Inherited defect in **nucleotide excision repair**\n>> Sun damage cannot be repaired\n>> Skin is extremely sensitive to the sun || Skin cancers at a very young age || Eye problems\nThese patients must avoid sunlight completely."
    ]
  },
  "nucleic-acids-8": {
    "0": [
      "==There are several kinds of RNA, each with a different job.==",
      "### 1. The three main kinds\n| | mRNA | tRNA | rRNA |\n| **Job** | It carries the instructions from DNA to the ribosome | It brings **amino acids** to the ribosome | With proteins, it *forms* the ribosome |\n| **Structure** | In eukaryotes, a **cap** of modified guanosine at 5′ and a **poly(A) tail** at 3′ | A **cloverleaf** with several arms | |\n| **Special** | It lasts from minutes to days, so the amount of protein can be controlled | Many unusual bases, such as pseudouridine and dihydrouracil | The *most abundant*. It makes the peptide bonds itself, so it is a **ribozyme**. |\nThe cap and tail protect mRNA and help it to be translated.",
      "### 2. The two important arms of tRNA\n@@ Acceptor arm | It ends in **CCA** and carries the amino acid\n@@ Anticodon arm | Its three bases pair with the codon on mRNA",
      "### 3. Other RNAs\n- **MicroRNAs** switch off particular genes.\n- **Small nuclear RNAs (snRNAs)** take part in splicing.\n- **Ribozymes** are RNAs that catalyse reactions.\nMost RNAs fold back on themselves into **stem–loop** structures, where matching stretches pair up.",
      "### 4. Ribosomes\n| | Bacteria | Eukaryotes |\n| **Whole** | **70S** | **80S** |\n| **Subunits** | 50S and 30S | 60S and 40S |\n“S” shows how fast they sediment in a centrifuge. It is not mass.\n!! The differences let some **antibiotics** block bacterial ribosomes and not ours."
    ],
    "1": [
      "==**Transcription** copies a gene from DNA into RNA. The enzyme is **RNA polymerase**.==",
      "### 1. The basics\n- It reads the **template strand** and builds RNA in the **5′ to 3′** direction.\n- It uses ATP, GTP, UTP and CTP.\n- It does *not* need a primer. DNA polymerase does.\n- Bacteria have only *one* type.",
      "### 2. The bacterial enzyme\n| Part | Job |\n| **β′** | It binds DNA |\n| **β** | It has the active site |\n| **α** (two) | They form a scaffold |\n| **σ (sigma) factor** | It finds the **promoter**, where a gene starts |\nThe **core** enzyme is α₂ββ′ω. It can make RNA, but cannot find the start of a gene. Core + sigma = **holoenzyme**.",
      "### 3. The three stages\n>> **1. Initiation** :: The holoenzyme scans the DNA and binds a promoter (**closed complex**). It unwinds a short stretch (**open complex**). RNA usually starts with a purine. Then sigma leaves.\n>> **2. Elongation** :: The core makes about 20–50 nucleotides a second, with about one error in ten thousand bases. Topoisomerases relieve the supercoiling.\n>> **3. Termination** :: The RNA comes off",
      "### 4. Two ways to end\n:: Rho-independent | The RNA has a G–C-rich part that folds into a **hairpin**, then a run of U’s. | The hairpin makes the polymerase pause. | The weak A–U pairs let the RNA fall off.\n:: Rho-dependent | **Rho** is a helicase powered by ATP. | It moves along the RNA and catches up with the polymerase. | It unwinds the RNA from the DNA."
    ],
    "2": [
      "==In **eukaryotes**, transcription needs three polymerases, helper proteins and RNA **processing**.==",
      "### 1. The three polymerases\n| Polymerase | Makes |\n| **I** (in the nucleolus) | Most ribosomal RNA |\n| **II** | **Messenger RNA** |\n| **III** | Transfer RNA and other small RNAs |",
      "### 2. Finding the promoter\n| | Bacteria | Eukaryotes |\n| **Found by** | Sigma factor | **General transcription factors**, which then recruit the polymerase |\n| **Sequence** | **Pribnow box** (TATAAT), about **10** bases before the start, and another about **35** before | **TATA box**, about **25** bases before the start |\n**TFIID** contains the **TATA-binding protein**, which recognises the TATA box.",
      "### 3. Processing the first RNA (pre-mRNA), in the nucleus\n>> Pre-mRNA\n>> (add) **Cap** :: 7-methylguanosine at 5′ || **Poly(A) tail** :: At 3′\n>> (**spliceosome**, snRNAs and proteins) **Splicing** :: **Introns** are removed and **exons** are joined\n>> Finished mRNA :: A coding region from AUG to a stop codon, with untranslated regions at each end\nThe cap and tail protect the RNA from being degraded. They help it to leave the nucleus and be translated.",
      "### 4. Drugs and toxins\n| | Blocks |\n| **Rifampicin** | *Bacterial* RNA polymerase. A key antibiotic for **tuberculosis**. |\n| **α-Amanitin**, from the death cap mushroom | RNA polymerase **II** |\n| **Actinomycin D** | It slips between DNA bases, so the polymerase cannot move |"
    ]
  },
  "nucleic-acids-9": {
    "0": [
      "==Each amino acid must first be attached to its matching **tRNA**, by an **aminoacyl-tRNA synthetase**.== There is one enzyme for each amino acid.",
      "### 1. Why it must be accurate\n- The enzyme recognises the right amino acid *and* the right tRNAs.\n- It looks mostly at the **acceptor stem** and the **anticodon**.\n!! The ribosome checks only the codon and anticodon. So a wrong amino acid here would go *into the protein*.",
      "### 2. The two steps\n>> Amino acid + ATP\n>> (activated) Aminoacyl-AMP || Pyrophosphate :: It is broken down, which drives the reaction forward\n>> (moved to the tRNA) **Aminoacyl-tRNA** :: A “charged” tRNA\nThe energy in this bond is used later to form the **peptide bond**."
    ],
    "1": [
      "==**Translation** makes protein on the **ribosome**. The ribosomal RNA itself makes the peptide bonds.==",
      "### 1. The three sites\n@@ A site (aminoacyl) | Each new charged tRNA enters\n@@ P site (peptidyl) | It holds the tRNA with the growing chain\n@@ E site (exit) | Empty tRNAs leave",
      "### 2. Initiation\n>> The **initiator tRNA**, with methionine, binds the small subunit\n>> The small subunit binds mRNA :: In **bacteria**, at a special sequence before the start codon. In **eukaryotes**, at the 5′ cap, and then it scans along.\n>> The anticodon pairs with **AUG**\n>> The large subunit joins :: The initiator tRNA is in the P site\n**Initiation factors** help.",
      "### 3. Elongation\n>> A charged tRNA enters the **A site** :: Helped by elongation factors\n>> A **peptide bond** forms, and the chain moves to the tRNA in the A site\n>> The ribosome moves **one codon** (three nucleotides)\n>> The empty tRNA goes to E and leaves || The tRNA with the chain goes to P\n>> The A site is free, and the cycle repeats",
      "### 4. Termination\n>> A stop codon reaches the A site :: **UAA, UGA or UAG**\n>> No tRNA matches. A **release factor** binds.\n>> The protein is released, and the ribosome leaves the mRNA",
      "### 5. Timing\n:: Bacteria | There is no nucleus. | Transcription and translation happen *at the same time*.\n:: Eukaryotes | The mRNA must first be processed and leave the nucleus."
    ],
    "2": [
      "==The **genetic code** turns the base sequence of mRNA into the amino acid sequence of a protein.== Amino acids cannot recognise mRNA. So **tRNA** is the adaptor, with an amino acid at one end and an anticodon at the other.",
      "### 1. The numbers\n@@ Codon | Three bases\n@@ Possible codons | 4 × 4 × 4 = **64**\n@@ Code for amino acids | **61**, for 20 amino acids\n@@ Stop codons | **3**\n@@ Start codon | **AUG**, which also codes for methionine",
      "### 2. Properties of the code\n- **Degenerate:** Most amino acids have more than one codon. They usually differ in the *third* base.\n- **Wobble:** The third base can pair loosely. So one tRNA reads several codons, and fewer than 61 tRNAs are needed.\n- **Non-overlapping and continuous:** It is read three bases at a time from a fixed start. So the **reading frame** matters.\n- **Similar codons, similar amino acids:** So many mutations have little effect.",
      "### 3. Codon and anticodon\nThey are complementary and **antiparallel**. The codon **AUG** pairs with the anticodon **UAC**, on the tRNA for methionine."
    ]
  },
  "nucleic-acids-10": {
    "0": [
      "==Every cell with a nucleus has the same DNA. Cells differ because they **express** different genes.==",
      "### 1. What is a gene?\nA stretch of DNA that codes for a polypeptide or a working RNA, such as rRNA or tRNA. Bacteria have a few thousand. Complex eukaryotes have tens of thousands.",
      "### 2. Kinds of genes\n| Kind | What it means |\n| **Housekeeping (constitutive)** | Always on in almost all cells. Examples are actin, tubulin and the glycolytic enzymes. |\n| **Inducible** | A signal switches it *on* |\n| **Repressible** | A signal switches it *off* |\n!! The same signal can do different things. **Glucocorticoids** increase one enzyme in the liver, but decrease it in fat cells.",
      "### 3. Negative or positive control\n:: Negative | A **repressor** switches the gene off. | If a signal removes the repressor, the gene is on. It is *still* negative control.\n:: Positive | An **activator** switches the gene on.",
      "### 4. Where the control is\n@@ Bacteria | Mainly the *start* of transcription\n@@ Eukaryotes | Spread over many steps"
    ],
    "1": [
      "==In bacteria, genes that work together are grouped in an **operon** and controlled as one.==",
      "### 1. Why it is useful\nOne promoter makes one long mRNA for several proteins (**polycistronic** mRNA). So the proteins are made together, in the right amounts.",
      "### 2. The parts\n>> **Promoter** :: RNA polymerase binds here\n>> **Operator** :: A regulatory protein binds here\n>> **Structural genes** :: They code for the proteins\n>> **Terminator**\nThe gene for the **repressor** usually lies elsewhere, with its own promoter.\n!! Operators are found *only* in bacteria. Promoters are in both bacteria and eukaryotes.",
      "### 3. Small molecules control the repressor\n| | Inducer | Corepressor |\n| **Effect on the repressor** | It lets go of the operator | It binds the operator |\n| **Operon** | **On** | **Off** |"
    ],
    "2": [
      "==The **lac operon** lets *E. coli* use **lactose**, but only when lactose is there. It is **inducible**.==",
      "### 1. Its genes\n| Gene | Protein | Job |\n| **lacZ** | β-Galactosidase | It splits lactose into glucose and galactose |\n| **lacY** | Permease | It carries lactose into the cell |\n| **lacA** | Transacetylase | |\n| **lacI** (separate) | The Lac repressor | It controls the operon |",
      "### 2. With and without lactose\n| | No lactose | Lactose present |\n| **Repressor** | It binds the operator tightly | **Allolactose**, made from lactose, binds it and changes its shape. It falls off. |\n| **RNA polymerase** | Blocked | It transcribes the genes |\n| **Result** | No enzymes, because there is no need | The enzymes take up and break down lactose |\nWhen the lactose is used up, the repressor binds again.",
      "!! Glucose also controls it *positively*. So the operon is used mainly when **glucose is scarce**."
    ],
    "3": [
      "==The **trp operon** makes **tryptophan**. It is **repressible**: normally *on*, and off when tryptophan is plentiful.==",
      "### 1. The repressor\n| | Tryptophan is scarce | Tryptophan is plentiful |\n| **Repressor** | Inactive. It cannot bind the operator. | Tryptophan is the **corepressor**. It binds the repressor, which then binds the operator. |\n| **Genes** | **On** | **Off** |",
      "### 2. Attenuation: a finer control\nAt the start of the mRNA is a **leader** with *two tryptophan codons*. Bacteria translate mRNA while it is still being made, so a ribosome starts on the leader at once.\n| | Plentiful | Scarce |\n| **Ribosome** | It moves quickly through the leader | It **stalls** at the tryptophan codons, waiting for charged tRNA |\n| **RNA folds into** | A **terminator hairpin** | A different shape |\n| **Transcription** | It stops early | It continues into the genes |\nThis gives *graded* control, according to how much tryptophan there is."
    ]
  },
  "nucleic-acids-11": {
    "0": [
      "==**Eukaryotes** control gene expression at many more points than bacteria.==",
      "### 1. The points of control\n>> Packaging of DNA in chromatin\n>> Transcription\n>> Processing of RNA\n>> Transport out of the nucleus\n>> How long mRNA lasts\n>> Translation\n>> Changing and breaking down the protein",
      "### 2. How they differ from bacteria\n- They do *not* use operons.\n- The nuclear membrane separates transcription from translation. So the two cannot happen together.",
      "### 3. How many genes are used?\nMost cells use only about **5–10%** of their genes at any time.\n!! **Hox (homeotic) genes** are master switches for development. They code for regulatory proteins that switch on whole sets of genes, and decide which body parts develop where."
    ],
    "1": [
      "==How tightly DNA is **packed** controls which genes are on.==",
      "### 1. Open or closed\n| | Euchromatin | Heterochromatin |\n| **Packing** | Loose | Tight |\n| **Genes** | *Active* | *Inactive* |\nProteins that start transcription cannot reach tightly packed DNA. So histones generally **repress** genes.\n**The proof:** The enzyme **DNase I** easily digests active genes. Inactive genes covered by histones are protected.",
      "### 2. How the cell changes it\n| Change | Effect |\n| **Acetyl or phosphate** groups on *histones* | Their grip loosens, and genes can be transcribed |\n| **Methyl** groups on *DNA*, mainly on C followed by G (**CG sequences**) | Genes are switched *off* |",
      "### 3. Two examples\n:: Fragile X syndrome | The **FMR-1** gene is abnormally methylated and silenced. | It causes intellectual disability.\n:: X inactivation | In females, one X in each cell becomes heterochromatin and is switched off. | So males and females have equal amounts of X-gene products."
    ],
    "2": [
      "==DNA sequences and the **proteins that bind them** control transcription.==",
      "### 1. Promoter or enhancer?\n| | Promoter | Enhancer |\n| **Where** | Just before the start of the gene | It can be *thousands* of bases away |\n| **Binds** | General transcription factors and RNA polymerase | **Activator** proteins |\n| **Effect** | It decides where, whether and how often transcription starts. The **TATA box** decides *where*. | It increases transcription |",
      "### 2. How an enhancer reaches the gene\n>> An activator binds the enhancer\n>> The DNA **loops** round\n>> (with **co-activators**) It touches the machinery at the promoter\n>> More transcription\nMany different proteins can combine at one gene. So a small number of regulators can control each gene precisely. This is **combinatorial control**.",
      "### 3. Hormones and signals\n:: Steroid hormones | They enter the cell and bind receptors. | The complex binds **hormone response elements** in DNA. | Genes go on or off.\n:: Other signals | They add **phosphate** to transcription factors and change their activity."
    ],
    "3": [
      "==Gene expression is also controlled *after* transcription.==",
      "### 1. One gene, different mRNAs\n- **Alternative splicing** joins different exons.\n- Different sites for the **poly(A) tail** can be used.\n- **Example:** The calcitonin gene makes *calcitonin* in the thyroid, but a different peptide, a neurotransmitter, in nerve cells.\n- Many RNAs never leave the nucleus and are degraded.",
      "### 2. Translation\nEgg cells store mRNAs with *short* poly(A) tails, which are poorly translated. After fertilisation the tails are lengthened, and translation is activated.",
      "### 3. How long mRNA lasts\n- **AU-rich elements** make an mRNA short-lived. Its tail and cap are removed, so its protein is made only briefly.\n- tRNA and rRNA are very stable.",
      "### 4. An example: iron\n| | Iron is scarce | Iron is plentiful |\n| **Iron regulatory proteins** | They bind **iron-responsive elements** in mRNA | They let go |\n| **Ferritin** (stores iron) | Translation is blocked | It is made |\n| **Transferrin receptor** (takes up iron) | Its mRNA is protected, so there is *more* | Its mRNA is degraded |\n| **Result** | The cell stores less and takes up more | The reverse |",
      "### 5. How long the protein lasts\n**Ubiquitin** marks proteins for destruction. The *first amino acid* matters too.\n@@ Arginine or leucine | Only minutes\n@@ Methionine or alanine | Many hours"
    ],
    "4": [
      "==We can **measure** which genes are on, for example to classify tumours.==",
      "### 1. Two methods\n| | DNA microarray | Real-time PCR |\n| **Measures** | *Thousands* of mRNAs at once | *Individual* genes |\n| **Accuracy** | Rough | More sensitive and accurate |\n| **Gives** | A cell’s **expression profile** | How much of one mRNA was present |",
      "### 2. How real-time PCR works\n>> mRNA\n>> (**reverse transcriptase**) **cDNA** :: Complementary DNA. It has *no introns*, because it is made from mature mRNA.\n>> (PCR) Many copies\n>> The product is measured *as it builds up*"
    ]
  },
  "nucleic-acids-12": {
    "0": [
      "==In **cancer**, cells multiply without control. They ignore the signals that limit growth.== A tumour usually starts from *one* cell that has gone through a series of changes. The cells usually become less specialised (**de-differentiated**).",
      "### 1. Benign or malignant?\n| | Benign | Malignant (cancer) |\n| **Spread** | It stays in one place | It invades, and spreads to distant parts (**metastasis**) |\n| **Capsule** | Often | |\n| **Looks like its own tissue?** | Yes | Less so |\n| **Treatment** | Surgery usually cures it | More difficult |\nCancer cells have lost **contact inhibition**. Normal cells stop dividing when they touch their neighbours.",
      "### 2. Names\n| Name | From |\n| **Carcinoma** (the most common) | Epithelium, from ectoderm or endoderm |\n| **Sarcoma** | Connective tissue, such as bone and muscle, from mesoderm |\n| **Leukaemia** | White blood cells in the bone marrow |\n| **Lymphoma** | White blood cells in the lymph nodes |",
      "### 3. How cancer spreads\n>> Cells break away from the tumour\n>> Enzymes digest the **basement membrane**\n>> They enter the blood or lymph\n>> They survive the journey\n>> They settle and grow in a new tissue :: Only a *tiny* fraction succeed",
      "### 4. A tumour needs blood\nIt cannot grow beyond about **2 mm** without its own blood supply. So malignant cells release **VEGF** and **FGF**, which make new vessels grow (**angiogenesis**)."
    ],
    "1": [
      "==Most cancers come from **somatic mutations** that build up over a lifetime.== So cancer is more common in older people.",
      "### 1. Causes\n- **Spontaneous** mutations.\n- **Chemicals**, such as some preservatives and pesticides, and tobacco smoke.\n- **Radiation:** Ultraviolet light and ionising radiation.\n- **Viruses.**",
      "### 2. Viruses that cause cancer\n| Virus | Cancer |\n| **Hepatitis B** | Liver |\n| **Human papillomavirus** | Cervix |\n| **Epstein–Barr** | Burkitt’s lymphoma |\n| **HTLV** | Some leukaemias |",
      "### 3. The three stages\n>> **Initiation** :: A mutation makes the cell able to grow without control\n>> **Promotion** :: Something makes the cell divide, so many daughter cells have the mutation\n>> **Progression** :: More changes. The tumour gets a blood supply, invades and spreads.",
      "### 4. Initiator or promoter?\n| | Initiator | Promoter |\n| **Damages DNA?** | **Yes** | No |\n| **What it does** | It causes mutations | It stimulates division and blocks differentiation |\n| **Causes cancer alone?** | | **No**. It acts only on cells that are already initiated. |"
    ],
    "2": [
      "==Two kinds of genes are central to cancer: **oncogenes** and **tumour suppressor genes**.==",
      "### 1. Compare them\n| | Oncogenes | Tumour suppressor genes |\n| **Normal job** | As **proto-oncogenes**, they promote growth. They code for growth factors, receptors or signalling proteins. | They restrain division, or cause cell death when something is wrong |\n| **In cancer** | *Overactive*, a gain of function | *Lost* |\n| **Copies that must change** | **One** (dominant) | **Both** (recessive) |\n| **Examples** | Myc | APC, Rb and p53 |\n| **Like a car with** | The accelerator stuck down | Failed brakes |",
      "### 2. p53, the “guardian of the genome”\nIt is made by the gene **TP53**. Normally it is low, because ubiquitin tags it and it is destroyed.\n>> DNA is damaged\n>> p53 is **phosphorylated** and is no longer destroyed\n>> It builds up and switches on genes\n>> The cell cycle stops :: Time for repair || If the damage is too great :: **Apoptosis**",
      "!! TP53 mutations are among the *commonest* in human cancer. They are seen especially in advanced tumours, and in cancers from smoking, sunlight, aflatoxin and HPV."
    ],
    "3": [
      "==Cancer cells share the same key features, called the **hallmarks of cancer**.==",
      "### 1. The hallmarks\n- They keep sending themselves signals to grow.\n- They ignore signals to stop.\n- They resist cell death.\n- They can divide for ever, for example by reactivating **telomerase**.\n- They make new blood vessels grow.\n- They invade and metastasise.\n- They reprogram their energy metabolism.\n- They evade the immune system.\n**What makes this possible:** Genetic instability, which makes mutations, and inflammation.",
      "### 2. Two ways a cell can die\n| | Apoptosis | Necrosis |\n| **What** | *Programmed* and orderly, by enzymes called **caspases** | *Uncontrolled*, from injury |\n| **The cell** | It shrinks. Its membrane stays intact. | It swells and bursts |\n| **DNA** | Cut into pieces of regular size | |\n| **Inflammation** | **No**. Phagocytes remove it neatly. | **Yes**. The contents spill out. |\nEvading apoptosis is a key step in cancer.",
      "### 3. Treatment\nIt depends on the type, the place and the **grade** (how aggressive it is).\n- Surgery, chemotherapy, radiotherapy and hormonal therapy\n- Drugs that block angiogenesis, bone marrow transplantation, gene therapy and palliative care\n| Targeted drug | For |\n| **Tamoxifen** | Breast cancer with **oestrogen receptors** |\n| **Trastuzumab** (Herceptin) | Breast cancer with the **HER2** receptor |\n| **Imatinib** (Gleevec) | Leukaemia with the **BCR–ABL** fusion protein |",
      "### 4. CRISPR–Cas9\n>> A **guide RNA** finds the place\n>> The **Cas9** enzyme cuts the DNA there\n>> The gene can be edited\nIt could treat many diseases. But editing the *germ line*, which would be inherited, is highly controversial."
    ]
  },
  "nucleic-acids-13": {
    "0": [
      "==**Recombinant DNA technology** puts a piece of DNA from one organism into another, which copies it.== **Boyer and Cohen** developed it in 1973. It gives large amounts of a gene or its protein.",
      "### 1. Restriction enzymes: molecular scissors\n- Bacteria make them to cut up the DNA of **viruses**.\n- Each one recognises a short sequence, usually a **palindrome**. It reads the same on both strands, 5′ to 3′.\n:: Blunt ends | The enzyme cuts straight across.\n:: Sticky ends | The cut is staggered. | Short single strands hang over. | They pair with any DNA cut by the *same* enzyme.",
      "### 2. Cloning a gene\n>> Cut the **vector** and the DNA with the *same* enzyme\n>> Mix, so the sticky ends pair\n>> Seal with **DNA ligase**\n>> Put it into host cells :: **Transformation**\n>> Select the cells that took it up :: Usually with an **antibiotic**"
    ],
    "1": [
      "==A **vector** carries the DNA into the host cell. Only a *few* cells take it up, so we must find them.==",
      "### 1. Finding the right cells\n>> The vector has an **antibiotic resistance gene** :: A selectable marker\n>> Grow the cells with the antibiotic\n>> Only cells with the vector survive",
      "### 2. Does the vector carry the gene?\n- The insert can be designed to *break* a marker gene in the vector.\n- Or cut the plasmids and run them on a gel. The vector alone gives **one** band. With an insert it gives **two** bands of different sizes.",
      "### 3. Getting DNA into cells\n@@ Gene gun | DNA is fired in on tiny metal particles\n@@ Electroporation | Brief electric pulses open pores in the membrane\nThe gene itself can also be made by **PCR**, without cutting it out.",
      "### 4. How much can a vector carry?\n| Vector | Carries up to | What it is |\n| **Plasmid** | About **10** kb | A small circle of DNA that copies itself in bacteria. It needs an origin, a selectable marker and unique restriction sites. |\n| **Bacteriophage λ** | About **15** kb | A virus of bacteria |\n| **Cosmid** | About **45** kb | Part plasmid, part phage |\n| **Yeast artificial chromosome (YAC)** | A **million** bases | It has a centromere, telomeres and an origin |\n**Shuttle vectors** can replicate in more than one kind of organism, such as bacteria and yeast."
    ],
    "2": [
      "==Bacteria can now make **human proteins** in large amounts.==",
      "### 1. How human insulin is made\n>> Insulin mRNA\n>> (copied) **cDNA** :: No introns, so bacteria can use it\n>> (sticky ends) Into a plasmid\n>> Into *E. coli*\n>> Selected on agar with an antibiotic\n>> The bacteria make **insulin** :: It is purified for patients with diabetes",
      "### 2. Other products\n| Product | Use |\n| **Factors VIII and IX** | Haemophilia A and B |\n| **Tissue plasminogen activator** | Dissolves clots |\n| **Growth hormone** | Also bovine growth hormone |\n| **DNase** | Cystic fibrosis. It breaks down the DNA that makes mucus thick. |\n| **Hepatitis B vaccine** | Prevention |\n| **Growth factors** | Healing diabetic ulcers |\n| **Malaria parasite proteins** | Developing malaria vaccines |",
      "!! Factors VIII and IX once came from *donated blood*, with a risk of HIV and hepatitis viruses. Recombinant factors avoid this.",
      "### 3. Proteins in milk\nIn **transgenic** animals, the gene is linked to a promoter that is active only in the mammary gland. So the protein is made in the milk.",
      "### 4. Safety rules, from the 1970s\n:: Physical containment | Special laboratories.\n:: Biological containment | Weakened hosts that cannot survive outside the laboratory."
    ],
    "3": [
      "==A **DNA library** is a collection of cloned DNA pieces.==",
      "### 1. The two types\n| | Genomic library | cDNA library |\n| **Contains** | The *entire* genome | Copies of the **mRNA** in one cell or tissue |\n| **Shows** | All the DNA. Not every sequence is equally represented, because of the cutting. | Only genes that are *expressed* there |\n| **Introns** | Yes | **No** |\n| **Made by** | Cutting with restriction enzymes, or physically shearing | Reverse transcriptase |",
      "### 2. Making a cDNA library\n>> mRNA\n>> (**oligo(dT)**, a primer of thymines, binds the poly(A) tail) **Reverse transcriptase** makes a DNA copy\n>> (**RNase H** nicks the RNA) Short pieces act as primers\n>> (**DNA polymerase I**) The second DNA strand\n>> (**ligase** seals) Double-stranded cDNA, ready to clone",
      "!! cDNA is best for making human proteins in bacteria, because bacteria *cannot remove introns*."
    ]
  },
  "nucleic-acids-14": {
    "0": [
      "==**PCR** makes *millions* of copies of one stretch of DNA in a few hours.== PCR means polymerase chain reaction.",
      "### 1. What is needed\n- The DNA **template**\n- **Two primers**, about 20–35 nucleotides each, in large excess. Each pairs with one strand, at opposite ends of the target.\n- The four **dNTPs**\n- **Taq polymerase**, from *Thermus aquaticus*, which lives in hot springs. It survives heat, so it need not be replaced in each cycle.\nOnly the DNA *between* the primers is copied. So we must know the sequence at both ends.",
      "### 2. One cycle\n>> **Denaturation** :: About **95 °C**. The strands separate.\n>> **Annealing** :: About **50–60 °C**. The primers pair.\n>> **Extension** :: **72 °C**. Taq polymerase copies each strand.\nEach cycle *doubles* the copies. After n cycles there are **2ⁿ**. So 25–40 cycles give millions to billions.",
      "### 3. Good and bad points\n| Advantages | Limitations |\n| Sensitive and fast | Not for very long sequences |\n| No radioactive materials | The ends must be known |\n| Works with tiny or damaged samples | Easily contaminated. Stray DNA is copied too. |\n| Very useful in diagnosis and forensics | Taq cannot **proofread**, so there are errors |",
      "### 4. Looking at the product\nIn **gel electrophoresis**, DNA moves through a gel in an electric field. *Smaller* pieces move faster. A fluorescent dye makes them visible."
    ],
    "1": [
      "==**DNA tests** can find the mutations behind many inherited diseases.== Examples are Huntington disease, haemophilia, cystic fibrosis, Tay–Sachs disease and sickle cell anaemia.",
      "### 1. Testing or screening?\n:: Testing | For people with symptoms or a family history.\n:: Screening | For whole populations.",
      "### 2. When it is used\n- **Before birth**, on cells from **amniocentesis** or **chorionic villus sampling**.\n- **Newborn** screening.\n- **Carriers:** healthy people with one faulty copy of a recessive gene.",
      "### 3. An example: sickle cell, by RFLP\nRFLP means restriction fragment length polymorphism. The mutation changes a place where an enzyme cuts.\n>> Codon **6** of the β-globin gene changes :: Glutamate becomes **valine**\n>> The site cut by **DdeI** is destroyed\n>> Cut with DdeI :: Normal and sickle DNA give pieces of different sizes\n>> **Southern blotting** with a β-globin probe shows them",
      "### 4. Another way\nAfter PCR, test whether short probes for the normal or mutant sequence bind. This is **allele-specific oligonucleotide hybridisation**.",
      "### 5. Limitations\n- The gene for the disease may be unknown.\n- Many mutations may cause the same disease, as with **BRCA1 and BRCA2** in breast cancer. So a test may miss some.\n- Having a mutation does *not* always mean getting the disease."
    ],
    "2": [
      "==**DNA typing** (fingerprinting) identifies a person from regions that vary greatly between people.==",
      "### 1. What is examined\nThese are short repeated sequences. The *number* of repeats differs from person to person.\n| | Microsatellites (STRs) | Minisatellites (VNTRs) |\n| **Full name** | Short tandem repeats | Variable number tandem repeats |\n| **Repeat** | 2–4 bases | Longer |\nSeveral regions together give a profile that is almost *unique*.",
      "### 2. Paternity testing\n>> Type the mother, the child and the possible father\n>> The child has two **alleles** at each region :: One from each parent\n>> Take away the allele from the mother\n>> The other *must* come from the father\n@@ He does not share them | He cannot be the father\n@@ He shares them at five or more regions | It is very likely that he is the father",
      "### 3. Other uses\n- Identifying criminals and victims\n- Population studies\n- The pedigrees of animals, and wildlife crime\n- Harmful microbes in food\n- Genetically modified organisms"
    ],
    "3": [
      "==**Gene therapy** puts a *working copy* of a gene into a patient’s cells.==",
      "### 1. The two kinds\n| | Somatic | Germ-line |\n| **Cells** | Body cells | Eggs or sperm |\n| **Inherited?** | No | Yes |\n| **Used in humans?** | **Yes** | **No**, for ethical reasons |",
      "### 2. The common approach\n>> Take cells from the patient\n>> Add normal copies of the gene\n>> Return the cells to the patient\n- **Bone marrow** cells might be used for thalassaemia or sickle cell disease.\n- **Skin fibroblasts** might make proteins that circulate in the blood.\n!! **The first success:** ADA-deficient SCID. A **retrovirus**, changed so that it could not cause disease, carried the ADA gene into the patient’s T cells.",
      "### 3. The difficulties\n- It is hard to get the gene into enough cells.\n- It must go to the right place and be expressed at the right level.\n- Retroviral vectors insert only into *dividing* cells.\n- Vectors carry only a limited amount of DNA.\n- They may provoke an immune response.\n- A gene in the wrong place can disrupt others, which has occasionally caused **cancer**."
    ]
  }
};
