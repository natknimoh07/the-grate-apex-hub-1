# Gross anatomy visual identification pilot

## Scope and source review

Pilot topics: Cardiovascular System, Respiratory System, and Gastrointestinal System. The course practical objectives were read directly from the local PDFs in `C:\Users\User\OneDrive\Desktop\gross labs`; no desktop app or PC controls were used. The PDFs most relevant to this pilot are Sessions 1A–4, 5A, 7A, 10A, 12A and 14A. Sessions 1B and 2B are the Organology/table-conference objectives, which support identification across the systems.

The University of Michigan BlueLink resources provide labeled and unlabeled image sets for the heart, lungs, and upper abdominal organs. These are useful as a reference for image-based practice. This pilot uses the already-attributed Wikimedia Commons dissection photographs in the project, rather than copying BlueLink images into the app.

## What a learner is expected to identify

| Practical source | Identify and explain | Existing lesson route |
| --- | --- | --- |
| Session 1A and Virtual Gross 1 | Mediastinal boundaries, divisions and contents; pericardium, attachments and sinuses | Cardiovascular lessons 1–2 |
| Session 2A and Virtual Gross 2 | Heart borders and surfaces; chambers and internal landmarks; valves; great vessels; coronary arteries, branches and venous drainage | Cardiovascular lessons 3–5 and 7 |
| Session 5A | Aorta and arch branches, carotid arteries, subclavian parts and branches, upper-limb arteries and pulse points | Cardiovascular lesson 7 plus the Head and Neck and Upper Limb topics |
| Session 7A | Thoracic and abdominal aorta; coeliac, superior mesenteric and inferior mesenteric branches and territories; marginal artery | Cardiovascular lesson 7 and Gastrointestinal lesson 9 |
| Session 10A | Thoracic cage and joints; intercostal spaces, muscles, neurovascular bundle and thoracic wall relations | Respiratory lessons 4–5 |
| Session 12A | Nasal cavity, pharynx, laryngeal framework and interior, trachea and primary/lobar bronchi | Respiratory lessons 1–3 |
| Session 14A | Pleura and recesses; lung surfaces, borders, lobes, fissures, roots and hilum; bronchopulmonary segments and medial relations | Respiratory lessons 6–7 |
| Sessions 1B–2B | Classify tubular and compact organs; identify coats, tissues and distinguishing features; explain how structure relates to function | Organology topic, followed by the system-specific Gastrointestinal lessons |

The practical PDFs also contain arterial and venous objectives for the pelvis, perineum, lower limb, head and neck, and upper limb. Those objectives are in the supplied lab set, but are outside this three-system pilot; the table identifies where the current course teaches their relevant regional material.

## Image and recall work added in this pilot

Existing real dissection photographs are now used as interactive identification stations, attached beside the relevant reading and added to the topic's generated image questions, Spotter pool and label practice:

- **Cardiovascular:** heart in the pericardium, right coronary artery and branches, great arteries, mitral valve, and aortic valve cusps.
- **Respiratory:** right and left lung lobes, fissures, and segmental regions.
- **Gastrointestinal:** stomach and greater omentum relations, pancreas and duodenum in situ, portal-triad region, and the pancreas with its ducts.

The figures keep their source credits. Where the specimen has printed labels, the label areas are covered in the test/label modes so the picture can be used for retrieval practice. The visible reading picture remains a study atlas view.

The 11 newly added dissection stations generate **86 image-based identification questions** across the three courses. Three already-counted OpenStax diagrams are now also label-and-recall stations: heart valves, the lung tree, and the digestive-organ overview. Together they add **38 marked structures/questions**. The target courses now have 20 interactive figures and 181 marked structures in total (17 photo figures plus the 3 OpenStax diagrams); these are practice counts, not 181 additional images.

The three gross courses now also show **18 distinct OpenStax atlas diagrams in 22 lesson placements** beside the matching reading sections. They cover heart position and wall, valves and coronary vessels, artery structure, the pharynx and larynx, lungs and pleura, abdominal regions, stomach, intestine, gallbladder and pancreas. OpenStax figures already used in the microanatomy or physiology lessons are reused by reference; no duplicate image files were created. These are labeled explanatory diagrams, not gross specimen photographs.

## Coverage still to close before calling this mastery-ready

