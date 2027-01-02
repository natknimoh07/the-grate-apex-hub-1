// "ACADEMIC BOARD Pharm 482.pdf": 18 photographs of pages from printed pharmacology
// examination papers (one page footer reads R426-07), compiled by the students' academic board.
// Typed in the papers' own order of the photographs and in their wording (only plain spelling
// slips are fixed). Items of a matching or classification list are asked one at a time with the
// list's title in the stem. Words in [square brackets] were cut off at the edge of a photograph.
// A question printed on two pages is asked once. Left out because part of it was not
// photographed: the anti-inflammatory classification list, glucocorticoid withdrawal, a
// 5-HT2 platelet question, and two questions whose start or options are cut off.
// Questions already in the bank from other papers (the eicosanoid list and a few single
// questions) are not repeated.
// Letters written beside the questions are not a key: every answer was worked out.
import { ALL, BOTH_EXPLAINS, BOTH_FALSE, BOTH_NOT, CODE, FALSE_TRUE, I_II, II_III, III_ONLY, note, reason, three, TRUE_FALSE } from './pharm-kit.mjs';

const ar = (first, second, a, why, tp) => reason(first, second, a, why, tp);
const mc = (stem, i, ii, iii, a, why, tp, codes) => three(stem, i, ii, iii, a, why, tp, codes);
const one = (q, o, a, why, tp) => [q, o, a, why, tp];
// A question whose right answer the paper's five codes do not offer gets it as a sixth option.
const with2 = [...CODE, '(ii) only is correct'];

const NSAIDS = ['Ibuprofen', 'Indomethacin', 'Piroxicam', 'Diclofenac', 'Acetaminophen'];
const nsaid = (what, a, why, as) => [`NSAIDs: which drug ${what}?`, NSAIDS, a, why, 'inflammation', ...(as ? [as] : [])];

const ENDOCRINE = ['Tamoxifen', 'Norethindrone', 'Misoprostol', 'Levodopa', 'Medroxyprogesterone'];
const endocrine = (what, a, why) => one(`Endocrine drugs: select the most appropriate ${what}`, ENDOCRINE, a, why, 'endocrine');

const SEROTONIN = ['Methysergide', 'Sumatriptan', 'Ondansetron', 'Clozapine', 'Cyproheptadine'];
const serotonin = (what, a, why) => one(`Serotonin receptor agonists and antagonists: select the ${what}`, SEROTONIN, a, why, 'autacoids');

