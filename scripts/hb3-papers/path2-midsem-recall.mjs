// "SAGESSE'S pathology 2nd sem midsem compilation": recalled items, in their own wording (only
// plain spelling slips are fixed). The recall prints no key: every answer was checked against the
// textbooks. Items remembered without options, or too broken to be asked, are left out.
import { note } from './pharm-kit.mjs';

const IMM = 'immunology', NEO = 'neoplasia', INF = 'infections';
const q = (stem, options, a, why, tp, as) => [stem, options, a, why, tp, ...(as ? [as] : [])];
const AGE = ['Likely to affect male and female above 60years', 'Likely to affect male and female below 5years', 'Likely to affect males above 60years', 'Likely to affect females above 50years', 'Likely to affect females 25-50years'];
const age = (disease, a, why) => q(`Match the age and sex to the disease\n${disease}`, AGE, a, why, NEO);
const HIV = ['Class 1 homozygosity', 'HLA-B27 and HLA-B57', 'RANTES and MIP', '2 copies of a 32bp deletion in the region of CCR5', 'Variation in promoter and coding region'];
const hiv = (line, a, why) => q(`Matching: host factors in HIV infection.\n${line}`, HIV, a, why, INF);

export const PATH2_MIDSEM_RECALL = {
  course: 'hb3path2',
  label: 'Mid-semester compilation',
  source: "SAGESSE'S pathology 2nd sem midsem compilation.docx",
  questions: [
    q('Immune disease with an increase in malignant neoplasm of the lymphoreticular system.', ['Ataxia telangiectasia', 'Wiskott-Aldrich syndrome', 'Di George syndrome', 'Nezelof syndrome', 'Reticular dysgenesis'], 0, note('both ataxia telangiectasia and Wiskott-Aldrich syndrome carry a raised risk of lymphoid cancers.'), IMM, ['Ataxia telangiectasia', 'Wiskott-Aldrich syndrome']),
    q('The location of the groove which serves as a binding site for MHC II molecules is', ['Alpha 1 and Alpha 2', 'Alpha 2 and Alpha 3', 'Alpha 1 and Beta 1'], 2, 'In class II molecules one domain of each chain forms the groove.', IMM),
    q('Which of the following autoimmune disease is organ specific and affects two organs', ['Graves disease', 'Myasthenia gravis', 'Goodpasture syndrome', 'Autoimmune thrombocytopaenia'], 2, 'Antibodies against basement membrane damage the lungs and kidneys.', IMM),
    q('Ghanaian women are likely to die from this cancer', ['Endometrial cancer', 'Cervical cancer', 'Breast cancer'], 2, 'Breast cancer causes the most cancer deaths among women in Ghana, followed by cervical cancer.', NEO),
    q('Which of these syndromes rightly match this condition; low platelet count, Low IgM, High IgE and IgA, recurrent infections and X-Linked characteristic mode of inheritance?', ['Nezelof’s syndrome', 'Ataxia Telangiectasia', 'Di George syndrome', 'Reticular dysgenesis', 'Wiskott-Aldrich syndrome'], 4, 'These are the features of Wiskott-Aldrich syndrome.', IMM),
    age('Medulloblastoma', 1, 'A brain tumour mainly of childhood.'),
    age('Prostate Cancer', 2, 'A cancer of older men.'),
    age('Retinoblastoma', 1, 'Most cases appear before the age of five.'),
    age('Endometrial Cancer', 3, 'Mostly after the menopause.'),
    age('Cervical Cancer', 4, 'It is often found in women of reproductive age, after HPV infection.'),
    age('Anaplastic Thyroid Carcinoma', 0, 'It occurs in the elderly.'),
    q('Which of the following is true about Natural Killer cells?', ['Presence of IgM, absence of CD16 and CD56', 'Presence of TCR, absence of CD16 and CD56', 'Presence of CD16 and CD56, absence of TCR and IgM', 'Presence of CD16 and CD56, presence of TCR', 'Presence of CD16 and CD56, presence of IgM'], 2, 'NK cells carry CD16 and CD56 and have neither a T cell receptor nor surface immunoglobulin.', IMM),
    q('Complement receptor 1 and 2 have their genes on 1q32. Which of the following has its gene on the same locus?', ['C3 nephritic factor (CNeF)', 'Properdin', 'Decay accelerating factor', 'Factor D', 'Factor B'], 2, 'The regulators of complement activation, including decay accelerating factor, cluster at 1q32.', IMM),
    q('Helps in homing lymphocyte to lymph node.', ['CX3C', 'C', 'CCR5', 'CCR7', 'CXCR4'], 3, 'CCR7 answers the chemokines of the lymph node.', IMM),
    q('Which is the most likely germinal center for helper cells?', ['TH1', 'TH2', 'TFH (follicular helper)', 'Cytotoxic T cells'], 2, 'Follicular helper T cells work in germinal centres.', IMM),
    q('Descriptive of benign tumour', ['Metastasis', 'Infiltration', 'Heterotopia', 'Atypia'], 2, note('heterotopia is normal tissue in the wrong place, not a tumour; it is the only choice that is not a sign of malignancy.'), NEO),
    q('Which of them is pseudo-encapsulated?', ['Choriocarcinoma', 'Leiomyoma', 'Immature teratoma', 'Lymphoma', 'Adenoma'], 1, 'A uterine leiomyoma is surrounded by compressed muscle that looks like a capsule.', NEO),
    q('Diagnosis of post-coital bleeding has to do with', ['Primary prevention', 'Secondary prevention', 'Tertiary prevention', 'Primary therapy', 'Secondary therapy'], 1, 'Finding cervical disease early from its first symptom is secondary prevention.', NEO),
    q('Pancreatic ....... associated with Meckel diverticulum', ['Lymphoma', 'Adenoma', 'Hamartoma', 'Choristoma', 'Cystadenoma'], 3, 'Normal pancreatic tissue in the wrong place is a choristoma.', NEO),
    q('Location for dermoid cyst.', ['Hand', 'Ovary', 'Heart', 'Kidney', 'Liver'], 1, 'The dermoid cyst (mature teratoma) is typical of the ovary.', NEO),
    q('Role of Programmed Death Ligand (PDL) in immune therapy of cancer?', ['Presence of PDL shows efficient host immune response', 'PDL inhibitor acts as anticancer drug on immune response inhibition', 'PDL inhibitor is the reverse of CTLA-4'], 1, 'Tumours use PD-L1 to switch T cells off; blocking it lets them attack.', NEO),
    hiv('Good prognosis related to outcome of HIV infection', 1, 'HLA-B27 and B57 are linked with slow progression.'),
    hiv('Individual that can never be infected with HIV', 3, note('two copies of the CCR5 32bp deletion give strong resistance to the usual strains, not to every strain.')),
    hiv('A product that competes with HIV for its receptor', 2, 'RANTES and MIP bind CCR5 and get in the virus’s way.'),
    hiv('Alter the ease of HIV acquisition', 4, 'Differences in the CCR5 promoter and coding region change how much receptor there is.'),
    hiv('Individual show poor control and rapid progression', 0, 'With the same class I allele on both chromosomes fewer viral peptides are shown to T cells.'),
    q('Identifies as benign tumour', ['Lymphoma', 'Adenoma', 'Hemangioma'], 1, 'Adenoma and haemangioma are benign; lymphoma is malignant.', NEO, ['Adenoma', 'Hemangioma']),
    q('Tumour that can become double of its size if not treated in 24 hours', ['Burkitt lymphoma', 'Wilms tumour'], 0, 'Burkitt lymphoma is one of the fastest growing human tumours.', NEO),
    q('Which of the following is a benign tumor', ['Seminoma', 'Hepatoma', 'Melanoma', 'Lymphoma', 'Hemangioma'], 4, 'Haemangioma is a benign tumour of blood vessels; the others are malignant despite the “-oma”.', NEO),
    q('Which of the following is unlikely to metastasize to the lungs?', ['Lymphoma', 'Seminoma', 'Cranial tumour', 'Adenoma'], 3, note('an adenoma is benign and does not metastasise. Brain tumours also rarely spread outside the skull.'), NEO),
    q('Which of the following tumors is unlikely to metastasize to the liver', ['Seminoma', 'Astrocytoma'], 1, 'Astrocytomas spread within the brain and rarely leave it.', NEO),
    q('Which cells have CD79a…', ['TH1', 'TH2', 'B lymphocytes'], 2, 'CD79a is part of the B cell receptor complex.', IMM),
  ],
};
