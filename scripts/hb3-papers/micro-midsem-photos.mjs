// "MicroB Midsem Alex.pdf" (the two "MicroB Midsem" files are the same photographs): a 20-question
// paper photographed off a screen. Questions 3, 5, 14, 15, 17 and 18 were already banked from the
// mid-semester compilation, so only the other 14 are here. No key: the answers were worked out.
// Where a photograph cuts a line off, the note says so.
import { note } from './pharm-kit.mjs';

const Q = (stem, options, a, why, tp) => [stem, options, a, why, tp];
const G = 'general';
const N = 'neisseria';
const GP = 'gram-positive';

export const MICRO_MIDSEM_PHOTOS = {
  course: 'hb3micro',
  label: 'Microbiology mid-semester (photographed)',
  source: 'MicroB Midsem Alex.pdf',
  questions: [
    Q('The theory that held that diseases were caused by a noxious form of bad air is', ['The humours theory', 'The germ theory', 'The Miasma theory', 'Spontaneous generation'], 2, 'Miasma meant foul air rising from rotting matter, thought to carry disease.', G),
    Q('Which of the following is NOT a step in Koch’s postulates?', ['The agent must be bacteria', 'When the agent is introduced to a susceptible host, the host must acquire the disease', 'The agent must be isolated and grown outside the host', 'The suspected causative agent must be found in every case of the disease'], 0, note('the end of the second option was cut off in the photograph and has been completed. Koch’s postulates say nothing about the agent having to be a bacterium.'), G),
    Q('Concerning the difference between N. meningitidis and N. gonorrhoeae', ['Meningococci are oxidase positive whereas gonococci are not', 'Meningococci have a thick polysaccharide capsule whereas gonococci do not', 'Meningococci have lipid A, gonococci do not', 'Meningococci synthesise IgA protease, gonococci do not'], 1, 'Both are oxidase positive, both have lipid A and both make IgA protease. The meningococcus has the thick capsule.', N),
    Q('The antibiotic of choice in treating meningococcal meningitis with petechial haemorrhages (question 5 of the paper) is', ['Doxycycline', 'Gentamycin', 'Ceftriaxone', 'Trimethoprim-sulfamethoxazole'], 2, 'Ceftriaxone reaches the cerebrospinal fluid well and kills meningococci.', N),
    Q('All the following strains of Neisseria meningitidis have vaccine except', ['Type A', 'Type C', 'Type X', 'Type W-135'], 2, note('Type X is the answer the paper expects. A five-group conjugate vaccine that includes X was approved by the WHO in 2023, so this is changing.'), N),
    Q('A 20 year old man presents to you with a urethral exudate of 3 days duration. Suspecting gonococcal infection, which of these is the appropriate culture medium to use in the laboratory?', ['Chocolate agar', 'Nutrient agar', 'CLED medium', 'Sabouraud’s dextrose agar'], 0, note('the end of the question was cut off in the photograph. Of these media only chocolate agar grows the gonococcus; a selective Thayer-Martin medium would also be used.'), N),
    Q('A MSM (Man who has sex with Man) presents to you with a rectal exudate following frequent intercourse with a partner. You suspect rectal gonorrhoea. Which of these media will be appropriate to use for culture of the exudate?', ['Blood agar', 'Modified Thayer Martin Medium', 'Nutrient agar', 'Tinsdale medium'], 1, 'A rectal swab is full of other bacteria, so a selective medium with antibiotics is needed.', N),
    Q('Which of the following statements about Neisseria gonorrhoeae is not true', ['Asymptomatic males are infectious', 'Majority of infected females are asymptomatic', 'Ophthalmia neonatorum is a complication of gonorrhea', 'Ferments glucose and maltose'], 3, 'The gonococcus uses glucose only; the meningococcus uses glucose and maltose.', N),
    Q('The following are characteristics of Moraxella catarrhalis except', ['It is implicated in Upper Respiratory Tract Infections, otitis media, sinusitis', 'It is an opportunistic pathogen in the lower respiratory tract', 'All isolates of M. catarrhalis produce β-lactamase', 'About 50% of isolates protects other pathogens from action of β-lactam antibiotics'], 2, note('the end of the first option was cut off in the photograph. Not every isolate makes β-lactamase, although in most places far more than half now do.'), N),
    Q('A 70 year old woman with severe chronic lung disease presented at the OPD of KATH with fever, productive cough with purulent sputum and worsening hypoxemia. Sputum sample was collected and sent to the Microbiology lab. The Lab reported plenty of Polymorphonuclear leukocytes with both intracellular and extracellular Gram negative diplococci. The sample grew well on 5% Sheep Blood Agar and Chocolate Agar. The patient improved on Amoxycillin/clavulanic acid. What is the most likely organism to be involved in this illness?', ['Haemophilus influenza', 'Moraxella catarrhalis', 'Neisseria gonorrhea', 'Neisseria lactamica'], 1, 'A Gram-negative diplococcus in chronic lung disease that needs clavulanic acid points to Moraxella catarrhalis.', N),
    Q('I am a capsulate organism. However, unlike other bacteria, my capsule is made up of amino acids. Who am I?', ['Bacillus cereus', 'Streptococcus pneumoniae', 'Erysipelothrix rhusiopathiae', 'Bacillus anthracis'], 3, 'The anthrax bacillus has a capsule of poly-D-glutamic acid, not of sugar.', GP),
    Q('Five hours after eating heated rice at a restaurant a man and his wife both develop nausea, diarrhoea and vomiting. The most likely organism involved here is', ['Salmonella typhi', 'Enterotoxigenic E. coli', 'Clostridium difficile', 'Bacillus cereus'], 3, 'Spores of Bacillus cereus survive cooking; reheated rice holds its toxin, which acts within hours.', GP),
    Q('Which of the following about C. diphtheriae is true', ['It is spread by physical contact', 'Causes bacteraemia', 'Pseudomembrane contains toxins', 'Severe cases are associated with toxemia'], 3, 'The bacteria stay in the throat while their toxin travels in the blood and damages the heart and nerves.', GP),
    Q('Which of the following characteristics of Tellurite agar in the diagnosis of Corynebacteria is true?', ['Prevents overgrowth of normal flora', 'Produce blue colonies', 'Display pleomorphic cells', 'Display metachromasia'], 0, 'Tellurite holds back most throat bacteria, and diphtheria bacilli grow as grey-black colonies.', GP),
  ],
};
