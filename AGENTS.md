# GRATEAPEX — Codex Project Instructions

## Project overview

GRATEAPEX is a medical-student learning app being built as a beginner-friendly study ecosystem.

The current project is an early prototype. The initial intended subjects are:

* Anatomy
* Biochemistry
* Physiology

Lecture material lives in `content/<SUBJECT>/` and is the source of truth.

**HB1 sources (owner, 2026-10-31):** the Human Biology folder (`C:\Users\User\OneDrive\Desktop\HUMAN BIOLOGY\HB1`, first and second semester: lectures, past-question PDFs, quizzes, tutorials, textbooks) is part of the content and the source for every HB1 question bank in `public/curriculum/*.json` (algebra, statistics, medical genetics, computer appreciation, biological chemistry, basic medical chemistry, cell structure, anatomy 1, biochemistry 1, physiology 1, behavioural science, entomology). When a question is reported or looks damaged, check it against these files first. `node scripts/audit-missing-symbols.mjs` finds questions that lost symbols (the test in `tests/question-report-fixes.test.mjs` keeps it at 0). Do not invent or permanently add course content that has not been provided.

**HB1 lessons written in the app** (owner, 2026-11-02: lectures in the HB folder that had no lesson): `src/data/hb1-lessons/<course>-<name>.ts`, listed in `HB1_LOCAL_LESSONS` (`index.ts`). The original HB1 lessons stay in the database (`lessons`, `lessonContent`); `legacy-study.ts` merges these into the course list (by `order`, which may be fractional to sit between database lessons) and serves their text, so nothing in the live database changes. Each has a quiz from the same lecture (`source` names the file); `node --import ./tests/register.mjs scripts/hb1-review/lesson-sets.mjs` copies the quizzes into `public/curriculum/<course>.json` (set `ls-<quizId>`), then rebuild the battle bank. `pastTopics` adds the course's past questions on the topic (`tp`) to lesson practice (`ptopics` on the meta). `tests/hb1-lessons.test.mjs`. Done: Basic Medical Chemistry — the whole course, rewritten in teaching order with one functional group per lesson (owner, 2026-11-03): Hydrocarbons & Alkanes, Alkenes, Alkynes, Aromatic Compounds, Alkyl Halides, Alcohols, Aldehydes, Ketones, Carboxylic Acids, Carboxylic Acid Derivatives, Amines, Stereochemistry (`order` 1–12). The five database lessons are replaced by app lessons with the same ids (bmc-01 Amines, bmc-02 Alkyl Halides, bmc-03 Carboxylic Acids, bmc-04 Aromatic Compounds, bmc-05 Alkenes), so progress is kept; `bmc-aldehydes-ketones` is now the Aldehydes lesson. Their practice keeps the original quizzes through `bankTopics` (`<set>:<label>` limits a label to one set) and `pastSets`; `scripts/hb1-review/lesson-sets.mjs` writes every lesson's practice ids to `src/data/hb1-lessons/practice-ids.ts` and drops `ls-` sets no lesson uses. Behavioural Science — the whole course: behavioural-01 to behavioural-04 rewritten with their database ids (Overview and Research Methods, Theoretical Paradigms (its deck is not in the folder, so it is rebuilt from the original lesson), Biological Foundations, Motivation), plus Learning, Memory and Intelligence, Personality, Stress and Emotions; Physiology — the whole course rewritten from the lectures (owner, 2026-11-03: "make them top notch just like the HB2 lessons … with images"): physiology-01 to physiology-08 keep their database ids (Body Fluids & Transport, Homeostasis & Signalling, Excitable Tissues, Skeletal, Cardiac and Smooth Muscle, Communication Between Cells, Blood) plus The Autonomic Nervous System; each practises its course Quiz N (`pastSets`) and its past-question topic. Lessons 7 and 8 were first written from the original database lessons and Quiz 7/8, then checked against the decks (2026-11-04). Biochemistry 1 — the whole course rewritten from the lectures (2026-11-04): biochemistry-01 to biochemistry-10 keep their database ids (Introduction and Design of Metabolism, Enzymes, Glycolysis, Gluconeogenesis, Fructose and Galactose, Krebs Cycle, Pentose Phosphate Pathway, Glycogen, Electron Transport Chain, Lipid Oxidation); where two decks cover one lecture they are merged, and slide errors are kept with a red "Check this slide" box. Anatomy 1 — the whole course rewritten from the lectures (2026-11-04): anatomy-01 to anatomy-10 keep their database ids (Introduction, The Skeleton (Lectures 2 and 3 merged), Joints, Epithelium and Glands, Connective Tissue (with cartilage, bone, ossification and blood), Muscle Tissue, Nervous Tissue, Female and Male Reproductive Systems, Early Embryology); each practises its Quiz N (s6–s15). The embryology deck is not in the HB1 folder, so anatomy-10 is rebuilt from the original lesson and Quiz 10. Pictures in HB1 lessons are `illus` blocks made with `ostx()` in `src/data/hb1-lessons/pictures.ts` (OpenStax A&P 1e, CC BY 4.0, or `ostxBio()` for OpenStax Biology 1e in `public/images/openstax-bio/`, also CC BY 4.0; each with a "What to notice" note), numbered by `numberFigures()`; lecture-slide pictures are not used (they are mostly copied from copyrighted textbooks); **Basic Medical Chemistry pictures** (owner, 2026-11-05: "you can't just learn organic chemistry by reading only"): 45 drawings of our own — shapes and bond angles, σ/π bond formation, curly-arrow mechanisms (Markovnikov, SN1/SN2/E2, EAS, nucleophilic and acyl addition), isomers, naming, H-bonding, drug absorption, chirality — written as SVG by `node scripts/bmc-figures/build.mjs` (drawing kit `kit.mjs`, one file per group of lessons) into `public/images/bmc/` and `src/data/hb1-lessons/bmc-figures.ts` (sizes, generated); `src/data/hb1-lessons/bmc-pictures.ts` places each (section + block index, caption, “What to notice”), applied to `HB1_LOCAL_LESSONS` by `withBmcPictures`, so the lesson files are unchanged. Rebuild after changing a drawing; `tests/bmc-pictures.test.mjs` checks placements, files, sizes and numbering. A picture with no `url` shows its credit as plain text; Entomology — the whole course (2026-11-04): entomology-01 to entomology-10 rewritten with their database ids (Introduction to Insects, Mosquitoes, Anopheline and Culicine Mosquitoes, Lice and Bed Bugs, Sandflies and Scabies, Tsetse Flies and Biting Midges, Ticks, Cockroaches, Collecting and Preserving Arthropods, Flies and Myiasis; each practises its Topic Quiz, s7–s13, where one exists), plus Vector Control (IVM), Fleas and Tungiasis, Blackflies and River Blindness, Venoms, Allergies and Injuries. The sandfly/scabies, tsetse and collecting decks are not in the folder, so those parts are rebuilt from the original lessons and topic quizzes. Cell Structure — the whole course (2026-11-04): cellstruct-01 to cellstruct-05 rewritten with their database ids from the single 410-page deck (Microscopy Fundamentals and Optics, Light Microscopy Techniques and Electron Microscopy, Cell Fundamentals, Cytoplasmic Organelles, Plasma Membrane and Cell Fractionation), each practising its Quiz N; pictures from OpenStax Microbiology (CC BY 4.0) via `ostxMicro()` in `public/images/openstax-micro/`. Biological Chemistry — the whole course (2026-11-04): biolchem-01 to biolchem-10 rewritten with their database ids from Lectures 1–10 (Lecture 4 is the file DOC-20260202-WA0027.pdf), each practising its Quiz N. Medical Genetics — medgen-01 to medgen-08 rewritten with their database ids (2026-11-04): the folder has no lecture decks (files 1–8 are question banks), so each is rebuilt from the original lesson (written around the past questions) and checked against the course text, Pandey's Cytology, Genetics and Molecular Genetics (cytology-genetics-and-molecular-genetics_compress.pdf); each practises its past-question topic. Two more lessons came from lecture files found in the owner's Telegram downloads (2026-11-05): History and Foundations of Genetics (`medgen-history`, order 0.5; Lecture 1A timeline and the two Owusu-Daaku decks) and Probability, Chi-square, Pedigrees and Mitochondrial Inheritance (`medgen-probability`, order 4.5; the Lecture 4 supplement). **Biochem practicals** (owner, 2026-11-05): seven Biochemistry 1 practical lessons (`biochemistry-prac-*`, order 101–107: Laboratory Skills and Pipetting, Units and Concentration, Blood Collection and Tubes, Salivary Amylase, Carbohydrate Tests, Blood Glucose, Urinalysis) from the Department of Molecular Medicine practical decks, shown under their own heading on the course path: `section` on an `Hb1Lesson` becomes the meta's `section`, and `hb-course.tsx` draws a section banner where it changes (lesson count only when the lessons have no topic groups). The two big 2026 decks (Basic Concept and Design of Metabolism, Enzymes Lecture, over 220 MB each) were read in parts and their new material added to biochemistry-01 and biochemistry-02. The 2026 Telegram decks were also checked against the lessons (2026-11-05): Joints of the body 2026 (limb joints section in anatomy-03), Osteology 2026 (appendicular disorders, hyoid), Basic Tissues 2026 (tissue preparation, epithelial disorders, metaplasia), connective tissue 2021 (cardiac regeneration), Introductory Anatomy 2025 (sections marked “2025 deck” in anatomy-01), Beta Oxidation, ETC and PPP 2026, and the physiology and behavioural decks (already covered). Medical Genetics files 9–11 are question collections, not lectures (their topics are past-question sets), so they have no lesson. Statistics — stats-01 to stats-06 rewritten with their database ids from the course decks (2026-11-04). Algebra — algebra-01 to algebra-11 rewritten with their database ids, plus five added lessons: Numbers, Absolute Value and Inequalities (`algebra-numbers`, order 1.5), Applications of Differentiation (10.5), Differentiation in Business and Economics (10.7), Applications of Integration (11.4) and Differential Equations (11.7); damaged bank options fixed in `scripts/hb1-review/fixes.mjs`. Computer Appreciation — compapp-01 to compapp-10 rewritten with their database ids from the ten chapters of `CSM 177 slides.pdf` (Excel: workbooks, formulas, functions, formatting, printing, files, charts; PowerPoint: fundamentals, media and objects, views, printing, animations and transitions). Communication Skills — commskills-01 to commskills-06 rewritten with their database ids (Word Classes, Ambiguity from `ambiguity ppt.ppt`, Punctuation, Concord, The Sentence, Errors in Sentences; the other decks are not in the folder, so those are rebuilt from the original lessons and checked against the course grammars), plus Writing Skills (`commskills-writing`, order 6.5: paragraphs, summaries, preposition usage, spelling, voice and conditionals, comprehension) for the past-question areas no topic lesson covered; answer-sheet doubts are shown in red boxes. Every HB1 lesson keeps every slide fact (owner, 2026-11-04: “do not leave any detail in the slides … but don’t write it word for word”), in our own words, with textbook explanations; slide errors stay with a red “Check this slide” box. `pastSets` (meta `psets`) adds whole bank sets, e.g. an earlier topic review, to a lesson's practice. **HB1 anatomy micrograph atlas** (owner, 2026-11-13: “introduce images based on the slides … teach the images, the organs, the type of epithelium or connective tissue with reasons … also the male and female micrographs”; the owner asked for the slide pictures here, so this replaces the earlier no-slide-pictures rule for these lessons): 16 lessons with one page per picture from the HB1 decks (Basic Tissues 2026, Connective tissue 2021, Muscles 26, Nervous tissue 26, Male and Female reproductive micro) and the table-conference practical micrographs (sessions 1–4; the GetLockedIn × DOMiNANCE material is left out): Reading Micrographs (`anatomy-03a`, 3.5: H&E colours, finding the surface, low vs high power, nucleus-shape cheat cards, a red-blood-cell ruler), Epithelium Atlas I–II and Glands (4.1–4.3), Connective Tissue and Cartilage & Bone (5.1–5.2), Muscle (6.1), Nervous Tissue (7.1), Organs Atlas I–II (7.5–7.6, practical organ slides), Female Atlas I–III (8.1–8.3), Male Atlas I–II (9.1–9.2) and Look-alike Micrographs (`anatomy-09c`, 9.5: confusable pairs side by side with the one deciding feature). Files `src/data/hb1-lessons/anatomy-atlas-*.ts` and `anatomy-reading-micrographs.ts`; pictures in `public/figures/hb1-micro/` (≤960 px JPEG). Each page: the picture on the right (`illus` with `side: 1`; low/high-power pairs as a second picture), three “Look for” clues as its note, and the organ, tissue, reason and di Fiore atlas chapter behind a `reveal` block (“Guess first, then tap to reveal”, drawn by `RevealBlock` in `legacy-blocks.tsx`; the abbreviation and fraction walkers enter it). Uncertain identifications carry a red “Check this” box — owner reports fix them. Every identified micrograph is a Spotter station: `src/data/hb1-micro-spotter.ts` (`micro:<picture>` questions, registered with `registerExtraQuestions`, added to `spotterPool` for anatomy).

The first real topic is Biochemistry → Fatty Acid Biosynthesis. The earlier Glycolysis test content has been removed.

## Developer experience

The project owner is a beginner with no formal coding experience.

When making changes:

* Prefer simple, maintainable solutions.
* Avoid unnecessary architectural complexity.
* Explain important changes in beginner-friendly language.
* Do not make large unrelated changes while fixing a specific problem.
* Preserve working functionality.
* Before changing an existing system, inspect how it currently works.
* Prefer the smallest reliable change that solves the problem.

## Current technology

The project uses:

* Expo
* React Native
* Expo Router
* TypeScript
* AsyncStorage
* VS Code
* Expo Go for Android testing
* Web testing through Expo

Project path:

`C:\Users\User\GRATEAPEX`

The app uses `src/app` as the Expo Router root.

## Important project structure

Current routes include:

* `src/app/index.tsx`
* `src/app/explore.tsx`
* `src/app/profile.tsx`
* `src/app/progress.tsx`
* `src/app/learn/index.tsx`
* `src/app/learn/anatomy.tsx`
* `src/app/learn/biochemistry.tsx`
* `src/app/learn/physiology.tsx`
* `src/app/learn/topic.tsx` (any topic: `/learn/topic?topic=<topic id>`)
* `src/app/learn/course.tsx` (kept for old links: redirects a topic id to the topic page)
* `src/app/learn/fatty-acid-biosynthesis.tsx` (kept for old links: redirects to the topic page)
* `src/app/learn/lesson.tsx` (`/learn/lesson?lesson=<lesson id>[&layer=learn|read]`)
* `src/app/learn/quiz.tsx` (lesson quiz, topic quiz, practice wrong answers, mastery check)
* `src/app/learn/results.tsx` (`/learn/results?attempt=<attempt id>`)
* `src/app/learn/review.tsx` (spaced-repetition review sessions)
* `src/app/learn/label.tsx` ("Label a diagram": a lecture diagram from a studied lesson, in "Label it" mode)
* `src/app/learn/anatomy-drills.tsx` (Anatomy drills: `/learn/anatomy-drills[?topic=<topic id>]`)
* `src/app/learn/apex.tsx` (Apex Challenge: `/learn/apex?course=<course id>`; 10 seconds per question, set in `src/data/learning/apex.ts`)
* `src/app/login.tsx` (sign in, create account, Continue with Google, forgot / reset password)
* `src/app/onboarding.tsx` (first-run interactive introduction: `/onboarding[?replay=1]`)
* `src/app/settings.tsx`, `src/app/social/index.tsx`, `src/app/social/friends.tsx`, `src/app/explore/discovery.tsx`

Build every learn-flow link with `src/lib/routes.ts` (it never produces `undefined` in a URL).

## Authentication and onboarding

Everything uses Firebase Auth (`src/lib/firebase.ts`, `src/lib/firebase-auth.ts`, `src/hooks/use-auth.tsx`). Do not add a second auth system.

* **Create account:** Firebase Auth `createUserWithEmailAndPassword`, with the learner's name saved to their user profile.
* **Continue with Google:** `src/lib/google-auth.ts`.
  * On the web it handles Google sign-in via Firebase popup/redirect.
  * On phones it uses `expo-web-browser`.
* **Route guard:** `AppGuard` in `src/app/_layout.tsx`.
  * Signed-out users go to `/login`.
  * Password-recovery links stay on `/login`.
  * A signed-in learner who needs onboarding goes to `/onboarding`.
  * Signed-in learners on `/login` go to Home.
* **Who needs onboarding:** `src/data/onboarding.ts`. Accounts created on or after the release date (`ONBOARDING_RELEASE`) see the introduction once.
  * Finishing or skipping is stored on the device and in the account metadata (`onboarding_completed`), so it follows the learner to other devices.
  * Settings → Help → "Replay the introduction" shows it again.
* **The introduction:** `src/components/onboarding/`.
  * It is practice only: demo answers, XP and schedules are never recorded.
  * The one exception is "Make it yours" (name, avatar, theme), which saves real settings and is labelled as such.

