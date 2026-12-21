// Atlas notes for "Organs Atlas I and II" (anatomy-07b, anatomy-07c): see atlas-notes/epithelium-simple.mjs for the format.
export const concepts = {
  liver: {
    f: ['<b>Plates (cords) of hepatocytes</b> radiate from a <b>central vein</b> like spokes.', 'Between the plates lie <b>sinusoids</b> (wide, thin-walled capillaries) with Kupffer cells.', 'At the corners are <b>portal areas</b> (triads): a branch of the hepatic artery, portal vein and bile duct.', 'Hepatocytes are large, polygonal and pink with a round central nucleus; some are binucleate.'],
    l: ['The central vein is in the middle, the portal triads are at the corners.', 'The lobule is only a pattern: in humans there is little connective tissue between lobules (unlike the pig).', 'Do not mistake the sinusoids for gaps; they carry blood from the portal area to the central vein.'],
    a: ['Blood flows from the portal area to the central vein; bile flows the opposite way, from the hepatocytes to the bile duct in the portal area.', 'The liver is both exocrine (bile) and endocrine and metabolic.', 'The classic lobule is hexagonal; the portal acinus (Rappaport) is based on blood supply and explains zones of damage.'],
  },
  pancreas: {
    f: ['<b>Lobules of densely packed, dark serous acini</b> separated by thin septa.', 'The <b>islets of Langerhans</b> are pale, rounded groups of endocrine cells among the acini.', 'Ducts (intercalated, intralobular and interlobular) run in the septa; there are no striated ducts.'],
    l: ['Pancreas has pale islets and no fat cells; parotid has fat cells and no islets.', 'Intercalated ducts start inside the acini: the pale <b>centroacinar cells</b> are a clue to the pancreas.', 'Acinar cells have a basal nucleus, a basophilic base and pink apical zymogen granules.'],
    a: ['The exocrine pancreas makes digestive enzymes (trypsinogen, amylase, lipase) and bicarbonate; the islets make insulin (beta cells), glucagon (alpha cells) and somatostatin (delta cells).', 'Islets make up only 1 to 2% of the gland.'],
  },
  serousGland: {
    f: ['Lobules of <b>serous acini</b> with a duct; no mucous acini.', 'Acini are round, with darker pink-purple cytoplasm and a round basal nucleus.'],
    l: ['Pancreas or parotid? Islets or no fat = pancreas; fat cells and striated ducts = parotid.', 'This identification is uncertain on its page.'],
    a: ['The parotid is the largest salivary gland and is purely serous.', 'The facial nerve runs through it.'],
  },
  salivaryStriated: {
    f: ['<b>Serous acini</b>, <b>striated ducts</b> (pink, striped cells with a large lumen) and <b>fat cells</b> in the lobules.', 'Fat cells in the stroma point to the parotid gland.'],
    l: ['Do not call the clear fat cells empty gaps.', 'This identification is uncertain on its page.'],
    a: ['Striated ducts modify saliva by absorbing sodium and secreting potassium.', 'Parotid saliva is rich in amylase (watery, serous).'],
  },
  salivaryMixed: {
    f: ['Acini with <b>interlobular and striated ducts</b> and fat cells.', 'Pale (mucous) and dark (serous) acini are mixed; the proportion tells the gland.'],
    l: ['Find at least three kinds of structure: serous acini, mucous acini and ducts.', 'This identification is uncertain on its page.'],
    a: ['The submandibular gland is mixed with more serous cells; the sublingual is mixed with more mucous cells.'],
  },
  salivaryMucousSerous: {
    f: ['<b>Pale mucous acini</b> with flat basal nuclei and <b>darker serous acini</b> (or demilunes) with round nuclei, with striated ducts.'],
    l: ['The proportion matters: mostly serous = submandibular, mostly mucous = sublingual.', 'This identification is uncertain on its page.'],
    a: ['Mixed salivary glands combine enzymes (serous) and lubrication (mucus).'],
  },
  mucousGland: {
    f: ['<b>Pale, foamy mucous acini</b> with flat basal nuclei in a connective-tissue frame.', 'Few serous cells and very little fat.'],
    l: ['A mostly mucous gland is the sublingual gland or the minor palatal glands.', 'This identification is uncertain on its page.'],
    a: ['Mucous glands make mucin, which lubricates the food bolus.'],
  },
  salivaryPlate: {
    f: ['Lobules of acini with <b>ducts</b>; small insets show duct types (intercalated, striated and interlobular).'],
    l: ['Learn the ducts in order from the acinus outward.'],
    a: ['Interlobular ducts have stratified cuboidal or columnar lining and lie in connective tissue between lobules.'],
  },
  lymphNode: {
    f: ['A <b>capsule</b>, an outer <b>cortex</b> with dark lymphoid follicles (some with pale germinal centres) and an inner <b>medulla</b> with cords and sinuses.', 'Trabeculae run in from the capsule.', 'Subcapsular and medullary <b>sinuses</b> look like pale spaces.'],
    l: ['A lymph node has no thick muscle and no ducts; it has afferent lymphatics entering at the capsule and an efferent vessel leaving at the hilum.', 'Do not confuse the pale germinal centres with holes: they hold large, active B cells.'],
    a: ['Lymph filters through the sinuses where macrophages remove antigen.', 'B cells in follicles, T cells in the paracortex, plasma cells in the medullary cords.'],
  },
  spleen: {
    f: ['<b>White pulp</b>: round nodules of lymphocytes, each with a <b>central arteriole</b> off centre.', '<b>Red pulp</b> fills the space between: splenic cords and sinusoids full of red blood cells.', 'A thin capsule and trabeculae are present.'],
    l: ['The central arteriole is off centre, so it is not a "central vein".', 'Red pulp looks red because of the blood; white pulp looks purple because of the dark lymphocytes.'],
    a: ['The spleen filters blood, destroys old red cells and stores platelets; the white pulp mounts immune responses.', 'The spleen has no afferent lymphatics and no cortex or medulla.'],
  },
  thymus: {
    f: ['<b>Lobules</b> with a <b>dark cortex</b> (crowded T cells) and a <b>paler medulla</b>, separated by septa.', 'The medulla holds <b>Hassall’s corpuscles</b> (pink rings of epithelial cells).'],
    l: ['The thymus is the only lymphoid organ with Hassall’s corpuscles and no follicles.', 'It shrinks with age and is replaced by fat.', 'This identification is uncertain on its page.'],
    a: ['T cells mature here; the thymus is largest in childhood.', 'It has a blood-thymus barrier in the cortex.'],
  },
  vessel: {
    f: ['A <b>large round lumen</b> with a thin wall of three layers: tunica intima, media and adventitia.', 'A thin wall and a wide lumen mean a vein; a thick muscular wall means an artery.'],
    l: ['Look at the wall thickness against the lumen size.', 'This identification is uncertain on its page.'],
    a: ['Veins have thinner walls and valves; arteries carry blood under pressure and have more muscle and elastic fibres.'],
  },
  kidneyCortex: {
    f: ['<b>Renal corpuscles</b> (a ball of capillaries, the glomerulus, in a pale space, Bowman’s space) and many cut tubules.', '<b>Proximal tubules</b> have pink, dense cells with a brush border and a small lumen; <b>distal tubules</b> have paler cells and a wide, clear lumen.', 'Medullary rays (straight tubules) run between corpuscles.'],
    l: ['Proximal tubules are more numerous and look more pink than distal tubules.', 'Do not mistake Bowman’s space for a gap: it is where filtrate collects.'],
    a: ['The cortex has all glomeruli and the convoluted tubules; the medulla has loops of Henle and collecting ducts.', 'Filtration happens at the glomerulus, then proximal reabsorption of about two thirds of the filtrate.'],
  },
  kidneyMedulla: {
    f: ['<b>Straight tubes</b> cut lengthways and across: thin limbs of the loop of Henle, thick limbs and <b>collecting ducts</b>.', 'No glomeruli.', 'Collecting ducts have pale cuboidal to columnar cells with clear borders and wide lumens.'],
    l: ['Thin loops have a flat epithelium and look like capillaries but have no red cells.', 'No glomeruli means medulla.'],
    a: ['The loops of Henle make the medullary concentration gradient needed to concentrate urine.', 'Antidiuretic hormone controls water permeability of the collecting duct.'],
  },
  smallTubular: {
    f: ['A small folded lumen in a muscular wall with loose tissue below.'],
    l: ['Check the lining, muscle and fat before naming a tubular organ.', 'This identification is uncertain on its page.'],
    a: ['Count the layers (coats) from the lumen outward: mucosa, submucosa, muscularis, adventitia.'],
  },
  skinSweat: {
    f: ['<b>Ridged epidermis</b> with a thick keratin layer and <b>coiled sweat glands</b> deep in the dermis.', 'Sweat ducts spiral through the keratin.'],
    l: ['There are no hair follicles or sebaceous glands in thick skin.'],
    a: ['Eccrine sweat glands cool the body and are dense on the palms and soles.'],
  },
  scalp: {
    f: ['A thin epidermis over a dermis with <b>many hair follicles cut across</b>, with sebaceous glands and arrector pili muscles.', 'Follicles look like round structures with a hair shaft in the middle and several rings of cells.'],
    l: ['Scalp skin has the largest and deepest follicles; the bulbs reach the hypodermis.', 'The epidermis is thin because the scalp is thin skin.'],
    a: ['Each hair follicle has a bulb with a dermal papilla and a matrix of dividing cells.', 'Sebaceous glands open into the follicle; the arrector pili raises the hair.'],
  },
};

