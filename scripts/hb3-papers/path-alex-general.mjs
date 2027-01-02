// Scanned paper: "Path pasco ALEX.pdf", the general pathology paper with pages numbered 1 to 9
// (answers A to E, then true/false on parasitic diseases). Read by eye from the photographs in the
// paper's own words (only plain spelling slips are fixed). No answer key is printed: every answer
// was worked out from the textbooks, and the circles on some photographs were never followed.
// Page 4 is not in the scan, so questions 19 to 24 are missing and question 18 shows only two of
// its options (it is kept with those two and a note).
import { note } from './pharm-kit.mjs';

const HOST = 'introduction';
const TF = ['True', 'False'];
const oncho = (statement, isTrue, why) => [`Of onchocerciasis, true or false:\n${statement}`, TF, isTrue ? 0 : 1, why, 'infections'];
const filaria = (statement, isTrue, why) => [`Of filariasis, true or false:\n${statement}`, TF, isTrue ? 0 : 1, why, 'infections'];
const malaria = (statement, isTrue, why) => [`Of malaria infection, true or false:\n${statement}`, TF, isTrue ? 0 : 1, why, 'infections'];

export const PATH1_ALEX_GENERAL = {
  course: 'hb3path1',
  source: 'Path pasco ALEX.pdf',
  label: 'General Pathology paper (Passco ALEX): host defence, circulation and repair',
  questions: [
    ['Clinical disease results only:', ['When microorganism evokes some anatomic and functional damage to the host in the course of obtaining the necessary requirements for its survival', 'When microorganism evokes sufficient anatomic and/or functional damage to the host in the course of obtaining necessary requirement for its survival', 'When symbiotic organism supplies evoke functional damage to the host', 'All microorganisms try to compete for survival in host', 'None of the above'], 1, 'Disease appears only when the damage is great enough to disturb the host.', HOST],
    ['In the host defense mechanism, generally surfaces which have high flow rates of secretions, excretions or mucus are:', ['Sterile and are favourable to many microorganisms.', 'Asterile and are unfavourable to many microorganisms', 'Relatively resistant to all forms of microorganisms', 'Sterile and are unfavourable to many microorganisms', 'All of the above'], 3, 'The flow washes organisms away, so such surfaces stay nearly sterile.', HOST],
    ['The pH is a chemical barrier, and most organisms:', ['Can only survive within a narrow pH range', 'Can only survive within a wide pH range', 'The pH of the host plays no significant role in the survival of the microorganism', 'Can be trapped before they can reach the cell surface of the host', 'Can neutralise microorganism before they get a chance to invade tissue'], 0, 'Most organisms grow only in a narrow range of pH.', HOST],
    ['The chemical barriers as a host defense mechanism is characterised by:', ['pH, mucin, secretory IgA, lysozyme and interferon', 'pH, mucin, secretory IgA, lysopril and interleukin I', 'pH, mucin, secretory IgA, lysozyme and interleukin II', 'interferon I, pH, mucin, secretory IgA and lysopril', 'pH, interferon , secretory IgA and all the chemical mediators of inflammation'], 0, 'These are the chemical defences on body surfaces.', HOST],
    ['In infectious disease, the host immunologic response include:', ['Humoral and cell-mediated', 'Granulomatous and humoral', 'Humoral and cell-motivated', 'Secretory IgA and lysozyme', 'All of the above'], 0, 'The two arms of the immune response are antibodies and cells.', HOST],
    ['Factors which can interfere with host defense mechanism include:', ['Old age, drugs, alcohol, increase susceptibility of the host to infectious diseases', 'Old age, alcohol, decrease susceptibility of the host to infectious diseases', 'Old age, lack of vitamin B, alcohol , antibiotics', 'Acute or chronic debilitating disease, old age, alcohol, edema', 'Avitaminoses, old age, alcohol, drugs'], 0, note('several options list things that do weaken host defence; the first is the one that also says what they do. Check with your lecturer.'), HOST],
    ['Inoculation is:', ['Introduction of organisms into the body', 'Isolation of organisms from the body', 'Severe form of infection', 'A means of culture and sensitivity for treatment purposes'], 0, 'To inoculate is to introduce organisms.', HOST],
    ['The potential of an organism to induce disease is called:', ['Diaphoresis', 'Phagocytosis', 'Aggressins', 'Virulence', 'Leukocidins'], 3, 'Virulence is the power to cause disease.', HOST],
    ['The development of edema would be expected when there is:', ['Decreased intravascular hydrostatic pressure', 'Increased oncotic pressure of blood', 'Both', 'Neither', 'Hypotension'], 3, 'Oedema comes from raised hydrostatic pressure or low oncotic pressure, the opposite of the first two.', 'haemodynamics'],
    ['Hypovolemic shock would be most likely to develop in patients with:', ['Bee stings', 'Cardiac failure', 'Extensive burns', 'Head trauma', 'Septicaemia'], 2, 'Large burns lose great amounts of plasma.', 'haemodynamics'],
    ['Predisposing factors for thrombosis include all of the following <b>EXCEPT</b>:', ['Anaemia', 'Atherosclerosis', 'High serous protein level', 'Thrombocytosis', 'Venous obstruction'], 0, note('high protein makes the blood thick and slow, which favours clotting, while anaemia thins it.'), 'haemodynamics'],
    ['Massive pulmonary thromboemboli cause sudden death because of:', ['Acute cor pulmonale with arrhythmias', 'Acute pulmonary infarction', 'Asphyxia', 'Cerebral anoxia', 'Massive hemoptysis'], 0, 'A clot blocking the main pulmonary arteries strains the right heart at once.', 'haemodynamics'],
    ['The <b>MOST</b> frequent cause of symptomatic pulmonary edema is:', ['Anaphylaxis', 'Infection', 'Left heart failure', 'Shock', 'None of the above'], 2, 'Blood backs up into the lungs when the left ventricle fails.', 'haemodynamics'],
    ['Pooling of blood in capillary beds and venules due to impaired blood flow is known as:', ['Congestion', 'Hyperemia', 'Hypervolemic shock', 'Shock', 'Vasoconstriction'], 0, 'Congestion is passive: outflow is impaired.', 'haemodynamics'],
    ['The most frequent site of venous thrombosis is the:', ['Brain', 'Kidney', 'Leg', 'Liver', 'Lung'], 2, 'Most venous thrombi form in the deep veins of the legs.', 'haemodynamics'],
    ['Which of the following can be induced by <i>S. japonicum</i>?', ['Hypoproteinaemia and presinusoidal portal hypertension', 'Ascites and papilloma', 'Pipestem fibrosis and adenocarcinoma', 'Undifferentiated carcinoma and benign papilloma', 'Focal scars and pseudotubercle formation'], 0, note('eggs in the portal tracts cause presinusoidal portal hypertension. Parts of other options also occur, so check which your lecturer wants.'), 'haemodynamics'],
    ['The death of an adult schistosomal worm in the portal veins has been considered to cause:', ['Pseudotubercles in the parenchyma adjacent to the portal tracts', 'Pyelophlebitis', 'Bilharzial cholecystitis', 'Calculi in the biliary tract', 'Schistosomal pigment formation'], 1, 'A dead worm inflames the vein it lies in (pylephlebitis).', 'haemodynamics'],
    ['Schistosomal pigments are usually present in:', ['Kupffer cells of the liver', 'Pancreatic cells'], 0, note('the other choices are on a page that is missing from the photographs, so only two are shown. The pigment made by the worms is taken up by the Kupffer cells of the liver'), 'haemodynamics'],
    ['The phenomenon of wound contraction may be:', ['Advantageous in that it reduces the amount of scar tissue needed.', 'Deleterious in that it slows down the healing process', 'Both', 'Neither'], 0, 'Contraction makes the gap smaller.', 'repair'],
    ['The tensile strength of a healing wound appears to be primarily a function of:', ['Collagen deposition', 'Dystrophic calcification', 'Exuberant granulation tissue', 'Inflammatory infiltrate', 'Vascular proliferation'], 0, 'Strength comes from collagen and its cross-linking.', 'repair'],
    ['Radiation is most likely to induce cell injury because of its effects on the:', ['Cell membrane', 'DNA', 'Endoplasmic reticulum', 'Lysosomes', 'Mitochondria'], 1, 'DNA is the main target of radiation.', 'injury'],
    ['The most characteristic cell of the acute inflammatory response is the:', ['Giant cell', 'Lymphocyte', 'Monocyte', 'Plasma cell', 'Polymorphonuclear leukocyte'], 4, 'Neutrophils lead acute inflammation.', 'acute'],
    ['Infarcts of the brain which occur in the boundary zone between major arterial supplies are usually the result of:', ['Atherosclerosis', 'Emboli', 'Hypotension', 'Thrombosis', 'All of the above'], 2, 'These watershed infarcts follow a fall in blood pressure.', 'haemodynamics'],
    ['Infarcts tend to be haemorrhagic when they occur in the:', ['Heart', 'Intestine', 'Kidney', 'Pancreas', 'Spleen'], 1, 'Loose tissue with a second blood supply bleeds into the dead area.', 'haemodynamics'],
    ['The benefits of inflammation include each of the following <b>EXCEPT</b>:', ['Laying foundation for hypersensitivity', 'Localization or walling off of site of damage', 'Preparation of area for repair', 'Removal of dead cells and debris'], 0, 'Hypersensitivity is a harm, not a benefit.', 'acute'],
    ['The build-up of excessive amounts of collagen during wound healing is called:', ['Contraction', 'Exuberant granulation', 'Keloid', 'Organization', 'Proud flesh'], 2, 'A keloid is a scar with too much collagen.', 'repair'],
    ['As a scar matures, it becomes:', ['Less vascular', 'More cellular', 'Both', 'Neither', 'adenoma'], 0, 'Old scars lose vessels and cells and turn pale.', 'repair'],
    ['Liver cells are an example of:', ['Alternate cells', 'Labile cells', 'Permanent cells', 'Stable cells', 'Destable cells'], 3, 'Liver cells divide when there is a need.', 'repair'],
    ['Each of the following cell types are capable of regeneration <b>EXCEPT</b>:', ['Astrocyte', 'Cardiac muscle', 'Fibroblast', 'Hepatocyte', 'Keratinocyte'], 1, 'Heart muscle cells are permanent.', 'repair'],
    ['A fibroadenoma of the breast is an example of:', ['Anaplasia', 'Dysplasia', 'Hyperplasia', 'Metaplasia', 'Neoplasia'], 4, 'It is a benign tumour.', 'introduction'],
    ['The repair process involved when there is sufficient loss of tissue to prevent coaptation of the wound margins is called:', ['Development of wound strength', 'Aberrations of connective tissue proliferation', 'Collagen synthesis', 'Healing by first intention', 'Healing by secondary intention'], 4, 'Wounds whose edges cannot meet heal by secondary intention.', 'repair'],
    ['Wound contraction is a phenomenon that occurs <b>ONLY</b> in:', ['Secondary union', 'Primary union', 'Adequate cleansing of wound surface', 'Keloid formation', 'Exuberant granulation'], 0, 'Contraction belongs to healing by secondary intention.', 'repair'],
    ['The build-up of excessive amount of collagen leading to disfiguring scars is termed as:', ['Exuberant granulation', 'Development of wound strength', 'Scar formation', 'Fibroblast growth factor (FGF)', 'Keloid formation'], 4, 'A keloid is a raised, disfiguring scar.', 'repair'],
    ['The fibrin-rich exudate which fills the space between wound margins is called:', ['Procollagen', 'Hydroxylation', 'Blood clot', 'Oxidation of the lysyl and hydroxylysyl residues', 'Non collagen peptides'], 2, 'The clot fills the wound first.', 'repair'],
    ['Permanent cells are cells that have the:', ['Inability to regenerate', 'Ability to regenerate', 'Both', 'Neither'], 0, 'Permanent cells do not divide after birth.', 'repair'],
    ['The repair of injured tissue generally involves, to some extent the production of:', ['Transforming growth factor (TGFα)', 'Platelet-derived growth factor (PDGF)', 'Collagen', 'Fibroblast growth factor (FGF)', 'All of the above'], 4, 'Growth factors and collagen all take part.', 'repair'],
  ],
};