This is a first image-identification pass, not yet a claim that every practical objective has a dedicated spotter station. The remaining audit should check each practical objective against a specific lesson, a labeled atlas view, and at least one unlabeled identification/retrieval task. In particular, the next image pass should add specimen identification for mediastinal contents and pericardial sinuses, heart chamber landmarks and cardiac veins, lung roots/hila and pleural recesses, and the nasal/pharyngeal/laryngeal and thoracic-wall structures. The Organology tasks should also be checked against each specimen in its virtual folders.

The 1,001-image Commons atlas below does **not** close these gaps by itself: it adds reference pictures, and its coverage of the narrow practical objectives is thin or missing (see "Objective coverage"). Blind identification practice comes from the interactive figures: the 20 above, plus the 28 practical identification figures added on 2026-12-06 (see the last section), measured against the practicals' own identify-lists.

## Image references

- University of Michigan BlueLink resources: <https://sites.google.com/a/umich.edu/bluelink/resources/bluelink>
- Labeled and unlabeled heart images: <https://sites.google.com/a/umich.edu/bluelink/resources/bluelink/heart> and <https://sites.google.com/a/umich.edu/bluelink/resources/bluelink/unlabeled-heart-images>
- Labeled and unlabeled lung images: <https://sites.google.com/a/umich.edu/bluelink/resources/bluelink/labeled-lungs-and-ventilation-pathways-images> and <https://sites.google.com/a/umich.edu/bluelink/resources/bluelink/unlabeled-lungs-and-ventilation-pathway-images>
- Labeled and unlabeled abdominal images: <https://sites.google.com/a/umich.edu/bluelink/resources/bluelink/labeled-abdominal-wall-peritoneum-and-intestines-images>, <https://sites.google.com/a/umich.edu/bluelink/resources/bluelink/labeled-stomach-liver-and-spleen-images>, and <https://sites.google.com/a/umich.edu/bluelink/resources/bluelink/labeled-duodenum-pancreas-and-abdominal-aorta-images>

## 1,000-image target and rights audit

The target is 1,000 distinct, useful images across these three courses, not 1,000 copies, crops, or generated variants. The supplied gross lecture decks contain 465 byte-distinct embedded media files, but their image rights and textbook origins are not cleared for app reuse, so they are not counted toward the target. The current project has 42 image files in the three system-specific `public/figures/` folders; these are existing lesson figures, not new assets.

BlueLink image files are not included in the candidate pool. BlueLink permits educational, non-commercial use with credit and author notification, and its page prohibits generative-AI use without specific permission from the authors. The assistant has not contacted the authors or ingested their image files.

### The Commons atlas (rebuilt 2026-12-05)

**Result: 1,001 distinct images** — 367 cardiovascular, 293 respiratory, 341 gastrointestinal — in `src/data/figures/gross-atlas-manifest.ts`. The final audit (`scripts/gross-atlas/audit-remote-manifest.mjs`) found 1,001 different Commons SHA-1s (no byte-identical copies), 0 records missing a creator, licence, licence link or source page, and no file that the app already showed elsewhere (17 files already in `data/cadaver-photos.ts` / `data/figures/cadaver.ts` were left out, so the 12 existing dissection photos above are not counted twice). Licences: public domain 456, CC BY-SA 3.0 153, CC BY 4.0 132, CC BY-SA 4.0 115, CC BY 3.0 49, CC BY-SA 2.1 JP 24, CC0 22, CC BY 2.5 20, CC BY 2.0 15, CC BY-SA 2.0 10, CC BY-SA 2.5 5. No non-commercial or no-derivatives licence is accepted.

**How it was built** (rerun in this order; all intermediate files are in the git-ignored `scratch/`):

