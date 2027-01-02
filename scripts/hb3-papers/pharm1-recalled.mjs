// Recalled and typed first-semester pharmacology papers, in their own wording (only plain
// spelling slips are fixed). Recollections repeat one another and the papers already in the
// bank, so a question is kept once: the items left out here are the ones already banked, or
// too broken to be asked (no stem, or fewer than two options recalled). No key was trusted:
// every answer was worked out, and a doubtful or faulty question says so.
import { ALL, BOTH_EXPLAINS, BOTH_FALSE, BOTH_NOT, CODE, FALSE_TRUE, I_II, I_ONLY, III_ONLY, note, reason, three, TRUE_FALSE } from './pharm-kit.mjs';

const kin = 'pharmacokinetics';
const rec = 'receptors';
const ans = 'autonomic';

// Codes of the compilations, which also ask "(i) and (iii)".
const CODES = [...CODE.slice(0, 2), '(i) and (iii) only are correct', ...CODE.slice(2)];
const statements = (stem, i, ii, iii, a, why, tp) => three(stem, i, ii, iii, a, why, tp, CODES);

const BONDS = 'Covalent bonds are by far the strongest, and are usually not reversed in the body.';

export const PHARM1_RECALL_MIDSEM = {
  course: 'hb3pharm1',
  label: 'First semester compilation',
  source: 'COLOGY MIDSEM COMPILATION first sem Alex .pdf',
  questions: [
    reason('Increased peristaltic activity reduces drug absorption', 'increased peristaltic activity prolongs gastric emptying', TRUE_FALSE, 'Fast gut movement leaves less time for a drug to be absorbed. It shortens, not prolongs, the time the drug stays.', kin),
    reason('Plasma protein binding is predictable', 'plasma protein binding is not affected by disease', BOTH_FALSE, 'Binding changes in liver and kidney disease and in low albumin states, so it cannot be taken for granted.', kin),
    reason('Drugs with a high volume of distribution have a higher concentration in the extra cellular compartment than vascular compartment', 'drugs in vascular compartment have a low volume of distribution which is equal to the component of blood they are distributed in', BOTH_NOT, note('"extra cellular" should read "outside the blood vessels": a drug with a large volume of distribution is mostly in the tissues. A drug held in the blood has a volume about that of plasma or blood.'), kin),
    reason('There is a blood-brain barrier that separates the systemic circulation from the CNS', 'the blood-brain barrier is underdeveloped in neonates which allows drugs to cross and have harmful effects on the brain.', BOTH_NOT, 'Both are true, but the weak barrier of the newborn does not explain why the barrier exists.', kin),
    reason('According to the two-state model of receptors, partial agonists may have receptor reserve', 'according to the two-state model, efficacy reflects the relative affinity of the agonist for the resting and activated states of the receptor', FALSE_TRUE, 'A partial agonist cannot give the full response even with every receptor occupied, so it keeps no spare receptors.', rec),
    reason('A non-competitive antagonist commonly reduces the slope and maximum of an agonist log concentration response curve', 'a non-competitive antagonist forms a long lasting or even irreversible combination with the agonist binding site.', BOTH_EXPLAINS, note('some books keep "non-competitive" for drugs that act at another site and call this "irreversible competitive" antagonism. If your lecturer does, the second statement is false.'), rec),
    reason('Absorption of most drugs occurs at the intestines', 'absorption of most drugs is favoured by large surface area', BOTH_EXPLAINS, 'Villi and microvilli give the small intestine a very large surface, so most absorption happens there.', kin),
    reason('Hyoscine butylbromide is ineffective in treating motion sickness', 'hyoscine butylbromide has a moiety that prevents it from crossing the BBB', BOTH_EXPLAINS, 'The butyl group makes it a charged quaternary compound that cannot reach the vomiting pathways in the brain.', ans),
    statements('Which of the following has a narrow therapeutic index', 'lithium', 'digoxin', 'phenytoin', ALL, 'All three have only a small gap between the helpful and the toxic blood level, so they are monitored.', kin),
    statements('Fraction occupancy of a receptor is a function of:', 'Drug concentration', 'maximum effect', 'Potency of drug', I_ONLY + 1, note('occupancy depends on the drug concentration and its affinity (the dissociation constant), so only (i) is strictly right. If "potency" is meant as affinity, the answer would be (i) and (iii).'), rec),
    statements('What does Gs do', 'stimulates adenylyl cyclase', 'activates phospholipase C', 'increase in cAMP formation', 2, 'Gs switches on adenylyl cyclase, which makes cAMP. Phospholipase C is switched on by Gq.', rec),
    ['Pharmacodynamics considers...', ['the way the body affects a drug', 'the drug\'s effect on the body and mode of action', 'the absorption, distribution, metabolism and excretion of the drug', 'the disintegration and dissociation of the drug'], 1, 'Pharmacodynamics is what the drug does to the body and how.', rec],
    ['Which of the following drug-receptor bonds is the strongest', ['Electrovalent', 'Van der Waal', 'Covalent'], 2, BONDS, rec],
    ['A patient presents with a drug overdose which is a weak base. You want to improve urinary excretion of the drug. Which of the following statements is TRUE?', ['Weak acid are best excreted in acidic urine; weak bases are best excreted in alkaline urine.', 'Weak bases are best excreted in acidic urine; weak acids are best excreted in alkaline urine.', 'Weak acids and bases are best excreted in acidic urine', 'Weak acids and bases are best excreted in alkaline urine'], 1, 'In acidic urine a weak base is ionised and cannot diffuse back, so it is lost in the urine.', kin],
    ['Which of the following is unlikely to be a side effect of Bethanechol', ['Increased gastric tone', 'Increased skin temperature', 'Sinus bradycardia', 'Salivating'], 2, note('bethanechol acts mainly on the gut and bladder and has little effect on the heart. A very large dose of any muscarinic drug could still slow it. Flushing from vasodilation warms the skin.'), ans],
    ['Which of the following is/are not true about muscarinic receptors', ['M1, M3, M5 are excitatory and activate the IP3 pathway', 'M2 and M4 are inhibitory and cause efflux of K+ ion upon activation of Adenyl cyclase', 'Muscarinic agonists show no specificity for any of the muscarinic receptor subtypes', 'They can be found virtually on all organs and tissues'], 1, 'M2 and M4 act through Gi, which inhibits (not activates) adenylyl cyclase; K<sup>+</sup> channels are opened.', ans],
    ['A 2 yr old girl was rushed to the hospital after taking several tablets containing iron. She was given deferoxamine which complexes iron to reduce its effect. What type of antagonism is demonstrated?', ['Competitive', 'Non competitive.', 'Functional antagonism', 'chemical antagonism'], 3, 'The two substances bind each other directly; no receptor is involved.', rec],
    ['Acetylcholine effect on the cardiovascular system include all the following EXCEPT', ['Sinus Bradycardia', 'increase skin temperature', 'Salivation', 'decrease BP due to vasodilation'], 2, 'Salivation is a glandular effect. Vasodilation warms the skin and lowers blood pressure.', ans],
    ['Which of the following will create an Irreversible bond between the agonist and receptor?', ['Ionic bond', 'Electrovalent', 'Van der Waal', 'Covalent'], 3, BONDS, rec],
    ['Acetylcholine opposes the cardiostimulatory effects of adrenaline', ['True', 'False'], 0, 'Acetylcholine slows the heart through M2 receptors, which opposes the beta-1 action of adrenaline (physiological antagonism).', ans],
  ],
};

