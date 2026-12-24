// Biochemistry → Vitamin A and Vision (HB2): vitamin A and its metabolism, rhodopsin and the visual cycle, and
// the cascade that turns light into a nerve impulse. Written from Guyton and Hall (vision and vitamins) and
// Lehninger (signalling), because the folder holds no lecture deck for it (owner, 2026-12-20: "build them
// from the textbooks in the folder"). Turned into lessons by compact.ts.
import type { CLesson } from '@/data/topics/compact';

const G = 'guyton-hall-14e';

export const lessons: CLesson[] = [
  // ───────────────────────── Lesson 1 ─────────────────────────
  {
    title: 'Vitamin A: Forms, Absorption and Metabolism',
    description: 'The forms of vitamin A (retinol, retinal, retinoic acid), how it is absorbed, stored and transported, what it does in the body, and what happens in deficiency and excess.',
    objectives: [
      'Name the forms of vitamin A and how they are interconverted',
      'Describe its absorption, storage and transport',
      'List the functions of vitamin A',
      'Describe deficiency (night blindness, xerophthalmia) and toxicity',
    ],
    highYield: [
      'Retinol ⇌ retinal (alcohol dehydrogenase); retinal → retinoic acid is irreversible.',
      'Retinyl esters are hydrolysed in the gut; the intestinal mucosa re-esterifies retinol, which travels in chylomicrons.',
      'The liver (stellate cells) stores retinyl esters; retinol-binding protein carries retinol in the blood.',
      'The first sign of deficiency is night blindness; severe deficiency causes xerophthalmia and keratomalacia.',
    ],
    confusions: [{ confusion: 'Retinyl esters in food are absorbed as they are.', clarification: 'They are hydrolysed to retinol in the gut first, then re-esterified in the mucosal cell.' }],
    recall: ['Trace vitamin A from the diet to the retina.', ['Retinyl esters are hydrolysed to retinol in the gut; the mucosal cell re-esterifies it and sends it in chylomicrons to the liver.', 'The liver stores it as retinyl esters, then releases retinol bound to retinol-binding protein.', 'In the retina retinol is oxidised to retinal, which joins opsin as 11-cis-retinal.']],
    sections: [
      {
        title: 'The forms of vitamin A and carotenes',
        kind: 'classification',
        facts: [
          'Retinol is the alcohol form, retinal the aldehyde and retinoic acid the acid.',
          'Retinol and retinal are interconverted by alcohol (retinol) dehydrogenase; retinoic acid cannot be turned back.',
          'β-Carotene from plants is cleaved to two molecules of retinal in the intestine.',
        ],
        teach: [
          'Vitamin A is a family of fat-soluble compounds. Retinol is the alcohol, carried and stored in the body; retinal, the aldehyde, is the form used in vision; and retinoic acid, the acid, acts in the nucleus to control gene transcription. Retinol can be obtained directly from retinyl esters by hydrolysis, and retinol can also be obtained from retinal by the action of an alcohol dehydrogenase, a reversible reaction. The step from retinal to retinoic acid, however, is irreversible: once made, retinoic acid cannot be turned back into retinal or retinol.',
          'Animal foods such as liver, eggs, milk and fish oils supply preformed vitamin A as retinyl esters, and plant foods supply provitamins, carotenes, of which β-carotene is the most important. β-Carotene is a symmetrical molecule that the intestinal mucosa cleaves in the middle with β-carotene dioxygenase, giving two molecules of retinal, though in practice less than that is obtained because the conversion is incomplete.',
        ],
        terms: [['Retinol', 'The alcohol form of vitamin A, used for transport and storage.'], ['Retinal', 'The aldehyde form of vitamin A, the chromophore of rhodopsin.'], ['Retinoic acid', 'The acid form, a regulator of gene transcription.']],
        pages: [[G, [641, 888]]],
        note: 'Guyton introduces vitamin A as the precursor of the retinal in the visual pigments and gives the plant carotenes, such as beta-carotene, as its source, noting that the carotenoids are converted to vitamin A in the body. He also lists the foods rich in the vitamin and the daily requirement.',
        questions: [
          ['Retinol can be obtained from retinal by the action of', 'Alcohol dehydrogenase', ['Retinal isomerase of the pigment epithelium', 'Rhodopsin kinase of the photoreceptor', 'Phosphodiesterase of the outer segment'], 'A reversible step.'],
          ['Which conversion of vitamin A is irreversible?', 'Retinal to retinoic acid', ['Retinol to retinal', 'Retinal to retinol', 'Retinyl ester to retinol'], 'Retinoic acid cannot be turned back.'],
          ['β-Carotene is cleaved in the intestine to give', 'Two molecules of retinal', ['Two molecules of retinoic acid', 'One molecule of retinyl ester', 'Two molecules of opsin'], 'A provitamin.'],
        ],
      },
      {
        title: 'Absorption, storage and transport',
        kind: 'pathway',
        facts: [
          'Dietary retinyl esters are hydrolysed in the gut; the mucosal cell re-esterifies retinol (by a fatty-acyl-CoA retinol acyltransferase) and packs it into chylomicrons.',
          'The liver stores retinyl esters, mainly in the stellate (Ito) cells, not in Kupffer cells.',
          'Retinol is carried in the blood bound to retinol-binding protein, with transthyretin.',
        ],
        teach: [
          'Retinyl esters in food do need digestion: they are hydrolysed in the intestinal lumen by pancreatic enzymes, and the free retinol is taken up by the mucosal cells. Inside the cells, retinol is re-esterified with a fatty acid, with the help of an acyl-CoA retinol acyltransferase (a retinol fatty-acyl coenzyme A ligase), and the retinyl esters are packaged into chylomicrons, which go into the lymph and the blood. The chylomicron remnants are taken up by the liver.',
          'In the liver, retinyl esters are stored in the stellate (Ito) cells, a store that may last for many months, not in Kupffer cells, which are the liver’s macrophages. When the tissues need vitamin A, the stored esters are hydrolysed and the retinol is released into the blood bound to retinol-binding protein, made in the liver, and complexed with transthyretin so that it is not lost in the urine. The target cells take it up and convert it to retinal or retinoic acid as required.',
        ],
        pages: [[G, [888]]],
        note: 'Guyton describes the storage of vitamin A in the liver and how a healthy person has enough in the store to last for months, which is why deficiency appears only slowly on a poor diet. He also notes that excess intake can poison the body.',
        questions: [
          ['The vitamin A that is stored in the liver is mainly in the form of', 'Retinyl esters', ['Retinoic acid, the nuclear regulator', 'Free retinal, the visual aldehyde', 'β-Carotene, the plant provitamin'], 'Released as retinol when needed.'],
          ['In the intestinal mucosal cell, absorbed retinol is', 'Re-esterified and packed into chylomicrons', ['Converted into retinoic acid and secreted at once', 'Oxidised to carbon dioxide', 'Bound directly to opsin'], 'Then transported through the lymph.'],
          ['Retinol is stored in the liver mainly in the', 'Stellate (Ito) cells', ['Kupffer cells', 'Hepatocytes only as retinoic acid', 'Bile canaliculi'], 'As retinyl esters.'],
          ['In the blood, retinol is carried by', 'Retinol-binding protein', ['Albumin alone, with no special carrier', 'Haemoglobin inside the red cells', 'Transferrin, the iron-transport protein'], 'Complexed with transthyretin.'],
          { tf: 'Retinyl esters in food are absorbed without any digestion.', a: false, e: 'They are hydrolysed to retinol first.' },
        ],
      },
      {
        title: 'Functions, deficiency and toxicity',
        kind: 'clinical',
        facts: [
          'Retinal forms the visual pigments; retinoic acid regulates gene transcription for growth and epithelial differentiation.',
          'Deficiency: night blindness first, then xerophthalmia, keratomalacia and susceptibility to infection.',
          'Excess (hypervitaminosis A) causes headache, bone pain, liver damage and birth defects.',
        ],
        teach: [
          'Vitamin A has three jobs. Retinal, linked to opsins, forms the photopigments of the rods and cones. Retinoic acid binds to nuclear receptors and switches on the genes that control the growth and differentiation of epithelial cells, which is why the vitamin is needed for the integrity of the skin, the cornea and the mucous membranes, and it is needed in embryonic development and for immune function.',
          'Deficiency shows first in the retina because the rods need a steady supply of retinal: the earliest symptom is night blindness (nyctalopia), the inability to see in dim light. Prolonged deficiency dries and keratinises the epithelia (xerophthalmia, with Bitot’s spots) and softens and ulcerates the cornea (keratomalacia), a common cause of preventable blindness in children, and it makes children more prone to infections such as measles. Because vitamin A is stored in the liver, excessive intake is dangerous: acute or chronic hypervitaminosis causes headache, bone pain, dry skin and liver damage, and high doses early in pregnancy cause birth defects.',
        ],
        pages: [[G, [644, 888]]],
        note: 'Guyton states that the earliest effect of a deficiency is night blindness, since the rods are the first to suffer when the supply of retinal is short, and that a prolonged deficiency leads to changes of the epithelia and to blindness of the cornea, so that the visual and the epithelial functions of the vitamin are linked in a single account.',
        questions: [
          ['The first sign of vitamin A deficiency is usually', 'Night blindness', ['Total blindness', 'Scurvy', 'Rickets'], 'The rods are the first to be affected.'],
          ['Retinoic acid acts mainly by', 'Binding nuclear receptors to alter gene expression', ['Forming the visual pigment rhodopsin in rods', 'Acting as a coenzyme for the transaminases', 'Carrying oxygen in the blood of the retina'], 'Not in vision.'],
          ['Prolonged severe vitamin A deficiency leads to', 'Xerophthalmia and keratomalacia', ['Pellagra and beriberi of the nerves', 'Scurvy and gingivitis of the gums', 'Osteomalacia and rickets of the bones'], 'Dry, ulcerated cornea.'],
          ['Hypervitaminosis A in early pregnancy can cause', 'Birth defects', ['Neural tube defects from lack of folate', 'Rickets in the baby', 'Anaemia in the mother only'], 'It is teratogenic.'],
        ],
      },
    ],
  },

  // ───────────────────────── Lesson 2 ─────────────────────────
  {
    title: 'Rhodopsin and the Visual Cycle',
    description: 'The photoreceptors, the structure of rhodopsin and retinal, what light does to retinal, and how 11-cis-retinal is regenerated.',
    objectives: [
      'Describe rods and cones and their pigments',
      'Describe the structure and special properties of retinal and its link to opsin',
      'Describe the isomerisation of retinal by light and the bleaching of rhodopsin',
      'Describe the regeneration of 11-cis-retinal and dark adaptation',
    ],
    highYield: [
      'Rods and cones both contain a protein (opsin) and vitamin A (retinal); cones need brighter light and have three pigments.',
      'Retinal is a polyene with a long conjugated system, bound to opsin by a Schiff base to a lysine.',
      'Light converts 11-cis-retinal to all-trans-retinal (cis → trans); the structural change is large and starts a conformational change in opsin.',
      'Retinal isomerase regenerates 11-cis-retinal from all-trans-retinal; the enzymes work in the dark.',
    ],
    confusions: [{ confusion: 'Light converts all-trans-retinal into 11-cis-retinal.', clarification: 'Light does the opposite: it isomerises 11-cis-retinal to all-trans-retinal; the enzyme retinal isomerase restores the cis form.' }],
    recall: ['Describe what light does to rhodopsin and how the pigment is restored.', ['Light isomerises 11-cis-retinal to all-trans-retinal, changing the shape of opsin (photolysis or bleaching).', 'The Schiff base is hydrolysed and all-trans-retinal is released from opsin.', 'Retinal isomerase converts all-trans-retinal back to 11-cis-retinal, which binds opsin again, in the dark.']],
    sections: [
      {
        title: 'Rods, cones and their photopigments',
        kind: 'structure',
        facts: [
          'Rods contain rhodopsin and work in dim light; cones contain three kinds of pigment and give colour vision in bright light.',
          'In both, the photopigment is a protein, opsin, joined to a retinal made from vitamin A.',
          'The outer segment holds the pigment in membrane discs (lamellae); the inner segment is metabolically very active.',
        ],
        teach: [
          'The retina has two kinds of photoreceptor. Rods are very sensitive and work in dim light but give no colour; cones need more light, give sharp, coloured vision and come in three types with pigments for red, green and blue light. It is therefore not true that the cone is the only kind of photoreceptor in the retina. In both, the light-sensitive molecules contain vitamin A, as retinal, and a protein, opsin, so they are photoreceptor molecules with a protein part and a vitamin A part.',
          'Each photoreceptor has an outer segment, a stack of membrane discs (lamellae) packed with the pigment, and an inner segment with the nucleus and many mitochondria. The inner segment is metabolically very active, not inert, since it must supply the energy for the continuous ion pumping and for the renewal of the discs. Rhodopsin, the pigment of the rods, is made of the protein opsin and 11-cis-retinal.',
        ],
        terms: [['Rhodopsin', 'The visual pigment of the rods: opsin plus 11-cis-retinal.'], ['Opsin', 'The protein part of a visual pigment.']],
        pages: [[G, [641, 642]]],
        note: 'Guyton describes the rods and cones, their outer and inner segments, and the visual pigments, and makes clear that the same arrangement of opsin plus retinal is used in both kinds of cell, with differences in the protein giving the colour sensitivity of the cone pigments.',
        questions: [
          ['Retinal rod and cone cells have photoreceptor molecules that contain', 'Vitamin A and a protein', ['Contain vitamin D and a lipid part only', 'Contain vitamin C and a sugar part only', 'Contain iron and a protein part only'], 'Retinal plus opsin.'],
          ['The inner segment of the cone cell is', 'Metabolically very active', ['Metabolically inert', 'Free of mitochondria', 'Where the pigment discs are'], 'It supplies energy.'],
          ['The pigment of the rod cells is', 'Rhodopsin', ['Iodopsin', 'Melanin', 'Haemoglobin'], 'Opsin plus 11-cis-retinal.'],
        ],
      },
      {
        title: 'Retinal: why it suits vision',
        kind: 'structure',
        facts: [
          'Retinal is a polyene: a long chain of alternating single and double bonds (six double bonds counting the ring), giving a long unsaturated electron network.',
          'It is isomerised by light very efficiently, and the structural change is large.',
          'It is held tightly (covalently) to opsin by a Schiff base to a lysine residue, not loosely.',
        ],
        teach: [
          'Retinal is well suited to be the detector of light. It is a polyene, a molecule with alternating single and double bonds (six, with the one in the ring), so that it has a long unsaturated electron network; electrons in such a system absorb visible light, so a photon can excite it. The absorption by retinal in the opsin falls in the visible range, which is why retinal serves as the chromophore.',
          'Two further properties matter. First, light isomerises retinal very efficiently: a photon turns 11-cis-retinal to all-trans-retinal in about a picosecond. Second, the structural change that the isomerisation causes is large, as the bent cis molecule straightens, and this forces the protein around it to change its shape. Retinal is not loosely associated with the opsin: its aldehyde group is linked by a Schiff base (an imine) to the amino group of a lysine of the opsin, so that the pigment is a stable molecule that is not lost until light acts.',
        ],
        pages: [[G, [641, 643]]],
        note: 'Guyton explains that retinal is made in the visual pigment from vitamin A and that light changes its shape from the bent cis form to the straight trans form, which alters the opsin, and he describes the whole sequence of the bleaching of the pigment, the decay of the photoproducts and the energy of a single photon.',
        questions: [
          ['Special properties of the prosthetic group in rhodopsin include that it', 'Has a long conjugated network and is isomerised by light', ['Is loosely associated with opsin by weak bonds', 'Undergoes only a small structural change on isomerisation', 'Is a saturated fatty acid with no double bonds at all'], 'A polyene.'],
          ['Retinal is bound to opsin by', 'A Schiff base linkage to a lysine residue', ['A disulphide bond to a cysteine residue of opsin', 'A glycosidic bond to a sugar residue of opsin', 'An ionic bond to a calcium ion on opsin'], 'A covalent imine.'],
          { tf: 'The structural change that light causes in retinal is small.', a: false, e: 'The change is large, and so changes the opsin.' },
        ],
      },
      {
        title: 'Photolysis (bleaching) and regeneration of the pigment',
        kind: 'pathway',
        facts: [
          'Light changes 11-cis-retinal to all-trans-retinal (cis → trans) and rhodopsin changes its shape in stages.',
          'The Schiff base is hydrolysed and all-trans-retinal is released; this is bleaching.',
          'Retinal isomerase converts all-trans-retinal back to 11-cis-retinal, which re-forms rhodopsin.',
        ],
        teach: [
          'When a photon is absorbed, the retinal changes from 11-cis to all-trans. Rhodopsin goes through a series of short-lived forms (bathorhodopsin, lumirhodopsin, metarhodopsin I and then metarhodopsin II), a multi-stage conformational change in the opsin; metarhodopsin II is the active form that starts the visual cascade. Finally the Schiff base is hydrolysed, all-trans-retinal separates from opsin, and the pigment loses its colour, which is why the process is called bleaching or photolysis. It is the cis-to-trans change that light causes, not the reverse (trans to cis).',
          'To make more rhodopsin, all-trans-retinal must be turned back to the 11-cis form. This takes place largely in the cells of the pigment epithelium: all-trans-retinal is reduced to all-trans-retinol, taken to the pigment epithelium, isomerised by retinal isomerase to 11-cis-retinol and oxidised back to 11-cis-retinal, which returns to the photoreceptor to combine with opsin. This is the visual cycle. Part of the retinal lost is replaced from the vitamin A of the blood, which is why a deficiency of vitamin A impairs vision.',
        ],
        table: {
          columns: ['Step', 'What happens'],
          rows: [
            ['1', 'Rhodopsin absorbs light; 11-cis-retinal becomes all-trans-retinal'],
            ['2', 'Opsin changes shape in stages to metarhodopsin II (activated rhodopsin)'],
            ['3', 'The Schiff base is hydrolysed; all-trans-retinal leaves opsin (bleaching)'],
            ['4', 'Retinal isomerase restores 11-cis-retinal, which binds opsin again'],
          ],
        },
        pages: [[G, [643, 644]]],
        note: 'Guyton describes the cycle of rhodopsin: the photochemical change of the pigment in the light, the conversion of all-trans-retinal to 11-cis-retinal in the dark, and the role of the vitamin A of the blood in replacing losses, and so ties the molecular events to the clinical picture of night blindness.',
        questions: [
          ['Light causes which change in retinal?', 'Cis to trans isomerisation', ['Trans to cis isomerisation', 'Hydrogenation of the double bonds', 'Oxidation to retinoic acid'], '11-cis becomes all-trans.'],
          ['The enzyme that converts all-trans-retinal to 11-cis-retinal is', 'Retinal isomerase', ['Rhodopsin kinase', 'Phosphodiesterase', 'Guanylate cyclase'], 'In the pigment epithelium.'],
          ['In the generation of a nerve impulse in the retina, rhodopsin', 'Undergoes a multi-stage conformational change on absorbing light', ['Is converted to 11-cis-retinal by the action of light', 'Binds ATP in order to activate the transducin', 'Is destroyed by light and is never made again'], 'Metarhodopsin II is the active form.'],
          ['The Schiff base linkage between retinal and opsin is', 'Hydrolysed after photolysis', ['Formed by light', 'Deprotonated by the sodium pump', 'Cleaved by rhodopsin kinase'], 'All-trans-retinal is released.'],
        ],
      },
      {
        title: 'Dark and light adaptation',
        kind: 'regulation',
        facts: [
          'In the dark the number of intact (unbleached) rhodopsin molecules rises and the eye becomes more sensitive.',
          'In a brightly lit background the photoreceptors lose sensitivity and need more photons for the same response.',
          'Rods work in dim light and cones in bright light; neither works “alone” in the dark.',
        ],
        teach: [
          'When we go from bright light into a dark room we are at first almost blind, and then slowly we begin to see. This dark adaptation reflects the regeneration of rhodopsin: in the dark, the enzymes of the visual cycle (such as retinal isomerase) restore 11-cis-retinal, so that the number of intact photoreceptor molecules increases, and the sensitivity of the rods rises many thousand-fold over about half an hour.',
          'The opposite happens in a brightly illuminated background: much of the pigment is bleached, the photoreceptors lose sensitivity and they require more photons of light to give the same response as a photoreceptor in the dark. Both rods and cones adapt; in dim light the rods (which are the most sensitive cells) carry vision, and in bright light the cones, so that it is wrong to say that in the dark only cones work or that only rods work in the dark in all conditions: the rods dominate in the dark but the statement is a simplification.',
        ],
        pages: [[G, [644, 645]]],
        note: 'Guyton describes dark and light adaptation in terms of the concentration of the photochemicals and the diameter of the pupil, with the large neural adaptation changes, and says that most of the adaptation is due to the change in the amount of rhodopsin in the receptors, which fits the molecular account.',
        questions: [
          ['Concerning dark adaptation, in the dark', 'The number of intact photoreceptor molecules increases', ['Only cone cells work, and rods are switched off', 'Only rod cells work, and cones are destroyed', 'Photoreceptors lose sensitivity to the faint light'], 'Rhodopsin is regenerated.'],
          ['Photoreceptors in a highly illuminated background', 'Require more photons to give the same response', ['Require fewer photons to give the same response', 'Become more sensitive than in the dark', 'Make more rhodopsin than in the dark'], 'They lose sensitivity.'],
          { tf: 'The enzymes that restore the photopigment work in the dark.', a: true, e: 'Retinal isomerase regenerates 11-cis-retinal.' },
        ],
      },
    ],
  },

  // ───────────────────────── Lesson 3 ─────────────────────────
  {
    title: 'Phototransduction: from Light to Nerve Impulse',
    description: 'The cascade from activated rhodopsin through transducin and phosphodiesterase to the fall in cGMP and hyperpolarisation, and the steps that switch the signal off.',
    objectives: [
      'Describe the steps from photolysed rhodopsin to hyperpolarisation',
      'Explain why cGMP acts as the internal transmitter',
      'Describe how the signal is switched off',
      'Describe the role of calcium in recovery',
    ],
    highYield: [
      'Activated rhodopsin → transducin exchanges GDP for GTP → α-transducin-GTP leaves βγ and activates phosphodiesterase.',
      'Phosphodiesterase hydrolyses cGMP, so cGMP falls, cGMP-gated Na⁺/Ca²⁺ channels close and the rod hyperpolarises.',
      'Recovery: α-transducin hydrolyses GTP to GDP; rhodopsin kinase phosphorylates rhodopsin; arrestin binds; guanylate cyclase restores cGMP.',
      'Ca²⁺ falls in the light and activates guanylate cyclase.',
    ],
    confusions: [{ confusion: 'Light opens the ion channels of the rod and causes depolarisation.', clarification: 'In the dark the channels are open (the rod is depolarised); light closes them and hyperpolarises the cell.' }],
    recall: ['Describe the phototransduction cascade of a rod.', ['Photolysed rhodopsin activates transducin: GDP is replaced by GTP and the α-subunit leaves the βγ subunits.', 'α-Transducin-GTP activates phosphodiesterase, which hydrolyses cGMP; cGMP falls and the cGMP-gated channels close.', 'The membrane hyperpolarises and less glutamate is released; the signal is switched off by GTP hydrolysis, rhodopsin kinase and arrestin, and cGMP is remade by guanylate cyclase.']],
    sections: [
      {
        title: 'The dark current and the role of cGMP',
        kind: 'overview',
        facts: [
          'In the dark, cGMP holds cation channels open: Na⁺ and Ca²⁺ enter and the rod is partly depolarised.',
          'Light lowers cGMP, which closes the channels.',
          'The experimental evidence that cGMP is the transmitter: its level falls on illumination, phosphodiesterase activity rises and the channels close.',
        ],
        teach: [
          'A rod is unusual in that it is active in the dark. Its outer segment has channels held open by cyclic GMP (cGMP) that let sodium and calcium ions in, the dark current; the Na⁺–K⁺ ATPase of the inner segment pumps the sodium out, so the membrane stays depolarised (about −40 mV) and the cell releases the transmitter glutamate continuously. Light does not excite the rod in the usual way but switches this current off.',
          'The link between the pigment in the discs and the channels in the plasma membrane is cGMP, which acts as an internal transmitter. Several observations support this: the level of cGMP in the cytosol falls after the absorption of light, the activity of phosphodiesterase, the enzyme that destroys cGMP, increases after the absorption of light, and the ion channels in the plasma membrane of the outer segment close. Adding cGMP to the inside of the cell holds the channels open, and the channels close when the cGMP is depleted.',
        ],
        pages: [[G, [643, 644]]],
        note: 'Guyton describes the rod receptor potential as a hyperpolarisation, unlike most receptors, which depolarise, and explains that in darkness sodium channels in the outer segment are open and that light closes them, which sets the stage for the molecular steps that follow.',
        questions: [
          ['The ion channels in the rod outer segment close in the light because', 'Of depletion of cGMP associated with the gated channels', ['They are blocked by calcium released from the lamellae', 'The Na⁺–K⁺ ATPase of the inner segment is inactivated by light', 'Retinal binds to the channel proteins directly in the membrane'], 'cGMP holds them open.'],
          ['Which finding supports cGMP as the transmitter in visual excitation?', 'The cGMP level falls and phosphodiesterase activity rises after absorption of light', ['The cGMP level rises after the absorption of light by the rods in the retina', 'Phosphodiesterase activity falls in the light, in the outer segment of the rod', 'Ion channels in the membrane open on illumination of the rod outer segment'], 'It is the internal messenger.'],
          { tf: 'In the dark, the channels of the rod outer segment are open.', a: true, e: 'The rod is depolarised in the dark.' },
        ],
      },
      {
        title: 'Transducin and phosphodiesterase',
        kind: 'mechanism',
        facts: [
          'Photolysed rhodopsin activates transducin, a G protein: transducin acquires GTP in place of GDP.',
          'The α-subunit, carrying GTP, separates from the βγ subunits and activates phosphodiesterase.',
          'One activated rhodopsin can activate hundreds of transducins, which amplifies the signal.',
        ],
        teach: [
          'Activated rhodopsin (metarhodopsin II) behaves as a receptor that activates a G protein, transducin, which sits on the disc membrane. The activated rhodopsin makes transducin exchange its bound GDP for GTP, so on photolysis transducin acquires GTP and not GDP, and not ATP. The α-subunit of transducin carrying GTP then separates from the βγ subunits and associates with the phosphodiesterase, activating it.',
          'The activated phosphodiesterase hydrolyses cGMP to 5′-GMP at a high rate, and the concentration of cGMP in the cytosol falls. The cascade amplifies the signal enormously: one photolysed rhodopsin can activate hundreds of transducin molecules, each activated phosphodiesterase can destroy thousands of cGMP molecules, and so a single photon can close hundreds of channels, which is why a rod can respond to a single photon.',
        ],
        table: {
          columns: ['Step', 'Event'],
          rows: [
            ['1', 'Light absorbed; rhodopsin activated'],
            ['2', 'Transducin: GDP replaced by GTP'],
            ['3', 'α-Transducin-GTP leaves βγ and activates phosphodiesterase'],
            ['4', 'cGMP hydrolysed; channels close'],
          ],
        },
        terms: [['Transducin', 'The G protein of the rod, activated by photolysed rhodopsin.'], ['Phosphodiesterase', 'The enzyme that hydrolyses cGMP when activated by transducin.']],
        pages: [[G, [643]]],
        note: 'Guyton describes the cascade as a series of enzymatic steps that increase the effect of a photon, with activated rhodopsin activating many molecules of transducin and phosphodiesterase, so that a few photons close a large number of sodium channels, and he stresses the amplification of the cascade as the basis of the high sensitivity of the rods.',
        questions: [
          ['On photolysis, transducin', 'Acquires GTP in place of GDP', ['Acquires GDP in place of GTP', 'Acquires ATP', 'Is destroyed'], 'It is a G protein.'],
          ['Activation of rod cell phosphodiesterase involves', 'Detachment of α-transducin-GTP from the βγ subunits and its association with the enzyme', ['Hydrolysis of GDP to GMP by the α-subunit of transducin after photolysis', 'Acquisition of GDP by transducin from the activated rhodopsin molecule', 'Phosphorylation of rhodopsin by arrestin at its carboxyl terminus'], 'The α-subunit carries GTP.'],
          ['Photolysed rhodopsin enables transducin to acquire', 'GTP', ['ATP', 'GMP', 'cAMP'], 'Not ATP.'],
          ['Phosphodiesterase in the rod hydrolyses', 'cGMP to 5′-GMP', ['GTP to GDP', 'cAMP to AMP only', 'Glutamate to glutamine'], 'It lowers cGMP.'],
        ],
      },
      {
        title: 'Hyperpolarisation of the rod',
        kind: 'mechanism',
        facts: [
          'Falling cGMP closes the cation channels, so Na⁺ entry stops while the pump continues.',
          'The inside of the rod becomes more negative: hyperpolarisation, and less glutamate is released.',
          'Intracellular Ca²⁺ falls because entry stops while it is still pumped out.',
        ],
        teach: [
          'With the cGMP-gated channels shut, sodium no longer enters the outer segment, while the Na⁺–K⁺ ATPase and potassium channels of the inner segment go on working. The inside of the cell becomes more negative (a negative potential develops on the inner aspect of the membrane, up to about −70 mV): the rod hyperpolarises. This is the receptor potential, and it is the opposite of the depolarisation of most sensory cells. The pump is not inactivated.',
          'The hyperpolarisation lowers the release of glutamate at the synapse of the rod, and this change in transmitter release is passed to the bipolar cells and from there to the ganglion cells that fire the impulses in the optic nerve. Meanwhile, calcium entry has stopped but the Na⁺/Ca²⁺–K⁺ exchanger continues to pump it out, so the intracellular Ca²⁺ level falls, and this fall is the signal that starts the recovery. Calcium is not released from the lamellae.',
        ],
        pages: [[G, [643, 644]]],
        note: 'Guyton describes the receptor potential of the rod as an increase in negativity inside the membrane, the hyperpolarisation, which grows with the intensity of the light, and explains that it reduces the release of transmitter and changes the firing of the bipolar and ganglion cells.',
        questions: [
          ['Hyperpolarisation of the rod plasma membrane involves', 'Activation of phosphodiesterase and a decrease in cGMP and in Ca²⁺', ['Activation of guanylate cyclase and an increase in cGMP', 'Acquisition of GDP by transducin in place of GTP', 'An increase in the level of Ca²⁺ in the outer segment'], 'The channels close.'],
          ['The following happen as hyperpolarisation develops: hydrolysis of the Schiff base, activation of phosphodiesterase and', 'Absorption of light by rhodopsin', ['Inactivation of the Na⁺–K⁺ ATPase', 'Deprotonation of the Schiff base', 'Hydrogenation of retinal'], 'The pump keeps working.'],
          ['When the rod is hyperpolarised, the release of glutamate', 'Decreases', ['Increases', 'Stays the same', 'Stops permanently'], 'Light lowers the release.'],
        ],
      },
      {
        title: 'Switching the signal off: recovery',
        kind: 'regulation',
        facts: [
          'α-Transducin hydrolyses its GTP to GDP + Pi, which stops the activation of phosphodiesterase.',
          'Rhodopsin kinase phosphorylates the carboxyl terminus of activated rhodopsin at several serines; arrestin binds it and blocks transducin.',
          'Falling Ca²⁺ activates guanylate cyclase, which restores cGMP and re-opens the channels.',
        ],
        teach: [
          'The cascade must be turned off quickly so that the rod can respond to the next change in light. Three mechanisms act together. First, the α-subunit of transducin is a GTPase: it hydrolyses its bound GTP to GDP and inorganic phosphate (not GDP to GMP), which turns itself and the phosphodiesterase off. Second, rhodopsin kinase phosphorylates the carboxyl terminus of the activated rhodopsin, at several serine residues, and the inhibitory protein arrestin then binds to the phosphorylated rhodopsin and prevents it from activating more transducin.',
          'Third, the fall in intracellular calcium switches on guanylate cyclase (through calcium-sensing proteins), the enzyme that makes cGMP from GTP, so that the level of cGMP is restored. When the cGMP has built up again, the channels re-open and the rod returns to its dark state. So during recovery it is guanylate cyclase that is activated (not phosphodiesterase), the lowered calcium stimulates and does not inhibit it, and the cGMP is made and not hydrolysed.',
          "Compare light and recovery side by side, since most questions swap one for the other:\n- In **light**: phosphodiesterase is active, cGMP falls, the channels close, Ca²⁺ in the rod falls and the membrane becomes more negative (hyperpolarised).\n- In **recovery**: phosphodiesterase is switched off, guanylate cyclase is active, cGMP rises, the channels open and the membrane returns to its dark level.\n- The link between the two is **calcium**: its fall in light is the signal that starts guanylate cyclase and so begins recovery.",
        ],
        pages: [[G, [644]]],
        note: 'Guyton explains that the return of the rod to the dark state depends on the inactivation of the rhodopsin and on the restoration of the sodium channels, and he points out that the whole cycle is under the control of calcium, which acts as a feedback signal to speed the recovery.',
        questions: [
          ['Activated rhodopsin is blocked from activating more transducin when', 'Rhodopsin kinase phosphorylates it and arrestin binds to it', ['Rhodopsin kinase oxidises its carboxyl terminus at serines', 'Arrestin hydrolyses GDP to GMP on the transducin', 'The GMP form of transducin leaves the phosphodiesterase'], 'Phosphorylation, then arrestin.'],
          ['Recovery in visual excitation involves', 'Restoration of cGMP levels, with the channels opening', ['Activation of phosphodiesterase and hydrolysis of cGMP', 'Hydrolysis of cGMP by guanylate cyclase in the outer segment', 'Inhibition of guanylate cyclase by a fall in Ca²⁺ level'], 'Guanylate cyclase is activated.'],
          ['The α-subunit of transducin switches itself off by', 'Hydrolysing GTP to GDP and inorganic phosphate', ['Hydrolysing GDP to GMP and inorganic phosphate', 'Binding ATP in place of the bound GTP molecule', 'Being phosphorylated by arrestin on its terminus'], 'It is a GTPase.'],
          ['A fall in Ca²⁺ in the light', 'Activates guanylate cyclase', ['Inhibits guanylate cyclase', 'Activates phosphodiesterase', 'Opens the cGMP channels directly'], 'It promotes recovery.'],
          ['Recovery in visual excitation includes', 'The action of rhodopsin kinase', ['Activation of phosphodiesterase', 'Hydrolysis of cGMP by guanylate cyclase', 'Conversion of trans to cis retinal by light'], 'It starts the shut-off.'],
        ],
      },
    ],
  },
];