export const PATH2_ALEX_PARASITES = {
  course: 'hb3path2',
  source: 'Path pasco ALEX.pdf',
  label: 'General Pathology paper (Passco ALEX): parasitic diseases',
  questions: [
    oncho('The treatment is ivermectin. It kills the larva and the adult worms.', false, 'Ivermectin kills the microfilariae, not the adult worms.'),
    oncho('There is no vaccine against the disease.', true, 'No vaccine is available.'),
    oncho('Antibiotic rifampicin is one of the drugs often used.', false, note('the antibiotic used against the Wolbachia bacteria in the worm is doxycycline.')),
    oncho('Punctate keratitis occurs in the infected area, which resolves as the inflammation subsides.', true, 'The small spots in the cornea clear when the inflammation settles.'),
    oncho('It is spread by the bites of a blackfly of the simulium type.', true, '<i>Simulium</i> blackflies carry it.'),
    oncho('Microfilariae are able to induce intense inflammation responses, most upon their reproduction.', false, 'The strongest reaction follows the death of the microfilariae.'),
    oncho('Over 85 million people live in endemic areas, half of these reside in Ghana.', false, 'Half of them live in Nigeria.'),
    oncho('Infection reduces the host’s immunity and resistance to other diseases.', true, 'Infection weakens resistance to other diseases.'),
    oncho('There is a depigmentation which is characterized by a “leopard skin” appearance, usually on anterior lower leg.', true, 'Patchy loss of colour over the shins is called leopard skin.'),
    filaria('It belongs to group of diseases called elephantiasis.', false, 'Filariasis is one of the worm infections (helminthiases); elephantiasis is a sign it can cause.'),
    filaria('It is spread by blood-feeding black flies and mosquitoes.', true, 'Blackflies and mosquitoes carry filarial worms.'),
    filaria('Mechanical blockage of the lymphatic lumen by numerous parasites contributes to the edema.', true, 'Worms in the lymph vessels obstruct flow.'),
    filaria('The edema mainly involves the legs and genitals.', true, 'These are the usual sites.'),
    filaria('Loa loa causes loa loa filariasis.', true, '<i>Loa loa</i> causes loiasis.'),
    filaria('<i>O. volvulus</i> causes sigmoid volvulus.', false, '<i>Onchocerca volvulus</i> causes river blindness; the names only look alike.'),
    filaria('Depending on the detection of the microfilariae, in their peripheral blood; the worm can be described as microfilariaemic.', false, note('it is the infected person, not the worm, who is described as microfilaraemic.')),
    filaria('The most prominent symptom lymphatic filariasis is elephantiasis.', true, 'Elephantiasis is the most striking sign.'),
    filaria('Elephantiasis seldom affects the breast and the mucous.', true, 'It mainly affects the limbs and genitals.'),
    filaria('The chronic stages of the elephantiasis are often microfilariaemic.', false, 'By the chronic stage microfilariae are usually absent from the blood.'),
    filaria('Filariasis is usually diagnosed by identifying microfilariae on HE stained in blood film smears using the finger prick test.', false, 'Blood films are stained with Giemsa.'),
    filaria('In the diagnosis of filariasis, x-ray test cannot show calcified adult worms in the lymphatics.', false, 'X-rays can show calcified worms.'),
    malaria('Hypnozoites are responsible for long incubation and late relapses in <i>P. vivax</i> infections.', true, 'Sleeping forms in the liver wake later.'),
    malaria('<i>P. falciparum</i> parasite avoids being destroyed by displaying adhesive proteins on the surface of the infected blood cells.', true, 'The infected cells stick to vessel walls and stay out of the spleen.'),
    malaria('Sequestrated RBC cannot breach the blood-brain barrier and cause cerebral malaria.', false, 'Sequestered cells in brain vessels damage the barrier and cause cerebral malaria.'),
    malaria('G6PD is one the genetic factors that provide some resistance to malaria infection.', true, note('what protects is a shortage (deficiency) of the enzyme G6PD.')),
  ],
};