const protein = (name) => [`Matching: the second messenger that activates each protein.\n${name}`, ['cAMP', 'cGMP', 'Calcium', 'Diacylglycerol']];
const law = (name) => [`Matching:\n${name}`, ['Molecular weight and diffusion rate', 'Permeability, thickness and surface area', 'Drug likeness of a chemical compound', 'Ion trapping']];
const ROUTES = ['Intramuscular', 'Oral', 'Sublingual', 'Transdermal', 'Subcutaneous'];
const route = (line, a, why, as) => [`Matching: routes of drug administration.\n${line}`, ROUTES, a, why, kin, ...(as ? [as] : [])];

export const PHARM1_RECALL_MIDSEM_2 = {
  course: 'hb3pharm1',
  label: 'Second mid-semester recall',
  source: 'Cology Midsem 2.docx',
  questions: [
    reason('Binding assays are not widely used in drug receptors', 'binding assays have a disadvantage that no functional response is measured', FALSE_TRUE, 'Binding assays are widely used. Their limit is that they do not show what the drug does.', rec),
    ['cAMP is more likely a', ['A membrane receptor', 'An enzyme', 'A second messenger', 'A G coupled protein'], 2, 'cAMP carries the signal from the receptor to proteins inside the cell.', rec],
    reason('Dissociation constant Kd can be expressed as the reciprocal of Ka', 'Dissociation constant reflects the affinity of the ligand to bind to the receptor', BOTH_NOT, 'Kd = 1/Ka because one constant describes coming apart and the other binding; both reflect affinity.', rec),
    reason('First pass effect increases bioavailability of a drug', 'first pass metabolism increases the breakdown of a drug leading to a faster absorption', BOTH_FALSE, 'First-pass metabolism destroys part of the dose before it reaches the circulation, so bioavailability falls; it does not speed absorption.', kin),
    reason('Protein binding decreases volume of distribution', 'protein binding decreases distribution into tissues', BOTH_EXPLAINS, 'A drug held on plasma proteins cannot leave the blood, so its volume of distribution is small.', kin),
    ['The smallest fluid compartment based on the percentage of body weight available for drug distribution is', ['Plasma', 'Intracellular fluid', 'Transcellular fluid', 'Interstitial fluid'], 2, 'Transcellular fluid is only about 1–2% of body weight.', kin],
    ['Which is true agonist and antagonist', ['Agonist has affinity but no efficacy', 'Antagonist has efficacy but no affinity', 'Agonist has affinity and efficacy'], 2, 'An agonist binds and activates; an antagonist binds without activating.', rec],
    ['Receptors for ..... are DNA-binding ligands', ['Steroids', 'Vitamin D', 'Retinoids'], 0, 'Steroid hormones, vitamin D and retinoids all act through nuclear receptors that bind DNA.', rec, ['Steroids', 'Vitamin D', 'Retinoids']],
    reason('Vd gives a precise concentration of drug in a living tissue', 'Vd is the volume of fluid into which the drug distributes based on the amount in the body and concentration in blood plasma', FALSE_TRUE, 'Vd is a calculated, apparent volume; it does not tell the concentration in any one tissue.', kin),
    statements('Which of the following is/are true', 'Receptor is a macromolecule which binds drug', 'Affinity is a drug’s ability to bind a receptor', 'Efficacy is the measure of drug, once bound, produces a response.', ALL, 'All three are the standard definitions.', rec),
    reason('Tachyphylaxis refers to the rapid decrease in the response to a drug due to repeated dose', 'tachyphylaxis is synonymous to desensitisation', BOTH_EXPLAINS, note('the two words are used for the same thing, so some examiners mark this "both true, not the explanation".'), rec),
    reason('Ion channels are exclusively voltage gated', 'ion channels are first messengers in the signal transduction pathway', BOTH_FALSE, 'Many channels are opened by ligands. The first messenger is the hormone or transmitter, not the channel.', rec),
    statements('Concerning drug-receptor interactions, Kd refers to the', 'Maximal physiological effect', 'Maximal binding', 'Drug concentration required to occupy 50% of receptors', III_ONLY + 1, 'Kd is the concentration that fills half the receptors.', rec),
    statements('Receptors perform these functions', 'Ligand recognition', 'Signal transduction', 'Disposal of agonists and antagonists', 1, 'A receptor recognises its ligand and passes on the signal; it does not dispose of drugs.', rec),
    ['A drug was tested invitro. The relationship between the concentration of the drug and the association and dissociation of the drug was evaluated. What property of the drug was likely evaluated?', ['The pharmacological response', 'The total clearance', 'The mass action', 'The rate of diffusion'], 2, 'Binding that rises with concentration and depends on association and dissociation follows the law of mass action.', rec],
    [...protein('Protein Kinase A'), 0, 'Protein kinase A is switched on by cAMP.', rec],
    [...protein('Protein Kinase G'), 1, 'Protein kinase G is switched on by cGMP.', rec],
    [...protein('Protein Kinase C'), 3, 'Protein kinase C is switched on by diacylglycerol (with calcium).', rec],
    [...protein('Calmodulin'), 2, 'Calmodulin is switched on when it binds calcium.', rec],
    [...law('Fick\'s Law'), 1, 'Fick’s law: diffusion rises with area and permeability and falls with thickness.', kin],
    [...law('Graham\'s Law'), 0, 'Graham’s law: bigger molecules diffuse more slowly.', kin],
    [...law('Lipinski rule of five'), 2, 'The rule of five predicts whether a compound is likely to work as an oral drug.', kin],
    [...law('Henderson Hasselbach equation'), 3, 'It gives the ionised and un-ionised fractions at a given pH, which explains ion trapping.', kin],
    route('Susceptible to digestive enzymes', 1, 'Swallowed drugs meet the enzymes and acid of the gut.'),
    route('Irritating drugs cause severe pain and local necrosis', 4, 'Subcutaneous tissue does not tolerate irritant drugs.'),
    route('Bypasses First pass effect', 0, note('more than one route fits: any route that does not go through the gut and portal vein avoids most first-pass metabolism.'), ['Intramuscular', 'Sublingual', 'Transdermal', 'Subcutaneous']),
    route('Pain at the site of injection', 0, note('subcutaneous injection can also hurt; intramuscular is the usual answer here.')),
    route('Susceptible to reverse transporters and P-glycoprotein', 1, 'P-glycoprotein in the gut wall pumps some swallowed drugs back into the lumen.'),
    statements('The capacity of a receptor to respond to smaller concentration of a drug is', 'sensitivity', 'selectivity', 'specificity', I_ONLY + 1, 'Sensitivity is responding to a small amount.', rec),
    reason('Bioequivalence studies have become very important as expensive drugs become available in less costly generic forms', 'bio equivalence studies compare the rate and extent of the bioavailability of the active ingredients of two products.', BOTH_EXPLAINS, 'A cheaper copy can only replace the original if it is absorbed at a similar rate and to a similar extent.', kin),
    statements('Drug-receptor complex may', 'Be transported to the nucleus', 'activate a secondary messenger molecule', 'Activate adenylyl cyclase', ALL, 'Different receptor families do each of these.', rec),
    ['Which of the following receptor types has seven domains with 3 intracellular and 3 extracellular', ['ligand gated', 'GPCR', 'receptor kinase', 'Nuclear receptor'], 1, 'G-protein coupled receptors cross the membrane seven times, with three loops on each side.', rec],
    statements('Rate and degree of drug absorption is affected by....', 'Biotransformation', 'Excretion', 'passage of drug through membranes', III_ONLY + 1, note('metabolism in the gut wall and liver can also lower how much reaches the circulation; absorption itself depends on crossing membranes.'), kin),
    reason('Drug ionization is affected by the pH in different compartments in the body', 'Drug ionization is affected by pKa and pH of its environment', BOTH_EXPLAINS, 'The Henderson–Hasselbalch relation links ionisation to the drug’s pKa and the pH around it.', kin),
    ['Which of the following is stimulated upon Gs activation?', ['Activation of phospholipase C', 'Stimulation of adenylyl cyclase', 'Formation of cAMP'], 1, note('Gs stimulates adenylyl cyclase, and cAMP is then formed as a result. The enzyme is the direct target.'), rec],
    ['Which of the following chemical bonds create an irreversible complex of an antagonist with its receptor', ['Ionic bond', 'Hydrogen bond', 'Van der Waals', 'Covalent bond'], 3, BONDS, rec],
    ['Which of the following enzymes will be activated by the CAMP produced via the pathway depicted above?', ['Protein kinase A', 'Protein kinase B', 'Protein kinase C', 'Protein kinase G'], 0, note('the pathway figure was not recalled, but cAMP activates protein kinase A.'), rec],
  ],
};