* **Your own username** (owner, 2026-11-05: "I am logged in but the app is telling me to choose username"): a read of `users/{uid}` holding only the start-up fields, or a server that did not answer, looked like "no username". `src/lib/my-username.ts` (`findMyUsername`) asks the loaded profile, the database, the server and the device copy; posting, comments and groups use it, the profile and its device copy keep a username already seen, and the guard checks it before sending anyone to `/choose-username`. `tests/my-username.test.mjs`.

There is intentionally no `src/app/learn/_layout.tsx` unless the project owner specifically asks for one.

## Security (audit 2026-11-07, fixes 2026-11-10)

* **Friends-only posts:** every signed-in learner can list `posts`, so a new friends-only post is an empty shell there (title and body `''`, no media) and its words and pictures are in `posts/{id}/private/content`, which only the author and their friends can open (`src/data/private-posts.ts`; `writePost` and `visiblePostData` in `community.ts`). Polls, stamps and reposts are always public. Older friends-only posts are moved by `scripts/security/move-friends-posts.mjs` (run only after the 2026-11-10 rules are published).
* **Blocking is in the database:** `blocks/{blocker}_{blocked}` (also kept on the device). The rules (`blockedBy`) stop a blocked learner following, commenting, liking, answering stamps, opening the blocker's posts, seeing their stories or leaving bell notes; `api/push.mjs` and `api/battle.mjs` check it too. Blocking removes both follows (the followee may delete a follow). Undo: Settings → Privacy → Blocked people (`components/social/blocked-people.tsx`).
* **Bell notes must match what happened** (`notificationOk` in `firestore.rules`): ids `follow_<me>`, `like_<post>_<me>`, `comment_<post>_<comment>`, `reply_<post>_<comment>`; message, share and battle notes only between friends; support notes only from admins. A new kind of note needs a rule there.
* **Username entries:** a `login` must be the account's own hidden login (`loginIsMine`). `scripts/security/fill-username-registry.mjs` gives names from before the registry their entry.
* **Privacy settings:** profile visibility, who may message and who may send requests were never applied, so Settings shows them as coming soon. "Let students find me" off: `api/learners.mjs` leaves the learner out of search.
* **Secrets on this computer:** the service account and `CRON_SECRET` are in `.env.server` (git-ignored, never read by Expo: Expo copies `.env` and `.env.local` into `.expo/dev/logs`). Run admin scripts with `node --env-file=.env.server`. Never print lines of `.env*` files; print setting names only.
* **Checks:** `tests/rules/security.rules-test.mjs` on the local Firestore emulator (Java at `C:\Users\User\AppData\Local\GrateApexAndroid\jdk\bin\java.exe`, jar in `~/.cache/firebase/emulators/`, started with `--rules firestore.rules --port 8085`; it accepts unsigned tokens, no Auth emulator needed); `tests/security-fixes.test.mjs` runs in `npm test`.
* **Known limits:** battle questions are also in the study banks every device downloads for offline study, so their answers can't be hidden from a determined cheater; XP, leagues and coins are written by the learner's own app (scoring on the server is a later job).

## Current data structure

Inventory of every file in `content/` (topics, sources, annotations, outlines):

`src/data/content-catalog.ts`

Content types (Subject → Topic → Lesson → Concept, sources, discrepancies):

`src/data/lesson-types.ts`

Each topic with lessons lives in `src/data/topics/<topic>/` (`sources.ts`, `lessons.ts`, `interactive.ts`, `questions.ts`, `index.ts`), built by `src/data/topics/build.ts` and registered in:

`src/data/topics/index.ts` (also set the topic's status to `published` in `src/data/content-catalog.ts`)

Anatomy (HB2) is taught in three sections. Every anatomy topic sets `section` in its `index.ts` to `'Gross Anatomy'`, `'Microanatomy'` or `'Embryology'` (`TopicSection` in `lesson-types.ts`); the app shows it as section headings on the topic path and the HB2 course path, a pill on topic cards, the topic breadcrumb and the lesson subtitle. Gross anatomy topics (in course order, owner 2026-10-19, following the course outline: cardiovascular system, thoracic cavity, abdomen, pelvis and perineum, upper limbs, lower limbs, head and neck, CNS; Organology added first on 2026-11-12): Organology, Cardiovascular System, Respiratory System, Gastrointestinal System, Urinary System, Upper Limb, Head and Neck, Neuroanatomy (no Lower Limb topic yet). Microanatomy topics (owner, 2026-11-05, from decks in the owner's Telegram downloads): Cardiovascular System (Micro), Respiratory System (Micro), Gastrointestinal System (Micro) (from `Anatomy/Micro/GIT/Microscopic Anatomy GIT.pptx edited. 2024pptx.pptx` in the content zip). Embryology: Early Embryology (`embryology`, 7 lessons from "FERTILIZATION, CLEAVAGE, 1-3 WEEKS.pptx": fertilization to the fetal membranes); its id matches the past-question topic `embryology`, so those past questions link to it. Never use the GLI/DMC/DOMiNANCE/GetLockedIn files in that folder (owner: lecturers' slides only). The order is set in `builtTopics` (`src/data/topics/index.ts`), the anatomy entries of `src/data/content-catalog.ts` and `PAST_TOPICS` in `past-question-topics.ts`; keep the three in step. `tests/hb2-study.test.mjs` fails if an anatomy topic has no section.

**Organology, the first Gross Anatomy topic** (owner, 2026-11-12: "make organology the first topic … separate organology from cardiovascular system … bring all the images in the slides into the app … one image gets one page and is shown on the right, then the organ the image is from, then the number of coats and reason"): `src/data/topics/organology/`, from slides 1–74 of `content/Anatomy-20261003T001157Z-1-002/Anatomy/Gross/Cardiovascular/Cardiovascular System Gross 1, (2).pptx` (catalog id `anat-organology-cvs-gross-1-2026`; slides 75–263 are a newer copy of the cardiovascular lecture, still taught by the Cardiovascular System topic, unchanged). Five lessons: Compact Organs, Tubular Organs and Their Coats, Counting the Coats System by System, and Name the Organ, Count the Coats (1) and (2). Every page is written once in `pages.ts`: an `idea` page teaches a slide's text; an `organ` page is one lecture picture — `public/figures/organology/s<slide>.jpg` (48 pictures: all but slide 2, a Bible verse, and slide 11, a repeat of slide 8) — with three teaching paragraphs in the owner's order: the organ, its number of coats, the reason. `lessons.ts`, `data/teaching/organology.ts` and `data/slide-pictures.ts` are all built from it. Most pictures have no printed label, so the organ was named from the picture; uncertain ones carry a red "Check this" note asking learners to report them, and the owner fixes them through question reports. **Slide pictures beside the text:** `SLIDE_PICTURES` (`data/slide-pictures.ts`) is merged into `illustrationsFor` after OpenStax and dissection photos; such an `Illustration` has `slide` (its note is its own). The Read tab shows it in a wider side column (`SLIDE_SIDE_WIDTH`, 420); on HB2 lesson pages its `illus` block has `side: 1`, and `LegacyBlocks` puts the picture beside the whole section on wide screens (≥ `SIDE_BY_SIDE`, 1180) and above it on phones. `lesson-references.ts` credits these to the lecture, not OpenStax. Picture questions use `image` on the question. Gray's pages: vessel tunics (25), peritoneum (256), trachea (173), pericardium (185–186). **Past questions** (owner, 2026-11-14): `organology` is first in `PAST_TOPICS['hb2-anatomy']`; `scripts/sort-past-questions-by-topic.mjs` has a narrow key-word list (only the lecture's own ideas: hollow/compact organ, parenchymatous, number of coats…) and 20 hand-checked statements in `OVERRIDES` (the two-specimen bladder/ureter question, “muscularis mucosae and myenteric plexus present in all except”, and the “Ureter:” and “Urinary bladder:” sets), each checked against the lessons; organ-specific microanatomy (oesophagus, bronchi, uterine tube, glands, lymphoid organs) stays in its own topic or Histology. Topic tile picture: 🔬 (`TOPIC_PICTURES` in `glyphs.tsx`).

**HB2 Free Radicals, 2026 deck** (owner, 2026-11-10: "use it to update the hb2 biochemistry topic free radicals"): `content/BIOCHEMISTRY/Free radicals & ROS HB 26 (2).pptx` (Dr Segbefia, 66 slides; many slides are figures, read from the slides rendered with PowerPoint) is the topic's third lecture source, `frox-free-radicals-ros-hb-2026` (helper `sg()` in `src/data/topics/free-radicals-and-oxygen-toxicity/sources.ts`, cited in lessons as "2026 slide N"). Its facts are merged into lessons 1–5 with new sections, plus a new lesson 6 (heart disease, ischaemia–reperfusion, obesity and diabetes, the brain, ageing). Because sections were inserted, this topic's teaching, textbook pages and textbook notes (keyed by section index) were renumbered; the section-question ids keep their 2026-11-04 numbers, and the new sections' questions are `sL-<section>-n`. The deck's bank questions are in `questions-2026.ts`. The older decks write O₂·⁻ + NO₂· → peroxynitrite; the 2026 deck and Halliwell give NO· (discrepancy `peroxynitrite-formation`, resolved by the textbook, so lessons and questions use NO·). The deck's speaker notes (figure legends) and its open discussion questions are not quizzed.

Subject → course → topic → lesson lookups (the one curriculum model):

`src/data/curriculum.ts`

The learning engine is in `src/data/learning/`:

* `scheduler.ts` — spaced-repetition scheduler (documented at the top of the file)
* `memory.ts` — concept and question memory, derived from answer history
* `selection.ts` — quiz / review / Apex question selection (never a fixed list)
* `xp-rules.ts` — every XP amount and penalty
* `progress-model.ts`, `next-action.ts`, `calendar.ts`, `events.ts`, `lesson-sessions.ts`, `apex.ts`

Question history and quiz attempts are in `src/data/question-history.ts` and `src/data/quiz-history.ts`.

Social (real friends) is in `src/data/social.ts`, backed by Firestore:

* Usernames, learner search, friend requests, and social notifications.
* Realtime sync through Firestore snapshot listeners.

**Firebase reads (free plan, owner 2026-10-18):** the project is on Firebase's free Spark plan (50,000 document reads a day for everyone). Never poll Firestore with `getDocs` on a timer: use `onSnapshot` listeners, which are charged only for changed documents. Open chats (`watchConversationMessages`, `watchConversationMeta`, `watchGroupMessages`, `watchGroup`), the chats list (`myChatDocs` in `community.ts`, shared by the chats list, the bell and the recent-messages card), the groups list (`listMyGroups`) and the bell's account notifications are all live. The friend streak reads only messages newer than the last load. `tests/firebase-reads.test.mjs` checks this, and that every collection the app uses has a rule.

**Quota ran out on 2026-10-24** ("429 Quota exceeded" by mid-afternoon). Fixed by: the league promotion watcher reads `league` from the live account and only calls `loadLeague` to join or settle a week (`savedLeague`, `saveWeeklyLeagueXp`); a loaded league is reused for 10 minutes; presence is written every 3 minutes (`PRESENCE_EVERY_MS`, online for `ONLINE_WITHIN_MS` = 5 minutes, `src/lib/presence.ts`); battles are watched only while on screen (`useFocusEffect`); the coin balance comes from the live account (`coinsOf`), not a timer. Keep these; `tests/firebase-reads.test.mjs` checks them.

"Stamp a friend" (renamed from "Stump a friend" on screen, owner 2026-10-20; the code, files and database names keep "stump" so existing posts and answers keep working — only text learners see says "Stamp") (`src/data/stumps.ts`, `src/components/social/stump-card.tsx`): a multiple-choice question sent from quiz results or from the stump button in any chat (`pickStumpQuestion` picks only questions the learner has answered, owner 2026-10-18). The composer sends it to any mix of the feed, friends (each in the private chat) and groups (`sendStump`). Answers are saved to question history as practice, no XP. Only the sender sees who got it right or wrong; others see only their own result, and the database enforces it (owner: answers must be private).

