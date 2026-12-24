// Med Term Builder: the word parts and the terms built from them. British spelling; every term is a
// word the lessons use (tests/med-term-builder.test.mjs checks it). Meanings are standard dictionary ones.
//
// PARTS: "the spellings of one part = its meaning = where it stands" (front, root, end).
// PACKS: "part|part|part ; what the term means ; a patient or a fact, without the term".

export type Place = 'front' | 'root' | 'end';

export const PARTS = `
a an = without = front
auto = self = front
brady = slow = front
dia = through = front
dys = difficult, faulty = front
endo = inside = front
epi = upon, above = front
exo = out of = front
hemi = half = front
hyper = too much, above = front
hypo hyp = too little, below = front
meta = change, beyond = front
neo = new = front
olig oligo = few, little = front
ortho = straight, upright = front
peri = around = front
poly = many, much = front
syn = together = front
tachy = fast = front
acid = acid = root
aden adeno = gland = root
adipo = fat cell store = root
alkal = alkali = root
ammon = ammonia = root
angio = blood vessel = root
appendic = appendix = root
arterio = artery = root
arthr arthro = joint = root
astro = star = root
atel = incomplete = root
athero = fatty paste = root
baso = basic (alkaline) dye = root
bronch bronchi broncho = airway (bronchus) = root
burs = bursa (fluid cushion) = root
calc = calcium = root
carcin carcino = cancer of a lining = root
card cardi cardio = heart = root
chol chole = bile = root
cholang = bile duct = root
cholesterol = cholesterol = root
chondr chondro = cartilage = root
col colo colono = large bowel (colon) = root
cranio = skull = root
cyan = blue = root
cyst cysto = bladder, sac = root
cyt cyto = cell = root
dendro = branch, tree = root
dermat = skin = root
diverticul = side pouch = root
echo = returned sound = root
electro = electricity = root
embryo = embryo = root
encephal encephalo = brain = root
entero = intestine = root
eosino = eosin (red dye) = root
erythro = red = root
fibr fibro = fibre = root
fibrino = fibrin = root
galacto = milk = root
galactos = galactose = root
gameto = sex cell = root
gastr = stomach = root
glomerulo = glomerulus = root
gluco glyc glyco glycos = sugar = root
glycogeno = glycogen = root
haem haemo haemat haemato = blood = root
haemoglobin = haemoglobin = root
hepat hepato = liver = root
hist histo = tissue = root
hydro = water = root
hyster = womb = root
isch = holding back = root
kal = potassium = root
keto ket keton = ketone = root
lacto = milk = root
laparo = abdominal wall = root
laryngo = voice box = root
leuk leuko = white = root
lipid lipo = fat = root
litho = stone = root
lymph lympho = lymph = root
mast = breast = root
mening meningo = brain covering (meninges) = root
meno = monthly period = root
my myo = muscle = root
myelo = spinal cord, marrow = root
natr = sodium = root
necr = death = root
nephr nephro = kidney = root
neur neuro = nerve = root
noct = night = root
omphalo = navel = root
oo = egg = root
ophthalmo = eye = root
orchid = testis = root
ost osteo = bone = root
ox = oxygen = root
pancreat = pancreas = root
patho = disease = root
periton = lining of the abdomen = root
petr = rock = root
phago = eating = root
phenyl = phenylalanine = root
photo = light = root
pino = drinking = root
pleur = lining of the lung = root
pneumo = lung, air = root
por = pore = root
prote proteo protein = protein = root
pyelo = pelvis of the kidney = root
reticulo = small net = root
retin retino = retina = root
rhin rhino = nose = root
sarc = flesh, connective tissue = root
sinus = sinus = root
spermato = sperm = root
sphero = ball = root
spiro = breathing = root
spleno splen = spleen = root
terat = monster, malformed = root
thoraco thorax = chest = root
thromb thrombo = clot = root
thym = thymus = root
tonsill = tonsil = root
tracheo = windpipe = root
tropho = feeding = root
uric = uric acid = root
uro = urine = root
varico = swollen, twisted vein = root
vas vaso = vessel, duct = root
aemia haemia = in the blood = end
algia = pain = end
blast = builder, young cell = end
cardia = heart rate = end
cardium = layer of the heart = end
cele = swelling that bulges out = end
clast = breaker = end
constriction = narrowing = end
cyte = cell = end
dilation dilatation = widening = end
ectasis = stretching = end
ectomy = cutting out = end
gen = thing that produces = end
genesis = making = end
genic = caused by = end
gram = written record = end
graphy = making a picture = end
itis = inflammation = end
logy = study of = end
lysis lytic = breaking down = end
malacia = softening = end
megaly = enlargement = end
metry = measuring = end
oma = tumour, swelling = end
osis = condition, process = end
pathy = disease (of) = end
penia = shortage = end
phagia = swallowing, eating = end
philia philic = love of, tendency to = end
phobia phobic = fear of, avoiding = end
plasia = growth in number = end
plasty = shaping, repair = end
plegia = paralysis = end
pnoea = breathing = end
poiesis = forming = end
ptosis = dropping = end
rrhage = bursting out = end
rrhoea = flow = end
sclerosis = hardening = end
scopy = looking inside = end
spasm = sudden tightening = end
stasis = standing still = end
stomy = making an opening that stays = end
tension = pressure = end
tomy = cutting into = end
trophy = size, nourishment = end
uria = in the urine = end
xia = oxygen level = end
`;

