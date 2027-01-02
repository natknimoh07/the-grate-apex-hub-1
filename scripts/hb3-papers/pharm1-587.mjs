// "cology.pdf": 25 photographs of the autonomic pharmacology question booklet for PHARM 587
// (E. Woode, E. Boakye-Gyasi, P. K. Mante), sections A to E, numbers 1 to 143, in its own order
// and wording (only plain spelling slips are fixed). Section F, a diagram to label, is a written
// question (src/data/written-questions/hb3pharm1.ts). Someone marked letters on the pages in red
// pen; they are not a key. Every answer was worked out, and where the red letter or the paper
// itself is doubtful the question says so. Items of a classification or matching list are asked
// one at a time with the list's title in the stem.
// Thirteen of its questions were already in the bank from other papers and are not repeated
// here (sections A: 2, 3, 6, 8, 10, 20, 28, 33; B: 62, 66, 73; C: 86, 108).
import { ALL, BOTH_EXPLAINS, BOTH_FALSE, BOTH_NOT, CODE, FALSE_TRUE, I_II, I_ONLY, II_III, III_ONLY, note, reason, three, TRUE_FALSE } from './pharm-kit.mjs';

const ar = (first, second, a, why, tp = 'autonomic') => reason(first, second, a, why, tp);
const mc = (stem, i, ii, iii, a, why, codes) => three(stem, i, ii, iii, a, why, 'autonomic', codes);
// A question whose right pair the paper's five codes do not offer gets it as a sixth option.
const with13 = [...CODE, '(i) and (iii) only are correct'];
const with2 = [...CODE, '(ii) only is correct'];
const one = (q, o, a, why, img) => [q, o, a, why, 'autonomic', undefined, ...(img ? [img] : [])];

const DRUGS = ['Pirenzepine', 'Neostigmine', 'Atropine', 'Ipratropium', 'Scopolamine'];
const drugs = (use, a, why) => one(`Cholinergic drugs and medical conditions: treatment of ${use}`, DRUGS, a, why);

const SUBTYPES = ['M<sub>1</sub>', 'M<sub>2</sub>', 'M<sub>3</sub>', 'N<sub>M</sub>', 'Non-selective'];
const target = (use, a, why) => one(`Cholinergic receptors targeted in medical conditions: treatment of ${use}`, SUBTYPES, a, why);

const EFFECTS = [
  'Activation of this receptor can prolong survival in clinically stable cardiac failure',
  'Pharmacological effects of this receptor will be inhibited by idazoxan',
  'Methoxamine will activate this receptor to cause a large increase in total peripheral resistance',
  'Stimulation of this receptor will lead to thermogenesis in skeletal muscles',
  'Stimulation of this receptor by orciprenaline can delay premature labour',
];
const receptor = (name, a, why) => one(`Effects of adrenoceptor activation/inhibition: which description goes with the ${name}-adrenoceptor?`, EFFECTS, a, why);

const AGONISTS = ['Adrenaline', 'Clonidine', 'Dopamine', 'Phenylephrine', 'Terbutaline'];
const agonist = (description, a, why) => one(`Adrenergic agonists: ${description}`, AGONISTS, a, why);

const INFUSED = ['Atropine', 'Propranolol', 'Phentolamine', 'Norepinephrine', 'Epinephrine'];
const infusion = (response, a, why) => one(`Cardiovascular response to intravenous infusion of drugs: ${response}`, INFUSED, a, why);

const USES = ['Propranolol', 'Atropine', 'Epinephrine', 'Prazosin', 'Dobutamine'];
const use = (item, a, why) => one(`Adrenergic drugs, effects and uses: which drug ${item}?`, USES, a, why);

