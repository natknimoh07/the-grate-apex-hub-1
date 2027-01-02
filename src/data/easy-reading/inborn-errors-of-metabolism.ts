// The easy-reading text of this topic (Settings → Easy reading, data/easy-reading/index.ts): lesson id → section index → paragraphs.
// The notes everyone else reads are in data/teaching/. Line syntax: data/lesson-marks.ts. Written with scripts/reading/apply.mjs.
import type { Teaching } from '@/data/teaching/types';

export const teaching: Teaching = {
  "inborn-errors-of-metabolism-1": {
    "0": [
      "==An **inborn error of metabolism** is an inherited disease caused by a faulty enzyme or other protein, which disrupts a chemical pathway in the body.==",
      "### 1. Where the idea came from\nThe English physician **Archibald Garrod** studied **alkaptonuria** in the early 1900s.\n>> The urine turns black on standing\n>> The condition runs in families\n>> Garrod’s idea :: The patients lack a *single enzyme*\n>> A substance that should be broken down is excreted instead\n- This was the first link between an inherited trait and an enzyme.\n- It came before the later principle that each gene codes for one enzyme, or more exactly **one polypeptide**.",
      "### 2. A simple pathway with a block\n>> A\n>> B :: It **piles up** behind the block\n>> (**enzyme missing**) C :: The product is **lacking**\nB may also be pushed down a side route that is normally little used. This makes an abnormal substance, **D**, which may be toxic.\n!! Many features of inborn errors, and their treatments, follow from this simple picture."
    ],
    "1": [
      "==An inborn error is present from conception, but its effects do not always appear at birth.== The timing depends on the pathway, on what the person eats and on what they are exposed to.",
      "### 1. Early, late or triggered\n| When | Example | What happens |\n| **Early in life** | Phenylketonuria (**PKU**) | The baby cannot break down phenylalanine. After milk feeding starts, it builds up and damages the developing brain within months. |\n| **Much later** | **Gout** | Uric acid slowly builds up over many years. Crystals form in the joints, usually in middle age. |\n| **Only with a trigger** | **G6PD** deficiency (glucose-6-phosphate dehydrogenase) | The person is usually well. A trigger makes the red cells break down suddenly. |",
      "### 2. Triggers in G6PD deficiency\n- **Foods**, such as fava beans\n- **Drugs**, such as some antimalarials and sulphonamide antibiotics\n- **Infections**"
    ],
    "2": [
      "==When an enzyme is blocked, four things can follow, and they explain the disease.==",
      "### 1. The four consequences\n>> **The enzyme is blocked**\n>> (so) 1. Substrate builds up :: With substances further upstream. High levels may be toxic. || 2. Less product :: The body is deficient in it. || 3. Side pathways open :: They are normally minor. They make abnormal metabolites. || 4. Other reactions are disturbed :: For example, other enzymes are inhibited.",
      "### 2. Why each one matters\n- **Abnormal metabolites** may be harmful. They may also appear in the urine, which helps diagnosis.\n- **Disturbing other, unrelated reactions** is how a defect in one pathway can cause wide-ranging problems."
    ],
    "3": [
      "==Two more things can go wrong: a *remote* product may be missing, and feedback control may fail.==",
      "### 1. A remote product is missing\nThis is a substance made several steps *beyond* the block. Its own enzymes are normal, but they receive no substrate.\n>> **21-hydroxylase** deficiency :: Congenital adrenal hyperplasia\n>> The block is midway along the pathway\n>> No **cortisol**, which is made several steps later",
      "### 2. Feedback control fails\nMany pathways are controlled by their final product. It switches off earlier steps, or the hormones that drive them. If the product is missing, the switch fails and the stimulus rises.\n| Disease | What is missing | What rises | Result |\n| **Hypothyroidism** | Thyroid hormone | **TSH**, because the brake on the pituitary is removed | |\n| **Congenital adrenal hyperplasia** | Cortisol | **ACTH** | The adrenal glands are over-stimulated and enlarge. Precursors are pushed into other pathways. |"
    ]
  },
  "inborn-errors-of-metabolism-2": {
    "0": [
      "==Inborn errors are chemical diseases, so they are found mainly by **chemical tests**.==",
      "### 1. What the tests look for\n- The substances that **accumulate**\n- The **abnormal products**\n- The **faulty enzyme** itself",
      "### 2. Two ways to separate a mixture\n:: Chromatography | Substances move through a medium at *different rates*.\n:: Electrophoresis | Substances are separated in an *electric field*.",
      "### 3. Which samples?\n| First | More specialised |\n| **Urine** and **blood**, because accumulated substances often spill into them | White blood cells, red cells, or **biopsies** of skin, liver or other tissues |\nThe specialised samples are used to measure the enzyme directly in the tissue where it works."
    ],
    "1": [
      "==Some inborn errors can be diagnosed **before birth**.== This lets parents prepare, or make decisions about the pregnancy.",
      "### 1. Two ways to take a sample\n| | Amniotic fluid | Chorionic villus sampling |\n| **What is taken** | The fluid surrounding the fetus. It contains cells shed from the fetus. | A small sample of the **placenta** |\n| **Why it works** | The cells are grown in the laboratory (**cultured fibroblasts**) and tested for the enzyme or the genetic defect | The placenta has the same genes as the fetus |\n| **When** | Later | Earlier, in the **first trimester** |"
    ],
    "2": [
      "==**Newborn screening** means testing *all* babies for certain diseases, even though they appear healthy.==",
      "### 1. When is screening worthwhile?\n| The disease should be | The test should be |\n| **Not yet obvious** at the time of testing. Otherwise screening adds nothing. | **Simple**, cheap and reliable |\n| **Common enough** to justify testing every baby | Able to be done on large numbers, with few false results |\n| **Treatable**, or clearly better with early treatment. There is little point in finding it early if nothing can be done. | **Quick**, so treatment starts before permanent damage occurs |",
      "### 2. The classic example\n>> **PKU**\n>> A simple blood test in the first days of life\n>> A special diet started early\n>> Brain damage is prevented"
    ],
    "3": [
      "==In the United Kingdom, a small blood sample is taken from each baby’s **heel** between the **fifth and eighth day** after birth.==",
      "### 1. Why wait until then?\nThe baby has been feeding, so substances that build up from food can be detected. The blood is dried on a card and tested for several conditions.",
      "### 2. What is tested\n| Condition | Why early care helps |\n| **Congenital hypothyroidism** | It causes poor growth and learning disability unless thyroid hormone is given |\n| **Phenylketonuria** | Treated by diet |\n| **Sickle cell disease and thalassaemia** | Early care prevents infections and crises |\n| **Galactosaemia** | Galactose is removed from the diet |\n| **Congenital adrenal hyperplasia** | Replacement hormones are given |\n| **Glucose-6-phosphatase deficiency** | The lecture also lists this one |",
      "!! They all meet the screening criteria. They are serious, they may not be obvious at birth, and early treatment greatly improves the outcome."
    ]
  },
  "inborn-errors-of-metabolism-3": {
    "0": [
      "==Each inborn error is rare, so the key to diagnosing them is to **think of them**.==",
      "### 1. When to suspect one\nSuspect it when a baby or child is ill in a strange way, with no other obvious explanation. Suspect it even more if:\n- The illness began after **feeding** started.\n- **Relatives** were affected in the same way.",
      "### 2. Clues from the child\n| Look at | What you may find |\n| **Feeding and growth** | Persistent vomiting, and failure to grow and gain weight |\n| **Abdomen and skin** | Enlarged liver and spleen, and prolonged jaundice |\n| **Nervous system** | Delayed development, fits or stiffness. These are common, because the developing brain is sensitive to toxic metabolites. |\n| **Smell and stains** | An unusual smell from the urine or sweat, or staining of the nappies. These can point to a specific disorder. |",
      "### 3. Clues from the laboratory\n@@ Hypoglycaemia | Low blood glucose\n@@ Metabolic acidosis | Too much acid in the blood\n@@ Kidney stones | Can also come from a block in a particular pathway"
    ],
    "1": [
      "==Some inborn errors develop slowly and appear only later in childhood, or even in adulthood.== They are less dramatic, but they show long-term damage.",
      "### 1. The later signs\n| Sign | Cause |\n| **Learning difficulties** or intellectual disability | Gradual damage to the brain |\n| **Neuropathy** | Damage to the nerves |\n| **Short stature** | Long-term effects on growth |\n!! These later signs should also make doctors think of an inborn error."
    ],
    "2": [
      "==Doctors start with **routine tests**, which are widely available and quickly point to the pathway affected.==",
      "### 1. What each routine test shows\n| Test | What it tells you |\n| **Full blood count** | It checks the blood cells |\n| **Electrolytes, bicarbonate and blood gases** | An acid–base disturbance, which is common in disorders of organic acids |\n| **Kidney and liver function** | Whether these organs are damaged |\n| **Plasma ammonia** | It builds up in **urea cycle** disorders, and is very toxic to the brain |\n| **Blood glucose and urine ketones** | Disorders of carbohydrate and fat metabolism |\n| **Lipid profile** | Disorders of lipids |\n| **Uric acid** | Disorders of purines |\n| **Thyroid function** | Disorders of thyroid hormone |\n| **Porphyrins** | Disorders of haem synthesis |",
      "!! The *pattern* of abnormal results guides the choice of more specialised tests."
    ],
    "3": [
      "==**Specialised tests** then find the exact defect.==",
      "### 1. The specialised tests\n| Test | What it finds |\n| **Amino acids** in plasma and urine, by chromatography | Disorders of amino acid metabolism, such as PKU |\n| **Orotic acid** in urine | It rises in some urea cycle disorders |\n| **Organic acids** in urine | Disorders of organic acid metabolism |\n| **Plasma carnitine** | Disorders of fatty acid oxidation |\n| **Mass spectrometry** | It measures many metabolites at once in a small sample of urine or plasma |",
      "### 2. How the diagnosis is confirmed\n- Measure the activity of the suspected **enzyme** directly.\n- Find the mutation by **DNA analysis** of white cells or cultured skin cells.\n- Look at the affected **tissue** under the microscope."
    ],
    "4": [
      "==Many inborn errors cannot be cured, but they can often be managed well.== Each treatment answers one consequence of the block.",
      "### 1. The three strategies\n| Problem | What to do | Examples |\n| The substrate builds up | **Eat less of it** | In PKU, a diet low in **phenylalanine**, with just enough for growth. In galactosaemia, no **galactose**, and so no milk sugar. |\n| The product is lacking | **Supply it** | In congenital adrenal hyperplasia from a 21-hydroxylase (CYP21A) defect, give **cortisol** |\n| A substance has accumulated | **Remove it** | Drugs or dialysis remove **ammonia** in urea cycle disorders |",
      "!! Cortisol does *two* things here. It replaces the missing hormone, and it restores the feedback that suppresses ACTH."
    ]
  },
  "inborn-errors-of-metabolism-4": {
    "0": [
      "==The largest group of inborn errors involves **enzymes**, and they can affect every area of metabolism.== Inborn errors are classified by the kind of protein that is defective and the area of metabolism affected.",
      "### 1. Which enzyme, which disease?\n| Area | Enzyme that is deficient | Disease |\n| **Amino acids** | Phenylalanine hydroxylase | Phenylketonuria |\n| **Carbohydrates** | Galactose-1-phosphate uridyl transferase | Galactosaemia |\n| **Organic acids** | Methylmalonyl-CoA mutase | Methylmalonic aciduria |\n| **Complex lipids** | Hexosaminidase A | Tay-Sachs disease |\n| **Purines** | Adenosine deaminase | Severe combined immunodeficiency |\n| **Haem synthesis** | Porphobilinogen deaminase | Acute intermittent porphyria |",
      "The next sections look at several of these in detail."
    ],
    "1": [
      "==In **phenylketonuria (PKU)**, the liver enzyme **phenylalanine hydroxylase** is deficient.== The mutation is in its gene on **chromosome 12**.",
      "### 1. The normal pathway\nPhenylalanine is an *essential* amino acid. The body uses it to build proteins and converts the extra into tyrosine.\n>> Phenylalanine\n>> (**phenylalanine hydroxylase**) Tyrosine\n>> Melanin :: The pigment of skin, hair and eyes",
      "### 2. What the block does\n| What changes | What you see |\n| **Phenylalanine** builds up in the blood | It is toxic to the developing brain: severe learning disability, seizures and poor growth |\n| A minor side pathway makes **phenylketones**, such as phenylpyruvate | They appear in the urine and give the disease its name |\n| **Phenylacetate** is made | A **mousy smell** of the urine and sweat |\n| **Tyrosine** is partly lacking, so there is less melanin | Fair hair, light eyes and pale skin |",
      "### 3. Treatment\nNewborn screening and an early diet low in phenylalanine largely prevent these problems.",
      "### 4. How it is inherited\nPKU is **autosomal recessive**. It affects about one in **ten thousand** babies. A child must inherit a faulty gene from *each* parent. When both parents are carriers, each child has:\n| Chance | Result |\n| **1 in 4** | Affected |\n| **1 in 2** | A carrier, like the parents |\n| **1 in 4** | Two normal genes |"
    ],
    "2": [
      "==In classical **galactosaemia**, the enzyme **GALT** is defective, so a baby cannot use the galactose from milk.==",
      "### 1. The normal pathway\n>> Lactose, the sugar in milk\n>> (**lactase** in the gut) Glucose || Galactose\n>> (**galactokinase** adds a phosphate to galactose) Galactose-1-phosphate\n>> (**GALT** swaps it with UDP-glucose) Glucose-1-phosphate :: It enters glucose metabolism || UDP-galactose\nGALT is galactose-1-phosphate uridyl transferase.",
      "### 2. What the block does\n:: Galactose-1-phosphate | It accumulates in the tissues. | It is toxic.\n:: Galactitol | Galactose is diverted into it. | It collects in the lens of the eye. | It causes **cataracts**.",
      "### 3. The baby\n>> Normal at birth\n>> Starts to drink milk\n>> Jaundice and liver damage || Lethargy and poor feeding || Damaged kidney tubules",
      "@@ Treatment | Remove galactose from the diet. Replace milk with a **lactose-free formula**.\n@@ Inheritance | **Autosomal recessive**"
    ],
    "3": [
      "==In **methylmalonic aciduria**, methylmalonyl-CoA cannot become succinyl-CoA.== It is also called methylmalonic acidaemia.",
      "### 1. The normal pathway\n>> Four amino acids :: Isoleucine, valine, methionine and threonine || Odd-chain fatty acids || Products of gut bacteria\n>> **Propionyl-CoA**\n>> **Methylmalonyl-CoA**\n>> (**methylmalonyl-CoA mutase**, which needs vitamin B₁₂) **Succinyl-CoA**\n>> Citric acid cycle :: Energy",
      "### 2. What goes wrong\nEither the **mutase** is defective, or **B₁₂** (cobalamin) cannot be processed into its active form.\n| What builds up | What it does |\n| **Methylmalonic acid** | It floods the blood and urine and causes severe **metabolic acidosis** |\n| **Propionyl-CoA**, behind the block | It disturbs the **urea cycle**, so ammonia rises. It also disturbs the **citric acid cycle**. |",
      "### 3. The baby\nBabies become ill soon after birth.\n- Rapid breathing, as the body tries to blow off acid\n- Lethargy and weakness\n- Severe ketoacidosis",
      "@@ Treatment | Some forms respond to large doses of **vitamin B₁₂**\n@@ Inheritance | **Autosomal recessive**"
    ],
    "4": [
      "==In **Tay-Sachs disease**, lysosomes lack **hexosaminidase A**, so a lipid called **GM2** fills the nerve cells.==",
      "### 1. How it happens\nLysosomes are the cell’s recycling centres. Their enzymes digest worn-out molecules. GM2 is a ganglioside, a complex lipid found especially in the membranes of nerve cells.\n>> Mutation in the **HEXA** gene\n>> No hexosaminidase A :: All the other lysosomal enzymes work\n>> GM2 cannot be digested\n>> It builds up in the lysosomes of nerve cells\n>> The cells swell with layered deposits and gradually die\n!! It is a **lysosomal storage disease**.",
      "### 2. The baby\n>> Normal for a few months\n>> Loses skills already learnt\n>> Muscles weak and floppy\n>> (later) Muscles stiff || Seizures || Mental abilities get worse",
      "### 3. Key facts\n@@ In the eye | A **cherry-red spot** at the back. The nerve cells around it look pale, because they are swollen with lipid.\n@@ Cure | None\n@@ Inheritance | **Autosomal recessive**"
    ],
    "5": [
      "==Lack of **adenosine deaminase (ADA)** poisons the lymphocytes and causes **severe combined immunodeficiency (SCID)**.==",
      "### 1. What ADA does\nIt is an enzyme of purine breakdown.\n| It changes | Into |\n| Adenosine | Inosine |\n| Deoxyadenosine | Deoxyinosine |\nThe products are then broken down further.",
      "### 2. What happens without it\n>> Deoxyadenosine builds up\n>> (converted into) **dATP**\n>> (inhibits the enzyme that makes) The building blocks for DNA\n>> Lymphocytes cannot divide\n>> T and B cells are absent or do not work\n>> The immune system fails completely",
      "### 3. The child\n- Severe, repeated infections with bacteria, viruses, and fungi such as yeasts.\n- Even normally harmless infections are severe.\n- Even **live vaccines** can be dangerous.\n- The famous “bubble boy” lived in a sterile plastic bubble to protect him from infection.",
      "### 4. Inheritance and treatment\n@@ Inheritance | Autosomal recessive. Other forms of SCID are X-linked.\n@@ Treatment | Bone marrow transplantation, enzyme replacement or, more and more, gene therapy"
    ]
  },
  "inborn-errors-of-metabolism-5": {
    "0": [
      "==Some inborn errors affect **transport proteins**, so substances are left in the wrong place.==",
      "### 1. Where transport can fail\n| Level | Protein and what it carries | Disease |\n| **Between organs** | Haemoglobin, oxygen | Thalassaemia and other haemoglobin disorders |\n| **Across organelle membranes** | The lysosomal transporter, cystine | Cystinosis |\n| **Within cells** | A protein that moves copper | Menkes syndrome |\n| **Across epithelial membranes** | A chloride transporter in the lungs, sweat glands and pancreas | Cystic fibrosis |"
    ],
    "1": [
      "==In the **thalassaemias**, too little of one type of globin chain is made.== Adult haemoglobin (**HbA**) has two α chains and two β chains, and the body must make the two types in equal amounts.",
      "### 1. How it causes anaemia\n>> Too little of one chain\n>> The unpaired chains clump inside the red cells\n>> Red cells are damaged and destroyed early\n>> Anaemia || Jaundice || Extra uric acid || Bilirubin gallstones",
      "### 2. α or β?\n| | β-thalassaemia | α-thalassaemia |\n| **Gene problem** | The β genes are present. They make messenger RNA poorly, or the RNA is quickly destroyed. | The α genes are usually *deleted* |\n| **What is lacking** | β chains | α chains |\n| **What is in excess** | α chains | β chains, or γ chains before birth |\n| **Forms** | Mild **trait** (one faulty gene), **intermediate**, and severe **major**, which needs regular blood transfusions | It depends on how many genes are lost |",
      "### 3. α-thalassaemia: count the lost genes\nWe have **four** α genes, two on each copy of **chromosome 16**.\n| Genes lost | Result |\n| **1 or 2** | A mild carrier state |\n| **3** | **HbH disease**. The extra β chains form tetramers (HbH) that work poorly. |\n| **4** | Fatal before birth (**hydrops fetalis**). The fetus makes only **Hb Barts**, which are γ-chain tetramers. They hold oxygen too tightly to release it. |",
      "!! Thalassaemias are **autosomal recessive**."
    ],
    "2": [
      "==**Cystic fibrosis** is caused by mutations in the gene for **CFTR**, a **chloride channel** of epithelial cells.== CFTR is the cystic fibrosis transmembrane conductance regulator. It is in the airways, sweat glands, pancreas and other organs.",
      "### 1. In the airways\n| | Normal | Cystic fibrosis |\n| **Chloride** | CFTR lets it out onto the surface | It cannot get out |\n| **Water** | It follows by osmosis | Sodium is still absorbed through **ENaC** and takes water with it |\n| **Mucus** | Thin and watery | Thick and sticky |\n| **Cilia** | They sweep it away | They cannot clear it |\n>> Bacteria are trapped\n>> Persistent cough and repeated lung infections\n>> The lungs are gradually destroyed",
      "### 2. In the other organs\n:: Pancreas | Thick secretions block the ducts. | Digestive enzymes cannot reach the gut. | Food is poorly absorbed and the child grows poorly.\n:: Sweat glands | CFTR normally *reabsorbs* chloride from sweat. | When it fails, the sweat is very **salty**. | This is the basis of the **sweat test**. | Parents may notice that the child tastes salty.",
      "### 3. Inheritance\nIt is **autosomal recessive**. It is one of the commonest serious inherited diseases in people of European descent."
    ],
    "3": [
      "==In **cystinosis**, the amino acid **cystine** is trapped inside the lysosomes and forms crystals.==",
      "### 1. Normal and faulty\nLysosomes break down proteins into amino acids, which must be carried out to be reused. **Cystinosin** carries out cystine. It is encoded by the **CTNS** gene and uses the gradient of hydrogen ions across the lysosomal membrane.\n>> Cystinosin is faulty\n>> Cystine is trapped in the lysosomes\n>> It is poorly soluble, so it forms **crystals**\n>> Cells in many organs are damaged",
      "### 2. What the patient has\n| Organ | What happens |\n| **Kidney** (hit first) | The tubules fail to reabsorb. Glucose, amino acids, phosphate and other substances are lost in the urine. This is **Fanconi syndrome**, and the child fails to thrive. |\n| **Cornea** | Crystals make the eyes very sensitive to light (**photophobia**) |",
      "### 3. Key facts\n@@ Inheritance | **Autosomal recessive**\n@@ Treatment | A drug that helps to remove cystine from the lysosomes"
    ],
    "4": [
      "==In **Menkes syndrome**, the copper pump **ATP7A** is defective, so the body becomes short of copper.==",
      "### 1. What ATP7A normally does\nSeveral enzymes need copper, but free copper is toxic. Cells handle it with special transport proteins. ATP7A is a pump that uses ATP.\n- It moves copper into the **Golgi apparatus**, where it is loaded into copper-containing enzymes.\n- When copper is plentiful, it moves to the cell membrane and pumps copper *out*.",
      "### 2. What happens without it\n>> Copper is absorbed from the diet into the intestinal cells\n>> (it cannot be passed on into) The blood\n>> The rest of the body is copper-deficient\n>> Copper-dependent enzymes fail",
      "### 3. What the child has\n| Enzyme job that fails | Feature |\n| Cross-links in **hair** | Brittle, sparse, kinky hair (“kinky hair disease”) |\n| **Brain** and **connective tissue** | Floppy muscles, seizures and severe learning disability |\n!! It is **X-linked recessive**, so it affects boys almost exclusively."
    ]
  },
  "inborn-errors-of-metabolism-6": {
    "0": [
      "==Some inborn errors affect proteins that give **structure** to tissues and cells.==",
      "### 1. From outside the cell to inside\n| Level | Protein | Disease |\n| **Outside cells** | Type I collagen, the main protein of bone, skin and tendons | Osteogenesis imperfecta |\n| **Cell membrane** | Spectrin, which supports the red cell membrane | Hereditary spherocytosis. The red cells become spherical and fragile. |\n| **Cytoskeleton** | Dystrophin, which links the muscle’s internal skeleton to its membrane | Duchenne and Becker muscular dystrophy |\n| **Organelles** | A protein needed to build peroxisomes | Zellweger syndrome |"
    ],
    "1": [
      "==In **osteogenesis imperfecta**, faulty **type I collagen** makes the bones brittle.== It is sometimes called “brittle bone disease”.",
      "### 1. How it happens\nCollagen is the body’s main structural protein, and type I gives bone its strength. Three chains are wound tightly into a triple helix. Every third amino acid must be **glycine**, the smallest, because only glycine fits in the crowded centre.\n>> Mutation in a type I collagen gene :: Such as **COL1A1**\n>> A glycine is replaced by a larger amino acid\n>> It does not fit\n>> The triple helix cannot fold properly\n>> Weak collagen and brittle bones",
      "### 2. Why one faulty gene is enough\nEach molecule has three chains. Even *one* faulty chain spoils the whole molecule. ==So the disease is **autosomal dominant**.==",
      "### 3. What the patient has\n@@ Bones | They break easily, often after minor injuries, and become deformed\n@@ Eyes | The whites (**sclerae**) may look **blue**. They are thin, so the dark tissue beneath shows through."
    ],
    "2": [
      "==In **Zellweger syndrome**, the cells have no working **peroxisomes**.==",
      "### 1. What peroxisomes do\nThey are small organelles.\n- They break down **very-long-chain fatty acids**, which are too long for the mitochondria.\n- They make certain **lipids** needed for the brain and nerves.",
      "### 2. How they are made\n>> Bud from the endoplasmic reticulum\n>> Import enzymes from the cytoplasm\n>> Grow and divide",
      "### 3. What goes wrong\n>> A protein needed to build peroxisomes, or to import their enzymes, is defective\n>> No working peroxisomes\n>> Very-long-chain fatty acids accumulate || Essential lipids are not made",
      "### 4. The baby\n- A characteristic facial appearance.\n- Severe problems in the brain, liver and kidney. It is also called **cerebro-hepato-renal syndrome**.\n- Profound weakness. Most die in the first year of life.\n- It is **autosomal recessive**."
    ],
    "3": [
      "==Some proteins work *outside* cells to keep the body’s internal environment stable.== This is called **extracellular homeostasis**.",
      "### 1. Three jobs in the blood\n| Job | What is deficient | Result |\n| **Immune protection** | Complement proteins, such as **C3** | Repeated bacterial infections |\n| **Haemostasis** (clotting) | **Factor VIII** | Haemophilia A |\n| **Protease inhibition** | **α1-antitrypsin** | Emphysema at an early age, especially in smokers |",
      "### 2. How α1-antitrypsin deficiency harms the lungs\nα1-antitrypsin normally blocks enzymes released by white blood cells.\n>> α1-antitrypsin is lacking\n>> White cell enzymes are unchecked\n>> They digest the elastic tissue of the lungs\n>> **Emphysema**"
    ],
    "4": [
      "==In **haemophilia A**, **factor VIII** is missing or faulty, so clots are weak.==",
      "### 1. Normal clotting\n>> A vessel is injured and constricts\n>> Platelets gather to form a plug\n>> The clotting cascade is activated :: **Factor VIII** greatly speeds up the activation of factor X\n>> **Fibrin** reinforces the plug into a strong clot",
      "### 2. In haemophilia A\n>> Factor VIII is missing or faulty\n>> The cascade is slowed\n>> Fibrin forms too slowly, and too little\n>> A weak, incomplete clot\n>> Bleeding goes on for a long time",
      "### 3. What the patient has\n- Spontaneous bleeding, especially into **joints and muscles**, deep in the tissues.\n- Easy bruising.\n- Sometimes blood in the urine.",
      "@@ Inheritance | **X-linked recessive**, so it mainly affects males\n@@ Treatment | Replace factor VIII"
    ],
    "5": [
      "==The last groups affect proteins that control **cell growth** and **signals between cells**.==",
      "### 1. Growth and differentiation\n:: Tumour suppressor lost | The **Rb protein** is normally a brake on cell division. | When it is lost, cells divide uncontrollably. | It causes **retinoblastoma** (a tumour of the eye) and **osteosarcoma**.\n:: Oncogene gained | The **bcr-abl** fusion gene forms when chromosome pieces are swapped. | It makes an overactive protein that drives cell division. | It causes **chronic myelogenous leukaemia**.",
      "### 2. Receptors\n| Receptor | Disease |\n| **Rhodopsin** | Retinitis pigmentosa |\n| **Red and green opsins**, on the X chromosome | Colour blindness |\n| **LDL receptor** | Familial hypercholesterolaemia and early heart disease. Cells cannot take up cholesterol from the blood. |",
      "### 3. Hormones and their receptors\n| Problem | Disease |\n| No **growth hormone** | Dwarfism |\n| **Insulin** and its signalling | Contribute to diabetes |\n| Defective **vitamin D receptor** | Rickets that does *not* respond to vitamin D |\n| Defective **androgen receptor** | Testicular feminisation. A genetically male person develops a female appearance, because the body cannot respond to testosterone. |\n!! Faulty hormone receptors cause **resistance**. The hormone is there, but the body does not respond."
    ]
  }
};