export const PHARM1_RECALL_BOARD = {
  course: 'hb3pharm1',
  label: 'Mid-semester recall, academic board',
  source: 'Copy-COLOGY MIDSEM CologicalAlex.pdf',
  questions: [
    reason('The peripheral nervous system has no interrelation with the central nervous system', 'the peripheral nervous system consists of all nerves of the body present outside the brain and spinal cord', FALSE_TRUE, 'The two work together: the peripheral nerves carry signals to and from the brain and cord.', ans),
    statements('Structural features of choline esters', 'cationic head', 'esteratic site', 'anionic site', I_ONLY + 1, 'The ester has a positively charged (cationic) head. The esteratic and anionic sites belong to the enzyme acetylcholinesterase.', ans),
    ['A receptor which in itself is an enzyme', ['Insulin receptors', 'Progesterone receptor', 'Thyroxine receptor', 'Nicotinic Ach receptor'], 0, 'The insulin receptor is a tyrosine kinase.', rec],
    statements('Nicotinic receptors in the periphery can be found', 'Autonomic ganglia', 'Neuroeffector junction', 'Neuromuscular junction', 2, 'Nicotinic receptors sit at ganglia and the neuromuscular junction; neuroeffector junctions of the parasympathetic system use muscarinic receptors.', ans),
    reason('Plasma protein binding is predictable', 'plasma protein binding is affected in the diseased state', FALSE_TRUE, 'Disease changes albumin and binding, so binding is not simply predictable.', kin),
    reason('Succinylcholine is hydrolysed by true cholinesterase', 'Succinylcholine consists of two acetylcholine molecules joined together.', FALSE_TRUE, 'It is broken down by plasma (pseudo) cholinesterase, not by the true acetylcholinesterase of the junction.', ans),
    ['Lipinski rule of 5 describe', ['The drug likeness of a new chemical compound', 'Pharmacological activity', 'conditions for contraindications'], 0, 'It predicts from size and solubility whether a compound is likely to work by mouth.', kin],
    reason('Parasympathetic nerves have opposite effects to those of sympathetic nerves when both supply the same organ', 'parasympathetic action is dominant at rest', BOTH_NOT, 'Both statements are usually true, but which system dominates at rest does not explain why they oppose each other.', ans),
    reason('Choline uptake is a rate-limiting step in acetylcholine synthesis', 'choline uptake is transported from the extracellular fluid into the cytoplasm of the Cholinergic neuron by an energy dependent carrier system that can be inhibited by hemicholinium.', BOTH_NOT, note('this is often marked "not the explanation"; the carrier’s limited capacity is what makes the step slow.'), ans),
    ['According to the SAR of ACh changing the ester group to a carbamate', ['Enhances the action on nicotinic receptors', 'Enhances the action on muscarinic receptors', 'Prolong the action on muscarinic receptors'], 2, 'A carbamate is broken down much more slowly by cholinesterase, so the action lasts longer.', ans],
    ['Which of the following affects volume of distribution', ['Disease state', 'Patient gender', 'Extent of plasma protein binding'], 0, 'Disease, sex (body fat and water) and protein binding all change the volume of distribution.', kin, ['Disease state', 'Patient gender', 'Extent of plasma protein binding']],
    statements('Receptors likely to penetrate membranes are', 'Highly polar', 'protein bound', 'Lipid soluble', III_ONLY + 1, note('"Receptors" should read "Drugs". Only lipid-soluble, unbound drug crosses membranes easily.'), kin),
    reason('Choline acetyltransferase catalyze the final step in the synthesis of acetylcholine', 'choline acetyltransferase is blocked selectively by vesamicol.', TRUE_FALSE, 'Vesamicol blocks the transporter that loads acetylcholine into vesicles, not the enzyme.', ans),
    ['A woman was rushed to the hospital with severe increase in sympathetic nervous activities as a result of taking in fermented foods. All the following drugs are responsible for such effect except', ['Desipramine', 'Iproniazid', 'Phenelzine', 'Tranylcypromine'], 0, 'Fermented foods are rich in tyramine, which is dangerous with MAO inhibitors. Desipramine is a reuptake blocker, not an MAO inhibitor.', ans],
    ['The Vd of a drug that is retained in the tissue compartment will be', ['Low', 'High', 'Unchanged'], 1, 'Drug held in the tissues leaves little in the plasma, so the apparent volume of distribution is high.', kin],
    statements('Substrate for the net :', 'guanethidine', 'tyramine', 'cocaine', I_II, 'Guanethidine and tyramine are carried into the nerve ending by NET, the noradrenaline transporter. Cocaine blocks it and is not carried.', ans),
    ['The effect of amphetamine is increasing sympathetic activities. Which of the combined effects will elicit activity similar to amphetamine ?', ['Cocaine+MAOI', 'Cocaine+TCA', 'Reserpine + MAOI', 'Reserpine+Cocaine'], 2, note('this is debatable. Reserpine with an MAO inhibitor lets noradrenaline build up in the cytoplasm and leak out, which is closest to amphetamine releasing it. Cocaine with an MAO inhibitor also raises noradrenaline at the synapse.'), ans],
  ],
};