export const PHARM1_587 = {
  course: 'hb3pharm1',
  label: 'PHARM 587 autonomic question booklet',
  source: 'cology.pdf',
  trial: true,
  questions: [
    // Section A: assertion and reason.
    ar('All preganglionic nerves in the autonomic nervous system are cholinergic', 'All preganglionic nerves in the autonomic nervous system release acetylcholine.', BOTH_EXPLAINS, 'A nerve is called cholinergic because it releases acetylcholine.'),
    ar('Parasympathetic effects are mostly localized', 'Parasympathetic nerves show minimal divergence (branching) at the autonomic ganglia.', BOTH_EXPLAINS, 'One preganglionic fibre reaches few postganglionic fibres, so the response stays local.'),
    ar('The parasympathetic nerves are important in emergency conditions e.g. fight and flight reactions', 'The parasympathetic nerves tend to have longer postganglionic fibres than preganglionic fibres.', BOTH_FALSE, 'Fight or flight is sympathetic, and parasympathetic nerves have long preganglionic and short postganglionic fibres.'),
    ar('Mecamylamine produces a competitive nicotinic blockade of the ganglia', 'Mecamylamine is a depolarising neuromuscular blocker.', TRUE_FALSE, note('mecamylamine is a ganglion blocker, so the second statement is false. Many textbooks describe its block as non-competitive (it blocks the ion channel); if your course says so, both statements are false.')),
    ar('Most ganglion blocking drugs do not produce central actions', 'Most ganglion blocking drugs do not cross the blood-brain barrier.', BOTH_EXPLAINS, 'Most are charged quaternary compounds; mecamylamine is an exception.'),
    ar('Nicotine is the primary neurotransmitter involved in both the parasympathetic and sympathetic ganglia', 'Nicotine is a ganglion stimulant', FALSE_TRUE, 'The transmitter is acetylcholine; nicotine is a drug that stimulates the same receptors.'),
    ar('Intravenous infusion of isoprenaline after beta-adrenoceptor blockade with Atenolol will result in vasoconstriction due to activation of alpha-adrenoceptors', 'Intravenous infusion of isoprenaline will cause activation of both alpha and beta adrenoceptors', BOTH_FALSE, 'Isoprenaline acts on β receptors only, and atenolol leaves the vascular β<sub>2</sub> receptors largely free.'),
    ar('Phenoxybenzamine is useful in the management of pheochromocytoma', 'phenoxybenzamine is a non-selective alpha adrenoceptor antagonist', BOTH_EXPLAINS, 'Blocking the α receptors stops the tumour’s catecholamines from constricting vessels. Its block is also irreversible.'),
    ar('Terbutaline is effective in the treatment of asthma', 'Terbutaline increases the levels of cyclic AMP in bronchial smooth muscles', BOTH_EXPLAINS, 'As a β<sub>2</sub> agonist it raises cyclic AMP, which relaxes the airway muscle.'),
    ar('Reserpine can cause chronic depletion of transmitter stores', 'Reserpine inhibits neuronal uptake (Uptake 1) at the adrenergic neuroeffector junction.', TRUE_FALSE, 'Reserpine blocks the vesicle carrier (VMAT), not Uptake 1.'),
    ar('Phenylephrine given intravenously is most likely to cause bradycardia', 'Phenylephrine can directly stimulate cardiac β-adrenoceptors.', TRUE_FALSE, 'It is an α<sub>1</sub> agonist; the slow heart is a reflex to the rise in blood pressure.'),
    ar('Ephedrine could be contraindicated in hypertensive patients', 'Ephedrine is an alpha 1 adrenoceptor agonist', BOTH_EXPLAINS, 'It stimulates α<sub>1</sub> receptors directly and by releasing noradrenaline, which raises blood pressure.'),
    ar('Celiprolol will tend to cause less bradycardia than the other beta-blockers', 'Celiprolol is a water soluble beta-blocker', BOTH_NOT, 'The milder slowing comes from its partial agonist activity, not from its water solubility.'),
    ar('Beta-blockers should be used in diabetic hypertensive patients with caution', 'Beta-blockers could mask the signs of hypoglycemia', BOTH_EXPLAINS, 'They hide the tremor and fast heart rate that warn of a low blood sugar.'),
    ar('Phentolamine is not likely to cause tachycardia as an adverse effect', 'Phentolamine is a non-selective alpha adrenoceptor blocker.', FALSE_TRUE, 'Tachycardia is a typical effect: the pressure falls and the block of α<sub>2</sub> receptors raises noradrenaline release.'),
    ar('Intravenous infusion of brimonidine causes an acute drop in blood pressure', 'Intravenous infusion of brimonidine will cause activation of postsynaptic α<sub>2</sub> receptors in vascular smooth muscle', FALSE_TRUE, 'Given into a vein, an α<sub>2</sub> agonist first constricts vessels and raises the pressure; the central fall comes later.'),
    ar('Adrenaline can prolong the duration of local anesthetics', 'Adrenaline is an alpha one adrenoceptor agonist', BOTH_EXPLAINS, 'The α<sub>1</sub> vasoconstriction keeps the anaesthetic at the injection site for longer.', 'anaesthetics'),
    ar('Guanethidine may be contra-indicated in pheochromocytoma', 'Guanethidine may provoke release of noradrenaline and potentiate its effects due to uptake blockade', BOTH_EXPLAINS, 'Both actions add to the catecholamines the tumour already releases.'),
    ar('Catechol O-methyltransferase (COMT) inhibition has a major effect on noradrenaline levels in synapses', 'Catechol O-methyltransferase (COMT) is widely distributed in tissues and associated with cells cytoplasm.', FALSE_TRUE, 'Noradrenaline’s action in the synapse ends mainly by Uptake 1, not by COMT.'),
    ar('Carbidopa may cause an increase in arterial blood pressure', 'Carbidopa inhibits DOPA decarboxylase', FALSE_TRUE, 'Carbidopa blocks the enzyme outside the brain, but this does not raise blood pressure.'),
    ar('Phenoxybenzamine may cause less orthostatic hypotension than prazosin', 'Phenoxybenzamine dilates more veins than arteries.', BOTH_FALSE, 'Both drugs cause marked postural hypotension, and phenoxybenzamine blocks α receptors in arteries and veins alike.'),
    ar('Epinephrine injection may lead to a fall in diastolic pressure', 'Epinephrine causes dilation of skeletal muscle blood vessels by activating β<sub>2</sub> adrenoceptors', BOTH_EXPLAINS, 'At low doses the β<sub>2</sub> dilatation lowers peripheral resistance.'),
    ar('Fenoldopam is administered intravenously for the treatment of severe hypertension', 'Fenoldopam is a D<sub>1</sub> receptor antagonist that selectively leads to peripheral vasodilation in some vascular beds.', TRUE_FALSE, 'Fenoldopam is a D<sub>1</sub> agonist.'),
    ar('Tamsulosin is preferred in patients with benign prostatic hyperplasia who have experienced postural hypotension with prazosin', 'tamsulosin is efficacious in the treatment of BPH with little effect on blood pressure.', BOTH_EXPLAINS, 'Tamsulosin favours the α<sub>1A</sub> receptors of the prostate.'),
    ar('The use of β receptor antagonists is generally to be avoided in patients with poorly controlled diabetes', 'the use of β-Receptor antagonists can lead to a small deterioration of glucose tolerance and interfere with metabolic and autonomic responses to hypoglycaemia.', BOTH_EXPLAINS, 'The second statement is the reason for the caution.'),
    ar('Dobutamine is used primarily in acute heart failure to increase cardiac output', 'dobutamine causes significant reduction in arteriolar tone in the skeletal muscle vascular bed and can reduce peripheral vascular resistance and arterial blood pressure.', TRUE_FALSE, 'Dobutamine acts mainly on cardiac β<sub>1</sub> receptors and changes peripheral resistance little.'),
    ar('Pralidoxime is effective in treatment of poisoning by organophosphorous but only before aging of enzyme-inhibitor complex has occurred', 'pralidoxime is an anticholinesterase regenerator.', BOTH_NOT, note('both statements are read as true: pralidoxime reactivates the poisoned enzyme, but saying so does not explain the time limit (aging does). A key that reads “anticholinesterase regenerator” as wrong wording would mark the second statement false.')),
    ar('The rapid reuptake of acetylcholine by the parasympathetic nerve terminal terminates the response to released acetylcholine', 'acetylcholine is a choline ester.', FALSE_TRUE, 'Acetylcholinesterase ends the action; what is taken back up is choline.'),
    ar('Pilocarpine is indicated in asthma', 'pilocarpine is an anti-muscarinic drug with potent action on the bronchial smooth muscle.', BOTH_FALSE, 'Pilocarpine is a muscarinic agonist and would narrow the airways.'),
    ar('Atropine is contraindicated in patients with narrow angle glaucoma', 'atropine causes mydriasis.', BOTH_EXPLAINS, note('mydriasis bunches the iris into the angle and blocks drainage, so the second statement explains the first. The letter written on the paper says it does not.')),
    ar('Edrophonium is used for the diagnosis of myasthenia gravis', 'edrophonium is a short acting anti-muscarinic drug devoid of nicotinic receptor blocking action.', TRUE_FALSE, 'Edrophonium is a short-acting anticholinesterase.'),
    ar('Propantheline causes very little confusion in doses used to treat diarrhoea', 'propantheline has a quaternary nitrogen and a poor penetration into the CNS.', BOTH_EXPLAINS, 'A permanently charged drug hardly crosses into the brain.'),
    // Section B: multiple completion.
    mc('Effector organs of the ANS include all of the following EXCEPT:', 'Medulla oblongata.', 'Arteriolar smooth muscle.', 'Heart.', I_ONLY, 'The medulla is part of the central nervous system, not an organ the autonomic nerves act on.'),
    mc('About the autonomic ganglia:', 'There are 5 types.', 'Are located in the CNS', 'Are relay stations for all preganglionic fibers passing through them', III_ONLY, note('some preganglionic fibres pass through a ganglion without synapsing there, so (iii) is not strictly true of “all” of them. It is still the best code.')),
    mc('A nodular body which contains large numbers of neuronal cell bodies and is located within the peripheral neurons system is called', 'Ganglion.', 'Nerve.', 'Plexus.', I_ONLY, 'A ganglion is a collection of nerve cell bodies outside the central nervous system.'),
    mc('All of the following drugs are used topically in the treatment of chronic wide-angle glaucoma. Which of these agents does not decrease the formation of the aqueous humor?', 'Timolol', 'Echothiophate', 'Pilocarpine', II_III, 'The two cholinergic drugs help the fluid drain; timolol reduces its formation.'),
    mc('The cholinomimetic drug that is useful for treating postoperative gastric atony is', 'Acetylcholine', 'Scopolamine', 'Bethanechol', III_ONLY, 'Bethanechol is a muscarinic agonist that cholinesterase does not destroy.'),
    mc('Neostigmine will effectively antagonize skeletal muscle relaxation produced by', 'Pancuronium', 'Succinylcholine', 'D-tubocurarine', 5, note('the right statements are (i) and (iii), a pair the paper’s five codes leave out, so it is added here. Neostigmine reverses competitive blockers and deepens a succinylcholine block.'), with13),
    mc('Pralidoxime chloride is a drug that', 'Reduces the vesicular stores of catecholamines in adrenergic and dopaminergic neurons', 'Blocks the active transport of choline into cholinergic neurons', 'Reactivates cholinesterases that have been inhibited by organophosphate', III_ONLY, 'Pralidoxime pulls the phosphate off the enzyme before it ages.'),
    mc('Which of the following antimuscarinic drugs is used by inhalation in the treatment of bronchial asthma?', 'Dicyclomine hydrochloride', 'Cyclopentolate hydrochloride', 'Ipratropium bromide', III_ONLY, 'Ipratropium is a quaternary drug that stays in the airways.'),
    mc('Muscarinic receptors are G-protein coupled receptors, causing', 'Activation of phospholipase C', 'Activation of adenylyl cyclase', 'Activation of potassium ion channels', 5, note('the right statements are (i) and (iii), a pair the paper’s five codes leave out, so it is added here. M<sub>1</sub> and M<sub>3</sub> activate phospholipase C, M<sub>2</sub> opens K<sup>+</sup> channels and inhibits adenylyl cyclase.'), with13),
    mc('The following are irreversible anticholinesterases, except', 'Parathion', 'Pyridostigmine', 'Ecothiopate', 5, note('the only exception is (ii), a choice the paper’s five codes leave out, so it is added here. Pyridostigmine is a reversible (carbamate) inhibitor.'), with2),
    mc('Agents that block neuromuscular transmission of acetylcholine act via', 'Inhibiting acetylcholine synthesis', 'Inhibiting acetylcholine release', 'Inhibiting post-synaptic action of acetylcholine', ALL, 'Hemicholinium stops synthesis, botulinum toxin stops release and curare blocks the receptor.'),
    mc('The antibiotic that may inhibit acetylcholine release is', 'Streptomycin', 'Penicillin G', 'Erythromycin', I_ONLY, 'Aminoglycosides block the calcium entry that release needs.'),
    mc('Pseudo-cholinesterase is present in', 'Synaptic cleft', 'Plasma', 'Tissue', II_III, 'The synaptic cleft holds true acetylcholinesterase.'),
    mc('All the following are cholinomimetic alkaloids EXCEPT', 'Carbachol', 'Muscarine', 'Arecoline', I_ONLY, 'Carbachol is a synthetic choline ester.'),
    mc('The autonomic nervous system consists of', 'the sympathetic division', 'the parasympathetic division', 'the enteric division', ALL, 'All three are parts of the autonomic system.'),
    mc('Actions associated with the activation of α-adrenergic receptors', 'decrease in the release of norepinephrine', 'vasoconstriction of arteries', 'relaxation of bronchial smooth muscle', I_II, 'Bronchial relaxation is a β<sub>2</sub> effect.'),
    mc('Clinical uses of propranolol', 'Hyperthyroidism', 'Hypertension', 'Cardiac Arrhythmias', ALL, 'Propranolol is used in all three.'),
    mc('Inhibition of monoamine oxidase', 'would cause an immediate increase in sympathetic tone', 'is clinically used in the treatment of depression', 'increases the accumulation of octopamine in sympathetic storage vesicles', II_III, 'Tone does not rise at once; over time the false transmitter octopamine builds up.'),
    mc('Methamphetamine', 'acts indirectly to release norepinephrine', 'is associated with the development of tachyphylaxis', 'is not a substrate for catechol-o-methyl transferase (COMT)', ALL, 'It is not a catechol, so COMT cannot act on it.'),
    mc('Carvedilol', 'Is a nonselective beta blocker', 'Is an alpha one receptor antagonist', 'Has intrinsic sympathomimetic activity', I_II, 'Carvedilol has no partial agonist activity.'),
    mc('Clinical uses of phenoxybenzamine', 'peripheral vascular disease', 'benign prostatic hyperplasia', 'pheochromocytoma', ALL, 'All are places where blocking α receptors helps.'),
    mc('Which of the following action(s) of norepinephrine could be blocked by phentolamine?', 'Tachycardia', 'Decrease in the release of norepinephrine', 'Vasoconstriction', II_III, 'Tachycardia is a β<sub>1</sub> effect, which phentolamine does not block.'),
    mc('Combination of inhibitory transmitter and its receptor may result in', 'Selective increase in the potassium ion permeability', 'Selective increase in the chloride ion permeability', 'Increase in resting membrane potential of the neuron', ALL, 'Each of these makes the inside of the cell more negative (hyperpolarisation).'),
    mc('Autonomic nerves that release acetylcholine', 'most postganglionic sympathetic neuroeffector junctions', 'most postganglionic parasympathetic neuroeffector junctions', 'all autonomic ganglia', II_III, 'Most sympathetic postganglionic fibres release noradrenaline.'),
    mc('Entacapone', 'catechol-O-methyl transferase (COMT) inhibitor', 'Efficacious in the therapy of Parkinson’s disease', 'Uptake 2 inhibitor', I_II, 'It protects levodopa from COMT.'),
    mc('Beta-1 adrenoceptor agonist', 'Isoprenaline', 'norepinephrine', 'epinephrine', ALL, 'All three stimulate β<sub>1</sub> receptors.'),
    mc('Indirect acting sympathomimetic agents', 'Phenylpropanolamine', 'Cyclopentamine', 'Naphazoline', I_II, note('naphazoline is a direct α agonist, so only (i) and (ii) act indirectly. The letter written on the paper takes all three.')),
    mc('A 17-year-old male treated for bronchial asthma develops skeletal muscle tremors. Which of the following agents may be responsible?', 'Salmeterol', 'Ipratropium', 'Beclomethasone', I_ONLY, 'Tremor is a β<sub>2</sub> agonist effect on skeletal muscle.'),
    mc('Which of the following might mask the hypoglycaemia in treated diabetics?', 'Propranolol', 'Noradrenaline', 'Salbutamol', I_ONLY, 'Propranolol hides the warning signs of a low blood sugar.'),
    mc('In the treatment of glaucoma with timolol, the following occurs:', 'Decreased aqueous humour production', 'Pupillary dilator muscle contraction', 'Circular pupillary constrictor muscle contraction', I_ONLY, 'Timolol does not change the size of the pupil.'),
    mc('Very useful for the treatment of hypertension in pregnancy:', 'α-methyldopa', 'phenoxybenzamine', 'reserpine', I_ONLY, 'Methyldopa has a long record of safety in pregnancy.'),
    // Section C: the most appropriate.
    one('Intravenous injection of norepinephrine (noradrenaline) usually lowers heart rate. Which action of norepinephrine is responsible for triggering the bradycardia?', ['activation of cardiac presynaptic alpha2-receptors', 'vasodilation via vascular beta-receptors', 'vasoconstriction via vascular alpha-receptors', 'direct activation of the vagus'], 2, 'The rise in pressure sets off the baroreceptor reflex, which slows the heart.'),
    one('A drug used both as a nasal decongestant, and as a pressor agent to correct surgically induced hypotension without the risk of epinephrine-induced arrhythmias:', ['Bretylium', 'Isoprenaline', 'Phentolamine', 'Phenylephrine'], 3, 'Phenylephrine is an α<sub>1</sub> agonist with no direct action on the heart.'),
    one('In vascular smooth muscles, there is an inverse relationship between intracellular calcium and', ['Activated protein kinase C', 'cAMP or cGMP', 'diacylglycerol', 'IP<sub>3</sub>'], 1, 'Cyclic AMP and cyclic GMP lower intracellular calcium and relax the muscle.'),
    one('A 26 year old woman who is 23 weeks into her pregnancy is experiencing a preterm labour with regular uterine contraction and a cervix of 15 mm. To save the life of the fetus, she was admitted and treatment begins with', ['Atropine', 'Epinephrine', 'Terbutaline', 'Phenylephrine'], 2, 'A β<sub>2</sub> agonist relaxes the uterus.'),
    one('Identify unknown drug X based on the tracing below:', ['Imipramine', 'Phentolamine', 'Propranolol', 'Reserpine'], 1, 'With α receptors blocked, noradrenaline no longer raises the pressure and adrenaline now lowers it.', '/figures/hb3/pharm587-q79-tracing.jpg'),
    one('Very potent beta adrenergic receptor agonists with minimal effects on alpha adrenergic receptors:', ['propranolol', 'isoproterenol', 'epinephrine', 'yohimbine'], 1, 'Isoproterenol (isoprenaline) is a β agonist.'),
    one('Most likely to produce a reflex-mediated bradycardia:', ['low-dose epinephrine', 'isoproterenol', 'mecamylamine', 'methoxamine'], 3, 'A pure α<sub>1</sub> agonist raises the pressure, and the reflex slows the heart.'),
    one('Sympathomimetic due to inhibition of transmitter uptake at noradrenergic synapses:', ['Cocaine', 'Ephedrine', 'Dobutamine', 'Epinephrine'], 0, 'Cocaine blocks Uptake 1.'),
    one('A 27 year old woman with a history of hypertension comes to your office to discuss her drug therapy for hypertension. She is currently well controlled (BP < 130/85) on the combination of an ACE inhibitor and a thiazide diuretic. The reason for her visit is that she is planning to become pregnant in the immediate near future. You discussed her options and recommended that for the duration of her pregnancy she should replace the ACE inhibitor in her daily drug regime with', ['Albuterol', 'Alpha-methyldopa', 'Alpha-methyltyrosine', 'Terbutaline'], 1, 'ACE inhibitors harm the fetus; methyldopa is safe.'),
    one('Beta-2 selective agonist typically administered by aerosol for asthma management:', ['Epinephrine', 'Isoproterenol', 'cromolyn sodium', 'albuterol'], 3, 'Albuterol is salbutamol.'),
    one('Useful in management of hypotensive states because low doses increase renal blood flow:', ['Dobutamine', 'Isoproterenol', 'Dopamine', 'Phenylephrine'], 2, 'Low doses act on D<sub>1</sub> receptors in the kidney.'),
    one('Major alpha-adrenergic receptor agonist effect on renin secretion', ['Decrease', 'Increase', 'biphasic', 'No effect'], 0, 'α stimulation reduces renin; β<sub>1</sub> stimulation increases it.'),
    one('Increases both magnitude of the blood pressure due to phenylephrine and the heart rate decrease due to methacholine', ['clonidine', 'mecamylamine', 'timolol', 'atropine'], 1, 'Blocking the ganglia removes the reflexes that oppose both responses.'),
    one('Stimulation of β<sub>3</sub>-adrenoceptors results in', ['increased release of inositol trisphosphate (IP<sub>3</sub>) in the cell', 'relaxation of vascular smooth muscle', 'increased cellular levels of cAMP', 'None of the above'], 2, 'All β receptors are coupled to Gs and raise cyclic AMP.'),
    one('What is the autonomic nervous system?', ['The efferent pathway to the viscera (all fibres connecting the CNS to glands, smooth muscles and heart).', 'One major division of spinal nerves', 'All efferent fibres in the body except those to smooth muscle', 'Afferent (sensory) fibres from the bone.'], 0, 'It is the motor supply of glands, smooth muscle and heart.'),
    one('Atropine overdose may cause which one of the following', ['Gastrointestinal smooth muscle cramping', 'Increased cardiac rate', 'Increased gastric secretion', 'Pupillary constriction'], 1, 'Atropine removes the vagal brake on the heart.'),
    one('Which one of the following can be blocked by atropine?', ['Decreased blood pressure caused by hexamethonium', 'Increased blood pressure caused by nicotine', 'Increased skeletal muscle strength caused by neostigmine', 'Tachycardia caused by infusion of acetylcholine'], 3, 'The tachycardia is a reflex to the muscarinic fall in pressure, which atropine prevents. The other three are nicotinic or not muscarinic.'),
    one('Which of the following best describes the mechanism of action of scopolamine?', ['Irreversible antagonist at nicotinic receptors', 'Irreversible antagonist at muscarinic receptors', 'Physiologic antagonist at muscarinic receptors', 'Reversible antagonist at muscarinic receptors'], 3, 'It competes with acetylcholine at muscarinic receptors.'),
    one('A direct-acting cholinomimetic that is lipid-soluble and often used in the treatment of glaucoma is', ['Acetylcholine', 'Bethanechol', 'Physostigmine', 'Pilocarpine'], 3, 'Physostigmine is lipid-soluble too, but it acts indirectly.'),
    one('Accepted therapeutic indications for the use of antimuscarinic drugs include all of the following EXCEPT', ['Hypertension', 'Motion sickness', 'Postoperative bladder spasm', 'Traveler’s diarrhea'], 0, 'Antimuscarinic drugs do not lower blood pressure.'),
    one('The enzyme that is inhibited by echothiophate iodide is', ['Tyrosine hydroxylase', 'Acetylcholinesterase (AChE)', 'Catechol-O-methyltransferase (COMT)', 'Monoamine oxidase (MAO)'], 1, 'Echothiophate is an organophosphate.'),
    one('Applied to the skin in a transdermal patch, this drug is used to prevent or reduce the occurrence of nausea and vomiting that are associated with motion sickness.', ['Diphenhydramine', 'Chlorpromazine', 'Ondansetron', 'Scopolamine'], 3, 'Scopolamine patches are used for motion sickness.'),
    one('The following are reversible cholinesterase inhibitors EXCEPT', ['Malathion', 'Edrophonium', 'Neostigmine', 'Pyridostigmine'], 0, 'Malathion is an organophosphate and binds irreversibly.'),
    one('The cholinesterase inhibitor that is used in the diagnosis of myasthenia gravis is', ['Edrophonium chloride', 'Ambenonium chloride', 'Malathion', 'Physostigmine salicylate'], 0, 'Edrophonium acts quickly and briefly.'),
    one('Muscarinic cholinergic receptors', ['Are located only on parasympathetically innervated effector cells', 'Mediate responses by opening an intrinsic Na<sup>+</sup> ion channel', 'Are present on vascular endothelium which has no cholinergic nerve supply', 'Predominate in the autonomic ganglia'], 2, 'Injected acetylcholine dilates vessels through these endothelial receptors.'),
    one('Following is a naturally occurring tertiary amine anti-cholinesterase', ['Edrophonium', 'Neostigmine', 'Pyridostigmine', 'Physostigmine'], 3, 'Physostigmine comes from the Calabar bean.'),
    one('Which of the following muscarinic agonist is most susceptible to hydrolysis by cholinesterase?', ['Carbachol', 'Methacholine', 'Bethanechol', 'Muscarine'], 1, 'Carbachol and bethanechol resist the enzyme, and muscarine is not an ester.'),
    one('The drug that produces neuromuscular blockade by persistent depolarization is', ['D-tubocurarine', 'Gallamine', 'Pancuronium', 'Decamethonium'], 3, 'The other three are competitive blockers.'),
    one('Which of the following, which will not be blocked by atropine and scopolamine?', ['Bradycardia', 'Salivary secretion', 'Bronchoconstriction', 'Skeletal muscle contraction'], 3, 'Skeletal muscle uses nicotinic receptors.'),
    one('Which region(s) of the spinal cord does parasympathetic fibres originate from?', ['The thoraco-lumbar spinal region.', 'The cranial and sacral regions.', 'Thoraco-cranial regions', 'Cranial and lumbar regions'], 1, 'The parasympathetic outflow is craniosacral.'),
    one('Drug <b>X</b> is a selective agonist at the presynaptic α<sub>2</sub>-receptors in the peripheral sympathetic nervous system. It has no effect on other α-adrenoceptors, β-receptors, or any other ligand receptors that are important in peripheral nervous system function. Which of the following is the only response that is likely to occur when drug <b>X</b> is administered intravenously?', ['Inhibition of the norepinephrine transporter (Uptake 1)', 'Inhibition of norepinephrine release in response to an action potential', 'Stimulation of intraneuronal Monoamine oxidase (MAO)', 'Stimulation of vesicular monoamine transporter (VMAT)'], 1, 'Presynaptic α<sub>2</sub> receptors switch off further release.'),
    one('Mr. T.K., a 35-year-old tanker driver, has been “surfing the Web” in search of an aphrodisiac or some other agent to enhance “sexual prowess and performance”. He discovers yohimbine which he consumes in excess and develops symptoms of toxicity that require your intervention. Which of the following should you expect as a response to this drug?', ['Bradycardia', 'Hypertension', 'Bronchoconstriction', 'Excessive salivation'], 1, 'Yohimbine blocks α<sub>2</sub> receptors, so more noradrenaline is released.'),
    one('The figure shows the dose response curve to tyramine in a control subject pretreated with drug X. Drug X is', ['imipramine', 'phenelzine', 'reserpine', 'α-methyl-p-tyrosine'], 1, 'Blocking monoamine oxidase leaves more tyramine and noradrenaline, so the curve moves left.', '/figures/hb3/pharm587-q109-curve.jpg'),
    one('A former respiratory therapist who once called himself the <i>Angel of Death</i> was charged in the deaths of six elderly nursing home patients. Their exhumed bodies all contained a drug that halts breathing, even though the drug was not part of their therapeutic regimen. Toxicological tests identified the drug as a muscle relaxant. Which of the following is the most unlikely agent used?', ['Edrophonium', 'Vecuronium', 'D-tubocurarine', 'Succinylcholine'], 0, 'Edrophonium is an anticholinesterase, not a muscle relaxant.'),
    one('Agonist X was administered IV (at the arrows) to a supine subject under control conditions, and after pretreatment with antagonist Y. Blood pressure and heart rate responses are shown below (Figure 1). Agonist X is', ['Isoprenaline', 'Nicotine', 'Noradrenaline', 'Phenylephrine'], 3, 'The pressure rises and the heart only slows by reflex, so X acts on α receptors alone.', '/figures/hb3/pharm587-q111-traces.jpg'),
    one('Agonist X was administered IV (at the arrows) to a supine subject under control conditions, and after pretreatment with antagonist Y. Blood pressure and heart rate responses are shown below (Figure 1). Antagonist Y is', ['Phenoxybenzamine', 'Hexamethonium', 'Prazosin', 'Propranolol'], 1, 'Y leaves the pressure rise and removes the reflex slowing, as a ganglion blocker does.', '/figures/hb3/pharm587-q111-traces.jpg'),
    one('A distraught parent calls the poison control center because her three year old has just ingested what may be some old insecticide. Typical symptoms of cholinesterase inhibitor toxicity include all of the following EXCEPT', ['nausea, vomiting, diarrhoea', 'paralysis of accommodation', 'salivation, sweating', 'paralysis of skeletal muscle'], 1, 'These poisons cause spasm of accommodation; paralysis of it is an atropine effect.'),
    one('Look at the before-drug and after-drug responses in the figure below and identify the drug that caused the effects. Assume that heart rate, blood pressure, and everything else about this patient are NORMAL before the drug is given, and the dose of the drug is “correct” (i.e., nontoxic). Which drug could cause the effects depicted above?', ['Phentolamine', 'Acetylcholine', 'Propranolol', 'Isoprenaline'], 3, 'A faster heart, lower pressure and wider airways with the same pupil point to a β agonist.', '/figures/hb3/pharm587-q114-chart.jpg'),
    // Section D: classification.
    drugs('motion sickness', 4, 'Scopolamine acts in the brain on the vomiting pathway.'),
    drugs('peptic ulcer', 0, 'Pirenzepine blocks M<sub>1</sub> receptors and so reduces acid.'),
    drugs('myasthenia gravis', 1, 'Neostigmine raises acetylcholine at the neuromuscular junction.'),
    drugs('asthma', 3, 'Inhaled ipratropium opens the airways.'),
    drugs('sinus bradycardia', 2, 'Atropine removes the vagal slowing.'),
    target('motion sickness', 4, 'The drug used, scopolamine, blocks muscarinic receptors without selecting a subtype.'),
    target('diarrhoea', 2, 'M<sub>3</sub> receptors drive the gut smooth muscle.'),
    target('peptic ulcer', 0, 'Pirenzepine is M<sub>1</sub>-selective.'),
    target('myasthenia gravis', 3, 'The weakness is at the muscle-type nicotinic receptor.'),
    target('asthma', 2, 'M<sub>3</sub> receptors narrow the airways.'),
    target('glaucoma', 2, 'M<sub>3</sub> receptors contract the ciliary muscle and help the fluid drain.'),
    target('sinus bradycardia', 1, 'The vagus slows the heart through M<sub>2</sub> receptors.'),
    receptor('α<sub>1</sub>', 2, 'Methoxamine is an α<sub>1</sub> agonist.'),
    receptor('α<sub>2</sub>', 1, 'Idazoxan is an α<sub>2</sub> antagonist.'),
    receptor('β<sub>1</sub>', 0, note('it is β<sub>1</sub> blockade, not activation, that prolongs survival in stable heart failure. The paper’s description is still meant for β<sub>1</sub>.')),
    receptor('β<sub>2</sub>', 4, 'β<sub>2</sub> stimulation relaxes the uterus.'),
    receptor('β<sub>3</sub>', 3, 'β<sub>3</sub> receptors are linked to heat production and fat breakdown.'),
    agonist('a catecholamine given by continuous IV infusion for the treatment of cardiogenic and septic shock, especially with renal shutdown.', 2, 'Dopamine also dilates the kidney’s vessels at low doses.'),
    agonist('an α<sub>1</sub>-selective agonist used as a nasal decongestant.', 3, 'Phenylephrine constricts the nasal vessels.'),
    agonist('an alpha-agonist with sedative, analgesic and anti-hypertensive properties.', 1, 'Clonidine is an α<sub>2</sub> agonist acting in the brain.'),
    agonist('a central neurotransmitter particularly important in the regulation of movement.', 2, 'Loss of dopamine causes Parkinson’s disease.'),
    // Section E: matching.
    infusion('increase in systolic and decrease in diastolic pressure, increase in heart rate', 4, 'Adrenaline stimulates the heart (β<sub>1</sub>) and dilates muscle vessels (β<sub>2</sub>).'),
    infusion('no change in blood pressure, increase in heart rate', 0, 'Atropine removes the vagal brake and has little effect on vessels.'),
    infusion('no change in blood pressure, small decrease in heart rate', 1, 'At rest, β blockade mainly slows the heart a little.'),
    infusion('decrease in systolic and diastolic pressure, increase in heart rate', 2, 'Vessels dilate and the heart speeds up by reflex.'),
    use('is the drug of first choice in the emergency treatment of anaphylactic shock', 2, 'Adrenaline raises the pressure and opens the airways.'),
    use('is used in the treatment of congestive heart failure', 4, 'Dobutamine strengthens the heartbeat in acute failure.'),
    use('can be used in the treatment of cardiac arrhythmias', 0, 'Propranolol slows conduction through the AV node.'),
    use('will inhibit the reflex bradycardia associated with intravenous infusion of norepinephrine', 1, 'The reflex runs through the vagus, which atropine blocks.'),
  ],
};
