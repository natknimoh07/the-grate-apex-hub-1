// "ACADEMIC BOARD PHARM 481 COLOGY.pdf": photographs of a booklet of trial questions (2018) on
// psychotic, mood, anxiety and seizure disorders. Typed in its own order and wording (only plain
// spelling slips are fixed). Items of a matching list are asked one at a time with the list's
// title in the stem.
// The scan holds only booklet pages 1 to 6, 16, 26 and 29 to 33, so most of numbers 39 to 128
// are not here. Left out because part of the question is on a page that was not photographed:
// 38 (third statement), 80 (options), 115 and 128 (question).
// Numbers 12, 18, 31 and 119 were already in the bank from other papers and are not repeated.
// The last two photographs are a handwritten answer list by an unknown hand. It is not a key:
// every answer was worked out, and where the list or the booklet is doubtful the question says so.
import { ALL, BOTH_EXPLAINS, BOTH_FALSE, BOTH_NOT, FALSE_TRUE, I_ONLY, II_III, III_ONLY, note, reason, three, TRUE_FALSE } from './pharm-kit.mjs';

const ar = (first, second, a, why) => reason(first, second, a, why, 'cns');
const mc = (stem, i, ii, iii, a, why) => three(stem, i, ii, iii, a, why, 'cns');
const one = (q, o, a, why) => [q, o, a, why, 'cns'];

const ANTIDEPRESSANTS = ['Phenelzine', 'Paroxetine', 'Venlafaxine', 'Bupropion'];
const antidepressant = (kind, a, why) => one(`Antidepressants and their mechanistic classes: ${kind}`, ANTIDEPRESSANTS, a, why);

const ANTIEPILEPTICS = ['Levetiracetam', 'Phenytoin', 'Tiagabine', 'Topiramate', 'Valproic acid'];
const antiepileptic = (description, a, why) => one(`Antiepileptic drugs: ${description}`, ANTIEPILEPTICS, a, why);

const ANTIPSYCHOTICS = ['Aripiprazole', 'Chlorpromazine', 'Haloperidol', 'Olanzapine', 'Thioridazine'];
const antipsychotic = (description, a, why) => one(`Antipsychotic drugs: ${description}`, ANTIPSYCHOTICS, a, why);

const ADJOA = 'Adjoa Q is brought to KATH after being arrested for threatening to harm an auntie. She has been hearing voices and has been hospitalized six times in the past two years due to poor adherence to her prescribed medications. She “hates” clozapine and olanzapine because of the weight she gained while taking them. Her history indicates that she also responded to haloperidol, but had trouble taking it consistently for no clear reason. You agree to start her on a long-acting IM depot of haloperidol decanoate once a month.';

