// Recalled microbiology mid-semester papers: "Microbiology_midsem_2023 Alex.pdf" (the .docx
// "MUST SOLVE" copy is the same paper), "MICROBIOLOGY SEM 1 MIDSEM 25 Alex.pdf" and
// "MICROB COMPILATION first sem.pdf". Students wrote these down from memory, so some
// options are missing: an option that was not recalled is left off, and an item recalled
// with fewer than two options (or none) is left out. Their answers were not trusted.
import { note } from './pharm-kit.mjs';

const Q = (stem, options, a, why, tp) => [stem, options, a, why, tp];
const ALL_OF = (stem, options, as, why, tp) => [stem, options, as[0], why, tp, as];

const G = 'general';
const ST = 'sterilization';
const GP = 'gram-positive';
const GN = 'gram-negative';
const N = 'neisseria';
const E = 'enteric';
const C = 'clostridia';
const S = 'susceptibility';

export const MICRO_MIDSEM_2023 = {
  course: 'hb3micro',
  label: 'Microbiology mid-semester 2023 (recalled)',
  source: 'Microbiology_midsem_2023 Alex.pdf',
  questions: [
    Q('Which of the following is an enriched medium', ['Macconkey agar', 'Chocolate agar', 'Nutrient agar', 'Mueller Hinton agar'], 1, 'Chocolate agar has lysed blood that feeds demanding bacteria.', G),
    Q('Bacteriological agar agar', ['is a rich source of nutrients in culture media.', 'is a lipopolysaccharide used in selecting gram-negative bacteria', 'is added to nutrient agar to make it solid'], 2, 'Agar only sets the medium; it is not food for bacteria.', G),
    Q('The following measures which are crucial in infection control are:', ['Viewing handwashing as a waste of water', 'Strict isolation of patients with infectious disease like malaria', 'Formation of an infection control committee', 'Burying all bodily fluids'], 2, 'A committee plans and checks infection control in a hospital.', ST),
    Q('Alcohol is in the control of growth of microorganisms because of the following mechanisms', ['Preparation of culture media', 'Disinfecting skin', 'Sterilisation of glassware', 'Sterilisation of room'], 1, 'Alcohol disinfects skin; it does not sterilise.', ST),
    Q('When there is a change in the DNA sequence what is called?', ['mutation', 'amino acids'], 0, 'A change in the DNA sequence is a mutation.', G),
    Q('Which of the following measures is used in the control of hospital infections?', ['Immunization of theatre staff against tetanus', 'Institutional hand washing', 'Wearing of sterile gowns by patients on ward', 'Wearing of face masks by staff on patient rounds in ward'], 1, 'Hand washing is the most effective single measure.', ST),
    Q('Some bacteria are considered pleomorphic. This means they...', ['Are shaped like bent rods', 'Have a corkscrew shape.', 'Do not have just one shape.', 'Have both bacilli and cocci shapes'], 2, 'Pleomorphic means many shaped.', G),
    Q('Gram positive bacteria have', ['a double layer membrane for retaining primary dye', 'Have thick peptidoglycan wall for retaining primary dye', 'store mordant in pericapsular space'], 1, 'The thick peptidoglycan holds the crystal violet and iodine.', G),
    Q('Fimbriae functions include', ['attachment to various surfaces', 'causing bacteria to move between fluids'], 0, 'Fimbriae are for sticking; flagella are for moving.', G),
    Q('Bacillus Bacteria with a flagellum on both sides is described as', ['Monotrichous', 'Amphitrichous', 'Lophotrichous', 'Peritrichous'], 1, 'Amphi means both.', G),
    Q('Plasmids are important to the genetics of many bacteria because', ['They can carry drug resistance', 'They carry genes that give bacteria a selective advantage', 'Are inherited from one generation to another', 'All of the above'], 3, 'Plasmids do all three.', G),
    Q('In Gram staining test', ['Iodine is the primary dye', 'Iodine is the mordant', '1% methylene blue is the primary dye', 'Iodine is not needed'], 1, 'Iodine is the mordant.', G),
    Q('Cells produced against infections in cellular protection are:', ['Platelets', 'RBCs', 'WBCs', 'Hemolytic cells'], 2, 'White cells defend the body.', G),
    Q('The extracellular enzyme produced by certain bacteria toxic to white blood cells is', ['Hemolysin', 'Collagenase', 'Lecithinase', 'Leucocidin'], 3, 'Leucocidin kills white cells.', G),
    Q('Which of the following has transmissible genes for antibiotic resistance?', ['Plasmid', 'Pilus', 'Capsule', 'Plasma membrane'], 0, 'Resistance genes travel on plasmids.', G),
    Q('Which of these culture media is used for the routine laboratory isolation of Salmonella and Shigella species?', ['Citrate deoxycholate chocolate agar', 'Thiosulfate citrate bile salts agar', 'Bile esculin agar', 'Mannitol salt agar'], 0, note('the medium meant is deoxycholate citrate agar; the recalled name has its words mixed up.'), GN),
    Q('Who is the father of medical microbiology?', ['Edwin John Butler', 'Anton Van Leeuwenhoek'], 1, 'Leeuwenhoek first saw bacteria.', G),
    Q('Phosphorus is important element in which of the following', ['Phospholipids', 'Teichoic acid', 'Nucleic acid', 'All of the above'], 3, 'All three contain phosphate.', G),
    Q('Staphylococcus aureus is a', ['Mesophile', 'Mesophile and Psychrophile', 'Psychrophile', 'Thermophile'], 0, 'It grows best near body temperature.', G),
    Q('Which of this families listed includes non-motile bacteria?', ['Enterobacteriaceae', 'Vibrionaceae', 'Pseudomonadaceae'], 0, note('<i>Klebsiella</i> and <i>Shigella</i> are non-motile Enterobacteriaceae; the fourth option was not recalled.'), GN),
    Q('Which of the following strains cause acute gastroenteritis in infants and new borns', ['Enteropathogenic strains', 'Enteroinvasive strains', 'Enterotoxigenic strains', 'Enteropathogenic and enterotoxigenic strains'], 0, 'EPEC is the classic cause of infant gastroenteritis.', GN),
    Q('Which of the following genus in the family enterobacteriacea is noted for the swarming phenomenon?', ['Erwinia', 'Serratia', 'Proteus', 'Yersinia'], 2, '<i>Proteus</i> swarms.', GN),
    ALL_OF('Which of the following bacteria have peritrichous flagella?', ['Azitrobacter', 'Agrobacteria', 'Gluconobacter', 'Rhizobium'], [0, 1, 3], note('the paper prints Azitrobacter for <i>Azotobacter</i>. <i>Azotobacter</i>, <i>Agrobacterium</i> and <i>Rhizobium</i> can carry flagella all round; <i>Gluconobacter</i> has them at one end.'), G),
    Q('Which bacteria appear purple-violet color after staining?', ['Gram positive bacteria', 'Gram negative bacteria', 'Both', 'Neither'], 0, 'Gram-positives keep the violet dye.', G),
    Q('Which of the following applies to gram negative bacteria?', ['Upon alcohol treatment, the permeability of the cell wall increases', 'Crystal violet - Iodine complex is extracted', 'Pore size decreases and CV-I cannot be extracted', 'Alcohol treatment increases permeability of the cell wall and the CV-I can be extracted'], 3, note('the first two statements are also true; the last one says both, so it is the fullest answer.'), G),
    Q('Which of the following is the example of gram-negative bacteria?', ['Lactobacillus', 'E. coli', 'Staphylococcus aureus', 'Bacillus subtilis'], 1, '<i>E. coli</i> is a Gram-negative rod.', GN),
    Q('Which of the following bacteria are found in the nose?', ['Haemophilus influenza', 'S. Pneumonia', 'Corynebacterium spp.', 'S epidermidis'], 3, note('<i>S. epidermidis</i> and diphtheroids both live in the nose; <i>S. epidermidis</i> is the usual answer.'), GP),
    Q('Degree of pathogenicity is referred to as', ['Infection', 'Virulence', 'Metastasis', 'Invasiveness'], 1, 'Virulence is how strongly an organism causes disease.', G),
    Q('What is the name of the complications that commonly occur apart from rheumatic fever', ['Scarlet fever', 'Acute Glomerulitis', 'Pneumonia', 'Urinary tract infection'], 1, note('the case this question followed on from was not recalled. It asks for the other late complication of streptococcal infection, acute glomerulonephritis.'), GP),
    Q('Which of the following is not a virulence factor of Streptococcus pyogenes', ['Streptokinase', 'Panton-Valentine', 'M protein'], 1, 'Panton-Valentine leukocidin belongs to <i>S. aureus</i>.', GP),
    Q('Toxin Mediated Diseases caused by Staphylococcus aureus include the following except', ['erysipelas', 'Scalded skin', 'Food poisoning', 'Toxin shock disease'], 0, 'Erysipelas is a streptococcal skin infection.', GP),
    Q('Gram staining of an organism showed Gram positive cocci in clusters. Isolates of the organism produce yellowish discolouration on mannitol salt agar. It was also shown to be catalase and coagulase positive. Antibiotic sensitivity test showed the organism to be resistant to Cefoxitin. Identify the organism', ['Staphylococcus Aureus', 'Cefotaxime Resistant Enterococcus', 'Methicillin Resistant Staph. Aureus', 'Vancomycin Resistant Enterococcus'], 2, 'Cefoxitin resistance marks MRSA.', S),
    Q('A gram positive coccoid which produces alpha haemolysis', ['Streptococcus pyogenes', 'Neisseria gonorrhoea', 'Streptococcus pneumoniae'], 2, 'The pneumococcus is alpha haemolytic.', GP),
    Q('Which organism forms subterminal spores?', ['Clostridium botulinum', 'Clostridium perfringens', 'Clostridium tetani', 'Bacillus anthracis'], 0, '<i>C. botulinum</i> has subterminal spores; <i>C. tetani</i> terminal ones.', C),
    ALL_OF('The toxin released by both Clostridium botulinum and C. tetani is a', ['Neurotoxin', 'Aflatoxin', 'Exotoxin', 'Cytotoxin'], [0, 2], note('two options are right: each is an exotoxin that acts on nerves.'), C),
    Q('CAMP test is used for identification of?', ['Strep. A', 'Strep B', 'Strep C', 'Strep D'], 1, 'The CAMP test picks out group B streptococci.', GP),
    ALL_OF('Which of the following scientists advanced the germ theory of disease', ['Robert Koch', 'Robert Hooke', 'Anthony van Leeuwenhoek', 'Louis Pasteur'], [0, 3], note('two options are right: Pasteur and Koch built the germ theory.'), G),
    ALL_OF('Which of the following scientists advanced the germ theory of disease', ['Robert Koch', 'Robert Hooke', 'Anthony van Leuwenhoek', 'Louis Pasteur'], [0, 3], note('two choices are right. Pasteur and Koch both built the germ theory; if only one is allowed, choose Pasteur.'), G),
    Q('Salvarsan 606 was considered Ehrlich’s Magic Bullet. Which disease did it treat?', ['Anthrax', 'Gonorrhea', 'Syphilis', 'The flu'], 2, 'Salvarsan was the first drug for syphilis.', 'treponema'),
    ALL_OF('The meningitis belt of Africa includes the following except', ['Guinea', 'Ghana', 'Somalia', 'Rwanda'], [2, 3], note('two options are right: Somalia and Rwanda are outside the belt, which crosses from Senegal to Ethiopia.'), N),
    Q('What is the site for taking samples for testing Neisseria gonorrhoeae in women', ['urethra', 'low vaginal swab', 'high vaginal swab', 'endocervical swab'], 3, 'The gonococcus infects the endocervix.', N),
    Q('B-Lactamase is inhibited by', ['Amoxicillin', 'Ceftriaxone', 'Sulbactam', 'Vancomycin'], 2, 'Sulbactam blocks beta-lactamase.', S),
    Q('The main lactic acid producing bacteria is…..', ['lactobacilli', 'Strep mutans', 'Staph Aureus', 'Strep Viridans'], 0, 'Lactobacilli are named for making lactic acid.', GP),
    Q('Infection which Elek’s test preparation is done is', ['Pneumonia', 'Diphtheria', 'Streptococcal sore throat', 'Anthrax'], 1, 'Elek’s test shows diphtheria toxin.', GP),
    Q('Pustule is manifestation of infection due to', ['Clostridium difficile', 'Anthrax bacillus'], 1, 'Cutaneous anthrax is called malignant pustule.', GP),
    Q('The effectiveness of autoclaving can be checked with:', ['Bacillus stearothermophilus', 'Bacillus cereus', 'Bacillus pumilus', 'Bacillus subtilis'], 0, 'Its spores are very heat resistant, so killing them proves the cycle worked.', ST),
    Q('This is a polymicrobial infection', ['Rheumatic heart disease', 'Gonococcal arthritis', 'PID', 'Impetigo'], 2, 'Pelvic inflammatory disease usually involves several organisms.', N),
  ],
};