export const pages = {
  'x-p1-142': 'liver',
  'x-p2-352': ['liver', 'Several lobules are visible: find the central vein in each and the portal triads where lobules meet.'],
  'x-p1-203a': 'pancreas',
  'x-p1-203b': 'pancreas',
  'x-p2-320a': 'pancreas',
  'x-p2-320b': 'pancreas',
  'x-p1-141': 'serousGland',
  'x-p1-D5A': 'salivaryStriated',
  'x-p1-D5C': 'salivaryMixed',
  'x-p2-343': 'salivaryMixed',
  'x-p1-D5D': 'salivaryMucousSerous',
  'x-p2-342': 'salivaryMucousSerous',
  'x-p2-321': 'mucousGland',
  'x-p2-322': 'salivaryPlate',
  'x-p1-144': 'lymphNode',
  'x-p1-145': 'spleen',
  'x-p1-146a': 'thymus',
  'x-p1-143': 'vessel',
  'x-p2-307a': 'kidneyCortex',
  'x-p2-307b': 'kidneyMedulla',
  'x-p2-345': 'ureter',
  'x-p2-297': 'ureter',
  'x-p2-298': 'ureter',
  'x-p1-132': 'smallTubular',
  'x-p2-333': 'thickSkin',
  'x-p2-338': 'skinSweat',
  'x-p2-334': 'scalp',
};