const USES = ['Ipratropium bromide', 'Cyclopentolate', 'Tolterodine', 'Gallamine'];
const use = (line, a, why) => [`Match the cholinergic drug to its therapeutic use.\n${line}`, USES, a, why, ans];
const SYNAPSE = ['Aminoglycosides', 'Aminopyridine', 'Beta-bungarotoxin', 'Trimetaphan', 'Pyridostigmine'];
const synapse = (line, a, why) => [`Drugs affecting cholinergic synapses. Match:\n${line}`, SYNAPSE, a, why, ans];

export const PHARM1_RECALL_END = {
  course: 'hb3pharm1',
  label: 'End of semester, cholinergic items',
  source: 'Pharmacology end of sem, semester 1 2023...cholinergic.docx',
  questions: [
    reason('Non-depolarising blockers can induce the tetanic fade observed in anaesthesia', 'non-depolarising blockers can inhibit neuronal nicotinic receptors to prevent acetylcholine release.', BOTH_EXPLAINS, 'Blocking the nicotinic receptors on the nerve ending stops it keeping up acetylcholine release during rapid stimulation, so the twitch fades.', ans),
    reason('Suxamethonium is contraindicated in patients with severe burns', 'suxamethonium causes efflux of potassium ions.', BOTH_EXPLAINS, 'Burnt muscle has extra receptors, so the potassium leak can be large enough to stop the heart.', ans),
    reason('Atropine is effective in treating hyperhidrosis', 'atropine blocks nicotinic receptors at therapeutic doses.', TRUE_FALSE, 'It reduces sweating by blocking muscarinic receptors on sweat glands.', ans),
    reason('Persistent-depolarising blockers cause post-operative muscle pain', 'persistent-depolarising blockers produce initial twitching of skeletal muscles before desensitization.', BOTH_EXPLAINS, 'The early twitching (fasciculation) is what leaves the muscles sore.', ans),
    use('Urinary incontinence', 2, 'Tolterodine relaxes an overactive bladder.'),
    use('Muscle relaxant', 3, 'Gallamine is a non-depolarising neuromuscular blocker.'),
    use('Bronchodilator', 0, 'Inhaled ipratropium relaxes the airways.'),
    use('Mydriatic solution', 1, 'Cyclopentolate eye drops dilate the pupil.'),
    synapse('Prevents calcium influx in cholinergic neurons', 0, 'Aminoglycosides compete with calcium at the nerve ending.'),
    synapse('Stimulates the cleavage of synaptic proteins', 2, note('cutting synaptic proteins is how botulinum toxin works. β-bungarotoxin is an enzyme that damages the nerve ending; it is the option meant.')),
    synapse('Cause blockade of voltage-gated potassium channels', 1, 'Aminopyridines block potassium channels and so increase acetylcholine release.'),
    synapse('Prevents progressive muscle weakness as in myasthenia gravis', 4, 'Pyridostigmine stops acetylcholine being broken down.'),
  ],
};