1. `discover-commons.mjs` lists Commons categories and keeps per-file licence and author metadata. Seven inventories were merged with `merge-inventories.mjs` into **3,083 distinct file titles**: the base scan, the extra GI scan, the objective-specific scan, and four targeted batches. Batch 3 (aortic arch, pericardial cavity, coronary sinus, main bronchi, pleural cavity, coeliac/celiac trunk, mesenteric vasculature) finished but found only the "Thoracic aorta" and "Abdominal aorta" files: the other names do not exist on Commons, and "Aortic arch" is empty. Batch 4 used the real category names found instead (e.g. Human aorta, Pulmonary artery, Electrical conduction system of the heart, Bronchi, Vocal folds, Human duodenum, Bile ducts, Portal vein, Human peritoneum, Thoracic duct) and added 806 files.
2. `prepare-manifest.mjs` maps each file to a course objective (concept ID and lesson) and leaves out files that would not help a learner identify gross human anatomy. It writes a reason and examples for every rejection:

   | Left out | Files |
   | --- | --- |
   | Labels in another language (translated diagrams, non-English titles or descriptions) | 533 + 211 language-variant copies |
   | Ultrasound, echo schematics, endoscopy, ECG, manometry | 243 |
   | Pathology, surgery and clinical procedures | 226 |
   | Licence not accepted or image under 300 px | 188 |
   | Documents, videos and 3D files (PDF, WebM, STL…) | 142 |
   | Not anatomy (gene tables, graphs, phonetics, art, encyclopedia plates) | 128 |
   | Microscopy and histology | 100 |
   | Animals (incl. animal organs sold as food) | 91 |
   | Not in these three systems | 72 |
   | Pre-1600 and traditional-medicine drawings | 58 |
   | Embryology | 26 |
   | Near-duplicates (crops, relabelled copies, other formats of one plate) | 24 |
   | Already in the app as a dissection photo | 17 |
   | Vessel plates of regions these courses do not teach (head, pelvis, lower limb, genital organs, bone) | 15 |
   | No author recorded on a licence that needs one | 8 |

   `audit-objectives.mjs` confirmed every concept ID used exists in the topic's `sources.ts`.
3. `prepare-remote-manifest.mjs` asks Commons for each file's SHA-1 and its 960 px thumbnail address, drops byte-identical files, and spreads the selection across objectives (thin objectives first). The run used every one of the 1,001 candidates (`node scripts/gross-atlas/prepare-remote-manifest.mjs scratch/gross-atlas-prepared.json src/data/figures/gross-atlas-manifest.ts scratch/gross-atlas-remote-audit.json 1001`).
4. `audit-remote-manifest.mjs` checks the result (`scratch/gross-atlas-final-audit.json`).

The filter is keyword-based. Not every one of the 1,001 pictures was looked at: a random sample was, and the rules were tightened until samples came back clean, but a few stray files (an old engraving, a diagram labelled in another language, a physiology drawing) are probably still in. Learners can flag them with "Report a problem with this question"; the fix is a rule in `prepare-manifest.mjs`, then steps 2–4.

