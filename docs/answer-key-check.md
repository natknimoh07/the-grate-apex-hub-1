# Answer-key check (December 2026)

Every past, predicted and quiz question of the HB1 courses and HB2 Biochemistry was checked against its marked answer.

**How.** HB1 Biochemistry, HB2 Biochemistry, Algebra and Statistics were solved *without* looking at the key and then compared. The other HB1 courses (Medical Genetics, Anatomy, Physiology, Biological Chemistry, Basic Medical Chemistry, Cell Structure, Entomology, Behavioural Science, Computer Appreciation, Communication Skills) were read with the key showing, so a mistake there is a little more likely to have been missed. HB2 Anatomy and HB2 Physiology were not part of this check.

| Solved blind | Agreed with the key |
| --- | --- |
| HB1 Biochemistry | 222 of 259 |
| HB2 Biochemistry | 1,069 of 1,130 |
| Algebra | 133 of 134 |
| Statistics | 60 of 61, and all 45 typed answers |

**Corrections** are in `scripts/answer-key-check/fixes-*.mjs`, one line per question with the reason; learners see it as "Note on this question:". Run `node scripts/answer-key-check/fixes.mjs` again at any time (it changes nothing that is already right), then `scripts/hb1-review/lesson-sets.mjs` and `scripts/build-battle-bank.mjs`.

## For a lecturer to decide

The key was left as it is for these. The answer can be argued either way, or the question is loosely worded. The id finds the question in `public/curriculum/<course>.json`.

| Course | Question | The key says | Why it can be argued |
| --- | --- | --- | --- |
| HB1 Biochemistry | `ux64rt` Proteins: three levels of structure | True | There are four levels when a protein has several chains |
| | `kzrm4k` Intermediates as waste material | True | Intermediates are used by other pathways, not waste |
| | `5yjy2v` Substrate-specific enzymes | Lactase only | Glucokinase is also fairly specific for glucose |
| | `1ujx988` Fate of glucose from galactose | Glycolysis and glycogenesis | Galactose can also be counted as a source for gluconeogenesis |
| | `1j5neha` Fructose | 20% of carbohydrate intake | "Taken up down a concentration gradient" is also true (GLUT5) |
| | `1tclzz2` Direct result of galactose-1-phosphate | Jaundice | The enlarged liver has the same cause |
| | `1ljk9nn` Coenzymes influence substrate binding | False | Some coenzymes do help the substrate to bind |
| | `1lrj25w` Lock and key: what was rigid | Active site | "Enzyme" is what many textbooks say |
| | `xcbqan` The eye does not rely only on glycolysis | Both true | True of the retina; the lens and cornea do rely on it |
| | `fxb7ou` Fructolysis is directed to glycogen | Both true | Much of it goes to glycolysis and fat |
| | `dwq4qk` Acidosis in PDH deficiency | From pyruvic acid | It is mostly lactic acid |
| | `69dl5s` Pipettes | Glass, under 0.5% error | Variable pipettes also measure small volumes accurately |
| | `1anokld` Glycolysis | 4 ATP at the end | 2 ATP is the net yield |
| HB2 Biochemistry | `317498` Glycine makes room for proline rings | False | Glycine makes room for the crossing chains; the wording is unclear |
| | `5bde4f` Normal scar has normal collagen | False | Depends on "normal amount" |
| | `f64e6a` Channels close because permeability changes | True | Cause and effect are the other way round |
| | `098978` Haemolysis is in the sickling cycle | False | Some textbooks draw it in the cycle |
| | `693037` First recombinant human protein | Insulin | Somatostatin (1977) came first; insulin was the first medicine |
| | `7eb24f` How pathogens escape immunity | Phagolysosomal fusion | It should say *blocking* the fusion |
| | `a226c9` Obesity target | Fatty acid synthase | Acetyl-CoA carboxylase is a target too |
| | `b4fc20`, `b1a1b7`, `5593c9` G-proteins | As marked | Loosely worded |
| | `f4f51a` Oxidative deamination and NADH | Both false | The second statement is true in most textbooks |
| | `1d2e11`, `02a2d1`, `aea54b` Fatty acid synthase parts | Course names | The names are not the textbook ones |
| | `c19cde`, `dc0e79`, `2eb46b`, `94d402`, `bd59f0` Free-radical matching | As marked | The options are loosely worded |
| | `515339`, `d1fd40` Fat absorption | The symptom | Low bile salts is also a sign |
| | `55b2f6` Fasting before a lipid test | VLDL rises | Chylomicrons rise more than VLDL |
| | `f3a356` Vitiligo is inheritable | False | It does run in some families |
| Biological Chemistry | `q9nt1i` Why fructose forms a 5-membered ring | Protects the anomeric carbon | "More stable" can be argued |
| | `1e5x3wc` Why carbon suits life, except | Ideal size | Its small size is often given as a reason |
| | `160myc` Forms of DNA | A and B | C and D forms have been described |
| | `1xzqqtf` Symmetry of a molecule | Hybridization | "Bond type" can be argued |
| Basic Medical Chemistry | `4ook35` Common names of 3-methylphenol | One name | *m*-Cresol and 3-cresol are both used |
| Physiology | `t7gvwe` Stimulus of nociceptors | Pain | The stimulus is tissue damage; pain is the feeling |
| Cell Structure | `1aau42b`, `dw3kx1` Fluorescence filters | As marked | The functions printed do not quite fit the names |
| Behavioural Science | `1ra9v9s` Empirical statement | IQ formula | The temperature statement can be tested by observation |
| Anatomy | `m7dvnr`, `3kiybt`, `c4jvyd`, `toj1et`, `iyvmsf`, `15cn3mu`, `z9m2as`, `ny3sdj`, `t40oxc`, `3fb875`, `171uylj`, `354xno`, `4neiag`, `29qb2m`, `dnkgyb`, `1kx1bpr`, `1d6gxwu` | As marked | Loosely worded; for example `c4jvyd` marks 64 days, which is the length of the whole of spermatogenesis, and `iyvmsf` marks supraspinatus as the strongest rotator cuff muscle where many books say subscapularis |
| | `1vlhrep` Connective tissue regenerates well | False | True of loose tissue and bone, not of cartilage |
| Medical Genetics | `15n873n` Invisible stage of M phase | S phase | S phase is not in M phase |
| | `1ubyflr` Cause of recombination | Independent assortment | Crossing over is the usual answer; it is not among the options |
| | `d45fbr` Satellite region | No DNA | Satellites do contain DNA |
| | `172hgdv` Cataract is hereditary | False | Some cataracts are |
| | `1ka09wo` Order of deamination | Adenine, cytosine, guanine | Cytosine is lost most often in most textbooks |
| | `7593b8` Cells that stopped dividing | G1 | G0 is the usual answer; it is not among the options |
| | `4dc2ef` G0 is metabolically active | Incorrect | Many G0 cells, such as liver cells, are very active |

One question could not be checked at all: Algebra `17vd0yl` asks on which day the lectures were held.
Most Medical Genetics explanations only repeat the answer ("Correct answer: …"), and many HB2 questions have none.