export const PACKS: { id: string; title: string; about: string; terms: string }[] = [
  { id: 'blood', title: 'Blood', about: 'Cells, clots and bleeding', terms: `
an|aemia ; too few red cells or too little haemoglobin ; She is pale and tired, and her haemoglobin is 7 g/dL.
leuk|aemia ; cancer of the white blood cells ; The marrow is packed with cancerous white cells, and they spill into the blood.
poly|cyt|haemia ; too many red cells in the blood ; After years at high altitude his haematocrit is 62% and his blood is thick.
thrombo|cyto|penia ; too few platelets ; Tiny bleeding spots cover her legs, and her platelet count is very low.
leuko|penia ; too few white blood cells ; His white cell count has fallen far below normal, so infections come easily.
erythro|cyte ; red blood cell ; The disc-shaped cell that carries oxygen and has no nucleus.
leuko|cyte ; white blood cell ; The general name for the cells of the blood that defend the body.
lympho|cyte ; white cell of the lymph and immune system ; The B cells and T cells are both this kind of cell.
reticulo|cyte ; young red cell with a net of RNA ; This count rises when the marrow answers a bleed with new red cells.
haemo|lysis ; bursting of red blood cells ; Red cells burst in the vessels, and the bilirubin and LDH rise.
haemo|stasis ; stopping of bleeding ; Vessel spasm, a platelet plug and then a fibrin clot: together they do this.
haemo|rrhage ; heavy bleeding from a vessel ; An artery is cut and he loses a litre in minutes.
haemat|oma ; a collection of blood in the tissues ; A blow leaves a lump under the skin, filled with blood.
haemo|philia ; inherited bleeding from a missing clotting factor ; A boy bleeds into his joints; factor VIII is missing.
haemato|poiesis ; the forming of all blood cells ; The red marrow’s work: from one stem cell to every cell of the blood.
erythro|poiesis ; the forming of red cells ; Low oxygen makes the kidney release a hormone that speeds this up.
fibrino|lysis ; dissolving of a clot’s threads ; Plasmin does this once the vessel has healed.
thromb|osis ; the forming of a clot inside a vessel ; Her calf is swollen after a long flight: a deep vein is blocked by a clot.
thrombo|lytic ; a drug that dissolves clots ; Given early in a heart attack to open the blocked artery.
phago|cyt|osis ; the taking in of large particles by a cell ; A neutrophil wraps itself round a bacterium and swallows it.
sphero|cyt|osis ; round, fragile red cells ; A membrane protein is missing, so the red cells become little balls and burst in the spleen.
` },
  { id: 'sugar-fat', title: 'Sugar, fat and ketones', about: 'Metabolism, from meal to fast', terms: `
hypo|glyc|aemia ; too little glucose in the blood ; He took insulin and missed lunch; now he sweats, shakes and is confused.
hyper|glyc|aemia ; too much glucose in the blood ; Untreated diabetes: the fasting blood glucose is 18 mmol/L.
glycos|uria ; glucose in the urine ; The blood glucose is above the renal threshold, and the dipstick shows sugar.
glyco|lysis ; the splitting of glucose to pyruvate ; Ten steps in the cytosol, with a gain of 2 ATP.
glyco|genesis ; the making of the liver’s sugar store ; After a meal insulin switches on the synthase that builds glucose into a branched store.
glycogeno|lysis ; the breaking down of stored glycogen ; Glucagon and adrenaline start it: phosphorylase cuts glucose units off the store.
gluco|neo|genesis ; the making of new glucose from non-sugars ; Overnight the liver turns lactate, glycerol and amino acids into glucose.
lipo|lysis ; the breaking down of stored fat ; In a fast, adipose tissue releases fatty acids and glycerol.
lipo|genesis ; the making of fat ; After a big meal, spare acetyl CoA is built into fatty acids and stored.
keto|genesis ; the making of ketone bodies ; Liver mitochondria turn spare acetyl CoA into acetoacetate.
ket|osis ; a high level of ketone bodies ; On a very low-carbohydrate diet his β-hydroxybutyrate is high, but his pH is still normal.
keton|uria ; ketone bodies in the urine ; A dipstick in a starving patient shows acetoacetate.
keto|acid|osis ; acid blood from too many ketones ; Type 1 diabetes with no insulin: deep breathing, a fruity breath and a pH of 7.1.
proteo|lysis ; the breaking down of protein ; Pepsin and trypsin do this to the meat in a meal.
hyper|cholesterol|aemia ; too much cholesterol in the blood ; The LDL receptor is faulty, and yellow lumps form on her tendons.
hyper|lipid|aemia ; too much fat in the blood ; His plasma looks milky because of the triglycerides in it.
galactos|aemia ; galactose building up in the blood ; A newborn on milk is jaundiced and gets cataracts: an enzyme for milk sugar is missing.
phenyl|keton|uria ; phenylketones in the urine from a missing enzyme ; Found by the newborn heel-prick test: phenylalanine cannot become tyrosine.
` },
  { id: 'salts-acids', title: 'Salts and acids', about: 'What the blood results show', terms: `
hyper|kal|aemia ; too much potassium in the blood ; Kidney failure, tall peaked T waves on the ECG, and a risk of cardiac arrest.
hypo|kal|aemia ; too little potassium in the blood ; Weak muscles and flat T waves after weeks of a loop diuretic.
hypo|natr|aemia ; too little sodium in the blood ; A runner drinks litres of plain water and becomes confused; the plasma is dilute.
hyper|natr|aemia ; too much sodium in the blood ; Water is lost and not replaced, so the plasma sodium rises to 160 mmol/L.
hyper|calc|aemia ; too much calcium in the blood ; A parathyroid tumour: kidney stones, bone pain and constipation.
hypo|calc|aemia ; too little calcium in the blood ; After thyroid surgery her hands cramp and her lips tingle: the parathyroids were taken too.
hyper|uric|aemia ; too much uric acid in the blood ; The cause of gout: needle crystals in a hot, swollen big toe.
hyper|ammon|aemia ; too much ammonia in the blood ; The urea cycle is blocked, and a newborn becomes drowsy and vomits.
acid|aemia ; acid blood ; An arterial sample shows a pH of 7.25.
acid|osis ; the process that adds acid or loses base ; Severe diarrhoea loses bicarbonate, and the pH falls.
alkal|osis ; the process that loses acid or adds base ; Days of vomiting lose stomach acid, and the pH rises.
` },
  { id: 'heart', title: 'Heart and vessels', about: 'Rate, pressure and walls', terms: `
brady|cardia ; a slow heart rate ; An athlete’s resting pulse is 48 a minute.
tachy|cardia ; a fast heart rate ; After losing blood his pulse is 130 a minute.
hyper|tension ; high blood pressure ; Three visits, three readings above 160/100 mmHg.
hypo|tension ; low blood pressure ; She stands up and faints; the reading is 80/50 mmHg.
cardio|megaly ; an enlarged heart ; On the chest X-ray the heart is wider than half the chest.
cardio|myo|pathy ; disease of the heart muscle ; The muscle itself is weak and stretched, though the coronary arteries are clear.
myo|cardium ; the muscle layer of the heart ; The thick middle layer that contracts, supplied by the coronary arteries.
endo|cardium ; the inner lining of the heart ; The smooth layer that touches the blood and covers the valves.
peri|cardium ; the sac around the heart ; Fluid inside this sac can squeeze the heart (tamponade).
endo|card|itis ; inflammation of the heart’s inner lining ; Fever, a new murmur and bacteria growing on a valve.
peri|card|itis ; inflammation of the sac around the heart ; Sharp chest pain, better on leaning forward, with a rubbing sound.
athero|sclerosis ; hardening of arteries by fatty plaques ; Cholesterol plaques with a fibrous cap narrow the coronary artery.
arterio|sclerosis ; hardening of the arteries ; The general name for thick, stiff artery walls, whatever the cause.
isch|aemia ; too little blood reaching a tissue ; Climbing stairs brings chest pain because a narrowed artery cannot supply the muscle.
hyper|aemia ; extra blood in a tissue ; Working muscle turns warm and pink as its flow rises.
angio|genesis ; the growing of new blood vessels ; A tumour releases VEGF, and capillaries sprout towards it.
angio|graphy ; making a picture of the vessels ; Dye is injected, and X-rays show the coronary arteries.
vaso|constriction ; narrowing of a vessel ; Noradrenaline acts on α1 receptors, and the skin turns pale.
vaso|dilation ; widening of a vessel ; Nitric oxide relaxes the smooth muscle, and flow rises.
electro|cardio|gram ; the written record of the heart’s electricity ; Leads on the chest and limbs draw P, QRS and T.
` },
  { id: 'lungs', title: 'Airways and lungs', about: 'Breathing and oxygen', terms: `
dys|pnoea ; difficult breathing ; “I can’t get my breath”, he says, even when sitting still.
a|pnoea ; no breathing ; His partner notices that he stops breathing for 20 seconds at a time in sleep.
tachy|pnoea ; fast breathing ; A child with pneumonia takes 60 breaths a minute.
ortho|pnoea ; breathlessness on lying flat ; She sleeps on four pillows, because lying down makes her breathless.
hyper|pnoea ; deeper and greater breathing ; During exercise, ventilation rises to match the need.
hyp|ox|aemia ; too little oxygen in the blood ; The arterial Po₂ is 55 mmHg.
hypo|xia ; too little oxygen in the tissues ; Carbon monoxide: the Po₂ is normal, but the cells are starved of oxygen.
cyan|osis ; blueness of the skin and lips ; There is over 5 g/dL of deoxygenated haemoglobin, and it shows in the lips.
bronch|itis ; inflammation of the bronchi ; A smoker coughs up sputum every winter for months.
broncho|spasm ; sudden tightening of the airways ; An asthma attack: smooth muscle squeezes and he wheezes.
bronchi|ectasis ; airways that stay stretched wide ; After repeated infections the airways are wide and full of pus.
pneumo|thorax ; air in the chest, outside the lung ; A stab wound lets air into the pleural space, and the lung collapses.
atel|ectasis ; a part of the lung that is not opened out ; A plug blocks a bronchus and the alveoli behind it empty and collapse.
spiro|metry ; the measuring of breathing ; She blows hard into a tube, and it draws FEV₁ and FVC.
pneumo|cyte ; a cell lining the alveolus ; Type II of this cell makes surfactant.
rhin|itis ; inflammation of the nose ; Pollen gives him sneezing and a runny nose.
sinus|itis ; inflammation of the sinuses ; After a cold, pain and pressure stay behind the cheeks.
pleur|itis ; inflammation of the lining of the lung ; Sharp pain with each breath, and a rub over the lower ribs.
` },
  { id: 'gut-liver', title: 'Gut and liver', about: 'From swallowing to the bowel', terms: `
dys|phagia ; difficult swallowing ; Food sticks behind her breastbone, first solids and then liquids.
poly|phagia ; eating very much ; He eats all day and still loses weight: one of the three signs of diabetes.
dia|rrhoea ; loose stools, many times a day ; Cholera toxin opens chloride channels, and litres of water are lost.
gastr|itis ; inflammation of the stomach ; H. pylori or aspirin leaves the stomach lining sore and red.
gastr|ectomy ; removal of the stomach ; Afterwards there is no intrinsic factor, so he needs vitamin B₁₂ for life.
hepat|itis ; inflammation of the liver ; A virus: the eyes turn yellow, and ALT is very high.
hepato|megaly ; an enlarged liver ; The lower edge is felt four fingers below the right ribs.
hepato|spleno|megaly ; an enlarged liver and spleen ; In a child with thalassaemia, two organs are felt far below the ribs, one on each side.
hepato|cyte ; a liver cell ; The cell that makes albumin and bile, in plates beside the sinusoids.
entero|cyte ; an absorbing cell of the intestine ; A tall cell with a brush border that takes in glucose and amino acids.
pancreat|itis ; inflammation of the pancreas ; Pain bores through to the back, and lipase is very high.
appendic|itis ; inflammation of the appendix ; Pain starts at the navel, then moves to the right iliac fossa.
chole|cyst|itis ; inflammation of the gallbladder ; A stone in the cystic duct: pain under the right ribs, and a positive Murphy’s sign.
chole|cyst|ectomy ; removal of the gallbladder ; Keyhole surgery takes out the bile sac with its stones.
cholang|itis ; inflammation of the bile ducts ; Fever, jaundice and right-sided pain: infection above a stone in the common duct.
col|itis ; inflammation of the large bowel ; Bloody stools, and ulcers from the rectum upwards.
diverticul|itis ; inflammation of pouches in the bowel wall ; Small pouches in the sigmoid become infected, with left-sided pain.
periton|itis ; inflammation of the lining of the abdomen ; A burst ulcer leaves the belly rigid as a board.
colono|scopy ; looking inside the large bowel ; A flexible camera is passed up from the anus as far as the caecum.
endo|scopy ; looking inside a hollow organ ; The general name for using a tube with a camera and a light.
` },
  { id: 'kidney-urine', title: 'Kidney and urine', about: 'What the urine tells you', terms: `
haemat|uria ; blood in the urine ; The urine is red, and the microscope shows red cells.
haemoglobin|uria ; haemoglobin in the urine ; The urine is red, but there are no red cells in it: they burst in the vessels.
protein|uria ; protein in the urine ; The urine froths, and the dipstick shows albumin.
poly|uria ; passing much urine ; Without ADH, she passes 10 litres a day.
olig|uria ; passing little urine ; In shock, only 200 mL is passed in the whole day.
an|uria ; passing no urine ; Both ureters are blocked, and the catheter bag stays empty.
noct|uria ; passing urine at night ; An older man with a large prostate gets up four times before morning.
cyst|itis ; inflammation of the bladder ; It burns to pass urine, and she goes every half hour, with no fever.
pyelo|nephr|itis ; infection of the kidney and its pelvis ; High fever, shivering and pain in the loin, with bacteria in the urine.
glomerulo|nephr|itis ; inflammation of the glomeruli ; Weeks after a sore throat: puffy face, smoky urine and high blood pressure.
nephro|pathy ; disease of the kidney ; Long-standing diabetes damages the filters, and albumin leaks.
hydro|nephr|osis ; a kidney swollen with urine ; A stone blocks the ureter, and the pelvis and calyces stretch behind it.
nephro|ptosis ; a dropped kidney ; When she stands, the kidney slips down, as its fat has been lost.
nephr|ectomy ; removal of a kidney ; A living donor gives one of hers to her brother.
nephro|litho|tomy ; cutting into the kidney to take out a stone ; Surgery for a large stag-horn stone.
cysto|scopy ; looking inside the bladder ; A thin camera goes up the urethra to find where the blood comes from.
uro|graphy ; making a picture of the urinary tract ; Dye given into a vein outlines the calyces, ureters and bladder on X-ray.
nephro|genic ; caused by the kidney ; Diabetes insipidus in which ADH is present, but the collecting duct does not answer.
` },
  { id: 'nerves-eyes', title: 'Brain, nerves and eyes', about: 'Weakness, feeling and sight', terms: `
neuro|pathy ; disease of the nerves ; Years of diabetes: her feet are numb, as if in stockings.
encephal|itis ; inflammation of the brain ; Fever, confusion and fits, with a virus in the brain tissue.
encephalo|pathy ; disease of the brain ; Ammonia from a failing liver makes him confused, and his hands flap.
mening|itis ; inflammation of the brain’s coverings ; Fever, stiff neck and a cloudy lumbar puncture.
meningo|cele ; meninges bulging through a gap ; A baby has a sac on the lower back that holds only CSF and its coverings.
meningo|myelo|cele ; meninges and spinal cord bulging through a gap ; The sac on this baby’s back holds nerve tissue as well, and the legs do not move.
hemi|plegia ; paralysis of one side of the body ; A stroke in the left internal capsule: the right arm and leg cannot move.
ophthalmo|plegia ; paralysis of the eye muscles ; The eye cannot follow a finger in any direction.
photo|phobia ; discomfort from light ; In migraine and in meningitis, patients ask for the curtains to be closed.
neur|oma ; a tumour of nerve tissue ; A painful lump grows at the cut end of a nerve after an amputation.
neuro|blast|oma ; a tumour of young nerve cells ; A small child has a mass in the adrenal medulla, from neural crest cells.
neuro|genic ; caused by nerves ; Shock after a spinal cord injury: the vessels have lost their sympathetic tone.
astro|cyte ; star-shaped glial cell ; Its feet wrap the brain’s capillaries and help make the blood–brain barrier.
oligo|dendro|cyte ; glial cell with few branches ; It wraps myelin round several axons in the brain.
retin|itis ; inflammation of the retina ; An infection scars the layer of rods and cones.
retino|pathy ; disease of the retina ; In diabetes, small vessels at the back of the eye leak and bleed.
cranio|tomy ; cutting into the skull ; The surgeon lifts a flap of bone to reach a clot beneath it.
` },
  { id: 'bone-muscle', title: 'Bone, joint and muscle', about: 'Building, breaking and moving', terms: `
osteo|blast ; bone-building cell ; It lays down osteoid and has receptors for parathyroid hormone.
osteo|clast ; bone-breaking cell ; A giant cell with many nuclei, sitting in a pit it has dug.
osteo|cyte ; a mature bone cell in its lacuna ; It lives inside the matrix and touches its neighbours through canaliculi.
chondro|cyte ; a cartilage cell ; It lies in a lacuna, in a tissue without vessels.
fibro|blast ; the cell that makes fibres ; It makes the collagen of a healing wound.
osteo|genesis ; the making of bone ; It goes on in a membrane or on a cartilage model.
osteo|por|osis ; thin bone full of holes ; An older woman breaks her hip in a small fall; the bone is normal, but there is too little of it.
osteo|malacia ; softening of bone in an adult ; No vitamin D: the osteoid is there, but it is not mineralised.
osteo|petr|osis ; bone as dense as stone ; Osteoclasts do not work, and the marrow space fills with hard bone.
osteo|sarc|oma ; a cancer of bone ; A teenager has pain and a mass above the knee, with new bone in the tumour.
arthr|itis ; inflammation of a joint ; The knuckles are hot, swollen and stiff in the morning.
osteo|arthr|itis ; wear of a joint and its bone ends ; The knee cartilage has worn away in an older man, and spurs have grown at the edges.
haem|arthr|osis ; blood inside a joint ; A boy with no factor VIII has a hot, swollen knee after a small knock.
arthro|plasty ; repair or replacement of a joint ; The worn hip is replaced with metal and plastic.
burs|itis ; inflammation of a bursa ; Kneeling all day gives a cleaner a soft swelling in front of the knee.
syn|ost|osis ; joining of bones by bone ; The sutures of the skull have closed for good.
syn|chondr|osis ; joining of bones by cartilage ; The first rib meets the sternum in this kind of joint.
a|chondro|plasia ; short limbs from poor growth of cartilage ; An FGFR3 mutation: a normal trunk and short arms and legs.
my|algia ; muscle pain ; Influenza makes his back and legs ache.
myo|pathy ; disease of muscle ; Weak hips and shoulders, with normal nerves.
a|trophy ; wasting: a tissue becomes smaller ; Six weeks in a plaster cast, and the calf is thin.
hyper|trophy ; a tissue grows because its cells become bigger ; A weightlifter’s fibres thicken; their number stays the same.
dys|trophy ; faulty nourishment, with wasting ; Dystrophin is missing, and a boy climbs up his own legs to stand.
` },
  { id: 'reproduction', title: 'Reproduction and the embryo', about: 'Periods, sex cells and first weeks', terms: `
a|meno|rrhoea ; no monthly periods ; She is not pregnant, but her periods stopped six months ago.
dys|meno|rrhoea ; painful periods ; Prostaglandins make the uterus cramp on the first day of each cycle.
oligo|meno|rrhoea ; few periods, far apart ; Her cycles are 45 to 60 days long.
poly|meno|rrhoea ; periods too close together ; Her cycles are only 18 days long.
galacto|rrhoea ; milk flow when not breastfeeding ; A pituitary tumour makes prolactin, and milk leaks from her breasts.
lacto|genesis ; the start of milk making ; Progesterone falls after the placenta is delivered, and this begins.
oo|genesis ; the making of egg cells ; It starts before birth, pauses in prophase I and ends only at fertilization.
spermato|genesis ; the making of sperm ; In the seminiferous tubules, from puberty on, one stem cell gives many.
gameto|genesis ; the making of sex cells ; The general name for meiosis and maturing in the ovary or testis.
tropho|blast ; the outer cells that feed the embryo ; This layer of the blastocyst invades the endometrium and makes hCG.
epi|blast ; the upper layer of the two-layered disc ; In week 2 it faces the amniotic cavity; all three germ layers come from it.
hypo|blast ; the lower layer of the two-layered disc ; In week 2 it faces the yolk sac.
embryo|logy ; the study of the embryo ; The subject that follows development from the zygote to birth.
omphalo|cele ; gut bulging at the navel, in a sac ; The midgut never went back into the abdomen, and amnion covers it.
hydro|cele ; water around the testis ; The scrotum is swollen and glows when a torch is held to it.
varico|cele ; swollen veins of the testis ; On the left side, the scrotum feels like a bag of worms.
hyster|ectomy ; removal of the womb ; Heavy bleeding from fibroids is ended for good by this operation.
vas|ectomy ; cutting the duct that carries sperm ; A man chooses permanent contraception under local anaesthetic.
orchid|ectomy ; removal of a testis ; The treatment for a solid lump in the testis.
mast|ectomy ; removal of a breast ; The surgery for a large breast cancer.
terat|oma ; a tumour with tissues of all germ layers ; An ovarian cyst holds hair, teeth and fat.
` },
  { id: 'cells-tissues', title: 'Cells, tissues and tumours', about: 'Growth, death and names of tumours', terms: `
hyper|plasia ; growth by more cells ; The lining of the uterus thickens under oestrogen: more cells, each of normal size.
hypo|plasia ; too little growth of an organ ; One kidney was small from birth, with too few cells.
meta|plasia ; change of one mature tissue into another ; A smoker’s ciliated airway lining turns into a stratified squamous one.
dys|plasia ; disordered growth ; A cervical smear shows cells of uneven size with dark nuclei, but no invasion yet.
neo|plasia ; new growth without control ; The general name for the process behind every tumour, benign or malignant.
meta|stasis ; spread of a cancer to a distant place ; A colon cancer has seeded the liver.
carcin|oma ; a cancer of an epithelium ; The malignant tumour grew from the squamous lining of the skin.
sarc|oma ; a cancer of connective tissue ; The malignant tumour grew from fat, muscle or bone.
aden|oma ; a benign tumour of a gland ; A small, slow growth in the pituitary, which does not invade.
adeno|carcin|oma ; a cancer of a gland-forming epithelium ; Malignant cells in the colon still form gland-like tubes.
lymph|oma ; a cancer of lymphoid tissue ; Painless swollen neck nodes, night sweats and Reed–Sternberg cells.
necr|osis ; death of tissue ; The artery was blocked, and the cells swelled and burst, with inflammation around them.
fibr|osis ; scarring with fibres ; Collagen replaces the damaged liver tissue.
endo|cyt|osis ; the taking in of material by a cell ; The membrane folds inwards and pinches off a vesicle: the general name.
exo|cyt|osis ; the letting out of material by a cell ; A vesicle fuses with the membrane and releases its hormone.
pino|cyt|osis ; cell drinking ; Tiny vesicles take in drops of fluid.
auto|lysis ; digestion of a cell by its own enzymes ; After death the lysosomes open, and the tissue softens by itself.
hydro|philic ; mixing with water ; The phosphate heads of the membrane face the water.
hydro|phobic ; keeping away from water ; The fatty acid tails hide inside the membrane.
baso|philic ; staining with the basic, blue dye ; Cytoplasm rich in ribosomes looks blue in H&E.
eosino|philic ; staining with the pink-red dye ; Collagen and muscle look pink in H&E.
adipo|cyte ; a fat cell ; One large drop pushes the nucleus to the edge: a signet ring.
histo|logy ; the study of tissues ; Thin stained slices are looked at under the microscope.
cyto|logy ; the study of cells ; A smear of single cells is examined.
patho|logy ; the study of disease ; The laboratory that says what a biopsy shows.
patho|gen ; something that causes disease ; A bacterium, virus, fungus or parasite that makes us ill.
carcino|gen ; something that causes cancer ; Tobacco smoke, aflatoxin and asbestos are all this.
` },
  { id: 'operations-tests', title: 'Operations and tests', about: 'The endings surgeons use', terms: `
laparo|tomy ; opening the abdomen ; After a road crash the surgeon opens the belly to find the bleeding.
thoraco|tomy ; opening the chest ; The surgeon cuts between the ribs to reach the lung.
laryngo|tomy ; cutting into the voice box ; He is choking and nothing else works: a cut through the cricothyroid membrane.
tracheo|stomy ; making an opening in the windpipe ; He needs a ventilator for weeks, so a tube is placed in the front of the neck.
colo|stomy ; bringing the large bowel out through the skin ; After bowel surgery the stool leaves through the wall of the abdomen, into a bag.
rhino|plasty ; reshaping the nose ; After a fracture healed badly, its shape is corrected.
hepat|ectomy ; removal of part of the liver ; A tumour in the right lobe is cut out; the rest regrows.
splen|ectomy ; removal of the spleen ; It was ruptured under the left ribs; now he needs vaccines against capsulated bacteria.
thym|ectomy ; removal of the thymus ; It may help a patient with myasthenia gravis.
echo|cardio|graphy ; making a picture of the heart with sound ; Ultrasound shows the valves moving and gives the ejection fraction.
tonsill|itis ; inflammation of the tonsils ; Two red, swollen lumps with white spots at the back of the throat.
dermat|itis ; inflammation of the skin ; An itchy red rash where a nickel watch touches.
` },
];