export const PHARM2_482 = {
  course: 'hb3pharm2',
  label: 'PHARM 482 examination pages (brain, inflammation, gut and infection drugs)',
  source: 'ACADEMIC BOARD Pharm 482.pdf',
  questions: [
    nsaid('is a propionic (arylalkanoic) acid derivative', 0, 'Ibuprofen is a propionic acid derivative.'),
    nsaid('is an acetic acid derivative', 1, note('two of the drugs listed fit: indomethacin (an indole acetic acid) and diclofenac (a phenylacetic acid).'), [1, 3]),
    nsaid('requires a single daily dose', 2, 'Piroxicam has a very long half-life, so it is taken once a day.'),
    endocrine('to terminate an early pregnancy', 2, 'Misoprostol, a prostaglandin E<sub>1</sub> analogue, contracts the uterus and is used with mifepristone.'),
    endocrine('for treatment and prevention of osteoporosis', 0, note('the usual drug of this kind for osteoporosis is raloxifene, which is not listed. Tamoxifen also acts as an oestrogen on bone, so it is the best of these.')),
    endocrine('synthetic progestin in oral contraceptive preparations', 1, 'Norethindrone is a progestin used in oral contraceptives. Medroxyprogesterone is better known as the injection.'),
    endocrine('oestrogen-receptor agonist in endometrial tissues', 0, 'Tamoxifen blocks oestrogen in the breast but stimulates the endometrium, raising the risk of endometrial cancer.'),
    endocrine('given to postmenopausal women receiving oestrogens [to oppose endometrial] proliferation', 4, 'A progestin such as medroxyprogesterone protects the endometrium from unopposed oestrogen.'),

    one('Neurological adverse effect associated with antipsychotic drug use [that] occurs late [in treatment]:',
      ['Parkinson’s syndrome', 'Akathisia', 'Acute dystonic reactions', 'Tardive dyskinesia'], 3, 'Tardive dyskinesia appears after months or years. The others appear in the first days or weeks.', 'cns'),
    one('Reasonable pharmacological step(s) to treat tardive dyskinesia:',
      ['Increase antipsychotic drug dose', 'Add a tricyclic antidepressant to the drug regimen', 'Add benztropine', 'Start high-dose diazepam'], 3,
      note('the first steps are really to lower or change the antipsychotic, which is not listed. Of these options diazepam is the only reasonable one; benztropine makes tardive dyskinesia worse.'), 'cns'),
    one('At the molecular level, [the] best defined lithium effect?',
      ['Effect on transmitters', 'Effect on inositol phosphates', 'Effect on neurotransmitter receptors', 'Upregulation of receptors'], 1,
      'Lithium blocks the recycling of inositol phosphates.', 'cns'),
    one('Which heterocyclic antidepressant has pronounced antipsychotic activity?',
      ['Amoxapine', 'Maprotiline', 'Nefazodone', 'Venlafaxine'], 0, 'Amoxapine also blocks dopamine D<sub>2</sub> receptors (its parent is loxapine).', 'cns'),
    one('The proposed mechanism for the TCAs is inhibition of',
      ['the enzymes that synthesize noradrenaline and serotonin', 'reuptake of noradrenaline and serotonin', 'reuptake of noradrenaline and dopamine', 'the enzymes involved in the catabolism of noradrenaline and serotonin'], 1,
      'Tricyclics block the reuptake of noradrenaline and serotonin.', 'cns'),
    one('Which of the following is true of MAOIs?',
      ['Produce a few undesirable effects', 'Overdose rarely produces serious side effects', 'Act selectively by blocking reuptake of noradrenaline and serotonin', 'Can produce potentially fatal interactions with foods containing tyramine'], 3,
      'Tyramine escapes breakdown and releases noradrenaline, causing a hypertensive crisis.', 'cns'),

    serotonin('mixed serotonin receptor antagonist used as an antip[sychotic with few] extrapyramidal side effects', 3, 'Clozapine blocks 5-HT<sub>2A</sub> and other receptors and causes few extrapyramidal effects.'),
    serotonin('5-HT<sub>3</sub> antagonist used in chemotherapy-induced emesis', 2, 'Ondansetron blocks 5-HT<sub>3</sub> receptors.'),
    serotonin('5-HT<sub>1</sub> agonist used in the treatment of acute migraine and cl[uster headache]', 1, 'Sumatriptan is a 5-HT<sub>1B/1D</sub> agonist.'),
    serotonin('5-HT<sub>2</sub> antagonist for the treatment of diarrhoea and mal[absorption in] carcinoid', 0, 'Methysergide is the classical answer here. Cyproheptadine is also used for carcinoid diarrhoea.'),
    serotonin('5-HT<sub>2</sub> antagonist contraindicated in angina pectoris', 0, 'Methysergide can narrow blood vessels, so it is avoided in angina.'),
    serotonin('serotonin receptor antagonist with significant antimuscar[inic effects]', 4, 'Cyproheptadine blocks H<sub>1</sub>, 5-HT<sub>2</sub> and muscarinic receptors.'),


    one('Responses produced by moderate doses of THC from marijuana include',
      ['improved short-term memory', 'increased interpersonal interaction', 'enhanced ability to perceive emotions of others', 'increased sensitivity to visual stimuli'], 3,
      'THC heightens sensory experience and impairs short-term memory.', 'cns'),
    one('Glucocorticoids are produced in the',
      ['zona glomerulosa and regulate the concentration of extracellular electrolytes', 'zona fasciculata, influence protein and fat metabolism, and promote vasoconstriction', 'zona glomerulosa and supplement sex hormones from the ovaries', 'zona fasciculata, regulate concentration of extracellular electrolytes, and influence carbohydrate metabolism'], 1,
      'Cortisol is made in the zona fasciculata, acts on protein, fat and carbohydrate metabolism and supports the response of vessels to vasoconstrictors. Electrolytes are the job of aldosterone.', 'steroids'),

    one('Blockade of this receptor system [is] most likely associated with [the] akathisia side effect of antipsychotic treatment',
      ['Muscarinic cholinergic', 'Alpha adrenergic', 'Dopamine', 'Serotonin'], 2, 'Akathisia is an extrapyramidal effect of dopamine receptor blockade.', 'cns'),

    one('An analgesic indicated for sharp, intermittent musculoskeletal pain',
      ['Pentazocine', 'Morphine', 'Diamorphine', 'Naprosyn'], 3, 'Naproxen (Naprosyn) is an NSAID suited to musculoskeletal pain.', 'inflammation'),
    one('A COX-2 selective inhibitor', ['Indomethacin', 'Ketoprofen', 'Diclofenac', 'Rofecoxib'], 3, 'Rofecoxib is a COX-2 selective drug (since withdrawn because of heart risk).', 'inflammation'),

    one('The endorphins and enkephalins function in the brain as',
      ['aiding in transmission of motor impulses to muscles', 'inactivators of the biogenic amines', 'natural pain killers', 'inducers of sleep'], 2, 'They are the body’s own opioids.', 'cns'),
    one('In the brain, noradrenaline is responsible for',
      ['inhibition of nerve impulses', 'maintaining arousal', 'inactivating acetylcholine', 'gross automatic movements of the skeletal muscles'], 1, 'Noradrenergic pathways from the locus coeruleus keep us alert.', 'cns'),
    one('Patient treated with fluphenazine presents the following day with a unilateral stiff sore neck and back. What was the neurological reaction; which drug treatments might be appropriate?',
      ['Tardive dyskinesia: reduce fluphenazine dosage', 'Acute dystonia: diphenhydramine', 'Acute dystonia: L-DOPA', 'Acute dystonia: benztropine'], 3,
      note('diphenhydramine, which has antimuscarinic action, is also used for acute dystonia. Benztropine is the usual first choice.'), 'cns'),
    one('__________ is associated with a LOW clinical potency but HIGH degree of sedation',
      ['Thiothixene', 'Haloperidol', 'Chlorpromazine', 'Olanzapine'], 2, 'Chlorpromazine is low potency and very sedating.', 'cns'),

    one('Effects mediated by the H-1 histamine receptor include',
      ['inhibition of gastric acid secretion', 'maintenance of a wakeful state', 'bronchodilation', 'vasoconstriction of arterioles'], 1,
      'Brain H<sub>1</sub> receptors keep us awake, which is why older antihistamines cause sleepiness.', 'autacoids'),
    one('All three types of histamine receptors',
      ['are found on the surface of mast cells and basophils', 'are G protein-coupled', 'modulate adenylyl cyclase activity', 'are involved in the release of multiple neurotransmitters'], 1,
      'H<sub>1</sub>, H<sub>2</sub> and H<sub>3</sub> receptors are all G protein-coupled.', 'autacoids'),
    one('Ms. Jones takes fexofenadine 60 mg twice a day for seasonal allergies. [She sees a] physician with a sinus infection and receives a prescription for erythro[mycin, which is] known to inhibit CYP3A4. As a result of this drug interaction, you wo[uld expect Ms.] Jones to',
      ['exhibit no changes in fexofenadine elimination', 'exhibit decreased metabolism of erythromycin, with potent[ial toxicity]', 'be at risk for development of torsades de pointes, due to decre[ased metabolism] of fexofenadine', 'exhibit moderate anticholinergic effects commonly seen with fexofenadine'], 0,
      note('fexofenadine is hardly metabolised, so CYP3A4 inhibition does not raise its level enough to matter (erythromycin can raise it a little by acting on drug transporters). It is terfenadine that caused torsades this way.'), 'autacoids'),
    one('Dr Woode has severe motion sickness during air travel. He will be fly[ing next] week, and you, his doctor, would like to prescribe an antihistamine to [prevent motion] sickness. Which of the following would be most effective?',
      ['Scopolamine', 'Dimenhydrinate', 'Chlorpheniramine', 'Fexofenadine'], 1, 'Dimenhydrinate is an antihistamine that works against motion sickness. Scopolamine is not an antihistamine.', 'autacoids'),
    one('Regarding 5-Hydroxytryptamine, the following are false EXCEPT',
      ['it is synthesized from L-histidine in the enterochromaffin [cells]', 'it is metabolised to 5-hydroxyindole acetic acid (5HIAA)', 'it causes an initial fall and a secondary rise in the BP', '5-HT<sub>3</sub> agonists do have antiemetic effects'], 1,
      note('serotonin is made from tryptophan and broken down to 5HIAA, so (b) is certainly true. Its effect on blood pressure has three phases (fall, rise, longer fall), so option (c) is incomplete.'), 'autacoids'),
    one('Histamine is a powerful chemical that acts on many different body tissues through three receptor types. Which of these receptors is (are) self-regulatory (inhibitory) to the release of histamine?',
      ['H<sub>1</sub>', 'H<sub>2</sub>', 'H<sub>3</sub>', 'H<sub>1</sub> and H<sub>2</sub>'], 2,
      note('the letter marked on the paper is H<sub>2</sub>. The receptor known for feedback inhibition of histamine release is H<sub>3</sub>.'), 'autacoids'),

    mc('The systematic study of the effects of drugs on behaviour, cognitive function and emotion is called', 'pharmacokinetics', 'psychology', 'psychopharmacology', III_ONLY, 'This is psychopharmacology.', 'cns'),
    mc('Physiological mechanism(s) that regulate neurotransmitter levels in the synap[se]', 'An enzyme breaks down the neurotransmitter into an inactive [metabolite]', 'Transporter re-uptake of the neurotransmitter', 'Inhibition of the precursor', I_II, 'Levels in the synapse are cut by enzymes and by reuptake.', 'cns'),
    mc('The monoaminergic theory suggests that depression results from deficient', 'monoaminergic transmission in the CNS', 'norepinephrine and/or 5-HT transmission in the CNS', 'norepinephrine and/or serotonin transmission in the CNS', ALL, 'All three say the same thing: too little monoamine transmission.', 'cns'),
    mc('The monoamine oxidase inhibitors (MAOI) phenelzine and tranylcypromine', 'inhibit MAO-A only', 'inhibit MAO-B only', 'inhibit MAO-A and MAO-B', III_ONLY, 'Both are non-selective.', 'cns'),
    mc('Nonselective irreversible inhibitors (MAOI) interact with the followi[ng foods and] drinks', 'beer, wine', 'yoghurt', 'chocolate, coca-cola, strong coffee', ALL, 'Tyramine-rich foods and drinks, and caffeine-containing ones, are on the warning list.', 'cns'),
    mc('Limitations of central muscle relaxants', 'Do not affect postural control.', 'Drowsiness and confusion turn out to be their most comm[on side effects]', 'Baclofen is recommended for epileptics', 5,
      note('the letter marked on the paper is (ii) and (iii). Baclofen can lower the seizure threshold and is used with caution in epilepsy, and (i) is not a limitation, so only (ii) is taken as correct.'), 'cns', with2),
    mc('Effect(s) shared by amphetamines and cocaine?', 'Feelings of dysphoria', 'Psychosis in long-term users', 'Hallucinations', II_III,
      note('the letter marked on the paper is “all three”. Both drugs cause euphoria, not dysphoria, while being taken.'), 'cns'),

    ar('Acyclovir monophosphate binds viral DNA polymerase acting as a DNA chain terminator', 'acyclovir monophosphate competes with deoxyguanosine triphosphate', BOTH_FALSE, 'It is the <b>tri</b>phosphate form that competes with dGTP and ends the chain.', 'antimicrobials'),
    ar('Amphotericin B does not readily pass the blood-brain barrier', 'amphotericin B binds to fungal membrane sterols altering permeability to K<sup>+</sup> and Mg<sup>2+</sup>', BOTH_NOT, 'Both are true, but it crosses poorly because of its size and poor solubility, not because of how it kills fungi.', 'antimicrobials'),
    ar('Allergic bronchoconstriction is appreciably relieved by H<sub>2</sub>-blockers', 'allergic bronchospasm is primarily caused by leukotrienes and platelet activating factor (PAF).', FALSE_TRUE, 'H<sub>2</sub> blockers do not relieve it.', 'autacoids'),
    ar('Sumatriptan is indicated for the management of acute migraine', 'sumatriptan is a classical 5-HT<sub>1</sub> antagonist', TRUE_FALSE, 'Sumatriptan is a 5-HT<sub>1</sub> <b>agonist</b>.', 'autacoids'),
    ar('Cyproheptadine is contraindicated in urticaria', 'cyproheptadine is a classical 5-HT<sub>2</sub> antagonist of the surmountable competitive type.', FALSE_TRUE, 'Cyproheptadine is <b>used</b> for urticaria, as it also blocks H<sub>1</sub> receptors.', 'autacoids'),
    ar('5-HT increases the blood glucose levels through an indirect release of adrenaline', '5-HT enhances hepatic phosphorylase activity.', BOTH_EXPLAINS,
      note('this is the examiner’s accepted reading: the adrenaline released switches on liver phosphorylase, which raises blood glucose.'), 'autacoids'),

    ar('The half-life of carbamazepine may increase with time in patients on the drug', 'carbamazepine may cause Stevens-Johnson syndrome', FALSE_TRUE, 'Carbamazepine speeds up its own metabolism, so its half-life gets <b>shorter</b>. It can cause Stevens-Johnson syndrome.', 'cns'),
    ar('Phenytoin is useful in status epilepticus', 'phenytoin is a powerful muscle relaxant', TRUE_FALSE, 'Phenytoin works by blocking sodium channels, not by relaxing muscle.', 'cns'),
    ar('Tolerance to the hypnotic effects of triazolam develops rapidly', 'triazolam has active metabolites with long half lives.', TRUE_FALSE, 'Triazolam is very short-acting.', 'cns'),
    ar('Barbiturates are not used in the treatment of congenital non-haemolytic jaun[dice]', 'barbiturates increase the rate of conjugation of bilirubin with glucuronic acid.', FALSE_TRUE, 'Phenobarbital <b>is</b> used, because it induces the conjugating enzyme.', 'cns'),
    ar('Anti-epileptic drug therapy should be withdrawn if a woman intends to be pr[egnant]', 'anti-epileptic drugs are teratogenic.', FALSE_TRUE, 'Treatment is reviewed and continued, not stopped, because seizures harm mother and baby.', 'cns'),
    ar('Dopamine is effective in the treatment of Parkinson’s disease after oral admin[istration]', 'in Parkinson’s disease there is lack of dopamine in the corpus stria[tum].', FALSE_TRUE, 'Dopamine does not cross the blood-brain barrier; its precursor levodopa is given.', 'cns'),
    ar('Chlorpromazine may promote a Parkinsonian syndrome', 'chlor[promazine has antimuscar]inic properties', BOTH_NOT, 'The parkinsonism comes from dopamine D<sub>2</sub> blockade. Antimuscarinic action works against it.', 'cns'),

    one('Administration of diazepam to an HIV infected patient on a regimen consisting of zidovudine, lamivudine, and efavirenz can potentiate the effect of diazepam because',
      ['efavirenz inhibits the hepatic metabolism of diazepam', 'efavirenz competes with diazepam for renal elimination', 'lamivudine potentiates the depressant activity of diazepam', 'zidovudine induces the metabolism of diazepam'], 0,
      'Efavirenz can inhibit the liver enzymes that clear benzodiazepines.', 'antimicrobials'),
    one('All of the following statements concerning griseofulvin are correct EXCEPT',
      ['It is only effective against dermatophytic infections', 'It exacerbates acute intermittent porphyria', 'It induces the hepatic cytochrome P-450 system', 'Its use in short term therapy for superficial mycotic infections'], 3,
      'Griseofulvin has to be taken for weeks to months.', 'antimicrobials'),
    one('An AIDS patient with cerebrospinal Cryptococcus neoformans infection is treated with',
      ['intravenous flucytosine', 'oral ketoconazole', 'intrathecal amphotericin B', 'oral fluconazole'], 3,
      note('current practice starts with intravenous amphotericin B plus flucytosine, then oral fluconazole. Fluconazole reaches the cerebrospinal fluid well and is the best of these options.'), 'antimicrobials'),
    one('A patient being maintained on the immunosuppressant, cyclosporine, develops candida infection and is treated with ketoconazole. Why is this poor therapy?',
      ['Ketoconazole is not effective against Candida', 'Ketoconazole reacts with cyclosporine to inactivate it', 'Ketoconazole has a potential for cardiotoxicity', 'Ketoconazole inhibits cytochrome P-450 enzymes'], 3,
      'Blocking CYP3A4 raises cyclosporine levels and harms the kidneys.', 'antimicrobials'),
    one('While taking a NSAID for arthritis, a 65-year-old man developed a gastric ulcer. He was prescribed ranitidine for 8 weeks. This drug binds a receptor located where?',
      ['Nucleolus', 'Cytoplasm', 'Cell membrane', 'Cell wall'], 2, 'The H<sub>2</sub> receptor is a G protein-coupled receptor in the cell membrane.', 'gi'),
    one('The antigen-mediated release of histamine can',
      ['be inhibited by the binding of histamine to H3-receptors on mast cells', 'be stimulated by β<sub>2</sub>-adrenoceptor agonists', 'be initiated by organic bases such as morphine without prior sensitization', 'produce pain and itching through an effect on sensory nerve endings'], 3,
      'Released histamine causes pain and itch at sensory nerve endings. Release by morphine is not antigen-mediated, and β<sub>2</sub> agonists reduce release.', 'autacoids'),

    mc('General anaesthetic agent(s) associated with slow recovery from anaesthesia', 'Diethyl ether', 'Thiopentone', 'Di-isopropyl phenol', I_II, 'Ether and thiopentone give slow recovery; di-isopropyl phenol (propofol) gives a quick, clear one.', 'cns'),
    mc('Stage(s) of anaesthesia that must be avoided or suppressed during surgery', 'State of excitement', 'State of medullar paralysis', 'State of analgesia', I_II, 'Excitement is hurried through and medullary paralysis is fatal.', 'cns'),
    mc('Adverse effects of praziquantel', 'Abdominal pain', 'Joint and muscle pains', 'Dizziness', ALL, 'All are recognised effects.', 'antimicrobials'),
    mc('Infestation with <i>S. haematobium</i> may give rise to', 'haematuria', 'chronic cystitis', 'splenomegaly', I_II, 'It affects the bladder. An enlarged spleen is typical of the intestinal species.', 'antimicrobials'),
    mc('Combination therapy is adopted in cancer chemotherapy', 'to increase cytotoxicity', 'to decrease general toxicity', 'to decrease the possibility of resistance', ALL, 'These are the three aims of combining drugs.', 'antimicrobials'),
    mc('Pentamidine is active against trypanosomes because', 'it enters the central nervous system', 'it may inhibit kinetoplast DNA replication and function.', 'may act by inhibiting dihydrofolate reductase', II_III, 'Pentamidine enters the brain poorly, so it is for early disease.', 'antimicrobials'),
    mc('Drug interactions associated with the use of metronidazole', 'interferes with the metabolism of warfarin and may po[tentiate] anticoagulant activity.', 'phenobarbital lowers plasma levels by increasing its m[etabolism]', 'cimetidine raises levels by impairing metronidazole m[etabolism]', ALL, 'All three are recognised interactions.', 'antimicrobials'),

  ],
};