* **Feed:** a post with `stump: { qid, note }`; answers are private documents `posts/{id}/stumpAnswers/{uid}` (readable by the answerer and the post's author). Older answers were public `replies` with `stump: { pick, ok }` and are still read.
* **Chats and groups:** a message with `share: { kind: 'stump', uid, username, id: <question id>, text, note }` (the original app's shared-post shape, so it shows there as a shared post). In a direct chat an answer is a message with `share: { kind: 'stumpAnswer', id: <stump message id>, pick, ok }` (only the two of you can read it). In a group an answer is a private document `groups/{gid}/stumpAnswers/{stump message id}_{uid}` (`from`, `to` = the sharer), read live by `watchGroupStumpAnswers`. Answer messages are never drawn as bubbles: the stump card reads them (`chatStumpAnswers`).
* Until the 2026-10-18 rules are published, answering falls back to the old public way, so nothing breaks.
* Past-paper questions (`legacy:<course>:<id>`) are only known once their paper is loaded: `useStumpQuestion` / `StumpById` load it first, so friends who never opened that paper can still answer.

**Report this question** (owner, 2026-10-20): every answered question (`QuestionCard`) has "Report a problem with this question" (`src/components/learning/question-report.tsx`): wrong answer, typo, unclear, options, other, with a note. A report is private (`questionReports/{key}_{uid}`, one per learner per question); a public counter `questionFlags/{key}` is written in the same transaction, and once 2 learners say "wrong answer" (`UNDER_REVIEW_AFTER` in `src/data/question-report-rules.ts`) the question shows "Being checked" to everyone. Flagged questions are read once per session (one query). Admins see open reports in Settings → Help → Reported questions (`/learn/question-reports`) and mark them "Fixed" or "Not an error", which clears the note. Rules in `firestore.rules` (needs publishing); `tests/question-reports.test.mjs`.

**Custom quiz on Study** (`/learn/custom-quiz`, owner 2026-11-04): class → semester → course → topics. HB1 learners see HB1 only; everyone else sees HB2 and "HB1 · revision" (HB2 learners have done HB1). HB2: topics under their course (`COURSE_GROUPS`), mixed across courses, run in `/learn/quiz`. HB1 (`src/components/learning/hb1-custom-quiz.tsx`): one course at a time (each has its own bank); its lessons (`lessonQuestionTest` in `legacy-study.ts`: own questions plus `ptopics`/`psets`) and past-question topics (`PAST_TOPICS`), run as that course's custom practice (`/learn/hb-practice?custom=1&lessons=…&ptopics=…`).

**Exam practice** (owner, 2026-10-20), on the Learn home's "Practise and plan" tiles; all three run in the normal quiz engine (`/learn/quiz?exam=…`, settings in `src/data/exam-practice-rules.ts`, pools in `src/data/exam-practice.ts`, kept on the attempt as `customQuiz.exam`; `tests/exam-practice.test.mjs`):

* **Mock exam** (`/learn/mock-exam`): an HB2 course, 20–100 questions and a time for the whole paper (`timeLimitSeconds` on `QuestionSession`: at zero the answers are handed in). Drawn at random from the course's past papers, answers at the end; Results shows "Score by topic", weakest first.
* **Spotter** (`/learn/spotter`): timed picture stations (each with its own clock, moving on when it runs out): the lecture diagrams' "what is the marked part?" questions plus past-paper questions with a picture (`img`). Answers at the end.
* **Answers after each or at the end** (owner, 2026-10-20): every quiz except the interactive lesson lets the learner choose — the start card in `quiz.tsx`, and a "When do you want to see the answers?" switch at the top of `QuestionSession` until the first answer (lesson and topic quizzes, practice, mock exams, spotters, past papers and HB practice; not Apex). Mock exams and spotters start on "At the end".
* **Pictures and the clock:** a question with a picture starts its clock only once the picture has loaded (`onPictureReady` from `QuestionCard` / `figure-view.tsx`, or after 25 s), shows "Loading the picture…" / "Try again", and the next pictures are downloaded ahead (`prefetchQuestionPictures`). Lecture diagrams over 60 KB were shrunk (max 1200 px, palette PNGs) on 2026-10-20.
* **Your weakest 20**: the learner's most-missed questions, worst first (`src/data/learning/weakest.ts`: missed at least once, not yet right twice in a row). The tile says when today's set is done (this device).

**Exam countdown** (owner, 2026-10-25): a card on the Study page (`src/components/learning/exam-countdown-card.tsx`, own class only). The date is saved where the original app kept it, `progress/{uid}.examDate` ("YYYY-MM-DD"; "" when removed), read with the sign-in read of that document (`progressField` in `account-sync.ts`, `src/data/exam-plan.ts`). The plan (`src/data/exam-plan-rules.ts`, `tests/exam-plan.test.mjs`) spreads the class's unfinished lessons over the days left minus the last 3 (revision days: reviews, mock exam, weakest 20); today's target counts lessons finished today, so it does not shrink while working through it.

**Exam timetable** (owner, 2026-12-08): a "Mid-Sem Timetable" button in the Study page header (both interfaces) for HB1 and HB2 only, by the learner's own class (`classId`), opening a sheet with that class's papers marked Written / In progress / Today / Next (`src/components/learning/exam-timetable.tsx`). Papers are in `src/data/exam-timetables.ts` (one entry per timetable, HB1 and HB2 only, Ghana time; the first with `active: true` is used), rules in `src/data/exam-timetable-rules.ts`. The button goes (fading out if on screen) 2 hours after the class's last paper; a paper with no end time counts as ending at midnight. Reminders are bell items (`exam:` ids, `examReminders`, added in `useNotifications`): 06:00 on each exam day and an hour before each paper, shown once each and as device alerts when the app is in the background; they open `/learn?open=timetable`. For the end-of-semester exams, add a new timetable and make it the active one. `tests/exam-timetable.test.mjs`.

**Focus timer** (owner, 2026-10-20): `/learn/focus` (Learn home tile). The clock lives in `src/data/focus-timer.ts` (not the page), so it runs in the background; when a block ends an alarm rings (`alarmFeedback` in `lib/feedback.ts`, made ready by the Start tap with `primeAlarm`, rings even with answer sounds off), and a device alert shows if alerts are allowed and the app is hidden. The page tells the learner it runs in the background and that an alarm rings. 25/5, 50/10 or 15/3 blocks; the clock runs from an end time and is kept outside the page, so it survives a background tab or a visit to another page. A finished block (or stopping after 5+ minutes) records its minutes (`src/data/focus.ts`, pure rules in `focus-rules.ts`, `tests/focus-timer.test.mjs`), keeps the learning streak (`markStudyActivity`) and feeds the "Focus minutes" personal goal. The log is synced as `synced.focus`.

**XP ledger shared by every device** (owner, 2026-11-14: "one device may show 30 XP gained and another 400 XP gained today" on the same account): every reward is one entry in `progress/{uid}.xpEvents` (key → amount, at, label, type; the newest `CLOUD_LEDGER_LIMIT` = 400 kept), written by `uploadCloudXpEvents` (`learning-sync.ts`) in the one transaction that changes the account's XP, so a key is paid once for the whole account (Question of the Day, Daily quest, atlas quiz and HB Apex were paid once per device before) and the XP is a sum of events, never "the highest total any device had"; penalties are ordinary negative entries. A device's XP is the account's total (`cloudXp`) plus its unsent entries (`synced: false`, sent in one transaction when it is back online); `watchCloudProgress` merges the account's ledger from the live progress listener, so "XP today", "Your week", the Social "You" row and the Progress history match on every device within seconds. Pure rules in `src/data/learning/xp-ledger.ts` (`tests/xp-ledger.test.mjs`). The first time a device uses the shared ledger it records its older entries without changing the XP and keeps its old total as a floor once (`legacyFloorXp`). `saveCloudProgress` never writes `xp`; `scores/{uid}.xp` is the account's figure as it is (no longer a maximum). No rules change (`progress/{uid}` is owner-only).

**Same on every device** (owner, 2026-10-19): `src/data/account-sync.ts` keeps small per-account records on the private `progress/{uid}` document as `synced.<name>` (read once per sign-in, written a few seconds after a change, each name replaced whole; no rules change): `seenStories`, `viewedPosts`, `seenAlerts` (device alerts already shown), `lessonSessions` (lessons in progress, with clear marks so a finished one does not come back), `flashcards` (per card, the copy with more reviews), `prePost` and `hooks` (memory hooks, newer change wins). Notification read marks were already synced (`progress/{uid}.notificationsRead`). XP, lessons, answers, quizzes, planner and quiz drafts sync on their own. After a review today, the "reinforcement is ready" reminder is gone for the day (`reviewedToday` in `buildNotifications`); the daily review push already skips anyone who studied that day.

**Chat extras** (owner, 2026-10-26): WhatsApp formatting in messages (*bold*, _italic_, ~strike~, `code`, ```block```; `src/lib/chat-format.ts`, `components/chat/chat-text.tsx`, `tests/chat-format.test.mjs`; previews strip the markers). Pin (up to 3), archive and mute chats from a long-press or right-click in the chats list (`src/data/chat-list-prefs.ts`, synced as `synced.chatList`); muted chats give no bell entry, device alert or toast (`message-notifications.ts`). Server pushes for muted chats are not filtered yet. **App zoom:** the chat's height (`chat-shell.tsx`) is the window height from `useWindowDimensions`, which `src/lib/web-zoom.ts` already corrects for the app zoom; never divide it by the zoom again (owner, 2026-11-13: dividing twice pushed the message box below the screen at 80–90% zoom; `tests/chat-zoom.test.mjs`). Only the browser's `visualViewport` (above a phone keyboard) is divided by the zoom there.

**Polls** (owner, 2026-10-31, like WhatsApp): in the feed ("Create a poll" on the composer, post field `poll`) and in chats and groups (chart button beside the stamp button, message `share: { kind: 'poll', text, poll }`). One answer or several (`multi`), names shown or anonymous (`anon`). Votes go to `api/poll.mjs` → `server/poll-referee.mjs`, which keeps every ballot in `pollTallies/{key}` (no rule: the app can never read it) and writes only the results (`counts`, `total`, `v`, and for a visible poll `voters`, `names`) into the post or message. The app trusts counts only once `v` is set (`pollOf` in `src/data/polls.ts`); in an anonymous poll the learner's own picks are kept on the device and asked from the server once on another device. No rules change. UI: `src/components/social/poll-card.tsx`. `tests/poll-referee.test.mjs`.

**Friend streaks beside people** (owner, 2026-10-31, like Snapchat): `FriendStreakBadge` (`components/social/friend-streak-badge.tsx`) in the chats list and in "Stamp a friend" (friends with a streak first). `src/data/friend-streak-badges.ts` keeps the last value on the device and refreshes at most 12 friends every 10 minutes. **Stamp shortcuts** (`src/data/stamp-shortcuts.ts`, synced as `synced.stampShortcuts`): a named set of friends picked with one tap.

**Reads on the free plan** (owner, 2026-10-26, after the daily reads ran out by midnight): Firebase keeps what the app reads in the browser (`persistentLocalCache`, IndexedDB, all tabs; `src/lib/firebase.ts`), so learners still see what they opened before, and what they do is sent once Firebase answers again. The learning sync on returning to the app runs at most every 15 minutes (`RESYNC_MS` in `learning-sync.tsx`); lesson completions and quiz attempts are read once per 30 minutes (`learning-sync.ts`, `quiz-history.ts`); people search takes the account list from `api/learners.mjs` (kept 6 hours); league tables come from `api/league.mjs`. Until the profile is read, a learner with no saved copy is assumed to be in HB2 Semester 1 (`ASSUMED_CLASS` in `use-auth.tsx`, memory only). Never read a whole collection from the app.

**Profile copy on the device** (owner, 2026-10-26): `hooks/use-auth.tsx` keeps the last complete profile (plain values only) and fills in the profile from it until the database answers. Without it, a refresh while the free reads were used up gave an empty profile: no class, so Study and the subject pages said "Coming soon".

**Groups** (`src/data/group-chat.ts`) hold up to `GROUP_MAX_MEMBERS` = 20 people (owner 2026-10-18; the rules allow 20).

**Push addresses** are private: `pushDevices/{uid}.webPush` (owner-only rule). `api/push.mjs` and `api/reminders.mjs` read them with the service account (`api/_admin.mjs`, Vercel setting `FIREBASE_SERVICE_ACCOUNT`) and merge the older public `users/{uid}.webPush` list (`mergeDevices`). The app removes the public copy only after `GET /api/push` says `privateDevices: true`.

**The live address** (`https://grateapex.vercel.app`) is only in `src/lib/live-site.ts` (`LIVE_SITE`, `SITE_BASE`, `API_BASE`) on the app side.

Database changes use Firestore rules in `firestore.rules`. Deploy them only with the owner's approval.

Lecture diagrams (tappable images) are in `src/data/figures/` (one file per topic, registered in `index.ts`); the pictures are slide crops in `public/figures/<topic>/`. A reading section shows one with `figure: '<id>'` ("Explore" / "Test yourself", `src/components/learning/figure-view.tsx`); `spotQuestion()` in `src/data/topics/build.ts` makes "what is the marked part?" quiz questions (labels covered, never in Apex). `tests/figures.test.mjs` checks every image and reference.

* In a lesson a diagram is a compact preview card ("Explore diagram"); the interactive diagram opens in a sheet, so diagrams never take over the reading (owner's request). Quiz diagrams are capped at 280 px tall.
* Topics with diagrams: Cardiovascular Physiology, Upper Limb, and all eight Biochemistry topics (2026-10-16), and every Gross Anatomy topic (2026-10-19, owner's request): right atrium, thoracic wall joints, portal venous system, kidney in section, auricle, arteries at the base of the brain. HB2 lessons show them too (block `lfig` in `hb2-study.ts`).
* **Pictures in every anatomy lesson** (owner, 2026-10-28): 80 lecture pictures in `src/data/figures/pictures/<topic>.ts`, placed by `buildTopic`'s `pictures` option on a reading section (`LessonChunk.figures`; `chunkFigures()` lists `figure` + `figures`) and on a step-by-step learn card (`figures` on a `learn` step), each with "what is the marked part?" quiz questions (`pic-…`). Labels are the slide's printed ones; pins sit at the start of each leader line. Pipeline and how to add one: `docs/lesson-pictures.md` (`scripts/lesson-pictures/`). Cardiovascular lessons 6–7 have none yet (their deck could not be copied).
* **Textbook pages for every course** (owner, 2026-10-28): `src/data/textbook-refs/<topic>.ts` (section → Gray's / Guyton & Hall / Costanzo printed pages), added to sections' `sourceRefs` by `buildTopic`; shown on the Read tab's source line and as "Read more in the textbook" on HB2 lesson pages. `tests/textbook-refs.test.mjs`; how they were matched: `docs/lesson-pictures.md`.
* **What the textbook adds** (owner, 2026-10-29): `src/data/textbook-notes/<topic>.ts` — a short note per section, in our own words, of what its textbook pages add (never a copied extract: the books are copyrighted; no 7-word run may match the book). `buildTopic` sets `textbookNote`; shown as "From the textbook (summarised)" on the Read tab and HB2 lesson pages. Lehninger-only sections have none (no text available). `tests/textbook-notes.test.mjs`; details in `docs/lesson-pictures.md`.
* **Every course taught like a textbook** (owner, 2026-10-29: "the slides do not teach, they just state"; extended to all courses the same day): every reading section of every topic — Physiology, Biochemistry and Anatomy — has 2–6 teaching paragraphs in `src/data/teaching/<topic>.ts` (lesson id → section index → paragraphs) that build the idea from the basics: what it is, how it works step by step, why, and what goes wrong. Written in our own words from the lecture (its facts and numbers kept) plus textbook explanations (Guyton / Costanzo / Gray's; Biochemistry from the lectures, as the Lehninger text is not available); never copied text (no 9-word run may match the book pages). `buildTopic` sets `teach` on the section (`LessonChunk.teach`); the Read tab shows it first, then "Key points from the lecture" (the slide content, unchanged, so quizzes, key words and textbook notes are untouched); HB2 lesson pages and Ask AI include it too. `tests/teaching.test.mjs` fails if any section has no teaching, a paragraph is too short or long, has markup or slide numbers, or repeats a 14-word run of its own lecture text. Sections are keyed by index: if a lesson's sections are reordered, move its teaching entries too.
* Making one from a slide: render the slide with PowerPoint, hide the arrows and text boxes, crop to the picture; label and pointer positions come from the slide's own shapes where they are separate (exact), otherwise they are measured on the picture and checked by drawing the pins over it. Labels printed inside a picture get `boxes`.

**Past questions inside lessons** (owner, 2026-12-06: "for every lesson … past questions based on that lesson is added to the practice questions … make them look different"): `scripts/past-questions-by-lesson.mjs` gives each HB2 past question to the one lesson of its topic whose text it matches best (word overlap, TF-IDF style; a question that matches no lesson well stays with its topic) and writes `src/data/past-question-lessons.ts` (generated; rerun it after adding past questions or changing lessons: `node --import ./tests/register.mjs scripts/past-questions-by-lesson.mjs [--report]`). `loadPastQuestions` registers each lesson's questions (`registerLessonPastQuestions` in `curriculum.ts`), and `getLessonQuizBank` and the lesson quiz pool (`selection.ts`) include them, so the lesson page, quiz and practice ask them once the course's past questions are loaded (`usePastQuestions` in the lesson, course and quiz screens; `hb-practice` awaits `loadPastQuestions`). A question made from a bank question with a topic (`tp`: past and predicted papers, HB1 and HB2) has `past: true`, and `QuestionCard` shows a gold "Past exam question" tag and an accent border. HB1 lessons use `pastTopics` / `pastSets` as before (lessons without any were given a matching past topic on 2026-12-06). Every lesson whose topic has enough past questions gets at least some: after the best-match pass, `past-questions-by-lesson.mjs` tops up each lesson to `MIN_PER_LESSON` = 5 (or its fair share of a small topic) from the topic's best-matching questions, first unowned ones, then ones taken from a lesson that has more; topics with no past questions at all (Cardiovascular, Respiratory and Urinary gross, Head and Neck, Neuroanatomy) cannot give any. HB1: lessons without past questions were linked to the matching past topic (`pastTopics`: cell structure, biological chemistry, physiology smooth muscle / autonomic / blood, memory, atlas lessons…); 29 HB1 lessons still have none because the bank has no past question on their subject (amines, calculus lessons, glycogen, ETC, lipid oxidation, the entomology extras…). `lesson-sets.mjs` rebuilds banks from the lesson files, so a bank fix must also be made in the lesson file (three stats questions and one Excel question were fixed that way on 2026-12-06). `tests/past-question-lessons.test.mjs`. **Batch 3 of HB2 Biochemistry past questions** (2026-12-06, `scripts/import-hb2-past-questions-3.mjs`, five topic sets 8–12: Amino Acid Metabolism, Inborn Errors of Metabolism, Fatty Acid Synthesis and Fatty Acids, Cholesterol, Lipoproteins and Bile, Free Radicals and Oxygen Toxicity): typed in from the papers the owner added, answers checked against the lectures and textbooks (a printed key that was wrong was not followed), no source names in set names or explanations (owner's choice); **ambiguous questions** (owner, 2026-12-06: "add the ambiguous ones and clarify that there are no answers and what the appropriate answer should be") are in too: where no listed option was right the correct one was added as an option, where two were true a combined option was added, and either way the explanation starts "Note on this question:" and says what is wrong with it and what the appropriate answer is (`note()` in the importer; the importer appends to a set that already exists, so rerunning it adds only what is missing; a "Haem and Haemoglobin" set holds the haem and sickling questions); **Batch 4** (2026-12-07, `scripts/import-hb2-past-questions-4.mjs`): a 50-question first-semester paper (amino acids, cholesterol, fatty acids, ketogenesis); 41 of its questions were already in the bank from batch 3, so 9 were added, each to the existing set of its topic (the importer here checks for duplicates against the HB2 Biochemistry bank only, so a question that also exists in an HB1 bank is still added to HB2); the 41 existing answers were compared with the paper's key and agree. the sets' names are in `PAPER_TOPICS` of the sorter so each goes to its one topic.

**2nd Year Physiology Questions** (owner, 2026-12-07; they ARE past questions): `content/GrAte Apex Past Questions/new/2nd Year Physiology Questions.pdf` (662 multiple-choice questions, answers checked; several keys in the PDF were wrong and are corrected with a note in the explanation) is the set `s2` "Past Questions 2 — Physiology MCQ" in `public/curriculum/hb2-physiology.json`, so they are tagged as past questions, sorted by topic (`tp`), in Apex High Yield, the mock exam pool, the course practice and each lesson's practice. The 34 that belong to HB1 Physiology 1 (hormone classes and feedback, plasma osmolarity, the heart's cells, autonomic effects, fetal haemoglobin) are also the HB1 set `pq2` "Past Questions 2" in `public/curriculum/physiology.json`, each with an HB1 topic (`tp`), so they are in HB1 Apex High Yield, the HB1 course practice and Predicted tests, and the lessons Body Fluids, Homeostasis, Cardiac Muscle, Autonomic and Blood list `pastSets: [..., 'pq2']`. `scripts/physiology-questions/parse-pdf-text.mjs` reads the PDF text. **WHENEVER A NEW TOPIC OR LESSON IS CREATED** (above all Physiology, HB1 or HB2): search this pool with `node scripts/physiology-questions/search.mjs <key words of the topic>` (`--all` needs every word, `--json` prints the questions) and use every question that fits to supplement the topic's questions: for an HB2 topic with no lesson yet the questions already wait in the bank under its `tp` (check the topic is in `PAST_TOPICS` in `past-question-topics.ts`, and change a question's `tp` in the bank and in `OVERRIDES` of `sort-past-questions-by-topic.mjs` if it fits the new topic better); for a new HB1 Physiology lesson add its questions to `pq2` (or a new "Past Questions N" set) with an HB1 `tp` and list the set in the lesson's `pastSets`; then rerun `past-questions-by-lesson.mjs`, `hb1-review/lesson-sets.mjs` and `build-battle-bank.mjs`. HB2 past papers (Learn → Past question bank → HB2) are in `public/curriculum/hb2-anatomy.json`, `hb2-biochemistry.json` and `hb2-physiology.json`, one set per paper named `Past Questions N — <label>`. A bank question may carry `img` (a plain picture under `public/figures/`, e.g. the histology practical's diagrams); it is shown with the question, asked as written, and kept out of Apex.

* **By topic:** every HB2 past question has a topic (`tp`), written by `scripts/sort-past-questions-by-topic.mjs` (key words, paper hints, neighbouring questions and hand corrections; rerun it after adding past questions and check its counts). The topics per course are in `src/data/past-question-topics.ts` (the app's topics plus groups without lessons, e.g. Embryology). `tests/past-question-topics.test.mjs` fails if a question has no listed topic.
* **Custom quiz:** each topic card has "Past questions on this topic" (`past=` in the quiz link). `src/data/past-questions.ts` loads a course's past questions and registers them with `curriculum.ts` (`registerExtraQuestions`), so the quiz engine, results and retakes find them by id.
* **Past question bank:** HB2 has a "By paper / By topic" switch; a topic is sat like a paper (`ptopic=` in `/learn/hb-practice`, mode `pastTopic` in `practice-modes.ts`).
* **HB1 by topic** (owner, 2026-11-01): Apex High Yield's HB1 tabs have the same switch. `scripts/sort-hb1-past-questions-by-topic.mjs` gives every question in an HB1 past or predicted paper a `tp` (its own label when that clearly names one topic, then decisive words, key words and neighbours; quizzes and practice tests are left alone); the topics per course are the HB1 entries of `PAST_TOPICS`. Rerun it after adding HB1 past questions; `tests/past-question-topics.test.mjs` checks every paper question has a listed topic. Battles keep HB1's original labels (`t`), not `tp`. In "By paper" each course lists past papers, then predicted papers, by number (unnumbered papers follow the topic order), with a heading for each kind.

Progress functionality is currently in:

`src/data/progress.ts`

Compliments are currently in:

`src/data/compliments.ts`

Learning remarks are currently in:

`src/data/remarks.ts`

## Owner's requests, 2026-10-31 (diagrams, layout, simulations, pictures, HB1)

* **Diagram markers**: numbered pins are smaller (21 px, 16 px on phones); the part a quiz question asks about is a small see-through ring with a tiny "?" tag (`TargetMark` in `figure-view.tsx`), so leader lines stay visible.
* **No label gives the answer away**: `src/data/figures/covers.ts` (`masks` per figure, `grownSpotBoxes` per spot), merged in `data/figures/index.ts`, drawn in Test yourself, Label it and quiz questions. Made by OCR; how to regenerate: `docs/figure-covers.md`.
* **More of the screen**: prose 860, learning 1040, content 1440; phone gutters 16 / 12 (`constants/theme.ts`); HB2 lesson column up to 1000; diagrams grow with the window (`useDiagramHeight`), quiz diagrams 400 px tall on laptops.
* **Simulations teach first**: a **Learn** tab opens every simulation — the idea (`src/data/simulations/guides.ts`, one per simulation, from each model's lecture facts), how to read the screen (controls and tiles), and guided experiments computed from the model (`guide-activities.ts`; practice, not recorded). `tests/simulation-guides.test.mjs`.
* **Pictures in the reading**: 140 OpenStax *Anatomy and Physiology* (1st ed., **CC BY 4.0**) figures in `public/images/openstax/`, listed by lesson and section title in `src/data/illustrations.ts`; shown beside the teaching text on wide screens and after the first paragraph otherwise (`components/learning/illustration.tsx`), and as `illus` blocks on HB2 lesson pages. Credit line is required. Only figures OpenStax made themselves (no third-party photos or U-Michigan micrographs). `tests/illustrations.test.mjs`. If a section title changes, move its entry.
* **Real dissection photos** (owner, 2026-11-10: "add actual cadaveric images … in both the lessons and label images"): 39 lesson pictures (`src/data/cadaver-photos.ts`, merged by `illustrationsFor`) and 11 labelled photos as tappable diagrams with 93 "what is the marked part?" quiz questions (`src/data/figures/cadaver.ts`, placed by each topic's `cadaverPictures`; the questions cite the `wikimedia-dissection-photos` reference entry in `content-catalog.ts`), all by Anatomist90 on Wikimedia Commons, **CC BY-SA 3.0**. Atlas pictures (Netter, Grant's, Rohen…) are copyrighted: a citation does not make them usable. Each photo **must** show its credit (author, licence with link, source link). Files are used unedited, and the app blurs them until tapped. Download into `public/images/cadaver/` with `node --import ./tests/register.mjs scripts/cadaver-photos/download.mjs` (it checks each licence first). `tests/cadaver-photos.test.mjs`; how to add one: `docs/cadaver-photos.md`.
* **Gross anatomy Commons atlas** (owner, 2026-12-05: "a minimum of 1,000 images", rights-cleared, credited and mapped to the objectives): 1,001 Wikimedia Commons pictures for the Cardiovascular, Respiratory and Gastrointestinal gross topics in `src/data/figures/gross-atlas-manifest.ts` (generated; never edit by hand). Built by `scripts/gross-atlas/` in order: discover-commons → merge-inventories → prepare-manifest (relevance filter and objective mapping, with a reason for every file left out) → prepare-remote-manifest (SHA-1 and 960 px thumbnail) → audit-remote-manifest. Only public domain, CC0, CC BY and CC BY-SA; files the app already uses are left out. Each picture is one "Atlas reference" question (`src/data/figures/gross-atlas-questions.ts`): the options are course objectives, and it is kept out of the Spotter pool because many plates carry their own labels. Where a reading section's title matches a picture's objective, `illustrationsFor` also shows that picture beside the section (real dissection photos blurred until tapped). 974 of the pictures load from Wikimedia, so they need internet and are not in offline study. 35 of the 97 concepts have no picture; counts and gaps: `docs/gross-anatomy-visual-pilot.md`.
* **Practical identification figures** (owner, 2026-12-06: the lessons must "train your eyes", using the gross labs folder and lecture slides): `scripts/gross-atlas/practical-checklist.mjs` lists the 304 structures practical sessions 1A, 2A, 7A, 10A, 12A and 14A ask learners to identify; `audit-practical-coverage.mjs` counts those with a pin in the three topics' figures (50% → 68% on 2026-12-06). 28 pinned figures (349 pins) in `src/data/figures/gross-practical.ts` (generated by `scripts/gross-atlas/figures/build.mjs` from `specs.json`; never edit by hand): 14 labelled model photos from `GROSS MODELS.pdf` (`public/figures/gross-models/`, catalog `gross-lab-models`) and 14 lecture-slide diagrams (`public/figures/<topic>/`, citing their slide). Placed by `grossPracticalPictures(TOPIC_ID)` in each topic's `pictures`; every pin is a "What is the marked part?" question and a Spotter station. Pipeline without Python: `render.ps1` (PowerPoint export), `ocr.ps1` (Windows OCR), `prep-slides.mjs`, `draft.mjs` (check images), review by eye. Steeplechase / Virtual Gross cadaver photos (no answer key; donor-photo consent) and BlueLink (permission needed for AI use) are not used until the owner confirms.
* **HB1 review**: answer-key and text fixes in `scripts/hb1-review/fixes.mjs` (by question id, with the reason); new "Topic Review" sets for thinly covered lectures (`scripts/hb1-review/new-sets.py`, each set names its source file). Rebuild the battle bank after running either.

## Lesson simulations (interactive models)

The interactive layer has a fourth step type, `simulate` (`SimulationStep` in `src/data/lesson-types.ts`). Each Cardiovascular Physiology, Central Nervous System, Respiratory Physiology, Renal Physiology, Endocrinology, Gastrointestinal Physiology, Reproductive Physiology and Special Senses lesson has one — every Physiology topic, placed just before its final recall prompt. Newer topics use the shared helpers in `src/data/topics/sim-helpers.ts` and the drawing kit `graphics/kit.tsx`.

* **Models** (pure, testable): `src/data/simulations/<id>.ts`, registered in `src/data/simulations/index.ts`. A model takes control values and returns readouts, plus anything its drawing needs. Each lists its controls, readouts, Explore situations and Challenges, and a `modelNote` saying what is simplified and where the numbers come from (lecture slides; any textbook value is labelled).
* **Drawings**: `src/components/learning/simulations/graphics/<id>.tsx` (react-native-svg, theme colours only), chosen in `graphics/index.tsx`.
* **Illustrated organs** (owner's request, 2026-10-18: "if you're using a lung let me see a lung" — no line, circle and tick diagrams): drawings show the real organ, moving with the controls (breathing lungs, red cells coloured by their O₂, a fingertip turning blue). Shared organ pieces live in `graphics/anatomy/` (`lungs.tsx`: lungs, airways, ribs, diaphragm, heart, torso, bronchiole; `cells.tsx`: alveoli, capillary, red cells; `kidney.tsx`: cut kidney, nephron with its vessels and JGA, glomerular tuft, and `Tube` for round tubules and vessels). Tissue colours come from `Anatomy` in `src/constants/theme.ts` (the same in light and dark mode); labels use `Tag` from `kit.tsx`. Numbers belong in the readout tiles, not in bars on the picture; a graph stays only where the lecture itself uses one (e.g. the O₂ curve, the spirogram), drawn next to the organ.
* **Real 3D organs** (owner's choice, 2026-10-19: "3D organs everywhere"): organ-level views use the atlas's own 3D models (Z-Anatomy, CC BY-SA). `public/sim3d/organ.html?scene=<id>` is a standalone three.js viewer (like the atlas, run in a frame); `public/sim3d/scenes.js` lists each scene's models, parts and groups. The app moves it with messages: `Organ3D` (`src/components/learning/simulations/organ-3d.web.tsx`; native shows nothing yet) takes a scene and an `OrganFrame` (per group: `move` scale, `glow`, `glowColor`, `color`, `opacity`); `organ-frames.ts` has helpers (`heartFrame`, `beatAt`). On narrow screens it waits for a "Show in 3D" tap (about 5 MB, then kept by the browser). Microscopic views (cells, nephron, alveoli, vessel wall, capillary bed) stay illustrated in SVG. `scenes.js` must use the atlas `MODEL_VERSION`; `/sim3d/` is skipped by `public/sw.js`; `tests/deploy-wiring.test.mjs` checks both and that every `scene="…"` exists. The Cardiovascular simulations use it (heart, neck-heart, baroreflex, circulation, brain-arteries), the Respiratory ones (chest, breath-control; `chestFrame`) the Renal ones (urinary, bladder, lungs-kidneys) the CNS ones (brain, brain-deep, cord, knee, motor) and the Endocrinology ones (endocrine, endocrine-neck, endocrine-abdomen, adrenals — one set of glands framed four ways by `endocrineScene()` — plus skeleton and calcium; `levelGlow` turns a hormone level into a glow), and the GI ones (gut, gut-upper, mouth — the digestive tract framed three ways by `gutScene()`, which can fade parts — and pelvic-colon), and the Reproductive ones (male, female — the HuBMAP female organs in VisceralSystem100 — and breasts, from `/atlas/reproductive/breasts.glb`, placed with the scene's `offsets` as the atlas does; subfolder files have no lite copy), and the Special Senses ones (eye, visual-pathway, ear, hearing-pathway, taste, smell). Where the atlas reuses one mesh name for both sides (ossicles, temporal bone, cuneus), match the side on the parent's name in the chain. `BONE_MARKERS` in `scenes.js` hides the muscle-attachment patches drawn on the atlas bones. The axis models share one feedback solver, `src/data/simulations/endocrine-axis.ts`. `TagRows` (`graphics/tag-rows.tsx`) lays out the name tags under a 3D organ. Scene options: `slab` cuts the whole scene to a height band (the cord section); a group with `side` ('r'/'l') or `level` [from, to] is a clipped copy drawn on top (one-sided lesions, a cord segment); a `move` group's `pivotAt` (top/bottom/medial) and `axis` let the frame `turn` it in degrees (the knee kick).
* **The step**: `src/components/learning/simulations/simulation-step.tsx` — Predict (a normal checkpoint question, answered before the model runs the change), then Explore and Challenge, which unlock once the predictions are answered. Continue is enabled after the predictions. Predictions are recorded like `ask` checkpoints (memory, Review, first-try count).
* **Content**: each topic's predictions and step text, e.g. `src/data/topics/cardiovascular-physiology/simulations.ts` (`simulate()` helper in `build.ts`; added to the lessons by `withSimulation` in `lessons.ts`).
* **Sliders**: `slider.web.tsx` (a real range input on the web) and `slider.tsx` (drag on phones).
* **Simulations tab** (owner's request, 2026-10-18): Physiology has its own Simulations tab, like Anatomy's Atlas — on the HB2 Physiology course page (`hb-course.tsx`, `&tab=simulations`) and the Physiology subject page (`SubjectScreen` prop `simulations`). It lists every lesson simulation by topic (`src/components/learning/simulation-library.tsx`, `src/data/simulation-library.ts`); each opens on its own page, `/learn/simulation?lesson=<lesson id>` (`routes.simulation`), as practice (predictions there are not recorded).
* **Checks**: `tests/simulations.test.mjs` — every prediction's marked answer must match what the model shows, every scenario stays in range, and every challenge is unsolved at its start and solvable with its unlocked controls.
* Adding a simulation: write the model, its drawing, register both, then add a `simulate()` step with predictions to the topic. Bump the topic's `contentVersion` when steps are added, so half-finished lesson sessions restart cleanly.

## Study boosts (owner, 2026-10-28: "implement everything")

Details and rules: `docs/study-boosts.md`; pure rules checked by `tests/learning-boosts.test.mjs`.

* **Sure / Guessing** (`confidence-toggle.tsx` in every `QuestionSession`): optional, picked before checking; saved as `confidence` on the answer and the quiz attempt. A right guess grows the interval like a partial recall; sure-but-wrong costs extra ease (`confidentWrongEasePenalty` in `scheduler.ts`). Results: "How sure you were".
* **Daily 10** (`exam=daily`, run as a review), **2-minute sprint** (`exam=sprint`, `SPRINT_SECONDS`, only answered questions count) and **Confused pairs** (`exam=pairs`; wrong multiple-choice answers keep the option picked as `chosen`): Learn home tiles, rules in `src/data/learning/daily-practice.ts`, data in `src/data/daily-practice.ts`.
* **Daily quest** card on the Learn home (`daily-quest-card.tsx`, ticks in `src/data/daily-quest.ts` on this device for today): Daily 10, label a diagram, finish a lesson/quiz/sprint; +25 XP once a day (`practice:daily-quest:<day>`). XP, not coins (coin kinds are rules-limited).
* **Label it**: a third mode on every lecture diagram (`LabelBoard` in `figure-view.tsx`): pick a name, tap its pin; first tries are recorded against the part's spot question (`spotQuestionFor` in `src/data/figure-practice.ts`).
* **Memory map** on topic pages (`memory-map.tsx`): every concept as a square by lesson, coloured by state, filled by mastery.
* **Links to your other courses** at the end of a lesson's reading (`related-lessons.tsx`; shared key words across subjects) with "How do these link?" (Ask AI, `AiQuestionButton`).
* **Memory hooks** under every answered question (`memory-hook.tsx`, `src/data/memory-hooks.ts`, synced as `synced.hooks`), also on the memory map; "Share with friends" posts one to the feed (friends only).
* **Anatomy drills** (owner, 2026-10-28: learning where things are without reading lists): "Stack the layers" (order questions), "What gets hit?" (cases) and "Why is it there?" (flip cards) for every Gross Anatomy topic, in `src/data/anatomy-drills/<topic>.ts`, each item written from its named lesson's text (`tests/anatomy-drills.test.mjs` checks the words are there — do not add items the lecture does not support). Layers and cases run as `exam=drill` quizzes (ids `drill:<topic>:<kind>:<id>`, registered by `ensureDrillQuestions()`). Page `/learn/anatomy-drills`, topic-page card, Learn home tile. A "draw it from memory" mode is on hold (owner).
* **Only studied lessons** (owner, 2026-10-29): Daily 10, sprints and confused pairs use `studiedLessonIds` only.
* **Share outside the app** (owner, 2026-10-29): "Share outside the app" on answered questions (`QuestionCard`) and "Share this quiz" on Results (`components/learning/share-outside.tsx`): a picture with the GrAte Apex logo (`lib/share-card.ts`, content `data/share-card-rules.ts`, never the answer) plus a link to the same questions; signed-out visitors return to the link after signing in (`lib/return-to.ts` in the `_layout.tsx` guard). `tests/share-card.test.mjs`.

## Study from the basics up (owner, 2026-10-24)

* Every step-by-step lesson opens with **Start simple** (`StartSimple` in `interactive-layer.tsx`): the big idea (`description`), the lesson's own key words (`terms` of its learn steps and reading sections, at most six; lessons that name none use `src/data/key-words/<topic>.ts`, written from the lesson's own text — `tests/key-words.test.mjs` checks every word appears in its lesson and that no lesson is left without) and `objectives`. It is a card above step 1, not a step, so sessions in progress keep their place. `tests/start-simple.test.mjs`.
* **Explain it more simply** (`ExplainSimplyButton` in `ai-study.tsx`) under every learn step and every answered checkpoint: Ask AI with `autoAsk` asks for a from-zero explanation.
* HB2 lesson pages recommend the step-by-step version first ("New to this? Start here"); the reading is the notes to revise from.
* **Lesson order follows the lecture decks** (`tests/lesson-order.test.mjs` for numbered decks). Reorder by changing the `lessons` array only; lesson ids never change, so progress is kept.

## Laptop scrolling (2026-10-24)

`src/lib/web-scrolling.ts` (web only, started in `_layout.tsx`): page content ignores the mouse while scrolling (hover redraws caused 200–790 ms freezes), keyboard keys scroll the page without clicking first, and wide windows show a thin scrollbar (`Screen` passes `showsVerticalScrollIndicator` on desktop).

## HB1 lesson reading: counts, tables, abbreviations, fractions (owner, 2026-11-07)

* **Practice count = practice questions:** a lesson's "Practice · N questions" comes with the app (`HB1_PRACTICE_IDS`), its questions from `public/curriculum/<course>.json`. The service worker used to serve the saved bank first, so after a bank update the practice used the old one (Blood: 110 shown, 60 asked). Banks now come from the network first (`BANK_WAIT_MS` in `public/sw.js`; the saved copy only offline or when slow), and `hb-practice.tsx` fetches the bank again (`loadLegacyBank(…, { fresh: true })`, once per visit) when it lacks a listed question (`bankHasAll`). The practice header counts a matching round as its 4 questions. `tests/deploy-wiring.test.mjs`.
* **Tables** in lesson pages share the reading width by how much text each column holds (`src/data/table-layout.ts`, `LessonTable` in `legacy-blocks.tsx`); on phones they still scroll sideways. `tests/table-layout.test.mjs`.
* **Abbreviations** are spelled out the first time each section uses them (DNA, ATP and a few other very common ones once per lesson): `src/data/hb1-lessons/abbreviations.ts` (shared, per-course and per-lesson meanings), applied when a lesson opens (`hb1LessonBody`), so lesson files are unchanged. A new abbreviation in an HB1 lesson fails `tests/hb1-abbreviations.test.mjs` until it has a meaning there (or is listed in the test as not an abbreviation). `scripts/hb1-abbreviations-report.mjs` lists what is added.
* **Fractions:** lesson text may contain `<frac><n>numerator</n><d>denominator</d></frac>`, drawn as a stacked fraction (`Fraction` in `legacy-blocks.tsx`; plain text gets `a/b`). `src/data/hb1-lessons/fractions.ts` turns every `a ÷ b` and, in Algebra, Statistics and four other lessons (`SLASH_LESSONS`), tight `a/b` into fractions when a lesson opens (never units like g/mL, word pairs, sub/superscripts or ambiguous `ln x/x`). Write new formulas with `<frac>` or `÷`. `scripts/hb1-fractions-report.mjs` lists every conversion; `tests/hb1-fractions.test.mjs`.

## Start-up, saving and finishing without a connection (owner, 2026-11-04)

* **Blue start-up screen:** the app is ~13 MB of script (3.6 MB downloaded the first time; after an update only the files that changed, see "Updates download only what changed"; most of it is course content). `bootWatch` in `src/app/+html.tsx` (plain script, independent of the app) says "Loading…" after 8 s, offers Try again after 45 s or when the download fails (no "Repair" button: owner, 2026-11-04, learners are not the developers), and tells a too-old browser to update. `_layout.tsx` calls `window.__grateapexBooted()` to remove it.
* **Learners choose when to update** (owner, 2026-11-10: the app reloading itself after every deploy was annoying). `src/components/app-update-watcher.tsx` compares the running entry script with the live site's (soon after opening, on returning to the app, every 5 minutes) and shows **Update ready** with what is new, **Update now** and **Later**; on lesson, quiz and battle pages (`BUSY`) only a small chip. Nothing reloads the app except `applyAppUpdate()` (`src/data/app-update.ts`, the learner's Update now); a new service worker only asks for a check (`grateapex:update-check` in `+html.tsx`). "Later" lasts for the visit; Settings → Help → App updates has Update now, Check now and What's new. **When you push something learners will notice, add an entry at the top of `public/whats-new.json`**: a unique id, the date, a title (≤ 48 characters) and 1–3 plain points (≤ 120 characters, no file names or code). The popup shows the live file's entries the running version lacks; with none it says "Small fixes and improvements." `tests/app-update.test.mjs`.
* **Why start-up was slow, measured** (owner, 2026-12-05: "the whole UI has become super slow"): headless Chrome with the CPU throttled 4× (a mid-range phone) took ~9 s to first content even with the script cached, ~13 s cold; the script grew from 12.6 MB (Nov) to 14.4 MB. Cost is JavaScript execution (every topic is built at import: `curriculum.ts` → `topics/index.ts`), parsing, then layout. The two extra Firebase projects cost only ~60 ms; the memory model ~13–38 ms. Two fixes: (1) **HB1 lessons are a lazy chunk** — only `legacy-study.ts` imports `data/hb1-lessons` and it does so with `import()` (the list and body loaders were already async). Keep it that way: any other static import of `data/hb1-lessons` puts ~4 MB back in the start-up script. (2) **Hidden pages are frozen** (`FreezeWhenBlurred` in `app-tabs.web.tsx`, from `useIsFocused`): every page is a tab screen and visited ones stay mounted, so they used to re-render on every XP/history/progress change; `lazy` + `freezeOnBlur` + no tab fade in both `app-tabs` files. The memory model is also extended per answer (`extendMemoryModel`, equal to a rebuild: checked on 32,200 comparisons) instead of replaying the whole history. `app-data-failover.ts` `request()` times out after 8 s and is not retried for 60 s after a failure (before, a slow `/api/battle` stalled every learning read/write). **2026-12-06 ("responsiveness is really slow")**, measured on a local build with a stand-in learner holding 5,000 answers, CPU throttled 4×: the first Study visit blocked the page ~1.7 s (longest freeze ~0.7 s), now ~1.15 s (~0.4 s); start-up blocking ~3.5 s → ~3.2 s. Fixes: `useAchievements` (`achievements-store.ts`) works the achievements out once per change for every component that asks (the watcher, `ExperienceSync` and `useThemeLocks` each recomputed them from the whole history); `gross-atlas-questions.ts` hashes each option once instead of inside the sort comparator (same options, checked byte for byte); `getSourceFile` uses an index; `question-history.ts` writes the history back at start-up only when it repaired something. **Not done (bigger project):** lazy-loading each topic's lessons and questions; the question index, concept index and memory model need them synchronously, so it needs async lookups first.
* **Phones: no JavaScript animation that never stops** (owner, 2026-12-06: "responsiveness of mobile device is still slow"): with a phone-sized screen and the CPU throttled 6×, a phone sitting on Study was ~37% busy because the streak flame's flicker (`Flame` in `streak-widget.tsx`) was driven by Reanimated, which on the web sets styles from JavaScript every frame, so every tap waited behind it. On the web the flame now uses CSS animations of transform and opacity only (`CssFlame`, keyframes injected once; `prefers-reduced-motion` stops them); phones keep the Reanimated version (`AnimatedFlame`). Idle Study ~37% → ~20% busy in headless Chrome (about 10% of that is the CSS flicker itself in software rendering; with it stopped, ~10%), and first Study tap ~2.4 s → ~1.6 s of blocked page. For a new endless animation on the web, use CSS keyframes (transform/opacity), not `withRepeat`.
* **Pages are got ready in idle time** (owner, 2026-12-06: "after tapping there is a big delay before the screen opens"): every page is its own script, downloaded and started only when first opened, so on a phone the first tap on each page waited for the download and for its code to start. `src/lib/warm-pages.ts` (`warmPagesSoon`, called from `_layout.tsx`) loads the pages in `WARM_PAGES` (Study, Feed, course, lesson, topic, quiz, practice, You, Connect, Explore, results) one at a time in idle time from 5 s after start-up, through expo-router's own route loader (`store.routeNode` … `loadRoute()`, the same one opening a page uses), drawing nothing. Measured with a 4G-like connection and the CPU throttled 4×: first open of a course page ~0.8 s → ~0.55 s, Feed ~0.7 s → ~0.3 s; pages already opened were unchanged. `tests/warm-pages.test.mjs` checks every listed page file exists. Still slow on a first visit: drawing a big page (Study, a 70-lesson course) itself; an outline shown first (`useDeferredValue`) did not open pages sooner, so it was not kept.
* **Taps that opened nothing** (owner, 2026-12-06: "when I tap Biochemistry on Study nothing opens … tap Show in Settings and nothing shows"). Three causes, all fixed: (1) `src/lib/web-scrolling.ts` made a page ignore the pointer for 150 ms after it scrolled, meant for mouse hover; on a phone a finger moves a little while tapping, so taps were dropped — now mouse and trackpad only (`MOUSE` media query). (2) A page script whose download stalled (weak connection) left a blank page forever, and the router shared that stalled download with every later tap: `src/lib/page-loads.ts` (`installPageLoadWatch`, run at the top of `_layout.tsx`) wraps the loader, starts a second download (`?retry=1`) after `RETRY_AFTER_MS`, and `PageLoadingNotice` shows "Opening…" for downloads started by a tap, then "Try again" after `SLOW_AFTER_MS`; warm-up loads (`loadQuietly`) are never shown and warm-up is skipped on slow connections or data saver. (3) `public/sw.js` saved all ~100 files of a new version at once when the app opened after a deploy, filling the phone's connection; now one file at a time at low priority (`saveOneByOne`), page chunks not at all on slow connections, and install saves only the start page's files (`{ pages: false }`). `tests/page-loads.test.mjs`, `tests/app-update.test.mjs`.
* **Updates download only what changed** (owner, 2026-12-06: "after an update the whole app does not download again"): Expo puts every shared module in one `__common` script, and module ids were numbers given in order, so any change renamed it and every learner downloaded ~3.2 MB again after each deploy. Now (1) `metro.config.js` makes each module's id from its file path (`createStablePathIdFactory`), and (2) `scripts/split-common-chunk.cjs` splits the shared script into files that keep their names until their own code changes: `__vendor`, `__vendor-firebase`, `__e-vendor-*` (libraries), one `__c-<topic>` per topic (its `topics/<topic>/` folder plus `teaching/`, `textbook-notes/`, `textbook-refs/`, `key-words/`, `anatomy-drills/`, `figures/` and `figures/pictures/` files of the same name), `__c-simulations`, `__c-gross-atlas-manifest`, with the app code left in `__common`. The entry script is now ~11 KB. Expo has no setting for this: `scripts/patch-expo-chunks.mjs` (package.json `postinstall`, so it runs on every `npm install`, here and on Vercel) adds one line to `@expo/metro-config`'s `serializeChunks.js`; after an Expo upgrade it warns if it cannot (then the app builds as before) and `tests/split-chunks.test.mjs` fails. Measured: a deploy changing one component and one lesson text renamed 2 of 45 start-up files (741 KB compressed to download instead of 3.6 MB); a content-only change downloads only that topic's file. The update watcher (`app-update-watcher.tsx`) compares all start-up script names (entry and `__*`), because a content-only update no longer changes the entry script. Start-up also got faster (4× CPU throttle: ~3.6 s → ~2.5 s of blocked page).
* **Broken browser storage:** when Firebase's IndexedDB copy fails (full, blocked, "INTERNAL ASSERTION FAILED"), `src/lib/firebase.ts` keeps Firestore in memory for a week (`grateapex_firestore_memory_until`), reloading once only on `/` or `/login`.
* **Never wait for the server when finishing or leaving:** Save & exit (`saveQuizDraft`, `getQuizDraft` fall back to the device copy after 4 s), handing in (Apex coins, topic-completed events and the learning-event cloud merge run in the background). A failed hand-in shows its message where the learner is (finish card, scrolled to the top).
* **Typed answers:** a leading "a" is an article like "the"/"an" except in labels ("A band", "A and B": `A_LABEL`), and singular/plural match ("ketone"/"ketones"; `singularOf` in `typed-answer-forms.ts`).

## Ask AI and AI Flashcards (every lesson)

Every lesson has an "Ask AI" tab (questions answered from the lesson's own text) and an "AI Flashcards" tab (question-and-answer cards the AI writes from the lesson, studied with the same spaced repetition as the normal flashcards). Both are on `src/app/learn/lesson.tsx` and `src/app/learn/hb-lesson.tsx`.

* Providers, tried in order (same chain as Apex AI): any OpenAI-compatible service, Groq by default (`CHAT_API_KEY`, optional `CHAT_API_BASE`, `CHAT_MODEL`), then Gemini 3.1 Flash-Lite (`gemini-3.1-flash-lite`, change with `GEMINI_MODEL`). If one is missing or fails, the next answers.
* Models are chosen by `api/_ai-models.mjs` (both AI functions): a retired model is replaced by the best one the key can use (it asks the service's model list), and an overloaded Gemini model is followed by other Flash models. Groq retired `llama-3.3-70b-versatile` on 2026-10-19, which stopped all AI until this was added. Vercel logs show "AI answered with <model>". Tested by `tests/ai-models.test.mjs`.
* The Gemini key never goes in the app. `api/ai.mjs` (a Vercel function, like `api/push.mjs`) checks the learner's sign-in token, limits requests per learner, and calls the providers. Set `CHAT_API_KEY` and/or `GEMINI_API_KEY` in Vercel → Settings → Environment Variables, then redeploy.
* `src/lib/ai-study-api.ts` calls it; `src/data/ai-study.ts` turns a lesson into plain text and handles saved cards (kept on the device, key `grateapex_ai_cards:<lesson id>`); `src/components/learning/ai-study.tsx` holds the two panels.
* `expo start` does not run `api/`, so the AI shows a friendly "runs on the live app" message in a local preview. To try it locally use `vercel dev`, or set `EXPO_PUBLIC_API_BASE` to the live site.
* `tests/ai-study.test.mjs` checks every lesson produces text for the AI.
* **AI while studying** (`src/components/learning/ai-explain.tsx`, `api/ai.mjs` mode `explain`):
  * Every wrong answer in a quiz, review, HB practice or past paper (`QuestionCard`) has "Explain my mistake with AI"; the results page has "Explain with AI" on every answer. It explains from the lesson's lecture text (`src/data/ai-context.ts` finds it from the question's `lessonId`), with follow-up questions.
  * The Read page of both lesson screens has a floating "Ask AI" button (`AskAiFab` in `ai-study.tsx`) that opens Ask AI without leaving the page: on a computer (window 1024 px or wider) in a panel docked on the right, like Ask Gemini in Chrome (owner, 2026-10-19; `src/components/side-panel.tsx`, drawn by `SidePanelHost` in `app-tabs.web.tsx`; the page moves over and stays scrollable, and the panel closes when the learner leaves the lesson); on phones and narrow windows in a sheet. While the panel is open, layouts use the page's real width, not the window's (`useLayoutWidth` in `src/components/side-panel-store.ts`, used by `Screen`, `Columns`, `CardGrid` and `hb-lesson.tsx`), so the lesson becomes one column beside the panel instead of being squeezed or pushed over (owner, 2026-10-20). **A layout that changes with this width must keep the same views and change only their styles** (`Columns` in `screen.tsx`): a different tree per width rebuilt the lesson when the panel opened, so "Explain it more simply" closed the panel it had just opened on 1024–1290 px windows, and a half-typed answer was lost (owner, 2026-11-12; `tests/side-panel-layout.test.mjs`).
  * Flashcards (term cards and AI cards) show "Ask AI about this card" once flipped.
  * **Recall steps ("in your own words")** in the interactive lesson have a box to type the answer (owner, 2026-10-20). "Check my answer" sends it to `api/ai.mjs` mode `grade`, which marks it against the lecture slides first, then the model answer (`api/_grade.mjs`, `tests/ai-grade.test.mjs`): a verdict, short feedback, the slide points missing, and anything beyond the slides. The learner still picks the rating (the AI's is preselected), so Review works as before. Enter makes a new line in that box.

## Apex AI (general AI chat, outside lessons)

`/learn/chat` (`src/app/learn/chat.tsx`) is a general AI chat, linked from the Learn home. It calls `/api/chat` (`api/chat.mjs`) through `src/lib/ai-chat-api.ts`, with its own per-learner allowance (120 requests / 10 min) separate from the lesson AI.

* **AI chat history** (owner's request, 2026-10-20): every AI chat is saved to the learner's account in `users/{uid}/tutorChats` (existing rules, nothing to deploy) and listed under **Recent AI chats** on this page, with a filter (Study, Lessons, Explain, Voice). Apex AI, Ask AI in a lesson (`AskAiPanel`, which also lists that lesson's recent chats, read by id prefix), "Explain with AI" threads and Voice tutor transcripts (saved when the call ends) all save themselves. Any of them except a voice call can be opened here and continued. The id prefix gives the kind (`tc_`, `la_<lesson>_`, `ex_`, `vt_`) and the first saved turn is a `{ role: 'context' }` note with the lesson / question: `src/data/ai-chat-history.ts` (pure, `tests/ai-chat-history.test.mjs`) and `src/data/tutor-chats.ts`.
* Providers, tried in order: any OpenAI-compatible service (`CHAT_API_KEY`, optional `CHAT_API_BASE` default Groq, optional `CHAT_MODEL`), then Gemini (`GEMINI_API_KEY`, optional `GEMINI_CHAT_MODEL`). If the first is rate-limited or down, the next answers. Set at least one key in Vercel, then redeploy.

## Four Firebase projects (added by Codex, Nov–Dec 2026; owner, 2026-12-06: "update yourself")

The app talks to four Firebase projects. Details: `docs/app-data-failover.md`, `docs/live-quiz.md`.

* **`grate-apex` (main)** — accounts, profiles, posts, chats and every other social collection, plus normal learning and leagues. `src/lib/firebase.ts` (`db`, `auth`); server `FIREBASE_SERVICE_ACCOUNT`; rules `firestore.rules`.
* **`grate-apex-live`** — the XP-battle database and the first fallback for learning and leagues. It no longer holds Live Quiz data (2026-12-12). `src/lib/live-quiz-firebase.ts` (`liveQuizDb`, `EXPO_PUBLIC_LIVE_QUIZ_FIREBASE_*`); server `LIVE_QUIZ_FIREBASE_SERVICE_ACCOUNT`; rules `firestore.live-quiz.rules`.
* **`grate-apex-2`** — Live Quiz's **only** home (owner, 2026-12-12: "keeping grateapex2 for grateapex live exclusively"). Every quiz action runs there (`handleLiveQuiz` in `api/_live-quiz.mjs`), nothing is copied to `grate-apex-live`, and a quota error tells players to try again after 08:00 GMT. Never learning, leagues or battles. Exported as `liveQuizBackupDb` (`EXPO_PUBLIC_LIVE_QUIZ_BACKUP_FIREBASE_*`); server `LIVE_QUIZ_BACKUP_FIREBASE_SERVICE_ACCOUNT`; rules `firestore.live-quiz-backup.rules`.
* **`grate-apex-3`** — the last-resort fallback for learning, leagues and battles (no profiles or social data) and the home of the route marker `systemStatus/database`. `src/lib/grate-apex-3-firebase.ts` (`grateApex3Db`, `EXPO_PUBLIC_GRATE_APEX_3_FIREBASE_*`); server `GRATE_APEX_3_FIREBASE_SERVICE_ACCOUNT`; rules `firestore.grate-apex-3.rules`.

**Routing** (`src/data/app-data-failover.ts` on the app side, `api/_app-data.mjs` on the server, reached through `api/battle.mjs` actions `app-data-client-token`, `activate-app-data-fallback`, `save-app-league-row`, `get-app-league-entry`): learning and leagues start on main, move to Live and then to `grate-apex-3` only after the server itself confirms a Firestore quota error (429 / RESOURCE_EXHAUSTED); battles start on Live and move to `grate-apex-3`. Devices follow the shared route marker and sign in to the other projects with custom tokens. The route never moves back to main by itself. The `EXPO_PUBLIC_*` values are read at build time, so Vercel needs a redeploy after they change. Never send learning, league or battle data to `grate-apex-2`; a new learning collection needs rules in the Live and `grate-apex-3` files too.

**Leagues across projects** (owner, 2026-12-06: "people … see the league they are in, not an old league they have already progressed" and "fix the error messages that show when leagues fail to save"): every project keeps its own copy of a learner's league (main `users/{uid}.league`, backups `leagueEntries/{uid}`), so a copy that is not updated shows an old league. Rules now kept:

* A backup's league entry is only ever written through `putLeagueEntry` (`api/_league-store.mjs`): an entry from an older week is ignored, and in the same week a device changes the XP figures, never the tier or last result (a device whose profile is stale used to put last week's league back). A league row goes into the tier the project already holds for that learner (`writeLeagueRow` in `_app-data.mjs`).
* **No routine copies between projects** (owner, 2026-12-12): learning records (`learningBackupDatabases`, `downstreamLearningDatabases` return nothing), league rows and tables (`saveMyTableRow`, `/api/league`, `saveAppLeagueRow` write only the project in use) and battles (`mirrorDb = null` in `api/battle.mjs`) stay where they are written; they were using up the backups' free daily writes. `tests/firebase-project-split.test.mjs`.
* When the server settles a week on a backup it copies the result into main's `users/{uid}.league` only (`mirrorLeagueResults` in `api/leagues.mjs`), because the app reads main's copy too; main's leftovers settled with it go into that same backup. A main settlement copies nothing. Report field `mirrored`.
* An app on a backup picks the newest league of the backup's copy, what the device last knew and the saved profile (`newestLeagueEntry`, `readFallbackProfile` in `src/data/leagues.ts`); if none is from this or last week it asks the server (`get-app-league-entry`, `appLeagueEntry`, reads every project). A learner is put in Bronze only when every project was read and none has a league; otherwise the card says it is checking.
* Saving a league row never shows a message (it is kept and retried; console only). Loading shows only calm text (`leagueNotice`) and retries by itself; raw server messages ("Slow down a little.", "The GrateApex 3 server account is not connected yet.") never reach the card.
* **Which copy wins in the same week** (owner, 2026-12-06: promoted to Ruby but still saw Sapphire): a copy that carries last week's result (`prev.week` is the week before; only the server's settlement writes it) outranks one that merely joined the week at the tier a device remembered (`leagueTrust`, `newerLeagueEntry` / `putLeagueEntry` on the server, `newestLeagueEntry` in the app). The daily 09:00 run (`/api/leagues?retry=1`) first copies every learner's current league from main into the backup the app reads now, none on the main route (`syncLeaguesToBackups`; `?sync=1[&dry=1]` runs it by hand with the cron secret), so an old copy is put right within a day. The service account and `CRON_SECRET` in `.env.server` were refused by Google / the live site on 2026-12-06 (rotated?), so production data could not be read from this computer; make a new key before running admin scripts.
* **A week settled while the app ran on a backup** (owner `originate`, 2026-12-06: promoted at the end of the week of 2026-11-23, still Sapphire; the card read the third backup: week 2026-11-30, Sapphire, no result): the backup settlement only handles learners the backup holds, so anyone whose app never saved there stayed unsettled in main and later got a copy that rejoined the new week at the old tier. Now the settlement of a week on a backup also settles the learners still waiting in main (`settleLeagueWeek(..., { skipIds })`, skipping those the backup already settled) and copies the result into that backup and main; an app on a backup that sees main's copy still on last week (or its own copy without a result) asks for that settlement (`requestLeagueSettlement`, at most every 30 minutes). The league card's "Details" line shows the project read, the league week, the last result, the account copy and main's copy: use it first when a learner reports a wrong league. A week that is no longer the most recently ended one is settled only by hand (`/api/leagues?week=YYYY-MM-DD` with the cron secret).
* `tests/league-route-consistency.test.mjs`.
* **Quota used up by league work** (2026-12-12: grate-apex-3 out of its free daily reads every morning; Vercel showed ~14,000 "Learning-data league backup failed: Quota exceeded" on `/api/league` and ~7,500 "League settling failed … grate-apex-3 … runQuery failed (429)" on `/api/leagues` in a week). Causes and the rules now kept: (1) a learner-asked settlement reads the whole week (all league entries twice, XP, main's leftovers), and apps asked whenever their copy showed last week, so one week was settled again days later; the server now runs one learner-asked settlement per week per hour (`claimLearnerSettlement`, marker `systemStatus/leagueSettlement` in the project it runs on, `skipped: 'recently-settled'`), and a device asks at most every 30 minutes (`requestLeagueSettlement` returns null otherwise; the promotion watcher no longer asks on every check). Cron runs are never held back. (2) When `/api/league` answered with an error, every app read the whole tier from the main project (up to 400 profiles plus scores per look), which kept main out of reads too and showed main's out-of-date copy on a backup route; the app now reads Firebase itself only when no league server answers (404/405/`not-configured`), never on a backup route, and shows the calm "slow to load" text otherwise. (3) `appDataRoute` keeps the route marker for a minute per project (`ROUTE_CACHE_MS`; `activateAppDataFallback` always reads it fresh). (4) `/api/league` keeps a backup's table like main's. `tests/firebase-quota-league.test.mjs`.

## Gifts between friends (coins and XP boosts)

XP itself is never transferable; Apex Coins and XP boosts are, between friends (each follows the other).

* **Coins:** `sendApexCoins` / `claimIncomingCoins` in `src/data/apex-coins.ts`, Firestore `coinTransfers` (from the Apex Coins card on Profile).
* **Earning and the coin log** (owner, 2026-10-25): +10 per lesson completed the first time (`awardLessonCoins`, called by `completeLesson`), +10 per Apex Challenge, +5 per finished topic. Every coin in goes through `credit()`, which writes `users/{uid}/coinLog/{kind}_{ref}` in the same transaction; `firestore.rules` (`coinsChangeOk`, `coinEntryOk`) lets the balance rise only by one new, checkable entry (lesson completion, Apex attempt, topic, gift claimed, refund of a logged `spend_`). Spending writes a `spend_` entry. Until those rules are published the old rules refuse coinLog and `credit()` falls back to the plain update. Check the rules with `tests/rules/coins.rules-test.mjs` on the emulators.

* **Coins for earlier lessons** (2026-10-31): lessons finished before coins existed, or whose reward failed, paid nothing, so many learners showed 0. `catchUpLessonCoins` (started by `components/coin-gain-float.tsx` 20 s after sign-in) pays 10 once for each completed lesson without a `lesson_` coin entry, one at a time; settled lessons are remembered on the device. Coins earned show a gold "+10 Apex Coins" pill (`onCoinsGained`).
* **Boosts:** `src/data/boost-gifts.ts`, Firestore `boostTransfers`. The boost leaves the sender's inventory (`takePowerup` in `powerups.ts`) and arrives as a `gift` power-up (timed or single-use, same multiplier and duration). Document id `<from>_<to>_<day>_<n>` lets the rules allow at most 3 boosts per friend per day. Gift from Achievements → Boosts, or "Gift a boost instead" on the coins sheet (`src/components/gift-boost-sheet.tsx`). **The boost running now can be gifted too** (owner, 2026-10-31: "gifting a boost does not work" — since boosts start the moment they arrive, the running one was often a learner's only boost and could not be given): `takeRunningBoost` (`RUNNING_BOOST_ID`) stops it for the sender and sends the time left as a timed boost (at least `MIN_GIFT_SECONDS`); if the send fails it comes back and runs again. Before sending, the app checks both follow documents and says which side is missing; it tries the day slots either side of today too (the rules use the server's day). `tests/powerups-autostart.test.mjs`.
* **Arrival:** `src/components/coin-gift-sync.tsx` (in `_layout.tsx`) collects both every few minutes and shows "Gifts from friends"; `api/push.mjs` kind `gift` alerts the friend's devices.
* The `boostTransfers` rules are in `firestore.rules`: deploy the rules after changing them.

## Streaks (learning and friend), freezes and restores

Rules in one pure, tested module: `src/data/learning/streak-rules.ts` (`tests/streak-rules.test.mjs`).

* **Learning streak** (`src/data/progress.ts`): any learning activity keeps it — a lesson (even one done before), any quiz, review, practice, Apex, battle, question of the day, or a flashcard session (`markStudyActivity`). A whole calendar day with none ends it at midnight: the shown streak becomes 0 and the old one is kept as `lostStreak`.
* **Freezes:** 5 lessons completed in a week (Monday–Sunday) earn one, up to 2 stored (`streakFreezes`, `freezeWeeks`). One is used automatically for each missed day.
* **Restore:** within 3 days of losing it, for 100 Apex Coins (`restoreStreakWithCoins` in `apex-coins.ts`; coins are given back if it fails). The old streak continues, including any study done since.
* Saved with the progress (`progress/{uid}`: `streak`, `lastActivityDate`, `streakFreezes`, `freezeWeeks`, `lostStreak`) and on `scores/{uid}` (`streak`, `streakDay`, `streakFreezes`) so friends see it lapse.
* **Friend streaks** (`src/data/friend-streaks.ts` rules, `src/data/friend-streak-store.ts` loading): days on which both friends **stumped each other** in their chat (owner's rule, 2026-10-18), from the chat's last 400 days. Days before `STUMP_STREAKS_FROM` (2026-10-21) count when both sent any message, so streaks that existed at the switch were kept; do not move that date backwards. Group stumps do not count toward a pair's streak. A missed day can be covered by either friend with freezes (one per day) or 100 coins; covered days are shared in `friendStreaks/{chatId}`. Shown in the chat header, the chats list and Social → Friend streaks; the chat shows "at risk" and "restore" notes (`components/chat/friend-streak-notice.tsx`).

## XP battles (owner, 2026-10-26)

Connect → Battles. A live race for two, refereed by the server so nobody can fake a score.

* **Rules** (`api/_battle-rules.mjs`, the only place they are applied; `src/data/battle-race-rules.ts` copies the numbers for labels): the challenger picks 10, 20 or 30 questions, a difficulty (Mixed, Easy, Medium, Hard) and topics. The invite expires after 5 minutes; then both press Ready in the room and a 3-2-1 starts them together. No clock per question: a tap is marked at once and the next question follows. Right +5 XP, wrong −1, skip 0. Most XP wins; level on XP → whoever answered every question first. Leaving the page (or 90 s without answering) finishes you where you are. No question twice in a battle. Nobody's XP is taken: each keeps what they scored (never below 0, awarded once as `quiz:battle-room:<id>`), the winner +20. Battle tiers Bronze → Apex from battle points (win 3, +1 on Hard, +1 for 30 questions; draw 1).
* **Server**: `api/battle.mjs` (actions create, accept, decline, ready, answer, leave, get, mine) runs `server/battle-referee.mjs` with the service account (`FIREBASE_SERVICE_ACCOUNT`). Firestore: `battleRooms/{id}` (questions without answers, both sides' progress, the result; answers revealed once it is over), `battleKeys/{id}` (answers, server only), `battleStats/{uid}` (record, points, tier, last 15). Rules in `firestore.rules` (**need publishing**: until then the room page asks the server every 2.5 s instead of listening, and Connect asks once).
* **Questions**: `public/battle-bank/<course>.json` and `index.json`, built by `node --import ./tests/register.mjs scripts/build-battle-bank.mjs` from this app's topic questions (every published topic, e.g. Fatty Acid Biosynthesis) plus the past questions (HB2), or the original banks (HB1). Single-answer multiple choice only, no pictures. **Rerun it after changing questions**: `tests/battle-bank.test.mjs` fails until you do. The battle picker reads `index.json`, so it offers exactly what the server can serve.
* **App**: `src/data/battle-rooms.ts` (calls and live listeners), `src/components/social/battle-room.tsx` (invite, lobby, countdown, race, results with answers and rematch), `src/components/social/battles-card.tsx` (picker, open rooms, recent, earlier). `/social/battle?room=<id>`; `?id=` still opens battles from before (each played in your own time). Pushes: `api/push.mjs` kinds `race`, `race-accepted`, `race-result`. `expo start` has no `api/`, so battles say they run on the live app in a local preview.
* Tests: `tests/battle-race.test.mjs` plays whole battles against the referee with an in-memory database.

## Stories (Instagram-style)

Stories live in `users/{uid}/stories` (rules already allow them; nothing to deploy). The data is in `src/data/community.ts` (`listLiveStories`, `createCommunityStory`, `STORY_BACKGROUNDS`), the strip of rings and the composer are in `src/components/social/social-activity-feed.tsx`, and the full-screen viewer is `src/components/social/story-viewer.tsx`.

* Tap right / left for next / previous, hold to pause, swipe sideways to change person, swipe down to close; it carries on to the next person; arrow keys, Space and Esc work on the web.
* A photo's timer waits until it has loaded. Web videos drive their own progress bar; on phones a video shows its still frame for 15 seconds.
* Text-only stories can have one of six background colours (saved as `bg`).
* "+" on your own ring always adds another story.
* **Replies** (owner, 2026-10-31, like Instagram / WhatsApp status): a friend's story has a reply box and quick reactions (`STORY_REACTIONS`); the story waits while you type. A reply is a message in your private chat with them carrying `share: { kind: 'story', id, text, img | bg }` (`src/data/story-replies.ts`), drawn as "Replied to your story" with a thumbnail. Only friends (chats are between friends); no rules change.

## Apex Wrapped and feature use (owner, 2026-12-12)

"Apex Wrapped" is the learner's year as story pages at `/wrapped` (`src/app/wrapped.tsx`, hidden tab): lessons, questions and accuracy, longest streak, strongest area (and, privately, the weakest), league and battles, the five most-used features, "Not tried yet" with Try it buttons, and a share picture (`wrappedShareCard` in `src/data/wrapped-rules.ts`; never the weakest area or what is not tried yet). The Study page shows its card from Dec 16 to Jan 10 (`wrappedSeason`); Profile links to it all year. All numbers come from what the device already keeps: no extra Firebase reads.

* **Feature use**: `src/data/feature-use-rules.ts` (pure: the catalogue `FEATURES`, `featureForRoute`, the tally) and `src/data/feature-use.ts` (store). `src/components/feature-use-watcher.tsx` in `_layout.tsx` counts the page opened, at most once per feature every 20 minutes; `sendStump` and `createCommunityStory` count stumps and stories. Each device keeps its own counts under `synced.featureUse` (`{ devices: { <deviceId>: { at, uses: { <feature>: { n, last } } } } }`, newest 5 devices), merged by taking each device's larger count, written at most every 10 minutes and when the web page is hidden.
* **Before the tally**: `backfillCounts` fills in older use from the quiz history, completed lessons, battle XP keys, focus sessions and scheduled flashcards; the larger of tally and backfill counts. AI chats, groups and messages count only from the release.
* Adding a page: give it a feature in `FEATURES` and `featureForRoute`, or it is not counted. Tests: `tests/feature-use.test.mjs`, `tests/wrapped.test.mjs`.

## Progress system

GRATEAPEX has persistent progress using AsyncStorage.

Progress includes:

* XP
* level
* streak
* lessons completed
* completed lesson IDs
* subject progress
* last activity date

Lesson completion should:

1. Prevent duplicate XP for an already completed lesson.
2. Add the lesson ID to completed lessons.
3. Increment lessons completed.
4. Increase the relevant subject progress.
5. Update the streak.
6. Add XP.
7. Persist the updated progress.
8. Notify the UI so the current screen immediately reflects the new state.

Do not break duplicate-completion protection.

## Lesson system

The lesson screen should show a completion state after the learner completes a lesson.

After completion, the learner should be able to:

* See "Lesson Completed"
* See the XP earned
* Take the lesson quiz when a quiz exists
* Return to the course

Lesson pages should be scrollable.

Important content should not be hidden behind bottom navigation.

**"Built from: …" on every lesson** (owner, 2026-11-14: learners could not tell which lecture slides a lesson came from): `LectureSource` (`components/learning/lecture-source.tsx`) shows e.g. "Built from: CIRCULATION 1 (slides 41–58)" on topic-page lesson cards, HB1 course-path cards, the "How do you want to study" screen and both lesson page headers. HB2 lessons: `lessonLectureLabel` (`src/data/lesson-lecture.ts`) from the lecture files their sections cite (file name without extension; slides at most `SPAN_GAP` = 4 apart join one span). HB1 lessons written in the app: their `source` (meta `lecture`). `tests/lesson-lecture.test.mjs`.

**Cardiovascular Physiology lessons are named after their deck** (owner, 2026-11-17): the lesson title starts with the lecture it comes from, then what it covers in brackets: Circulation 1, Part 1 to Part 5 (the 112-slide deck spans five lessons), then Circulation 2, 3, 4 and 5 (one lesson each), e.g. "Circulation 1, Part 3 (Cardiac Output and Its Control)". Only the titles in `lessons.ts` changed; lesson ids are the same, so progress is kept.

**Bold, highlights, bullets and numbers in lesson text** (owner, 2026-11-17: "add bullets and numbering in the lessons as well as highlighting [and] italicising important stuff, so … they are able to identify the key points"): teaching paragraphs (`data/teaching/`), lecture paragraphs and key points may use `**bold**` (key terms and numbers), `*italic*` (a contrast: *not*, *before*), `==highlight==` (the one line to remember in a section) and list lines after a `\n` (`- item`, `1. item`; numbers are counted by the app). `src/data/lesson-marks.ts` parses them; HB2 lesson pages turn them into `<b>`, `<i>`, `<mark>` and `ul` blocks (`markedBlocks` in `hb2-study.ts`; `<mark>` is drawn by `Rich` in `legacy-blocks.tsx` with `accentSubtle`), the Read tab draws them with `MarkedText` (`components/learning/marked-text.tsx`), and Ask AI, the Explore picks and the onboarding demo strip them (`stripMarks`). Text without marks looks as before. Done for the whole Cardiovascular Physiology topic (all 90 sections; every fact kept, only list connectors such as "and"/"First," dropped). `tests/lesson-marks.test.mjs` checks every mark is closed in every topic and that every Cardiovascular section is formatted; `tests/teaching.test.mjs` allows the marks but no other markup.

## Quiz system

**A lesson's quiz and practice ask only that lesson's questions** (owner, 2026-11-14: learners got questions from other lessons). The lesson quiz (`scope: lesson` in `selection.ts`) no longer tops up from earlier lessons (the one-per-concept pass let them fill up to half the quiz): its quiz bank first, then its own step-by-step checkpoints. The topic quiz asks only about studied lessons (`studiedLessons`). HB1 lesson practice uses only its `qids` (`lessonQuestionTest`); `scripts/hb1-review/lesson-sets.mjs` gives a question claimed by several lessons (a shared `pastTopics` / `pastSets`, e.g. Female, Male Reproductive and Embryology all on "embryology") to the one lesson whose text it matches best, or to none (`practice-owner.mjs`; it stays in past papers, By topic and the custom quiz). `tests/content.test.mjs` and `tests/hb1-lessons.test.mjs` check both.

The quiz system currently supports:

* Multiple-choice questions
* Answer selection
* Instant feedback
* Submit-at-end mode
* Score calculation
* Timer
* Retaking quizzes
* Practicing wrong answers
* Tracking wrong question IDs
* Tracking incorrect concepts
* Results screen

Do not remove these features when modifying the quiz system.

## Quiz results

The results screen is intended to show:

* Score
* Strengths
* Areas needing improvement
* Learning remark
* Time-related feedback
* Practice wrong answers
* Retake quiz
* Return to course

Learning remarks use persistent usage tracking so the same remark should not unnecessarily repeat when alternatives are available.

## Course content rules

**True/false questions are plain statements** (owner, 2026-10-20). Practice sets turn some multiple-choice questions into true/false with `trueFalseStatement` (`src/data/true-false.ts`, used by `buildLocalPractice` and `buildPractice`): "Which enzyme type removes water from its substrate?" + "Hydrolase" becomes "Hydrolase is the enzyme type that removes water from its substrate." A question that does not read well as a statement is not turned into true/false. Never write "For “…”, the answer is “…”", and never put "— the answer is …" inside an assertion (the 140 such biochemistry assertion–reason questions were rewritten; the 25 whose reason only repeated the answer are now plain true/false). `tests/true-false.test.mjs`.

**Answer options must not give the answer away** (owner, 2026-10-20: "the most worded answers tend to be the correct answers"). Write every wrong option as long and specific as the right one (same structure, a swapped term, a plausible qualifier) and vary which option is longest. `tests/question-option-lengths.test.mjs` fails if a correct option is 1.5× longer than every wrong one, if the answer is the longest option in more than a quarter of a topic's questions or more than 15% overall (owner, 2026-10-20: "30% is still too much, make it 15%"), or if a question repeats an option. Diagram questions use the diagram's own labels and are exempt.

All supplied files for a topic are merged; none is treated as the single authoritative file. Where sources disagree, keep both versions (topic `discrepancies` and a "check" note) instead of correcting them. Material added to a deck after the lecture (speaker notes, comments, pasted images) is labelled as an annotation and is not used in quizzes until confirmed.

## Navigation

Web navigation is controlled by:

`src/components/app-tabs.web.tsx` (phones/tablets: `src/components/app-tabs.tsx`)

The five destinations live in `src/components/nav-items.tsx`, and both shells read them from there. The order is Home, Learn, Social, Explore, Profile (the owner's choice).

* **Desktop:** the left rail is `src/components/desktop-sidebar.tsx`. With "Always visible" it is docked; with auto-hide it floats in from the left edge.
* **Phones and narrow web:** the floating bottom bar is `src/components/floating-tab-bar.tsx`. It auto-hides on scroll down; see `src/components/tab-bar-visibility.tsx`.

Some learning and results routes are intentionally hidden from the main navigation and are reached through the learning flow.

Do not expose hidden routes in the main navigation unless specifically requested.

## Design system

The full redesign rationale is in `docs/redesign-notes.md`.

### Tokens and motion

* All colours, type, radius and elevation come from `src/constants/theme.ts`:
  * `useTheme()` / `useThemedStyles()`
  * `Type.*`, `Radius.*`, `elevation(colors, level)`
* All durations, springs and curves come from `src/constants/motion.ts`.
* Respect reduced motion: use `useReducedMotion()`.
* **Sound and vibration** (owner, 2026-10-19): `src/lib/feedback.ts` — `tapFeedback` on every tap is a tiny buzz only, never a sound (owner: sounds only where necessary); `correctFeedback` / `wrongFeedback` (quiet) when an answer is checked (`QuestionCard`; cards that open already answered stay quiet). Sounds are made with Web Audio (no files); vibration uses `navigator.vibrate` (Android; not iPhone) or React Native `Vibration`. Settings → Sounds and vibration switches each off, per device.
* Never hard-code new colours in screens.

### Atmosphere

* The page background is the shell's atmosphere layer (`src/components/atmosphere/`). In Originate it is one plain colour from the theme (the per-route moods no longer change the look); The Originals (Legacy) draws the original gradient instead. (Hybrid was removed on 2026-10-18.)
* Screens are transparent, so build pages with `Screen` from `src/components/ui/screen.tsx`. Do not give screens an opaque page background.

### Originate design system (2026-10-16)

* Originate follows `docs/design-system.md` — read it before changing any Originate screen. In short: IBM Plex Sans (Source Serif 4 for lesson text), weights 400/500/600, sentence-case labels, a plain page colour (no atmosphere effects), cards only when grouping helps (radius 12, 1px border, no shadow), lists as `List` / `ListRow` (`src/components/ui/list.tsx`), one primary button per screen, a docked tab bar on phones, and only motion that answers an action.
* The rules live in the primitives and switch on `useExperience() === 'originate'`, so The Originals (Legacy) looks exactly as before. The type rules are applied to every `Text` by `src/components/ui/text.tsx` (`src/data/originate-type.ts`); shape and spacing values are in `src/constants/originate.ts`.
* Learners see experiences as **interfaces** (Settings → Interface, "Choose your interface") and The Originals as **Legacy** (owner's requests, 2026-10-17); code, routes and the saved id (`originals`) keep the old words, so nobody's choice resets. Originate is shown to learners as **OrigiNate** (owner, 2026-10-24); its id and code names stay `originate`.
* OrigiNate is the default experience (owner, 2026-11-03; Legacy was the default before): shown until a learner chooses and preselected in the chooser. A saved choice is never changed. The chooser and Settings never call one experience "recommended" (owner's choice, 2026-10-16).
* Originate's desktop sidebar (`src/components/desktop-sidebar.tsx`) is the owner's favourite: do not restyle it.
* Both interfaces stay (owner, 2026-10-25): do not remove Legacy or Originate. The sign-in page (`src/app/login.tsx`) is always drawn in Originate, whatever the learner chose (`ExperiencePreview` around the page, with its own plain page colour).
* Originate's Study page keeps every section The Originals has (course pictures, question of the day, practise-and-plan tiles, your progress, your week), drawn in Originate's style.

### Themes

* Every theme is in `src/data/theme-catalog.ts` (locks: level, achievement, admin, special). Everything is free: no theme is paid for (owner, 2026-10-18). Added themes live in `src/data/extra-themes.ts`.
* **Special-day themes** (Christmas, Valentine, New Year, Independence in the Ghana flag colours, Easter, Eid al-Fitr, Eid al-Adha) open for **24 hours from the learner's first study on their day**, then lock again until that day comes round (owner, 2026-10-18). Days, Easter and the Eid table (to 2032, day either side accepted) are in `src/data/holidays.ts`; `useThemeLocks` in `experience-sync.tsx` feeds the study times. An expired theme is switched back to the default.
* MSA (red and white) unlocks at Level 15.

### Primitives (`src/components/ui/`)

* `Card` / `PressableCard` (with tones), `Button`, `IconButton`
* `ProgressBar`, `ProgressRing`, `AnimatedNumber`
* `Pill`, `SegmentedControl`, `Sheet` (a bottom sheet on phones, a dialog on desktop)
* `Avatar` / `AvatarStack`
* `EmptyState`, `ErrorScreen`, `LoadingState` (skeletons), `InlineNotice`
* `List` / `ListRow` for lists of the same kind of thing
* Reuse these instead of styling one-off rows, cards or buttons.

### Icons and glyphs

* No emoji in the interface. Use `Icon` (`src/components/ui/icon.tsx`), the GRATEAPEX SVG icon set. Exception (owner, 2026-10-31): topic tiles (`TopicGlyph`) show a picture of the topic (a heart, lungs, a blood drop…, `topicPicture` in `glyphs.tsx`) on a gradient tile instead of letters.
* Subjects and topics use `SubjectGlyph` / `TopicGlyph` (`src/components/learning/glyphs.tsx`). The anatomy glyph is a human body.
* A subject's topics are shown as a vertical path, in course order (finish one, then the next).

### Avatars

* `src/components/avatar/` holds the illustrated male and female presets plus the picker.
* A learner's choice is saved through `setAvatarUrl` in `profiles.avatar_url` as one of:
  * `preset:<id>`
  * a small resized photo data URI (`src/lib/avatar-upload.ts`)
  * nothing, which shows initials

### Streak flame, confetti and reminders outside the app (owner, 2026-11-10)

* **Streak flame** (`Flame` in `src/components/streak-widget.tsx`): a two-tone illustration that flickers (outer sway, inner tongue, soft glow); grey and still once the streak lapses or with reduced motion. On Study it is just the flame and the day count, no box or outline (owner's choice), in the theme's reward colour. The Progress tile and `/widget` use the same flame.
* **Confetti after every quiz** (`src/components/confetti.tsx`, shown by `results.tsx`): a three-second shower when the attempt was handed in within the last minute (an old result opened from history stays calm); fuller at 80%+. Theme colours only; skipped with reduced motion; never takes taps.
* **Outside the app**: long-press icon shortcuts (`public/manifest.webmanifest`: Continue your streak, Review what is due, Daily 10 — `/learn?open=daily` starts the Daily 10 once its questions are known) and reminder pushes with a banner (`public/images/push/`) and action buttons (`api/reminders.mjs` → `public/sw.js`, status-bar mark `public/icons/badge-flame.png`). A real Duolingo-style **home-screen widget needs a native build** (the Android app is a TWA): the plan is in the owner's doc "GrAte Apex home-screen widget: native build plan", parked until December 2026.

### Legends badge (owner, 2026-11-05)

* The top 5 lifetime XP learners since the original app (July 2026) get a blue star with a check instead of a tick, everywhere a tick is shown: `LEGEND_USERNAMES` in `src/data/verified.ts` (outranks gold and blue; `higherTier`), drawn by `VerifiedBadge`. Gold-list members still appear in "Suggested for you".

### Usage analytics (owner, 2026-10-20)

* **Google Analytics for Firebase** (web, so the Android app too): `src/lib/analytics.ts` (`initAnalytics` in `_layout.tsx`, `track`, `setAnalyticsUser` in `use-auth.tsx`). Page views are automatic; events: `sign_up`, `login`, `lesson_complete`, `first_lesson_complete`, `quiz_complete`, `apex_challenge_complete`, `battle_start`, `battle_finish`, `stamp_sent`. Never send names, emails or answers. Every call is fire-and-forget and does nothing on native or with the emulators.
* **Vercel Web Analytics**: the script tag in `src/app/+html.tsx` (served by Vercel, no package); `public/sw.js` lets `/_vercel/` go straight to the network. Switched on in Vercel → Analytics. The free plan stops collecting after 50,000 events a month (paused on 2026-11-28 and 2026-12-11).
* **Cloudflare Web Analytics** (owner, 2026-12-12: free, Cloudflare lists no monthly page view limit): the beacon script tag in `src/app/+html.tsx`, with the site token in `CLOUDFLARE_ANALYTICS_TOKEN` (not a secret). It follows moves between screens by itself. The service worker never touches it (it only handles this site's own requests). Data: Cloudflare → Web Analytics.

### Crash reports (2026-10-25)

* Every page is wrapped in `CrashBoundary` (`src/components/crash-boundary.tsx`, through the tabs' `screenLayout` in both `app-tabs` files): a crash shows "Something went wrong" with Reload / Go to Study, the navigation stays, and a new page clears it.
* `src/lib/crash-report.ts` sends the error (and, on the web, uncaught script errors) to `api/crash-report.mjs` (at most 5 per visit, each error once). The function logs every report (Vercel → Logs, search "CRASH") and emails theapexhub921@gmail.com through Resend (`RESEND_API_KEY` or `RESEND_KEY`), at most once an hour per error.
* **Crash report sweep (2026-12-06):** `src/lib/web-guards.ts` (imported first by `_layout.tsx` and `lib/firebase.ts`) replaces a refused `localStorage`/`sessionStorage` with one in memory ("SecurityError … Access is denied") and skips stale `removeChild`/`insertBefore` calls left by page translation or extensions. `markConversationSeen` does nothing when signed out; the sound player ignores a refused audio start. `src/lib/crash-filter.ts` stops emails for errors that are not the app's code (`__firefox__`, `EmptyRanges`, Google's `getContext`, Firebase's "Pending promise was never set", `AbortError`); `tests/crash-filter.test.mjs`.
* **Page download failures (2026-12-08):** ~35 "Loading module … failed" / AsyncRequireError emails (2026-12-06/07, every page, phones and desktops) were downloads that failed outright or after the stall retry. `page-loads.ts` now also retries a download that fails fast, and `CrashBoundary` no longer emails a missing-piece error when it can update the app by itself (it still reports if that was already tried in the last 2 minutes); `tests/page-loads.test.mjs`.
* **Reports 2026-12-08 to 12-11:** a page piece that still fails after the one automatic update is checked with a fresh download (`src/lib/missing-piece.ts`): if the phone cannot download it, the learner sees "This page didn't finish downloading … Check your internet" and nothing is emailed; only a piece the server really no longer has (404) is reported. Snapchat's in-app browser (`SCDynimacBridge`) and "Database deleted by request of the user" (the learner cleared the site's data) are not emailed (`crash-filter.ts`). Firestore's own "INTERNAL ASSERTION FAILED" errors are still emailed on purpose; `lib/firebase.ts` already switches that browser to the memory cache.
* Typed answers that are only a symbol (`^`, `$`, `&`) are compared as symbols (`typedAnswerMatches` in `src/data/questions.ts`; names such as "caret" in `typedAcceptVariants`), and "which of these…" stems are never asked as typed answers (`NOT_TYPED_STEM`).

### Deleting an account (2026-10-25)

* Settings → Account → Delete account calls `api/delete-account.mjs` (the service account in `FIREBASE_SERVICE_ACCOUNT`, through plain web requests in `api/_admin-rest.mjs`: firebase-admin does not load on Vercel), which runs `server/account-deletion.mjs`: profile, username, leaderboard entry, progress, push addresses, posts, likes and replies, group and chat messages, follows, then the login. If there is no server (local preview, or the key is missing: 503) the app deletes the login and private progress itself (`src/lib/account.ts`).
* Firebase needs a recent sign-in: a password field for email accounts, a Google pop-up for Google accounts in a browser. The installed app cannot open pop-ups, so there (and when a pop-up fails) the learner is asked to sign out, sign in again and delete straight away.
* Likes and replies on other people's posts need two collection-group indexes (likes.username, replies.authorUid); until they exist those two steps are skipped and the Vercel log has the link to create them.

### Help and contact

* Explore → Contact us shows the team email and the two WhatsApp help groups (`WHATSAPP_HELP_GROUPS` in `src/lib/contact.ts`).

### Notifications

* `src/data/notifications.ts` derives notifications from real learning state. Only read marks are stored, on the device.
* The bell and centre UI are in `src/components/notifications.tsx`.
* Phone and computer alerts that arrive when the app is closed (messages, follows, likes, comments, **battle challenges and results**) go through `api/push.mjs`; **streak-at-risk, review-due, weekly league and Sunday weekly-summary pushes** are sent on a daily schedule by `api/reminders.mjs` (needs `FIREBASE_SERVICE_ACCOUNT` and `CRON_SECRET` in Vercel). Shared rules are in `api/_push-logic.mjs`, checked by `tests/push-logic.test.mjs`.
* **Weekly leagues end at midnight** (owner, 2026-10-25): `api/leagues.mjs` (Vercel Cron, Mondays 00:00 UTC) settles the week that ended for everyone, as the app does (`leagueFinalPlaces`, `nextLeagueTier` in `_push-logic.mjs`): top 20% up (with XP that week), bottom 20% down. Learners already moved by their own app count but are not changed, and an entry changed after it was read is skipped (Firestore precondition). **Only the server settles a week** (2026-10-26: apps that settled it themselves while the free reads were used up saw part of the league, so some moved up wrongly and the owner, #1 of 164, stayed in Bronze). The app shows last week's final table until then (`settling` on the league view) and saves its exact figure for that week (`league.weeklyXp`, from its own XP history). Every run also corrects learners already moved on whose league does not match their final place (`settledLeagueFix`); it is idempotent. League writes from the app change only `league.weeklyXp` / `league.startXp` (never the whole entry). **A week is Monday 00:00 to Monday 00:00** (owner, 2026-10-27): every saved `weeklyXp` carries the week it counts (`xpWeek`; readers ignore a figure labelled for another week, and an unlabelled one on the current week). After a week ends and before the server settles it, the app saves its exact figure for that week plus its XP since Monday 00:00 (`nextWeek`, `nextXp`); the server then uses that exact figure and starts the new week at midnight (`startXp` = lifetime − `nextXp`), not at the time of its run, and `readLeague` reads the profile from the server, not the browser copy. `?dry=1` shows what would change. A second run every day at 09:00 UTC (`/api/leagues?retry=1`) catches a week the midnight run could not read: on the free plan the daily reads can be used up by midnight (they reset at midnight US Pacific, 07:00/08:00 UTC; 2026-10-26). The app gives up on a league load after 25 s with a message (`LEAGUE_TIMEOUT_MS`), because Firebase retries quietly when the quota is gone. Setup, switches and a safe dry run: `docs/push-notifications.md`.
* **Live league table, the same on every device** (owner, 2026-11-14): `leagueTables/{week}_{tier}` holds one row per learner (`rows.{uid} = { username, weeklyXp, at }`); a learner's app writes only its own row (`saveMyTableRow` in `leagues.ts`, from `saveWeeklyLeagueXp`, 20 s after XP last changed — `WEEKLY_XP_SAVE_MS`), and the rules (`myLeagueRowOk`, **need publishing**) allow nothing else: own uid, own username, the week and tier of the learner's own `league` entry, ≤ 1,000,000. The league card listens to that one document while on screen (`watchLeagueTable`, one read per change) and merges it over the server table (`mergeTableRows`); the learner's own row is the account's ledger (`myXpInWeek`). Refresh passes `fresh: true`. Weekly XP and the week's start point are computed from the account's XP only (`currentWeeklyXp` no longer uses "lifetime − startXp": the start point was written from two different lifetime figures, the leaderboard's and the device's, and every round pushed the weekly XP up by the gap; `weeklyByDevice` is no longer written). When the server settles a week it seeds the new week's tables with everyone's row (`leagueTableWrites` in `api/_league-store.mjs`). Rules check: `node tests/rules/league-tables.rules-test.mjs` on the local emulator.
* **Never put a learner back in Bronze by mistake** (2026-11-06: "#1 of 33 in Silver — promoted to Bronze", many learners). A read of `users/{uid}` can hold only the start-up fields, so `readLeague` thought the learner had no league and saved a new Bronze entry with `merge: true`, which kept the old `prev` (promoted from Silver) under tier 0. `joinLeague` (`src/data/leagues.ts`) now checks again in a transaction (from the server), creates an entry only when there is none, writes the whole `league` field (`mergeFields`), and an entry that lost its week takes the tier its `prev` earned. Learners already moved down are put back by the server run (`settledLeagueFix`, `/api/leagues?week=<last Monday>`).

### Android app (2026-10-19)

* The APK is a Trusted Web Activity around the live site (built with PWABuilder, package `com.grateapex.app`), so every push to master reaches installed apps with no new APK. `public/.well-known/assetlinks.json` must keep the signing key's fingerprint (`tests/deploy-wiring.test.mjs`). The signing key is NOT in the repo. See `docs/android-app.md`.

### Offline study

* `public/sw.js` keeps the app shell, scripts, pages already visited, question banks (`/curriculum/*.json`, shown from the saved copy and refreshed in the background) and lecture diagrams (`/figures/*`). Banks and diagrams live in the `grateapex-offline-v1` cache, which app updates never delete.
* Settings → Offline study (`src/components/offline-study-card.tsx`, `src/data/offline-study.ts`, `src/lib/offline-study.ts`) downloads a class's banks, diagrams, original lessons and lesson pictures on request. Lesson text, pictures and the lesson list are stored in the same cache on the web (not localStorage, which is too small); `legacy-study.ts` reads them when there is no connection.
* If you change `OFFLINE_CACHE`, change it in both `public/sw.js` and `src/lib/offline-study.ts`.
* The 3D atlas (`/atlas/*`) is deliberately skipped by `public/sw.js` (an old saved copy once left phones stuck on a broken atlas), `vercel.json` makes `/atlas/anatomy` and `/sw.js` revalidate on every load, and every atlas address carries a fresh `?v=` stamp (`atlasFresh()` in `src/lib/atlas-theme.ts`). Keep all three if you touch the atlas wiring; bump `CACHE_NAME` in `public/sw.js` whenever a deploy must purge what phones already saved.
* **App files after an update** (owner, 2026-12-06: "app fails to download after updates"): every page is its own chunk (`asyncRoutes`, 64 files named by the entry script) and a deploy removes the old ones from the server. `public/sw.js` therefore saves a version's whole chunk list with its page (`precacheShellAssets`, read from the entry script), keeps only the current and the previous version (`pruneOldVersions`; it also drops saved pages that name removed scripts), and never lets a failed cache write stop a script loading. The start-up screen's "Try again" after a failed download clears the `grateapex-pwa-` caches first (a plain reload served the same stale page). The page itself recovers from a missing chunk in `app-update.ts` (`recoverFromMissingPiece`). Cache raised to `grateapex-pwa-v15`; `tests/app-update.test.mjs`.
* The atlas models (`/atlas/**/*.glb`, ~80 MB) are downloaded once: `vercel.json` lets browsers keep them for a year, and the page asks for them as `file.glb?m=<MODEL_VERSION>` (`MODEL_VERSION` in `public/atlas/anatomy.html`). **When any .glb file changes, bump `MODEL_VERSION` (also the `?m=` in the early skeleton download near the top of `anatomy.html`) and update `KNOWN_MODELS` in `tests/deploy-wiring.test.mjs`** (the test fails until you do), otherwise learners keep seeing the old models. The page itself (`anatomy.html`) is still revalidated on every open. Opening is faster because `anatomy.html` lists its three.js libraries as `modulepreload` (fetched in parallel, not layer by layer) and starts the skeleton download in the head (2026-11-23); `/atlas/vendor/` is cached for a day (`vercel.json`), so after upgrading three.js check the page still loads.
* The study games, Med Term Scramble, Golden Hour and Pathway Lab (`public/game-builds/<id>/`, listed in `src/data/games.ts`, played by `src/components/explore/game-player.tsx`), need three things kept as well: `node scripts/assemble-games.mjs` at the start of the `vercel.json` build command (it joins `index.wasm` from its parts; without it the game never loads), the `/game-builds/` handling in `public/sw.js` (keeps a copy in the offline cache so a game played once also plays offline; fetches the original request and never saves a redirect, because play.html redirects to /play), and a hidden `games/<id>` tab in both `app-tabs` files. The game page takes the whole screen like a chat (`setTabBarLocked` while it is open). The game sources are in `games/<id>/` (touch scrolling in `scripts/ui/screen.gd`); after changing a game, export the pack (`--export-pack Web`) into `public/game-builds/<id>/index.pck` and update its size in `play.html`. Explore and Connect each show one **Games** button (`GamesEntry` in `src/components/explore/games-section.tsx`, owner 2026-10-20) that opens the Games page `/games` (`src/app/games/index.tsx`, hidden tab `games/index`), which shows every game with its cover colour, genre, how-it-works steps and a "Not sure which to play?" guide (`genre`, `accent`, `bestFor`, `steps` in `games.ts`); a game's back link returns to Games. `connectText` marks the multiplayer games. Pathway Lab's content is `games/pathway-lab/data/pathways.json` (70 pathways from the owner's Pathway Lab prototype, unchanged) and its rules are `scripts/core/pathway_round.gd`, checked for every pathway by `games/pathway-lab/tests/logic.tscn`. `tests/deploy-wiring.test.mjs` checks the atlas and game wiring.

### Anatomy atlas quiz (2026-10-17)

* `public/atlas/anatomy.html` → menu section "Quiz" (the `/* ---------- quiz mode ---------- */` block in the script). The learner picks one body system, and each of 10 questions highlights a structure with its name hidden and offers four choices (wrong answers are other structures with a different name). Structures under 1.2 cm are skipped, and a round asks at most two of the same family (e.g. phalanges).
* While a quiz runs (`body.quizzing`) the menu, info card, hover names and tapping the model are all switched off so nothing gives the answer away, and only the chosen system shows, in x-ray. Ending the quiz (Done, the close button, or Escape) puts back which systems were ticked and the x-ray setting.
* The learner can also pick a body region (Head … Lower limb; the limbs ask Right / Left). The view is cut to that region while the quiz runs (`setRegion(id, true)`), and only structures whose centre is in it are asked about. The Explore tab's own region and limb side are put back afterwards.
* The Explore tab's Upper limb / Lower limb regions show one limb at a time (Right / Left chips; right is −x, left is +x in the model), and can be narrowed to a part: Shoulder, Arm, Forearm, Hand (upper) or Thigh, Leg, Foot (lower). The arms hang down at the sides, so a part is a band of height (`LIMB_PARTS` in `anatomy.html`: shoulder ≥ 1.30 m, elbow 1.10, wrist 0.86, knee 0.43, ankle 0.085, measured from `landmarks.json`). The same side and band are tested on the CPU (`inRegion`) and in the shader (`uLimbSide`, `uLimbLo`, `uLimbHi`). The quiz uses the same parts. `tests/atlas-quiz.test.mjs` runs the page's own `inRegion` against the real landmarks, so keep the CPU and shader tests in step.
* A finished round is posted as `{ type: 'quiz', system, region?, side?, score, total }`. On the web the page is an iframe, so `post()` also sends it to the parent window (same origin only).
  * `src/components/learning/skeleton-atlas.web.tsx` listens (only to its own iframe), checks the message with `parseAtlasQuizMessage` (`src/data/learning/atlas-quiz-rules.ts`) and saves it with `recordAtlasQuiz` (`src/data/atlas-quiz.ts`).
  * XP: `XP_RULES.atlasQuiz` / `atlasQuizXp` (10, +10 at 90%, +5 at 75%, no penalty), paid once per day (award key `practice:atlas-quiz:<day>`, like the Question of the Day). Every round still counts for the streak. The app replies `{ type: 'quizXp', amount }` and the score card shows it.
  * On phones the atlas opens in the in-app browser, which has no link back to the app, so scores are not recorded there yet.
* Phones: the quiz card is compact, full width, at the bottom; the camera aims a little below the structure so it sits above the card.
* Slow or broken connections (owner: "the atlas was not opening", 2026-10-19): a failed model download is retried twice (`loadModel`), the 3D view shows "Loading the 3D model … %" while downloading, and a lasting "could not download" message with **Try again** if it still fails (`#loadStatus`, `renderLoadStatus`). Before this a failure left an empty screen.

### Locked elements

* The logo and its hover shine (`src/components/logo-mark.tsx`) are locked, and so is the ~3-second intro (`src/components/animated-icon*.tsx`).
* The only intro additions are the background behind it and the "developed by OrigiNate" credit (`src/components/intro-credit.tsx`).
* The OrigiNate signature at the bottom of screens was removed at the owner's request (2026-10-13); `src/components/signature.tsx` is no longer shown.

### Data honesty

* Every number shown comes from real learning data.
* Sample data (Friends) is labelled as sample.
* Features that are not built say "coming soon".

## UI requirements

Pages should generally be scrollable.

Leave sufficient bottom spacing so content and buttons are not hidden behind navigation.

Keep the interface clean, readable, and suitable for medical students.

Do not introduce unnecessary visual complexity.

## File modification rules

Before modifying code:

1. Inspect the relevant files.
2. Understand the existing implementation.
3. Identify the smallest appropriate change.
4. Avoid changing unrelated files.
5. Preserve existing working behavior.

After modifying code:

1. Check for TypeScript errors (`npm run typecheck`).
2. Run an appropriate validation command when practical (`npm test` checks the learning engine and every published topic's content).
3. Explain what changed.
4. Mention any remaining issue or uncertainty.

For larger changes, first provide a short implementation plan before editing.

Do not rewrite an entire project when a focused change is sufficient.

## Testing priority

The current priority is the web version of GRATEAPEX.

Do not spend time fixing Android-specific behavior unless the project owner explicitly asks for it.

## Git safety

Do not delete working features or files without explaining why.

Do not reset, revert, or overwrite unrelated user changes.

Do not make destructive Git operations unless explicitly requested.

## Working style

The project owner prefers working one clear step at a time.

When a task has multiple possible approaches, recommend the simplest reliable approach.

If something is broken, diagnose the existing implementation before proposing a rewrite.

The goal is to build GRATEAPEX incrementally into a polished medical-student learning ecosystem.