export const MICRO_MIDSEM_2025 = {
  course: 'hb3micro',
  label: 'Microbiology mid-semester 2025 (recalled)',
  source: 'MICROBIOLOGY SEM 1 MIDSEM 25 Alex.pdf',
  questions: [
    Q('Which of the following organs/appendages are involved in gonococcal PID?', ['Fallopian tube', 'Caecum'], 0, 'Gonococcal pelvic infection ascends to the fallopian tubes.', N),
    Q('which of the following bacteria are not clinically important Enterobacteriaceae', ['E.coli', 'streptococci pyogenes', 'Salmonella typhi', 'Proteus Mirabilis'], 1, '<i>Streptococcus pyogenes</i> is not one of the Enterobacteriaceae at all.', GN),
    Q('Phosphorus is used in the synthesis of', ['Phospholipids', 'Teichoic acids', 'Nucleotides', 'all of the above'], 3, 'All three contain phosphate.', G),
    Q('What is the purpose of pasteurization', ['To kill pathogens in powder', 'Decontaminate fluid foods', 'Disinfect surgical instrument', 'To sterilize endoscopes and surgical instruments'], 1, 'Pasteurisation makes drinks such as milk safe.', ST),
    Q('Lipopolysaccharide bacterial cell wall is a characteristic of', ['Algae', 'Fungi', 'Gram negative cell wall', 'Gram positive cell wall'], 2, 'Only Gram-negatives have lipopolysaccharide.', G),
    Q('Lactobacilli are not found in/on', ['Mouth', 'Vagina', 'Skin', 'throat'], 2, 'Lactobacilli live on moist mucosa.', GP),
    Q('characteristics of listeria', ['grows at 4 degrees in the fridge', 'is strictly a human pathogen', 'is catalase negative'], 0, '<i>Listeria</i> grows in the cold.', GP),
    Q('The CAMP test is used to presumptively identify:', ['Group C', 'Group A', 'Group D', 'Group B'], 3, 'It identifies group B streptococci.', GP),
    Q('Which of the following disease cannot be transmitted from person to person', ['Meningitis', 'Diphtheria', 'Dysentery', 'Botulism'], 3, 'Botulism comes from toxin in food.', C),
    Q('Countries in the Meningitis belt', ['Central Africa', 'Chad', 'Somalia', 'Angola'], 1, 'Chad is in the heart of the belt.', N),
    Q('An old man goes to the hospital for a certain condition and when the sample was taken and cultured it was a gram-positive catalase and coagulase positive organism which was resistant to cefoxitin the most definite cause of his infection was', ['Vancomycin resistant S.aureus', 'Methicillin resistant S.aureus', 'Cefuroxime resistant S.aureus', 'Vancomycin resistant enterococcus'], 1, 'Cefoxitin resistance marks MRSA.', S),
    Q('Rheumatic fever and glomerulonephritis are serious complications of …', ['Streptococcus pyogenes', 'Streptococcus pneumoniae', 'Streptococcus agalactiae', 'Streptococcus viridans'], 0, 'Both follow group A streptococcal infection.', GP),
    Q('Identify the bacterium which is oxidase negative and catalase positive', ['Staphylococcus', 'Streptococcus', 'Neisseria', 'Pseudomonas'], 0, 'Staphylococci fit.', GP),
    Q('Which of the following is transmitted by the fecal-oral route', ['Clostridium difficile', 'Neisseria Meningitidis', 'Staphylococcus aureus', 'Streptococcus agalactiae'], 0, 'Its spores pass from stool to mouth.', C),
    Q('A mother brought her baby to the hospital complaining that he has not been eating and has a sardonic smile. The mother also confessed to applying cow dung on the child’s umbilical scar. What’s the causative organism', ['Bacillus anthracis', 'Clostridium tetani', 'Clostridium botulinum'], 1, 'This is neonatal tetanus.', C),
    Q('A woman had unprotected sex and started discharging from vagina. Suspecting GNID. What is the most sensitive test?', ['Gram staining', 'Selective blood culture', 'Nucleic Acid Polymerase Chain Reaction'], 2, 'DNA amplification is the most sensitive test.', N),
    Q('Which of the following doesn’t have superoxide dismutase, peroxidase', ['Lactose fermenters', 'Facultative anaerobes', 'Obligate anaerobes', 'Obligate aerobes'], 2, 'Without these enzymes oxygen kills them.', G),
    Q('The system of naming bacteria is called', ['Bacterial classification', 'Binomial nomenclature', 'Structural Morphology', 'Metabolism'], 1, 'Each bacterium has a genus name and a species name.', G),
    Q('Enterogenic E coli is non motile, non-lactose or slow lactose fermenters predominant in developing countries which infects children and travelers. Which shows similar symptoms to this.', ['Bacillus influenza', 'Shigellosis', 'Typhoid fever', 'Hay fever'], 1, note('the strain described is enteroinvasive <i>E. coli</i>, which behaves like <i>Shigella</i>.'), GN),
    Q('Which of the following is an aetiologic agent of dental caries?', ['S.pneumoniae', 'S.faecalis', 'S.mutans'], 2, '<i>S. mutans</i> starts caries.', GP),
    Q('B cells respond to initial antigen challenge by', ['Reducing its size', 'Immediately producing antigen specific antibodies', 'Forming of many cells that are unlike the original B cell', 'Producing progeny cells that include plasma and memory cells'], 3, 'A B cell divides into plasma cells and memory cells.', G),
    Q('Gram staining was performed. You saw gram positive bacilli. Which of the following is not likely to be what you saw?', ['Bacteroides', 'Nocardia', 'Clostridium', 'Bacilli'], 0, '<i>Bacteroides</i> is Gram negative.', G),
    Q('Those who come into contact with csm fluid are given chemoprophylaxis together with....', ['Rifampicin', 'Chloramphenicol'], 0, 'Rifampicin is given to close contacts.', N),
    Q('The following are forms of sterilization except:', ['Filtration', 'Washing hands', 'Pressure', 'Autoclave'], 1, 'Hand washing removes organisms but does not sterilise.', ST),
    Q('ELEK test is used for;', ['C. perfringens', 'diphtheria', 'anthrax'], 1, 'Elek’s test shows diphtheria toxin.', GP),
    Q('A healthy vagina has an abundance of', ['Gardnerella vaginalis', 'Candida albicans', 'Doderlein’s bacilli', 'Prevotella sp.'], 2, 'Döderlein’s bacilli are lactobacilli.', GP),
    Q('The following are characteristics of Proteus mirabilis EXCEPT', ['facultative aerobe', 'urease positive', 'lactose fermenter', 'citrate positive'], 2, '<i>Proteus</i> does not ferment lactose.', GN),
    Q('Which of the following is not a normal flora of the intestine', ['E coli', 'Staphylococcus', 'Salmonella', 'Proteus sp'], 2, '<i>Salmonella</i> in the gut means infection or carriage.', GN),
  ],
};