export const PHARM2_481 = {
  course: 'hb3pharm2',
  label: 'PHARM 481 trial questions: psychiatry and seizure drugs (2018)',
  source: 'ACADEMIC BOARD PHARM 481 COLOGY.pdf',
  trial: true,
  questions: [
    // Section One: assertion and reason
    ar('MAOIs are used rarely, usually only when other antidepressants have proved ineffective or for “atypical” depression', 'MAOIs can potentiate the pressor effect of high doses of directly acting sympathomimetic amines that are also found in over-the-counter (OTC) preparations.', TRUE_FALSE,
      note('the answer list says both are true and the second explains the first. The dangerous over-the-counter drugs with MAOIs are mainly the <b>indirectly</b> acting amines (ephedrine, pseudoephedrine) and tyramine, so the second statement is marked false. If your lecturer counts high doses of direct-acting amines, the answer would be the first choice.')),
    ar('MAOIs may cause a “serotonin syndrome” in the presence of SSRIs, certain TCAs, and opioids such as meperidine', 'MAOIs commonly produce adverse effects such as orthostatic hypotension and weight gain which often lead to their discontinuation.', BOTH_NOT,
      'Both are true. The serotonin syndrome comes from too much serotonin (breakdown blocked while reuptake is blocked too), not from the low blood pressure or weight gain.'),
    ar('Trazodone is often prescribed as a hypnotic in lower doses than are used in the treatment of depression', 'Trazodone blocks 5-HT<sub>2A</sub> receptors and weakly inhibits the serotonin transporter (SERT).', BOTH_EXPLAINS,
      'At low doses trazodone mainly blocks 5-HT<sub>2A</sub>, H<sub>1</sub> and α<sub>1</sub> receptors, which causes sleepiness. Useful blocking of the serotonin transporter needs higher doses.'),
    ar('Sertraline is contraindicated in the treatment of depression post-MI', 'Sertraline has a high risk of causing seizures.', BOTH_FALSE,
      note('the answer list says both are true, which is wrong. Sertraline is one of the preferred antidepressants after a heart attack, and its seizure risk is low.')),
    ar('SSRIs increase serotonergic transmission in brain stem, resulting in insomnia', 'SSRIs are indicated in the treatment of nocturnal enuresis in children.', TRUE_FALSE,
      'SSRIs can disturb sleep. Bed-wetting is not an indication for SSRIs; imipramine is the antidepressant used for it.'),
    ar('Lithium is most effective in the management of bipolar disorders', 'lithium influences IP<sub>3</sub>/DAG systems at various levels.', BOTH_EXPLAINS,
      'Lithium blocks the recycling of inositol, damping IP<sub>3</sub>/DAG signalling. This is the usual explanation given for its mood-stabilising effect.'),
    ar('Amitriptyline is an effective antidepressant', 'amitriptyline inhibits reuptake of monoamines by nerve terminals.', BOTH_EXPLAINS,
      'Blocking noradrenaline and serotonin reuptake raises their levels in the synapse, which is the basis of the antidepressant effect.'),
    ar('Fluoxetine can be used to treat depression and obsessive-compulsive disorder', 'Fluoxetine has a long half-life.', BOTH_NOT,
      'Both are true. The two uses come from blocking serotonin reuptake, not from the long half-life.'),
    ar('Imipramine is useful in the treatment of nocturnal enuresis in children', 'Imipramine has antidepressant effects similar to buspirone.', TRUE_FALSE,
      'Imipramine is used for bed-wetting. Buspirone is an anxiety drug acting on 5-HT<sub>1A</sub> receptors, not an antidepressant like imipramine.'),
    ar('Tricyclic antidepressants potentiate the effects of alcohol and anaesthetic agents', 'Tricyclic antidepressants interfere with the action of many antihypertensive drugs.', BOTH_NOT,
      'Both are true. The extra sedation comes from the drugs’ own depressant actions, not from their effect on blood pressure medicines.'),
    ar('Bupropion does not induce euphoria', 'Bupropion inhibits dopamine and 5-HT uptake.', TRUE_FALSE,
      note('the answer list says the first is false and the second true. Bupropion blocks the reuptake of dopamine and <b>noradrenaline</b>, not serotonin, so the second statement is false. At normal doses it causes little or no euphoria.')),
    ar('Olanzapine is less likely to cause diabetes than conventional antipsychotics', 'Olanzapine causes dose-dependent, transient hyperprolactinaemia.', FALSE_TRUE,
      'Olanzapine has one of the <b>highest</b> risks of weight gain and diabetes. Its effect on prolactin is mild, dose-related and often passes.'),
    ar('Tardive dyskinesia is improved by antimuscarinic drugs', 'Tardive dyskinesia occurs less frequently in the elderly.', BOTH_FALSE,
      'Antimuscarinics do not help tardive dyskinesia and may worsen it, and it is <b>more</b> common in older people.'),
    ar('Haloperidol has a wider therapeutic index in relation to acute EPS than with olanzapine', 'Haloperidol induces weight gain more than clozapine.', BOTH_FALSE,
      'Haloperidol causes acute extrapyramidal effects (EPS) at doses close to the useful dose, more readily than olanzapine, and causes much less weight gain than clozapine.'),
    ar('Clozapine causes moderate increase in seizure threshold', 'Clozapine does not cause galactorrhea', FALSE_TRUE,
      note('the answer list says both are false. Clozapine <b>lowers</b> the seizure threshold, so the first is false, but it hardly raises prolactin, so the second is true.')),
    ar('Haloperidol induces weight gain more than olanzapine', 'Haloperidol blocks both 5-HT<sub>2C</sub> and H<sub>1</sub> receptors which leads to weight gain.', BOTH_FALSE,
      'Olanzapine causes far more weight gain, because <b>it</b> strongly blocks 5-HT<sub>2C</sub> and H<sub>1</sub> receptors. Haloperidol has little action on either.'),
    ar('Chlorpromazine is very useful in the management of psychosis', 'chlorpromazine has anticholinergic properties.', BOTH_NOT,
      note('the answer list says the second explains the first. The antipsychotic effect comes from dopamine D<sub>2</sub> blockade; the anticholinergic action explains side effects.')),
    ar('Weight gain is a significant problem during long-term use of antipsychotic drugs', 'Weight gain occurs only with the use of atypical antipsychotic drugs.', TRUE_FALSE,
      'Typical antipsychotics such as chlorpromazine also cause weight gain.'),
    ar('Patients who have had a first unprovoked epileptic seizure or a single isolated seizure must not drive for 6 months', 'patients should not drive during medication changes or withdrawal of antiepileptic drugs.', BOTH_NOT,
      note('the driving rule differs between countries (6 months is the British rule for car drivers). Both statements are accepted advice, but the second is not the reason for the first.')),
    ar('Valproate should not be used in female children, in females of childbearing potential, and pregnant females unless alternative treatments are ineffective or not tolerated', 'Valproate is associated with the highest risk of major and minor congenital malformations and long-term developmental disorders', BOTH_EXPLAINS,
      'Valproate carries the highest risk to the unborn child of the antiepileptic drugs, which is why it is restricted.'),

    // Section Two: multiple completion
    mc('Billy Kokofu, is a 28 yr old man who is brought to the clinic by his wife Patricia. Patricia states that for the past two weeks Billy has been acting increasingly “wild”: staying up until 3 AM every night playing Fifa 2015 game on his computer, serenading her with love songs beneath their bedroom window after she locked him out of the bedroom, and buying her expensive gifts that they cannot afford, including a brand new S-class Mercedes. On the way to today’s appointment he attempted to make love to her while riding the elevator. Billy’s medical chart indicates that he was given a prescription for fluoxetine two months ago after he was diagnosed with depression, 6 months after the death of his father. What drug(s) would be an appropriate choice for treating Billy’s mood disorder after he discontinues taking fluoxetine?',
      'Risperidone', 'Valproate', 'Lithium', ALL,
      'This is mania in bipolar disorder, brought out by an antidepressant. Lithium, valproate and antipsychotics such as risperidone all treat mania.'),
    mc('Korkor Kapito has suffered from depressive symptoms for the past 2 months. Her symptoms include a depressed mood, increased appetite, excessive sleep, and extreme sensitivity to any negative comment made by her spouse. Korkor is diagnosed with having atypical depression and is prescribed phenelzine. What issues should you warn Korkor about before writing her prescription?',
      'orthostatic hypotension', 'sexual dysfunction', 'tyramine-rich foods', ALL,
      'Phenelzine, an MAOI, can cause dizziness on standing and sexual problems, and tyramine-rich foods can cause a hypertensive crisis.'),
    mc('Serotonin syndrome is likely to occur if MAOIs are given together with',
      'Selective serotonin reuptake inhibitors', 'Tricyclic antidepressants', 'Pethidine/Sumatriptan', ALL,
      'All add to the serotonin effect while MAO is blocked. The risk is greatest with SSRIs, clomipramine or imipramine, and pethidine.'),
    mc('Amitriptyline:',
      'Is contraindicated in patients with glaucoma', 'Enhances the uptake of monoamines by the presynaptic neurone (uptake 1)', 'Can be expected to lift mood within 2 days', I_ONLY,
      'Its antimuscarinic action can bring on angle-closure glaucoma. It <b>blocks</b> uptake, and mood takes weeks to improve.'),
    mc('Monoamine oxidase A inhibitors:',
      'Reduce noradrenaline metabolism', 'Reduce 5-HT metabolism', 'Predispose to hypertensive crises', ALL,
      note('the answer list gives (ii) and (iii) only. MAO-A breaks down noradrenaline as well as serotonin, so all three are right (reversible drugs such as moclobemide have a smaller crisis risk).')),
    mc('Some unwanted effects of tricyclic antidepressants:',
      'Sedation', 'Postural hypotension', 'Ventricular dysrhythmias', ALL,
      'Sedation (H<sub>1</sub> block), postural hypotension (α<sub>1</sub> block) and dysrhythmias (heart sodium channel block) are all typical.'),
    mc('Sexual side effects of SSRIs:',
      'decreased libido', 'anorgasmia', 'ejaculatory delay', ALL,
      'All three are common with SSRIs.'),
    mc('TRUE statement(s) concerning tricyclic antidepressants',
      'All of the tricyclic antidepressants show similar therapeutic efficacy.', 'Hypertension is a common adverse effect.', 'These drugs show an immediate therapeutic effect.', I_ONLY,
      'The tricyclics work about equally well. They cause postural <b>hypo</b>tension, and take weeks to work.'),
    mc('The antipsychotic aripiprazole:',
      'May improve both positive and negative symptoms of schizophrenia', 'Relatively low side effect profile', 'Lower weight gain than other antipsychotics', ALL,
      'Aripiprazole is a partial D<sub>2</sub> agonist with comparatively few side effects and little weight gain.'),
    mc('A pharmacological agent which is useful as an antiemetic is:',
      'chlorpromazine', 'caffeine', 'Naloxone', I_ONLY,
      note('the answer list says all three. Only chlorpromazine, which blocks dopamine receptors in the vomiting trigger zone, is used against vomiting.')),
    mc('Examples of first generation antipsychotics:',
      'Chlorpromazine', 'Haloperidol', 'Fluphenazine', ALL,
      'All three are first-generation (typical) antipsychotics.'),
    mc('Parkinson-like side effects of antipsychotics can be managed with:',
      'benztropine', 'benzhexol', 'biperidine', ALL,
      'All three are central antimuscarinic drugs.'),
    mc('Which of the following statements are true?',
      'Phenothiazines antipsychotics are highly sedative.', 'Antipsychotics can be used to prevent parkinsonian tremor.', 'Antipsychotics are more effective against the positive than the negative symptoms of schizophrenia.', III_ONLY,
      note('the answer list says all three, which cannot be right because antipsychotics cause parkinsonian tremor. (i) is true of some phenothiazines (chlorpromazine, thioridazine) but not of all of them, so only (iii) is taken as correct.')),
    mc('For these antiseizure drugs, pharmacists are advised to ensure that their patient is maintained on a specific manufacturer’s product.',
      'Phenytoin', 'Carbamazepine', 'Phenobarbital', ALL,
      'All three have narrow margins, so a change of brand can change blood levels enough to matter.'),

    // Section Three: single best answer
    one('AK is admitted, moved to a quiet area of the hospital and started on olanzapine (10 mg at bedtime) for schizophrenia, to try and stabilize her condition. Two days after starting olanzapine she develops symptoms of rigidity, mental confusion and a fever of 40°C. Her blood pressure is recorded at 160/100 mm Hg with a heart rate of 105/min. AK’s current symptoms are most consistent with:',
      ['drug-induced autonomic side effects', 'extrapyramidal symptoms', 'a neuroleptic malignant syndrome', 'tardive dyskinesia'], 2,
      note('the first line of this case is on a page that was not photographed, and the answer list says “extrapyramidal symptoms”. Fever, rigidity, confusion and unstable blood pressure are the neuroleptic malignant syndrome.')),
    one(`${ADJOA} Two weeks later she comes to the KATH Emergency Department complaining about haloperidol side effects. Which of the following of her reported side effects is least likely to be due to haloperidol?`,
      ['difficulty urinating', 'dizziness upon standing', 'excessive salivation', 'sedation'], 0,
      note('the answer list says “dizziness upon standing”. Haloperidol has almost no antimuscarinic action, so difficulty urinating is taken as the least likely; drooling can happen as part of drug-induced parkinsonism.')),
    one(`${ADJOA} A few weeks later during her next appointment, Adjoa has a mask-like facial appearance and exhibits signs of abnormal posturing, tongue protrusions and arching of the back as well as Parkinsonian symptoms: tremors and motor restlessness. These are attributed to:`,
      ['autonomic side effects', 'extrapyramidal symptoms', 'a neuroleptic syndrome', 'tardive dyskinesia'], 1,
      'Parkinsonism, dystonia (posturing, arching) and restlessness are all extrapyramidal effects of dopamine block.'),
    one('Which of the following antipsychotics poses the highest risk of weight gain and other cardiometabolic disturbances?',
      ['Olanzapine', 'Risperidone', 'Aripiprazole', 'Haloperidol'], 0,
      'Olanzapine, with clozapine, carries the highest metabolic risk.'),
    one('The extrapyramidal adverse effect of antipsychotic drug therapy which does not respond to central anticholinergics is:',
      ['Parkinsonism', 'Acute muscle dystonia', 'Rabbit syndrome', 'Tardive dyskinesia'], 3,
      'Tardive dyskinesia comes on late and is not helped, and may be worsened, by anticholinergics.'),
    one('A 34-year-old man, recently diagnosed with paranoid schizophrenia, became increasingly restless, was unable to sit or lie down for more than few minutes, and stated that he wanted “to jump out of my skin.” Two weeks earlier, the patient had started therapy with fluphenazine. Which of the following drug-induced adverse effects did the patient most likely exhibit?',
      ['Acute dystonia', 'Parkinsonism', 'Akathisia', 'Tardive dyskinesia'], 2,
      'An inner restlessness with inability to keep still is akathisia.'),
    one('A 34-year-old woman is having her medications tapered in the epilepsy-monitoring unit. She has convulsive seizure that does not stop after 5 minutes, even after she receives a lorazepam injection. A second intravenous drug is given. Infusing which of the following antiepileptic drugs at more than 50 mg/minute in an adult may evoke severe hypotension and cardiac arrhythmias?',
      ['Carbamazepine', 'Diazepam', 'Phenobarbitone', 'Phenytoin'], 3,
      'Phenytoin must be infused no faster than 50 mg per minute because of the risk to the heart and blood pressure.'),
    one('A 42-year-old woman presents to her primary care physician in follow-up from a visit to the emergency department for a treatment of a seizure. The patient has had seizures approximately every other month for the last 6 months. Consideration is now being given to beginning an antiseizure medication. Which of the following indications will play the lowest role in the physician’s mind as to which antiseizure agent to start in this patient?',
      ['Comorbid conditions', 'Cost of the medication', 'Lifestyle of the patient', 'Personal preference', 'Race of the patient'], 4,
      note('the answer list says “personal preference”, but the patient’s wishes matter a great deal. Race is taken as the least important, though it does matter for carbamazepine in some Asian groups (the HLA-B*15:02 gene).')),
    one('A 53-year-old woman with seizure disorder, bipolar disorder, and trigeminal neuralgia presents to her primary care physician for follow-up and treatment. She has no new complaints. Which of the following medications may serve to treat all of her earlier mentioned problems?',
      ['Carbamazepine', 'Ethosuximide', 'Felbamate', 'Gabapentin'], 0,
      note('the answer list says gabapentin, which does not work for bipolar disorder. Carbamazepine treats all three.')),
    one('A mother brings her unconscious 14-year-old son to the emergency department. He was found unresponsive in his bedroom. His respirations are 10 breaths per minute. The mother suspects that her son has been abusing her prescription diazepam, showing her empty pill bottle. What should be given to him to counteract the diazepam?',
      ['Adrenaline', 'Flumazenil', 'Phenobarbital', 'Theophylline'], 1,
      'Flumazenil blocks the benzodiazepine site on the GABA<sub>A</sub> receptor. In real care it is used with caution because it can provoke seizures.'),
    one('A 19-year-old man with a significant seizure history has various seizures including partial onset seizures, myoclonic seizures, and, occasionally, primary generalized tonic-clonic seizures. His physician prescribed levetiracetam. This agent likely works on which of the following structures?',
      ['Calcium channel modulation', 'GABA receptors', 'Sodium channels', 'Synaptic vesicle protein'], 3,
      'Levetiracetam binds the synaptic vesicle protein SV2A.'),
    one('A 36-year-old woman recently diagnosed with simple partial seizures started a therapy with lamotrigine. Which of the following adverse effects is most likely to occur during the therapy?',
      ['Macrocytic anemia', 'Hallucinations', 'Liver cirrhosis', 'Pancreatitis', 'Erythematous skin rash'], 4,
      'Skin rash is the best known effect of lamotrigine, and can rarely be severe. The dose is raised slowly to lower the risk.'),
    one('A 52-year-old man came to his neurologist’s office for a routine visit. Medical history revealed that he had a myocardial infarction 2 years ago and had been suffering from a third-degree atrioventricular block since then. One month earlier, he was diagnosed with simple partial seizures and was prescribed lamotrigine. The seizure attacks were diminished but not completely controlled. The neurologist decided to discontinue lamotrigine and to start another drug. Which of the following drugs would be appropriate for the patient at this time?',
      ['Ethosuximide', 'Gabapentin', 'Carbamazepine', 'Phenytoin'], 1,
      note('the answer list says carbamazepine, which is contraindicated in heart block, as is intravenous phenytoin. Gabapentin treats partial seizures without affecting heart conduction; ethosuximide is only for absence seizures.')),
    one('A 24-year-old woman with a long history of absence seizures had been successfully managed with valproic acid for the past 5 years. The patient had recently married, and during her last office visit she expressed the desire to start a family. Which of the following drugs would be most appropriate for this patient to substitute for valproic acid therapy?',
      ['Carbamazepine', 'Phenytoin', 'Ethosuximide', 'Phenobarbital'], 2,
      'Ethosuximide treats absence seizures with less risk to the baby than valproate. Carbamazepine and phenytoin can make absence seizures worse.'),
    one('A 45-year-old man recently diagnosed with partial seizures came to his neurologist’s office for a routine visit. The man had been receiving an antiseizure drug for the past 3 months. An electroencephalogram showed left temporal sharp waves, and the neurologist decided to add lamotrigine to the patient’s regimen. A relatively low dose of lamotrigine was prescribed because the drug the patient was already taking can inhibit the metabolism of lamotrigine. Which of the following was most likely that drug?',
      ['Phenytoin', 'Phenobarbital', 'Levetiracetam', 'Valproic acid', 'Gabapentin'], 3,
      'Valproate slows the glucuronidation of lamotrigine, so levels roughly double. Phenytoin and phenobarbital speed it up.'),

    // Section Four: extended matching
    antidepressant('monoamine oxidase inhibitor', 0, 'Phenelzine is an irreversible monoamine oxidase inhibitor.'),
    antidepressant('serotonin and noradrenaline reuptake inhibitor', 2, 'Venlafaxine blocks serotonin and noradrenaline reuptake.'),
    antidepressant('selective serotonin reuptake inhibitor', 1, 'Paroxetine is an SSRI.'),
    antidepressant('noradrenaline and dopamine reuptake inhibitor', 3, 'Bupropion blocks noradrenaline and dopamine reuptake.'),
    antiepileptic('effective in all forms of epilepsy in all age groups', 4, note('the answer list has phenytoin here, which does not treat absence seizures. Valproic acid has the broadest range.')),
    antiepileptic('binds selectively to a synaptic vesicular protein, altering the synaptic release of glutamate and gamma-aminobutyric acid (GABA)', 0, 'Levetiracetam binds SV2A.'),
    antiepileptic('inhibits gamma-aminobutyric acid (GABA) reuptake in both neurons and glia, enhancing GABAergic transmission', 2, 'Tiagabine blocks the GABA transporter.'),
    antiepileptic('blocks sodium and calcium channels, enhances the action of GABA, blocks AMPA receptors and weakly inhibits carbonic anhydrase', 3, 'This list of actions belongs to topiramate.'),
    antiepileptic('a potent teratogen, causing spina bifida and other neural tube defects', 4, 'Valproic acid has the highest risk of neural tube defects.'),
    antipsychotic('a low potency phenothiazine that frequently causes extrapyramidal adverse effects', 1, 'Chlorpromazine is a low-potency phenothiazine. Thioridazine, the other one listed, causes few extrapyramidal effects.'),
    antipsychotic('a partial agonist at central dopaminergic receptors', 0, 'Aripiprazole is a partial agonist at D<sub>2</sub> receptors.'),
    antipsychotic('a high potency antipsychotic with fewer autonomic effects but greater extrapyramidal effects', 2, 'Haloperidol is high potency: little autonomic blockade, many extrapyramidal effects.'),
    antipsychotic('low propensity for causing extrapyramidal side effects but associated with severe cardiac arrhythmias (QTc interval prolongation)', 4, 'Thioridazine prolongs the QTc interval; its strong antimuscarinic action keeps extrapyramidal effects low.'),
    antipsychotic('use is associated with high cardiometabolic risk', 3, 'Olanzapine causes marked weight gain and raises glucose and lipids.'),
  ],
};
