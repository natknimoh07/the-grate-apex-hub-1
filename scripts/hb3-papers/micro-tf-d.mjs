// "MicroB Pasco Alex.pdf", "Section C" (page 19; only this first page of it is in the file). The
// print is badly faded: item 6, the question in items 26 to 30 and item 35 cannot be read and are
// left off. The pen marks were not trusted: every statement was worked out.
import { T } from './tf-kit.mjs';

export const MICRO_TF_D = [
  T('Pityriasis versicolor', 'Can be identified using the Wood’s lamp|Is due to Trichophyton spp.|Is due to Malassezia furfur|May affect other organs in the body|Infections are usually confined to the trunk or proximal limbs', 'TFTFT', 'It is a superficial infection of the skin by Malassezia, often on the trunk, that fluoresces under a Wood’s lamp.', 'mycology'),
  T('In cases of suspected shigellosis the best specimen for culture is', 'Bloody stool|Spinal tap|Mucus stool|Urine', 'TFTF', 'Shigella invades the large bowel, so fresh stool with blood and mucus is cultured.', 'gram-negative'),
  T('Campylobacter jejuni', 'May cause bloody mucus stool|Infection is asymptomatic|Non capsulated strains are associated with chronic bronchitis|Is a normal habitat in the gastrointestinal tract|Is acquired from contaminated food and water', 'TFFFT', 'C. jejuni causes dysentery-like diarrhoea from contaminated poultry, milk and water. It lives in the gut of birds and animals, not as normal human flora.', 'enteric'),
  T('Pseudomonas aeruginosa', 'Is a Gram positive organism|Produces pyocin which contribute to virulence|Found in the lungs of cystic fibrosis patients produce exopolysaccharide|Causes infections mainly in immuno-compromised patients|Is facultative anaerobe', 'FTTTF', 'It is a Gram-negative aerobic rod. In cystic fibrosis it makes a slimy alginate coat, and it mainly infects people with weak defences.', 'pseudomonas', 'pyocins are bacteriocins that kill related bacteria. The pigment pyocyanin is the better known virulence factor.'),
  T('Gram negative bacteria include:', 'Campylobacter jejuni|Aeromonas sp.|Staphylococcus aureus|Shigella flexneri|Vibrio parahaemolyticum', 'TTFTT', 'Staphylococcus aureus is a Gram-positive coccus; the others are Gram-negative rods.', 'general'),
];