const q = (stem, options, a, why, as) => [stem, options, a, why, ans, ...(as ? [as] : [])];

export const PHARM1_CHOLINERGIC_TRIAL = {
  course: 'hb3pharm1',
  label: 'Cholinergic trial questions',
  source: 'Cholinergic Pharmacology SOLVED.pptx',
  trial: true,
  questions: [
    q('Which of the following diseases can augment the neuromuscular blockade produced by nondepolarizing muscle relaxants?', ['Myasthenia gravis', 'Burns', 'Asthma', 'Parkinsonism'], 0, 'Myasthenia leaves few working nicotinic receptors, so a blocker has a much larger effect.'),
    q('Indicate the agent, which effectively antagonizes the neuromuscular blockade caused by nondepolarizing drugs:', ['Atropine', 'Neostigmine', 'Acetylcholine'], 1, 'Neostigmine raises acetylcholine at the junction, which competes the blocker off.'),
    q('Indicate the reversible cholinesterase inhibitor, which penetrates the blood-brain barrier:', ['Physostigmine', 'Edrophonium', 'Neostigmine', 'Pyridostigmine'], 0, 'Physostigmine is a tertiary amine; the others are charged and stay out of the brain.'),
    q('The symptoms of excessive stimulation of muscarinic receptors include all of the following EXCEPT:', ['Abdominal cramps, diarrhea', 'Increased salivation, excessive bronchial secretion', 'Miosis, bradycardia', 'Weakness of all skeletal muscles'], 3, 'Skeletal muscle uses nicotinic receptors.'),
    q('Chronic long-term therapy of myasthenia is usually accomplished with:', ['Edrophonium', 'Neostigmine', 'Echothiophate', 'Carbachol'], 1, 'Neostigmine lasts long enough to be taken regularly; edrophonium acts for only minutes.'),
    q('The excessive stimulation of muscarinic receptors by pilocarpine and choline esters is blocked competitively by:', ['Edrophonium', 'Atropine', 'Pralidoxime', 'Echothiophate'], 1, 'Atropine is the competitive muscarinic antagonist.'),
    q('The toxic effects of a large dose of nicotine include all of the following EXCEPT:', ['Hypotension and bradycardia', 'Convulsions, coma and respiratory arrest', 'Skeletal muscle depolarization blockade and respiratory paralysis', 'Hypertension and cardiac arrhythmias'], 0, 'A large dose of nicotine stimulates the ganglia and adrenal medulla, giving hypertension and arrhythmias.'),
    q('Which of the following drugs is used for acute toxic effects of organophosphate cholinesterase inhibitors?', ['Atropine', 'Pilocarpine', 'Pralidoxime', 'Edrophonium'], 0, note('two answers are right. Atropine blocks the muscarinic effects, and pralidoxime reactivates the enzyme before ageing.'), ['Atropine', 'Pralidoxime']),
    q('The group of nicotinic receptor-blocking drugs consists of:', ['Ganglion-blockers', 'Atropine-similar drugs', 'Neuromuscular junction blockers', 'Both a and c'], 3, 'Ganglion blockers and neuromuscular blockers both act on nicotinic receptors. Atropine-like drugs act on muscarinic ones.'),
    q('M3 receptor subtype is located:', ['In the myocardium', 'In sympathetic postganglionic neurons', 'On effector cell membranes of glandular and smooth muscle cells', 'On the motor end plates'], 2, 'M3 mediates gland secretion and smooth muscle contraction.'),
    q('Indicate a muscarinic receptor-blocking drug:', ['Scopolamine', 'Pipecuronium', 'Trimethaphan', 'Pilocarpine'], 0, 'Scopolamine (hyoscine) is an antimuscarinic.'),
    q('Which of the following agents is a ganglion-blocking drug?', ['Homatropine', 'Hexamethonium', 'Rapacuronium', 'Edrophonium'], 1, 'Hexamethonium blocks the ganglionic nicotinic receptor.'),
    q('Indicate the skeletal muscle relaxant, which is a depolarizing agent:', ['Vecuronium', 'Scopolamine', 'Succinylcholine', 'Hexamethonium'], 2, 'Succinylcholine first stimulates the receptor, then holds the end plate depolarised.'),
    q('Which of the following drugs is a nondepolarizing muscle relaxant?', ['Pancuronium', 'Succinylcholine', 'Hexamethonium', 'Scopolamine'], 0, 'Pancuronium is a competitive neuromuscular blocker.'),
    q('The mechanism of atropine action is:', ['Competitive ganglion blockade', 'Competitive muscarinic blockade', 'Competitive neuromuscular blockade', 'Noncompetitive neuromuscular blockade'], 1, 'Atropine competes with acetylcholine at muscarinic receptors.'),
    q('Atropine is highly selective for:', ['M1 receptor subtype', 'M2 receptor subtype', 'M3 receptor subtype', 'All of the above'], 3, 'Atropine blocks every muscarinic subtype; it is selective for muscarinic over nicotinic receptors, not between subtypes.'),
    q('Which of the following antimuscarinic drugs is often effective in preventing or reversing vestibular disturbances, especially motion sickness?', ['Atropine', 'Ipratropium', 'Scopolamine', 'Homatropine'], 2, 'Scopolamine enters the brain and acts on the vestibular pathways.'),
    q('Atropine causes:', ['Miosis, a reduction in intraocular pressure and cyclospasm', 'Mydriasis, a rise in intraocular pressure and cycloplegia', 'Miosis, a rise in intraocular pressure and cycloplegia', 'Mydriasis, a rise in intraocular pressure and cyclospasm'], 1, 'It dilates the pupil, paralyses focusing and can raise eye pressure.'),
    q('Patients complain of dry or “sandy” eyes when receiving large doses of:', ['Atropine', 'Hexamethonium', 'Pilocarpine', 'Carbachol'], 0, note('atropine stops tear secretion. A ganglion blocker such as hexamethonium can also dry the eyes; atropine is the usual answer.')),
    q('Atropine causes:', ['Bradycardia, hypotension and bronchoconstriction', 'Tachycardia, little effect on blood pressure and bronchodilation', 'Decrease in contractile strength, conduction velocity through the AV node', 'Tachycardia, hypertensive crisis and bronchodilation'], 1, 'Blocking vagal tone speeds the heart and relaxes the airways; vessels have little parasympathetic supply.'),
    q('Which of the following antimuscarinic drugs is a selective M1 blocker?', ['Atropine', 'Scopolamine', 'Pirenzepine', 'Homatropine'], 2, 'Pirenzepine is relatively selective for M1.'),
    q('Atropine causes:', ['Spasmolytic activity', 'Intestinal hypermotility', 'Stimulation of contraction in the gut', 'Stimulation of secretory activity'], 0, 'Atropine relaxes gut smooth muscle and reduces secretion.'),
    q('Which of the following drugs is useful in the treatment of Parkinson’s disease?', ['Benztropine', 'Edrophonium', 'Succinylcholine', 'Hexamethonium'], 0, 'Benztropine is a centrally acting antimuscarinic.'),
    q('Indicate the antimuscarinic drug, which is used as a mydriatic:', ['Pilocarpine', 'Neostigmine', 'Homatropine', 'Ipratropium'], 2, 'Homatropine dilates the pupil and wears off faster than atropine.'),
    q('Which of the following agents is used as an inhalation drug in asthma?', ['Atropine', 'Ipratropium', 'Lobeline', 'Homatropine'], 1, 'Ipratropium is charged, so it stays in the airways.'),
    q('Antimuscarinics are used in the treatment of the following disorders EXCEPT:', ['Motion sickness', 'Glaucoma', 'Hyperhidrosis', 'Asthma'], 1, 'Antimuscarinics raise eye pressure, so they are avoided in glaucoma.'),
    q('The atropine poisoning includes all of the following symptoms EXCEPT:', ['Mydriasis, cycloplegia', 'Hyperthermia, dry mouth, hot and flushed skin', 'Agitation and delirium', 'Bradycardia, orthostatic hypotension'], 3, 'Atropine poisoning gives a fast heart.'),
    q('Contraindications to the use of antimuscarinic drugs are all of the following except:', ['Glaucoma', 'Myasthenia', 'Bronchial asthma', 'Paralytic ileus and atony of the urinary bladder'], 2, 'Antimuscarinics such as ipratropium are used to treat asthma.'),
    q('Hexamethonium blocks the action of acetylcholine and similar agonists at:', ['Muscarinic receptor site', 'Neuromuscular junction', 'Autonomic ganglia', 'Axonal transmission'], 2, 'It is a ganglion blocker.'),
    q('Indicate the ganglion-blocking drug, which can be taken orally for the treatment of hypertension?', ['Mecamylamine', 'Scopolamine', 'Trimethaphan', 'Vecuronium'], 0, 'Mecamylamine is absorbed by mouth; trimetaphan has to be infused.'),
    q('Agents that produce neuromuscular blockade act by inhibiting:', ['Interaction of acetylcholine with cholinergic receptors', 'Release of acetylcholine from prejunctional membrane', 'Packaging of acetylcholine into synaptic vesicles', 'Reuptake of acetylcholine into the nerve ending'], 0, 'The blockers in clinical use act on the end-plate nicotinic receptor.'),
    q('Skeletal muscle relaxation and paralysis can occur from interruption of functions at several sites, including all of the following EXCEPT:', ['Nicotinic acetylcholine receptors', 'Muscarinic acetylcholine receptors', 'The motor end plate', 'Contractile apparatus'], 1, 'Muscarinic receptors play no part at the neuromuscular junction.'),
    q('Nondepolarisation neuromuscular blocking agents:', ['Block acetylcholine reuptake', 'Prevent access of the transmitter to its receptor and depolarization', 'Block transmission by an excess of a depolarizing agonist', 'All of the above'], 1, 'They are competitive antagonists at the end plate.'),
    q('Which of the following drugs has “double-acetylcholine” structure?', ['Rocuronium', 'Carbachol', 'Atracurium', 'Succinylcholine'], 3, 'Succinylcholine is two acetylcholine molecules joined together.'),
    q('Which of the following cholinomimetics activates both muscarinic and nicotinic receptors?', ['Lobeline', 'Pilocarpine', 'Nicotine', 'Bethanechol', 'Carbachol'], 4, note('none of the four printed choices acts on both. Carbachol, added here, does.')),
    q('Indicate a cholinomimetic agent, which is related to direct-acting drugs:', ['Edrophonium', 'Physostigmine', 'Carbachol', 'Isoflurophate'], 2, 'Carbachol acts on the receptor itself; the others block cholinesterase.'),
    q('The mechanism of action of indirect-acting cholinomimetic agents is:', ['Binding to and activation of muscarinic or nicotinic receptors', 'Inhibition of the hydrolysis of endogenous acetylcholine', 'Stimulation of the action of acetylcholinesterase', 'Releasing acetylcholine from storage sites'], 1, 'They inhibit cholinesterase, so the body’s own acetylcholine lasts longer.'),
  ],
};

