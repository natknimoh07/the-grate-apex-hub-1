// The practice questions at the end of the lecturer's Toxoplasma and Cryptosporidium slides,
// typed from screenshots of the class (folder "TOXOPLASMA AND CRYPTO PASSCO"). They are not a
// past examination paper, so they carry no "past exam question" tag. Where the screenshots hide
// the answer, it follows the lesson.
const Q = (stem, options, a, why) => [stem, options, a, why, 'protozoa'];

export const TOXO_CRYPTO_PRACTICE = {
  course: 'hb3paravir',
  trial: true,
  label: 'Toxoplasma and Cryptosporidium (lecturer’s practice questions)',
  source: 'TOXOPLASMA AND CRYPTO PASSCO',
  questions: [
    Q('What is the primary mode of transmission of Toxoplasma gondii to humans?', ['Inhalation of spores', 'Consumption of undercooked meat', 'Direct skin contact', 'Human to human transmission'], 1, 'Tissue cysts in undercooked meat, and oocysts from cat faeces on food and water, are swallowed.'),
    Q('Which of the following populations is at the highest risk of severe toxoplasmosis?', ['Healthy adults', 'Pregnant women and immunocompromised individuals', 'Children under five', 'Elderly individuals'], 1, 'Infection in pregnancy can reach the fetus, and weak immunity, as in AIDS, lets it spread or reactivate.'),
    Q('What is the definitive host of Toxoplasma gondii?', ['Humans', 'Cattle', 'Cats', 'Dogs'], 2, 'Only cats carry the sexual cycle and shed oocysts. People and other mammals are intermediate hosts.'),
    Q('Which of the following is the most common clinical manifestation of toxoplasmosis in immunocompetent individuals?', ['Severe pneumonia', 'Asymptomatic or mild flu-like symptoms', 'Chronic diarrhea', 'Liver failure'], 1, 'Healthy people usually notice nothing, or a mild illness with swollen lymph nodes.'),
    Q('Which form of Toxoplasma gondii is responsible for persistent infection in tissues?', ['Oocyst', 'Tachyzoite', 'Bradyzoite', 'Sporozoite'], 2, 'Bradyzoites divide slowly inside tissue cysts that last for life.'),
    Q('How do cats contribute to the life cycle of Toxoplasma gondii?', ['They ingest infected rodents and shed oocysts in feces', 'They develop chronic toxoplasmosis and transmit it to humans directly', 'They act as intermediate hosts, harboring the parasite in muscles', 'They transfer the parasite through saliva and scratches'], 0, 'A cat eats tissue cysts in its prey; the parasite reproduces in its gut and oocysts leave in the faeces.'),
    Q('What is the role of oocysts in the life cycle of Toxoplasma gondii?', ['They multiply rapidly in human blood', 'They are shed in cat feces and become infectious after sporulation', 'They cause immediate disease upon ingestion', 'They only develop inside muscle tissues'], 1, 'Oocysts take 1 to 5 days in the environment to sporulate and become infective.'),
    Q('Which form of Toxoplasma gondii is rapidly multiplying and responsible for acute infection?', ['Oocyst', 'Tachyzoite', 'Bradyzoite', 'Sporozoite'], 1, 'Tachy means fast: tachyzoites spread through cells in the acute stage.'),
    Q('How can pregnant women best prevent toxoplasmosis infection?', ['Avoiding contact with cat litter', 'Taking antibiotics daily', 'Avoiding direct sunlight', 'Drinking bottled water only'], 0, 'Cat litter carries oocysts. Cooking meat well and washing hands and vegetables matter too.'),
    Q('Which group of people should be most cautious about preventing Toxoplasma gondii infection?', ['Healthy young adults', 'People who own pet dogs', 'Immunocompromised individuals and pregnant women', 'People who eat a vegetarian diet'], 2, 'These two groups suffer the serious disease.'),
    Q('Why should people avoid consuming raw or undercooked meat to prevent toxoplasmosis?', ['It may contain active tachyzoites', 'It may contain Toxoplasma bradyzoite cysts', 'It may contain oocysts', 'It increases the risk of food poisoning'], 1, 'Meat animals carry tissue cysts full of bradyzoites, which cooking kills.'),
    Q('What is the primary mode of transmission of Cryptosporidium?', ['Inhalation of airborne spores', 'Ingestion of contaminated water or food', 'Direct skin contact with an infected person', 'Mosquito bite'], 1, 'Oocysts are swallowed, mostly in water; chlorine does not reliably kill them.'),
    Q('What is the infective stage of Cryptosporidium?', ['Trophozoite', 'Cyst', 'Oocyst', 'Sporozoite'], 2, 'The thick-walled oocyst is infective as soon as it is passed. Sporozoites come out of it in the gut.'),
    Q('Which of the following is the most common symptom of cryptosporidiosis?', ['Bloody diarrhea', 'Watery diarrhea', 'High fever with chills', 'Skin ulcers'], 1, 'The parasite causes profuse watery diarrhoea without blood.'),
    Q('Which patient group is at the highest risk for severe Cryptosporidium infection?', ['Healthy adults', 'Pregnant women', 'Immunocompromised individuals (e.g., HIV/AIDS patients)', 'Athletes'], 2, 'With weak cell immunity the diarrhoea becomes chronic and life-threatening.'),
    Q('Which of the following is the preferred drug for treating Cryptosporidium infection?', ['Metronidazole', 'Nitazoxanide', 'Chloroquine', 'Albendazole'], 1, 'Nitazoxanide is the usual drug, together with fluids and restoring immunity.'),
    Q('How does Cryptosporidium primarily damage the intestines?', ['Producing neurotoxins that affect the nervous system', 'Attaching to intestinal epithelial cells and causing villous atrophy', 'Ingesting red blood cells', 'Blocking bile ducts'], 1, 'It lives at the brush border, blunting the villi so that absorption fails.'),
    Q('Which diagnostic test is most commonly used to confirm Cryptosporidium infection?', ['Stool microscopy with acid-fast staining', 'Blood culture', 'Chest X-ray', 'Nasal swab test'], 0, 'The small oocysts stain red with a modified acid-fast stain.'),
    Q('What is the best strategy to prevent Cryptosporidium infection?', ['Wearing gloves while handling soil', 'Boiling or filtering drinking water and practicing good hygiene', 'Taking prophylactic antibiotics', 'Avoiding consumption of dairy products'], 1, 'Boiling and fine filtration remove oocysts that survive chlorine.'),
  ],
};