export const MICRO_MIDSEM_COMPILATION = {
  course: 'hb3micro',
  label: 'Microbiology mid-semester compilation',
  source: 'MICROB COMPILATION first sem.pdf',
  questions: [
    Q('Which of the following is not caused by Clostridium perfringens', ['Fasciitis', 'Myonecrosis', 'Diarrhea', 'Cellulitis', 'None of these: it can cause all four'], 4, note('<i>C. perfringens</i> can cause every one of the four printed options. An option saying so has been added.'), C),
    Q('Sterilization of talcum powder is done by', ['Pasteurization', 'Autoclaving', 'Filtration', 'Ethylene oxide gas'], 3, note('powders are usually sterilised by dry heat, which is not listed. Of these, only ethylene oxide can sterilise a dry powder.'), ST),
    Q('The mordant in the gram staining process is', ['Iodine', 'Crystal Violet', '1% methylene blue', 'Safranin'], 0, 'Iodine is the mordant.', G),
    Q('A selective medium for the isolation of salmonella is', ['XLD', 'MacConkey', 'CLED', 'blood agar'], 0, 'XLD is selective for <i>Salmonella</i> and <i>Shigella</i>.', GN),
    Q('A 14 year old girl was sent home from school because she had a temperature of 38.7°C, and was falling asleep in class. Her mother took her to the emergency room when her temperature rose to 40°C. Petechial haemorrhages and a BP of 60/20 were observed by the ER physician, Gram negative diplococci were seen in a Gram stain of her CSF. Which of the following is most likely to cause the fever, hypotension and haemorrhages?', ['Endotoxin', 'Exotoxin', 'IgA protease', 'Pilus protein'], 0, 'Meningococcal endotoxin causes fever, shock and bleeding.', N),
    ALL_OF('Which of the following is positive in citrate utilisation test', ['Pseudomonas', 'Klebsiella pneumoniae', 'E. Coli', 'Streptococcus pneumoniae'], [0, 1], note('two options are right: <i>Pseudomonas</i> and <i>Klebsiella</i> both use citrate.'), GN),
    Q('Dental Caries is', ['Microbial tooth loss', 'Traumatic tooth loss', 'Tooth loss of ‘milk’ teeth', 'Tooth loss of post extraction'], 0, 'Caries is decay caused by microbes.', GP),
    Q('You attended to a 2 weeks old patient at the Paediatric intensive unit. Symptoms: high fever\nDiagnosis: meningitis\nLab investigations: small gram positive rods, tumbling motility', ['Neisseria', 'Streptococcus pneumonia', 'Listeria'], 2, 'Tumbling motility marks <i>Listeria</i>.', GP),
    Q('Before the specimen is inoculated onto the medium, the following must be done', ['agar surface must be dried', 'Specimen must be dried', 'Agar agar must be applied into moist surface of medium', 'New inoculating loop must be used'], 0, 'A wet surface lets colonies run together.', G),
    Q('Which one of the following is a gram positive bacteria?', ['Haemophilus influenzae', 'Corynebacterium diphtheriae', 'Shigella flexneri'], 1, '<i>Corynebacterium</i> is a Gram-positive rod.', GP),
    Q('The McFadyean’s is used to identify which of the following organisms?', ['Anthrax', 'Tetanus', 'Botulism'], 0, 'McFadyean’s reaction stains the anthrax capsule.', GP),
    Q('The Nagler’s reaction is used to identify:', ['C. perfringens', 'C. difficile', 'C. tetani'], 0, 'Nagler’s reaction shows the alpha toxin of <i>C. perfringens</i>.', C),
    Q('Koch’s postulates held for:', ['B. anthracis', 'C. difficile', 'E. Coli'], 0, 'Koch worked out his postulates on anthrax.', G),
    Q('The stormy clot reaction is used in identifying:', ['C. perfringens', 'C. botulinum', 'C. tetani'], 0, '<i>C. perfringens</i> clots milk and tears the clot with gas.', C),
    Q('Your patient is a 30 year old man who works at the abattoir where he removes hides from cattle. The infection started as a painless papule, ulcerated and formed a black crust. Which test could be done to identify the causative organism?', ['Methylene blue reaction', 'Romanowski reaction', 'Wet reaction', 'Ziehl Neelsen reaction'], 0, 'This is anthrax; polychrome methylene blue shows McFadyean’s reaction.', GP),
    Q('Which of the following gram negative bacteria can grow at 22°C', ['N.sicca', 'N.meningitidis', 'N.gonorrhoeae'], 0, 'The commensal <i>Neisseria</i> grow at room temperature; the pathogens do not.', N),
    Q('Which of the following is NOT a procedure in treating infections caused by anaerobes:', ['CO2 chamber', 'Hyperbaric oxygen', 'Tetanus antitoxins'], 0, 'A carbon dioxide chamber is for growing organisms, not treating patients.', C),
    Q('C. botulinum and C. tetani produce', ['Neurotoxin', 'Enterotoxin', 'Cytotoxin', 'Aflatoxin'], 0, 'Both toxins act on nerves.', C),
    Q('A lady reports to your hospital with non bloody diarrhoea, nausea, vomiting amongst other. Which of the following organisms is least likely to cause these symptoms?', ['Shigella dysenteriae', 'Salmonella enterica', 'Escherichia coli', 'S. pyogenes'], 3, '<i>S. pyogenes</i> does not cause diarrhoea.', GN),
    Q('The main function of the cell wall of prokaryotes is:', ['protect against antibiotics like penicillin', 'protect against osmotic pressure', 'prevent the cytoplasm from leaking out'], 1, 'The wall stops the cell bursting.', G),
    Q('Which of the following can be transmitted by faeco-oral route?', ['C.difficile', 'C.perfringens', 'Listeria monocytogenes'], 0, 'Spores pass from stool to mouth.', C),
    Q('The following may be caused by S.pyogenes EXCEPT', ['Pharyngitis', 'Cellulitis', 'Diarrhea', 'Impetigo'], 2, '<i>S. pyogenes</i> does not cause diarrhoea.', GP),
    Q('Which of the following is motile, has a terminal spore which gives it a drumstick shape?', ['C. tetani', 'C. difficile', 'C. perfringens'], 0, 'The drumstick shape is <i>C. tetani</i>.', C),
    Q('Which of the following has a subterminal spore?', ['C. botulinum', 'C. tetani', 'S. aureus'], 0, '<i>C. botulinum</i> has subterminal spores.', C),
    Q('You attended to a 2 week year old patient at the paediatric care unit. This patient was diagnosed with meningitis and microscopic examination of sample taken for analysis reviewed organisms in tumbling motion. Which of the following is the likely cause of the meningitis?', ['Listeria monocytogenes', 'S. pneumoniae', 'S. agalactiae', 'N. meningitidis'], 0, 'Tumbling motility marks <i>Listeria</i>.', GP),
    Q('The scalded skin syndrome is caused by which virulence factor of S. pyogenes:', ['Toxic shock syndrome toxin', 'Exfoliative toxin', 'M protein'], 1, note('scalded skin syndrome is caused by <i>Staphylococcus aureus</i>, not <i>S. pyogenes</i>; its toxin is the exfoliative toxin.'), GP),
    Q('Which of the following organisms is oxidase negative and catalase positive?', ['S. aureus', 'Pseudomonas', 'S. pyogenes'], 0, 'Staphylococci fit.', GP),
    Q('Necrotizing fasciitis is caused by', ['Streptococcus pneumoniae', 'Streptococcus bovis', 'Streptococcus pyogenes', 'Streptococcus agalactiae'], 2, '<i>S. pyogenes</i> causes it.', GP),
    Q('Which of the following is not a risk factor for Clostridium difficile infection', ['Exposure to healthcare', 'Exposure to antibiotics', 'Old age > 65 years', 'Children under 1 year'], 3, 'Infants often carry it harmlessly.', C),
    Q('Rheumatic fever and glomerulonephritis are serious complications of……', ['S. viridans', 'S. pneumoniae', 'S pyogenes'], 2, 'Both follow group A streptococcal infection.', GP),
    Q('Which of the following is a Gram -ve organism?', ['Clostridium perfringens', 'Lactobacillus acidophilus', 'Edwardsiella agglomerans'], 2, '<i>Edwardsiella</i> is a Gram-negative rod.', GN),
    Q('Lancefield classification is based on', ['Hemolytic pattern', 'physiological characteristics', 'C carbohydrate in their cell wall', 'biochemical identification'], 2, 'The groups are named by the cell-wall C carbohydrate.', GP),
    Q('McFadyean’s reaction is presumptive for the diagnosis of', ['Anthrax', 'Diphtheria', 'Tetanus', 'Typhoid'], 0, 'It shows the anthrax capsule.', GP),
    ALL_OF('Which of the following is a differential medium??', ['Nutrient agar', 'Blood agar', 'CLED', 'Deoxycholate citrate agar'], [1, 2, 3], note('three options are right: blood agar tells organisms apart by haemolysis, CLED and deoxycholate citrate agar by lactose fermentation.'), G),
    Q('According to your knowledge in normal flora staphylococcus is abundant in', ['Nose', 'Colon', 'Vagina', 'Throat'], 0, 'The nose is the main site.', GP),
    Q('During an epidemic of CSM, contact index of patients may be given....', ['Vancomycin', 'Penicillin', 'Rifampin', 'Erythromycin'], 2, 'Rifampicin is used for contacts.', N),
  ],
};
