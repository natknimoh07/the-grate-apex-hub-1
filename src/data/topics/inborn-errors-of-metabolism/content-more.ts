// Biochemistry → Inborn Errors of Metabolism (HB2), lesson 7: receptor defects, a defect of ketogenesis, the
// inherited lipoprotein disorders and sickle cell disease. The lecture does not cover them, so they are
// written from Guyton and Hall and standard biochemistry (owner, 2026-12-20: "build them from the textbooks in
// the folder"). Turned into a lesson by compact.ts.
import type { CLesson } from '@/data/topics/compact';

const G = 'guyton-hall-14e';

export const lessons: CLesson[] = [
  {
    title: 'Receptor Defects, Ketogenesis Defects, Lipoprotein Disorders and Sickling',
    description: 'Diseases in which the receptor and not the hormone is at fault, HMG-CoA lyase deficiency, the inherited disorders of lipoprotein metabolism, and the vicious cycle of sickle cell disease with the drugs that oppose it.',
    objectives: [
      'Explain a receptor defect and give examples',
      'Describe HMG-CoA lyase deficiency and its biochemical picture',
      'Describe type I and type IIa hyperlipoproteinaemia and the order of lipoprotein density',
      'Describe the vicious cycle of sickling and the anti-sickling agents',
    ],
    highYield: [
      'A hormonal (receptor) defect: the hormone is present but its receptor is faulty, as in achondroplasia (FGFR3), Laron syndrome (GH receptor) and androgen insensitivity.',
      'HMG-CoA lyase deficiency blocks ketogenesis and leucine breakdown: hypoketotic hypoglycaemia.',
      'Type I: lipoprotein lipase or apoC-II deficiency, high chylomicrons and triglycerides; type IIa: LDL receptor defect, high LDL cholesterol.',
      'Density rises: chylomicrons, VLDL, IDL, LDL, HDL. Sickling: hypoxaemia causes sickling, which causes more hypoxaemia.',
    ],
    confusions: [{ confusion: 'Ketone bodies are always raised when a person is hypoglycaemic from fasting.', clarification: 'In disorders of ketogenesis, such as HMG-CoA lyase deficiency, the hypoglycaemia is hypoketotic: ketone bodies cannot be made.' }],
    recall: ['Describe type IIa hyperlipoproteinaemia.', ['A defect or lack of the LDL receptor, so that LDL is not taken up by receptor-mediated endocytosis.', 'Plasma LDL and cholesterol are raised (for example 360 mg/dL).', 'Cholesterol is deposited in tendons and arteries, causing xanthomas and early atherosclerosis.']],
    sections: [
      {
        title: 'Receptor defects: when the hormone is normal',
        kind: 'classification',
        facts: [
          'In a hormonal (receptor) defect the hormone is made normally, but the receptor does not work.',
          'Examples: achondroplasia (fibroblast growth factor receptor 3), Laron syndrome (growth hormone receptor), nephrogenic diabetes insipidus (ADH receptor), androgen insensitivity (androgen receptor).',
          'In familial hypercholesterolaemia the LDL receptor is faulty.',
        ],
        teach: [
          'Most inborn errors are enzyme defects, but some diseases are caused by a faulty receptor. The hormone or ligand is made in a normal or even raised amount, yet the target cell cannot respond, so the picture is of a hormone deficiency, with a high level of the hormone. Achondroplasia is the commonest cause of dwarfism and is a receptor defect: a gain-of-function mutation of the fibroblast growth factor receptor 3 (FGFR3) holds the receptor switched on and so stops the growth of cartilage at the epiphyseal plates, giving short limbs with a normal trunk. It is inherited as an autosomal dominant trait.',
          'Other examples are Laron syndrome, in which the receptor for growth hormone is defective, so that growth hormone is high and IGF-1 low and the child is short; nephrogenic diabetes insipidus, where the kidney does not respond to ADH; androgen insensitivity, where an XY person with testes has female external genitalia because the androgen receptor does not work; and familial hypercholesterolaemia, in which the LDL receptor is defective.',
        ],
        terms: [['Receptor defect', 'A disease in which the receptor, and not the hormone, is faulty.'], ['Achondroplasia', 'Dwarfism caused by an overactive FGFR3 growth factor receptor.']],
        pages: [[G, [935, 937]]],
        note: 'Guyton describes dwarfism of the type in which growth hormone is normal or high but the tissues do not respond, and he mentions the receptor as the site of the fault, which illustrates how the effect of a hormone depends on its receptor as much as on the amount of the hormone in the blood.',
        questions: [
          ['Which of these is a hormonal (receptor) defect?', 'Achondroplasia', ['Phenylketonuria', 'Galactosaemia', 'Albinism'], 'FGFR3 is a growth factor receptor.'],
          ['In Laron syndrome the defect is in the', 'Growth hormone receptor', ['Growth hormone gene in the pituitary', 'Thyroid hormone receptor', 'Insulin receptor'], 'Growth hormone levels are high.'],
          ['An XY person with testes and female external genitalia may have a defect of the', 'Androgen receptor', ['Oestrogen receptor', 'ADH receptor', 'LDL receptor'], 'Androgen insensitivity.'],
        ],
      },
      {
        title: 'HMG-CoA lyase deficiency: a defect of ketogenesis',
        kind: 'clinical',
        facts: [
          'HMG-CoA lyase makes acetoacetate and acetyl-CoA from HMG-CoA, the last step of ketogenesis and of leucine breakdown.',
          'Its deficiency causes hypoketotic hypoglycaemia, vomiting, metabolic acidosis and raised urinary 3-hydroxy-3-methylglutaric acid.',
          'Treatment: avoid fasting, a low-leucine and low-fat diet and glucose in illness.',
        ],
        teach: [
          'When glucose is short, the liver turns fatty acids into acetyl-CoA, joins them into HMG-CoA and cleaves this with HMG-CoA lyase to give acetoacetate, the first ketone body, which the brain can use. The same enzyme acts in the breakdown of the amino acid leucine. If HMG-CoA lyase is deficient (an autosomal recessive disease), fasting leaves the baby without ketone bodies as an alternative fuel: the clinical picture is a hypoketotic hypoglycaemia, with vomiting, lethargy and fits during a fast or an infection, and a metabolic acidosis, because HMG-CoA and its derivatives (3-hydroxy-3-methylglutaric acid) accumulate. (A question may call it HMG-CoA dehydrogenase deficiency, but the enzyme of this disease is the lyase.)',
          'The diagnosis is made from the organic acids in the urine. Management is to prevent fasting by frequent feeds, to give glucose at once in an illness, and to restrict leucine and fat in the diet.',
        ],
        pages: [[G, [858, 887]]],
        note: 'Guyton explains how the liver forms acetoacetic acid from fatty acids when glucose is short and how the tissues, the brain in prolonged fasting, use these ketone bodies, so that it is easy to see what the child with a block in ketone body formation lacks during a fast: the alternative fuel that normally protects the brain.',
        questions: [
          ['Which clinical presentation is seen in HMG-CoA lyase deficiency?', 'Hypoketotic hypoglycaemia', ['Hyperketotic hyperglycaemia', 'Hyperammonaemia with a normal glucose', 'Haemolytic anaemia'], 'Ketone bodies cannot be made.'],
          ['HMG-CoA lyase is needed in ketogenesis to make', 'Acetoacetate', ['Cholesterol', 'Palmitate', 'Glycogen'], 'And in leucine breakdown.'],
          ['In HMG-CoA lyase deficiency, the urine contains raised', '3-Hydroxy-3-methylglutaric acid', ['Phenylpyruvic acid and phenyllactic acid', 'Homogentisic acid, which darkens on standing', 'Methylmalonic acid and propionic acid'], 'It accumulates behind the block.'],
        ],
      },
      {
        title: 'Inherited lipoprotein disorders',
        kind: 'comparison',
        facts: [
          'Lipoproteins in order of increasing density: chylomicrons, VLDL, IDL, LDL, HDL.',
          'Type I: lipoprotein lipase or apoC-II deficiency; chylomicrons cannot be cleared, so triglycerides are very high.',
          'Type IIa: LDL receptor defect; LDL cholesterol is very high.',
        ],
        teach: [
          'Lipoproteins are classified by their density, which rises as the proportion of protein goes up and the proportion of fat goes down. In order of increasing density they are the chylomicrons (the least dense, mostly triglyceride, made in the intestine after a meal), VLDL, IDL, LDL and HDL (the most dense). In the other direction, from most to least dense, the order is HDL, LDL, IDL, VLDL and chylomicrons. Chylomicrons appear in the blood after a fatty meal, so they are what makes a non-fasting sample different from a fasting one.',
          'Type I hyperlipoproteinaemia is a deficiency of lipoprotein lipase, or of its activator apoprotein C-II, so that chylomicrons cannot be broken down and the triglyceride level is greatly raised, up to a milky plasma, with eruptive xanthomas and attacks of pancreatitis. In type IIa hyperlipoproteinaemia (familial hypercholesterolaemia) the LDL receptor is lacking or defective, so that a decreased ability for receptor-mediated endocytosis of LDL leaves LDL and cholesterol in the blood (for example 360 mg/dL, against a normal below 200); cholesterol is deposited as tendon xanthomas and in the arteries, with early coronary disease. Statins lower the cholesterol by blocking its synthesis in the liver.',
        ],
        table: {
          columns: ['Type', 'Defect', 'Raised'],
          rows: [
            ['I', 'Lipoprotein lipase or apoC-II', 'Chylomicrons, triglycerides'],
            ['IIa', 'LDL receptor', 'LDL, cholesterol'],
          ],
        },
        pages: [[G, [863]]],
        note: 'Guyton describes familial hypercholesterolaemia as an inherited lack of LDL receptors, so that the cholesterol is not taken out of the blood by the cells and the plasma level can be several times normal, and explains the role of lipoprotein lipase in clearing the chylomicrons and VLDL, which relates the two types of disease to the lipoprotein which each one raises.',
        questions: [
          ['Lipoproteins in order of increasing density are', 'Chylomicrons, VLDL, IDL, LDL, HDL', ['HDL, LDL, IDL, VLDL, chylomicrons', 'VLDL, chylomicrons, LDL, HDL, IDL', 'LDL, HDL, VLDL, IDL, chylomicrons'], 'HDL is the densest.'],
          ['Type I hyperlipidaemia may be caused by a deficiency of apoprotein C-II. What would be raised?', 'Triglycerides, from chylomicrons', ['LDL cholesterol only, from the liver', 'HDL cholesterol, from the intestine', 'Bile salts in the enterohepatic cycle'], 'Chylomicrons are not cleared.'],
          ['A person with type IIa hyperlipoproteinaemia and a cholesterol of 360 mg/dL most likely has', 'A decreased ability for receptor-mediated endocytosis of LDL', ['An excess of lipoprotein lipase in the capillaries', 'A lack of bile salts in the intestine', 'A deficiency of apoprotein C-II in the chylomicrons'], 'The LDL receptor is defective.'],
          ['Which lipoprotein appears in the blood after a fatty meal?', 'Chylomicrons', ['HDL, from the liver', 'LDL, from the liver', 'IDL, from the liver'], 'Made by the intestine.'],
        ],
      },
      {
        title: 'Sickle cell disease: the vicious cycle and anti-sickling agents',
        kind: 'pathway',
        facts: [
          'In HbS valine replaces glutamate at position 6 of the β chain; deoxygenated HbS polymerises and distorts the red cell.',
          'The vicious cycle: hypoxaemia causes sickling, sickled cells block vessels, which causes more hypoxaemia and more sickling.',
          'Anti-sickling agents: cyanate (an isocyanic acid derivative) carbamylates haemoglobin; hydroxyurea raises HbF.',
        ],
        teach: [
          'In sickle cell haemoglobin (HbS) a valine takes the place of a glutamate at position 6 of the β chains. When HbS gives up its oxygen, the valine sticks to a hydrophobic patch of a neighbouring molecule and the haemoglobin polymerises into long fibres that make the red cell sickle-shaped, rigid and fragile. Sickled cells block small vessels, which cuts down the blood flow and the oxygen supply; the fall in oxygen (hypoxaemia) makes more cells sickle, and so there is a vicious cycle in which hypoxaemia causes more sickling.',
          'Treatments try to break this cycle. Isocyanic acid derivatives, such as cyanate, enter the red cell and carbamylate the amino terminus of the globin chains, which increases the oxygen affinity of HbS and makes it less likely to polymerise, so that cyanate is an anti-sickling agent, although it is too toxic for routine use. Hydroxyurea raises the level of fetal haemoglobin (HbF), which does not take part in the polymer, and so reduces the number of crises. Anti-sickling oligopeptides (short peptides, often built from aromatic amino acids) are another group: they fit the contact sites on HbS in a stereo-specific way and so inhibit the gelation (polymerisation) of deoxy-HbS. Hydration, oxygen and pain relief treat a crisis.',
        ],
        pages: [[G, [444, 446]]],
        note: 'Guyton describes sickle cell anaemia as a haemoglobin abnormality in which the red cells become sickle-shaped when the oxygen is low, and explains that the sickled cells plug the small vessels and cause tissue damage and pain, so that the cycle of low oxygen and more sickling is easy to see from the clinical picture of a crisis.',
        questions: [
          ['The vicious cycle of sickling includes', 'Hypoxaemia causing more sickling', ['Hyperoxia causing more sickling', 'Alkalosis preventing sickling', 'Sickling raising the oxygen supply'], 'Sickled cells block vessels.'],
          ['Isocyanic acid derivatives such as cyanate are', 'Anti-sickling agents that modify haemoglobin', ['Drugs that increase the production of HbS', 'Iron supplements', 'Vitamins needed for red cell formation'], 'They carbamylate globin.'],
          ['Hydroxyurea helps in sickle cell disease because it', 'Raises the level of fetal haemoglobin', ['Lowers the oxygen affinity of HbS', 'Raises the level of HbS', 'Removes iron from the red cells'], 'HbF does not polymerise.'],
          { tf: 'Deoxygenated HbS polymerises, while oxygenated HbS does not.', a: true, e: 'Sickling is favoured by low oxygen.' },
        ],
      },
    ],
  },
];