const DOWNSIDES = ['Intramuscular', 'Oral', 'Sublingual', 'Transdermal', 'Subcutaneous'];
const downside = (item, a, why) => [`Matching: disadvantages of various routes of drug administration.\n${item}`, DOWNSIDES, a, why, kin];

// Only the items of this paper that no other paper in the bank already asks.
export const PHARM1_RECALL_2023 = {
  course: 'hb3pharm1',
  label: 'First semester mid-semester, 2023',
  source: 'recalled first-semester mid-semester 2023 (file 062)',
  questions: [
    reason('Antiseptics are organic chemical substances', 'antiseptics have the capacity in dilute solution to destroy or inhibit bacteria and other micro-organisms', FALSE_TRUE, 'Not every antiseptic is organic: iodine and hydrogen peroxide are inorganic. The second statement describes what an antiseptic does.', rec),
    reason('Sanitisation does not necessarily kill all microorganisms but reduces them to less than infectious levels', 'sanitisation is harmful neither to health nor to quality of goods', BOTH_NOT, 'Both are features of sanitisation. Safety for health and goods is not why it leaves some organisms alive.', rec),
    statements('Antisepsis:', 'Destroys microorganisms on living tissue', 'Limits the result of infection', 'Is a synonym for disinfection', 1, 'Antisepsis is used on living tissue. Disinfection is used on objects and surfaces.', rec),
    statements('Factors affecting the choice of agent for use as disinfectant, antiseptic or preservative', 'Properties of the chemical agent', 'Microbial challenge', 'Texture of the chemical agent', 1, 'The chemistry of the agent and the organisms to be dealt with decide the choice. Its texture does not.', rec),
    downside('P-glycoproteins affect the absorption of the drug.', 1, 'P-glycoprotein in the gut wall pumps some swallowed drugs back into the lumen.'),
    downside('Pain at the site of injection.', 0, 'An intramuscular injection can be painful.'),
    downside('Potential destruction by enzymes.', 1, 'Gut and liver enzymes break down swallowed drugs.'),
    downside('Irritating drugs may result in severe pain and local necrosis.', 4, 'Under the skin an irritant drug has nowhere to spread and can kill tissue.'),
    reason('Volume of distribution of a drug gives the precise amount of drug in the body', 'volume of distribution of a drug describes the volume of drug in the body considering the amount of the drug and its concentration in the body', FALSE_TRUE, 'Volume of distribution is an apparent volume: amount of drug in the body divided by its plasma concentration. It is not a measure of how much drug is there.', kin),
    reason('Ligand-gated channels produce slow biological reaction', 'ligand-gated channels are regulated by nuclear receptors.', BOTH_FALSE, 'Ligand-gated channels are the fastest receptors (milliseconds), and the ligand opens them directly, not through nuclear receptors.', rec),
    reason('Nicotinic acetylcholine receptor mediated-response is slow', 'nicotinic acetylcholine receptor is ionotropic.', FALSE_TRUE, 'The nicotinic receptor is itself an ion channel, so its response is very fast.', rec),
    statements('Fundamental processes that determine the concentration of drugs in the body', 'Movement of drug across membrane', 'Biotransformation', 'Excretion', ALL, 'Crossing membranes, metabolism and excretion together decide how much drug is in the body and where.', kin),
    statements('In drug-protein binding:', 'Albumin binds acidic drugs', 'α-glycoprotein is acidic in nature.', 'All drugs exhibit equal affinity at physiological pH.', I_II, 'Albumin mainly binds acidic drugs. Alpha-1 acid glycoprotein is itself acidic (and binds basic drugs). Drugs differ widely in how strongly they bind.', kin),
    statements('Which of the following tissues have a rapid rate of distribution', 'Kidney', 'Liver', 'Muscle', I_II, 'Organs with a very large blood supply, such as the kidney and liver, receive drug first. Resting muscle fills more slowly.', kin),
    ['Transmembrane receptor with 7 helices', ['Kinase linked receptors', 'Ligand gated ion channels', 'Nuclear receptors', 'GPCRs'], 3, 'G protein-coupled receptors cross the membrane seven times.', rec],
    ['Non critical medical devices...do not ordinarily touch the patient or they touch only intact skin', ['True', 'False'], 0, 'Non-critical items (for example a blood pressure cuff) touch only intact skin or do not touch the patient, so low-level disinfection is enough.', rec],
    ['Factors affecting bioavailability includes......', ['Rheological blood parameters', 'Extent of absorption and first pass effect', 'Glomerular reabsorption'], 1, note('one of the four choices was not recalled. Bioavailability depends on how much is absorbed and how much is lost to first-pass metabolism.'), kin],
    ['The following are characteristics of a drug with low volume of distribution (Vd) except;', ['Low lipid solubility', 'High plasma protein binding capacity', 'High level of tissue binding', 'Potential tendency for ionization'], 2, 'A drug that binds strongly to tissues leaves the plasma, which gives a high volume of distribution.', kin],
    [...downside('Absorption is greater than when taken via the oral route.', 0, note('this line was recalled in other words and its answer as “intravenous/intramuscular”. Several routes give more complete absorption than the mouth does; intramuscular is the one recalled that is on the list.'))],
  ],
};