**Internet.** 27 pictures are stored in `public/images/gross-atlas/` (6.8 MB). The other 974 load from Wikimedia's servers (`upload.wikimedia.org`), so they need a connection, and the app's offline mode does not save them (the service worker only handles this site's own files). In a check of 30 random addresses, 29 loaded; the other was refused for too many requests in a row, which is a risk if Wikimedia slows a heavy user. 40 earlier downloads that the atlas no longer uses were moved to `scratch/gross-atlas-unused-local/`.

**In lessons.** Each reading section whose title shares a word with an image's objective shows one atlas picture beside the text: 71 of the 98 reading sections in the three topics (cardiovascular 22/30, respiratory 23/30, gastrointestinal 26/38). The caption is the picture's English description (or its title, or the objective), followed by the course objective; the credit line links to the Commons page and the licence. The 92 real dissection photos are blurred until tapped, like the existing cadaver photos.

**In quizzes: "Atlas reference" questions, not spotters.** Every image has one question (1,001 in total), labelled "Atlas reference". The question asks which part of the course a picture mainly shows. Many of these pictures carry their own printed labels, so they are study aids, not blind identification. They are not in the Spotter pool, which still uses only the marked-part diagrams, dissection photos and past-paper pictures. All four options are course objectives, so the answer cannot be spotted by its wording. The wrong options come from a different part of the same course, because a heart picture also shows the pericardium and an abdominal picture shows several organs. For whole-region overview pictures, the wrong options come from the other two systems. The answer is the longest option in 4% of these questions, and never far longer than every wrong one.

**Objective coverage (be careful with the 1,001).** About a third of the images are general overviews rather than one objective: 154 "systemic vessels" plates, 79 digestive-organ overviews, 16 respiratory-tract overviews, and 109 general heart views. Of the 97 course concepts in these three topics, **62 have at least one image and 35 have none**:

- Cardiovascular (19 of 31 covered). None: course overview, superior mediastinum, fibrous and serous pericardium, pericardial sinuses, pericardial supply, heart size and position, cardiac skeleton, left coronary artery, clinical notes, vessel wall, capillaries, veins. Only 1–2 images: cardiac veins, conduction system, surface marking, posterior mediastinum, mediastinal divisions, pulmonary trunk, right atrium, right ventricle, thoracic aorta.
- Respiratory (17 of 29 covered). None: larynx position, laryngeal membranes, laryngeal aditus, trachea in the neck and thorax, tracheal supply, thoracic apertures, intercostal spaces and joints, diaphragm openings, diaphragm development, pleural reflections, pleural clinical notes. Only 1–3 images: diaphragm supply, lung features, lung supply, main bronchi, pleural layers, pleural recesses, Waldeyer's ring.
- Gastrointestinal (26 of 37 covered). None: abdominal regions, surface points, rectus sheath, wall vessels, wall nerves, incisions, umbilical defects, lumbar plexus and autonomics, hiatal hernia, duodenal clinical notes, portocaval anastomoses. Only 1–4 images: anal canal, innervation, GI lymphatics, gut arteries overview, inguinal and femoral hernia, lymphatic ducts, portal system, posterior wall vessels, SMA/IMA branches, spermatic cord, wall layers and fascia.

These thin objectives are thin on Commons itself once animal, pathology, ultrasound and foreign-language files are removed. Closing them needs specimen photos or drawings made for the course, or permission for BlueLink or the lab-PDF images. More Commons scanning will not do it.

### Local gross-lab image inventory

The user-provided gross-lab PDFs contain **426 byte-distinct JPEG streams** across the reviewed PDFs. This is a candidate count only: the PDFs include other systems, repeats and images whose original author or reuse terms are not recorded. A sample inspection confirmed that the set includes both useful anatomical models and unrelated material. None of these 426 images is counted in the rights-cleared total or copied into the app yet. The audit script and manifest remain in ignored `scratch/gross-pdf-images/` for review; they link every extracted candidate back to its source PDF and object number.

Before this Commons atlas import, the three topics already used **18 OpenStax CC BY 4.0 diagrams** and **12 Wikimedia Commons CC BY-SA 3.0 dissection photographs**. These existing images remain separate from the new Commons atlas count: `prepare-manifest.mjs` leaves out any Commons file the app already uses.

## Practical identification figures (2026-12-06)

The owner's aim: the lessons should "train your eyes" as well as teach, like an atlas, so a learner can identify every structure the practicals ask for. The Commons atlas above gives reference pictures; this section adds **pinned identification figures** and measures them against the practicals themselves.

### What the practicals ask learners to identify

`scripts/gross-atlas/practical-checklist.mjs` lists the **304 structures** that practical sessions 1A (mediastinum and pericardium), 2A (heart), 7A (aorta, gut arteries and portal circulation, trunk only), 10A (thoracic wall), 12A (nose, pharynx, larynx, trachea) and 14A (pleura and lungs) tell learners to identify. The names are copied from the session PDFs in the gross labs folder, with common other names (e.g. "moderator band|septomarginal trabecula"). `node --import ./tests/register.mjs scripts/gross-atlas/audit-practical-coverage.mjs <report.json>` counts a structure as covered when a pin in a figure of any of the three topics carries one of its names. Commons atlas pictures have no pins, so they do not count.

| Session | Before | After |
| --- | --- | --- |
| 1A Mediastinum and pericardium | 20 / 35 | 26 / 35 |
| 2A The heart | 31 / 58 | 40 / 58 |
| 7A Aorta, gut arteries, portal circulation | 32 / 54 | 37 / 54 |
| 10A Thoracic wall | 13 / 45 | 28 / 45 |
| 12A Nose, pharynx, larynx, trachea | 29 / 76 | 48 / 76 |
| 14A Pleura and lungs | 27 / 36 | 27 / 36 |
| **All** | **152 / 304 (50%)** | **206 / 304 (68%)** |

### What was added

**28 figures with 349 pins**, in `src/data/figures/gross-practical.ts` (generated):

- **14 labelled model photos** (142 pins) from `GROSS MODELS.pdf` in the gross labs folder: larynx (sagittal, front, with thyroid gland), pulmonary lobule, superior mediastinum and great veins (torso models), heart and great vessels, heart from the front with its coronary vessels, opened heart, abdominal aorta branches, coeliac trunk with pancreas and portal tributaries, pancreas and duodenum, stomach, liver. Pictures in `public/figures/gross-models/`.
- **14 labelled lecture-slide diagrams** (207 pins) cropped from the topics' own decks. The respiratory deck (`anat-respiratory-gross`) gave 8: the pharynx from behind (slide 88), surface landmarks of the thorax (124), scalenes and pectoralis minor (168), the larynx from behind and cut open (92), the larynx in coronal section (93), the inside of the anterior thoracic wall (162), laryngeal cartilages, ligaments and joints (69) and the thoracic inlet (171). The cardiovascular deck (`anat-cvs-gross-1`) gave 6: mediastinal divisions (20), a thoracic cross-section (17), the right atrium (114), the right ventricle (119), the valves and fibrous skeleton from above (143) and the coronary arteries (170). Pictures in each topic's `public/figures/<topic>/`.

Each figure sits beside the matching reading section. It opens as Explore, Test yourself (labels covered), and Label it. Every pin is also a "What is the marked part?" question in the lesson's quizzes and a **Spotter** station (anatomy Spotter now has 1,205 stations). Labels are the ones printed on the picture, read with Windows OCR and checked by eye (spelling tidied, e.g. "Chordae tendineae"). Pins sit where each label's leader line starts, or on the structure when the label is printed on it. A second copy of a label, or a label that would give away another answer, is covered too.

### How they are built (no Python needed)

1. `scripts/gross-atlas/figures/render.ps1 -Deck <deck> -OutDir <dir>` exports every slide with PowerPoint (in the background) and records where its pictures sit. `ocr.ps1` reads every label with its box using the OCR built into Windows.
2. `prep-slides.mjs` crops chosen slides to the picture and its labels. `draft.mjs` groups the OCR lines into labels, places draft pins and draws numbered check images.
3. The check images are looked at, and the choices are written as pixel specs in `scripts/gross-atlas/figures/specs.json` (which OCR lines make each label, the corrected label, where the leader starts, extra cover for labels the OCR clipped).
4. `node scripts/gross-atlas/figures/build.mjs` writes the pictures (≤ 1,200 px JPEG), redraws the check images from the final specs, and generates the figure module. The topics take their placements through `grossPracticalPictures(TOPIC_ID)`.

### Left out on purpose

- **Steeplechase photos and Virtual Gross specimens** (gross labs folder): there is no answer key, so every pinned structure would have to be identified from a phone photo. Several also show the department's own donor bodies, and whether those photos may be published in an app is the department's decision. They are not used until the owner confirms.
- **BlueLink** (University of Michigan): "All rights reserved"; reuse is for educational, non-commercial purposes with credit and notification to the authors, and "may not be used for generative Artificial Intelligence without specific permission from the authors". Not used until the authors give permission (contacts on BlueLink's About page).
- **Textbooks in the Telegram folder** (Netter's Atlas, Saladin) and the GetLockedIn / DOMiNANCE material: copyrighted books, and files from outside the lecturers.

The Gross Models photos and some lecture-slide diagrams are themselves copied from websites and textbooks (some slides credit Netter). Their original creators are not recorded, so they carry the folder or slide as their source, not a licence. They are used at the owner's request, as the earlier lecture pictures are.

### Still without a pin (98 structures)

Run the audit for the current list. On 2026-12-06 the main gaps were:

- the nasal lateral wall (meatuses, sphenoethmoidal recess, ethmoidal bulla, hiatus semilunaris, paranasal sinuses);
- the intrinsic laryngeal muscles, the conus elasticus and the quadrangular membrane;
- rib features and costovertebral joints;
- the smaller coronary branches and cardiac veins;
- the lesser coeliac branches (short gastric, gastro-omental, cystic, right gastric);
- the paired aortic branches;
- the right lung's medial grooves;
- the mediastinal nerves and the oblique sinus.

The next figures should come from the lecture slides that label these (rank them with the same OCR pass).
