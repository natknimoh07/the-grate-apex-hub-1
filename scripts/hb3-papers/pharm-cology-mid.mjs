// "Cology Mid Sample questions.pdf": photographs of a printed pharmacology paper, typed in the printed
// order and wording (plain spelling slips fixed). No answer key is printed, so every answer was worked
// out. The paper was also sat by veterinary students: the animal-only items (61, 62, 72 to 75, 122 to
// 124) are left out. Also left out: section D (64 to 67), too blurred to read, and the questions that
// are already banked from other papers (12, 13, 24, 26, 27, 47 to 51, 56). Gut and thyroid items belong to the
// second pharmacology course, so the paper is split between the two.
import { BOTH_EXPLAINS, BOTH_FALSE, TRUE_FALSE, FALSE_TRUE, ALL, CODE, I_II, II_III, I_ONLY, III_ONLY, note, reason, three } from './pharm-kit.mjs';

const GI = 'gi';
const R = 'receptors';
const K = 'pharmacokinetics';
const A = 'autonomic';

const one = (q, o, a, why, tp, img) => [q, o, a, why, tp, undefined, ...(img ? [img] : [])];

const CURVE = '/figures/hb3/cology-dose-response.svg';
const POINTS = ['Point A', 'Point B', 'Point C', 'Point D'];
const curve = (what, a, why) => one(`Use the diagram to answer. The point or characteristic of the dose response curve that is used to ${what}.`, POINTS, a, why, R, CURVE);

const CHOLINE = ['Latrotoxin', 'Botulinum toxin', 'D-tubocurarine', 'Hemicholinium', 'Vesamicol'];
const match = (item, a, why) => one(`Mechanism of action of agents affecting cholinergic transmission:\n${item}`, CHOLINE, a, why, A);

const GUT = [
  reason('In peptic ulceration regulation of acid secretion from parietal cells is crucial', 'in peptic ulceration gastric acid causes a breach in the mucosa lining of the gastrointestinal tract.', BOTH_EXPLAINS, 'Acid is what keeps the break in the mucosa open, so lowering it lets the ulcer heal.', GI),
  reason('Stimulant laxatives are contraindicated in intestinal obstruction', 'stimulant laxatives decrease gastrointestinal peristalsis by stimulating enteric nerves.', TRUE_FALSE, 'Stimulant laxatives increase peristalsis, which is why they are dangerous against a blockage.', GI),
  reason('The mucus barrier in the gastrointestinal tract serves as a protective factor against acid/enzyme attack', 'the mucus barrier in the GIT forms a mucus matrix into which bicarbonate ions are secreted to produce a buffering gradient.', BOTH_EXPLAINS, 'Bicarbonate trapped in the mucus neutralises acid before it reaches the cells.', GI),
  reason('Antispasmodics are useful adjuncts in the management of diverticular disease', 'antispasmodics have smooth muscle relaxant properties.', BOTH_EXPLAINS, 'Relaxing the bowel wall eases the cramping pain.', GI),
  three('In the GIT, the receptors found on the membrane of parietal cells are referred to as', 'Histamine H1 receptors', 'Histamine H3 receptors', 'Histamine H2 receptors', III_ONLY, 'Parietal cells carry H2 receptors, the target of ranitidine and famotidine.', GI),
  three('The pharmacological agent, Bismuth chelate:', 'Promotes the synthesis of protective prostaglandins', 'Stimulates the secretion of bicarbonates', 'Enhances the action of pepsin', I_II, 'Bismuth chelate coats the ulcer, raises prostaglandin and bicarbonate output and inhibits pepsin.', GI),
  three('Antispasmodics that act directly on smooth muscles', 'Coconut Oil', 'Peppermint Oil', 'Mebeverine', II_III, 'Peppermint oil and mebeverine relax gut smooth muscle directly.', GI),
  three('Autodigestion of unprotected mucosa over a prolonged period leads to', 'Haemorrhage', 'Perforations', 'Necrosis', ALL, 'A deepening ulcer kills tissue, bleeds and may go through the wall.', GI),
  three('This is a function of the hormone Gastrin', 'Constriction of pyloric sphincter', 'Relaxation of oesophageal sphincter', 'Increase gastric motility', III_ONLY, 'Gastrin raises acid secretion and gastric motility. It tightens the lower oesophageal sphincter and helps the stomach empty.', GI),
  one('The drug of choice for the management of Zollinger-Ellison syndrome resulting from a gastrinoma', ['Ondansetron', 'Domperidone', 'Metoclopramide', 'Omeprazole'], 3, 'A proton pump inhibitor blocks the last step of acid secretion, whatever is driving it.', GI),
  one('One of these agents produces a laxative effect', ['Morphine', 'Aluminium salts', 'Magnesium salts', 'Adrenaline'], 2, 'Magnesium salts hold water in the bowel. The other three slow it.', GI),
  one('This is not an example of an anti-emetic agent', ['Prochlorperazine', 'Ipecacuanha', 'Ondansetron', 'Metoclopramide'], 1, 'Ipecacuanha causes vomiting.', GI),
  one('Bulk forming laxatives exclude:', ['Ispaghula husk', 'Bran', 'Methylcellulose', 'Liquid paraffin'], 3, 'Liquid paraffin is a lubricant and softener, not a bulk former.', GI),
  one('Which of the following structural analogues of iodine may NOT require uptake by the gland to inhibit iodine utilization?', ['Perchlorate', 'Permanganate', 'Pertechnetate', 'Thiocyanate'], 3, note('thiocyanate blocks iodide transport without being concentrated in the gland, unlike perchlorate and pertechnetate.'), 'endocrine'),
  one('Which of the following may NOT be true about the calorigenic effects of thyroid hormones during the management of hypothyroidism?', ['Heart and gastric mucosa are most affected', 'They increase number and size of mitochondria', 'They stimulate GIT absorption of carbohydrate', 'Energy is harnessed to generate ATP'], 3, 'The extra oxygen used is largely given off as heat rather than stored as ATP.', 'endocrine'),
];

const GENERAL = [
  reason('Cardiac M2 receptor activation leads to slowing down of the heart', 'cardiac M2 receptor is an inhibitory G-protein coupled receptor.', BOTH_EXPLAINS, 'M2 works through Gi: cyclic AMP falls and potassium channels open, so the heart slows.', R),
  reason('Physostigmine decreases the availability of free acetylcholine at the synaptic junction', 'physostigmine inhibits acetylcholinesterase.', FALSE_TRUE, 'By blocking the enzyme that destroys acetylcholine, physostigmine increases it.', A),
  reason('Pilocarpine produces central effect upon administration', 'pilocarpine contains quaternary nitrogen, making it able to cross the CNS barrier.', TRUE_FALSE, 'Pilocarpine is a tertiary amine, which is why it can enter the brain. A quaternary nitrogen would keep it out.', A),
  reason('Activation of M3 receptors in the blood vessels produces vascular relaxation', 'activation of M3 receptors results in the release of endothelial-derived relaxing factor.', BOTH_EXPLAINS, 'M3 receptors on the endothelium release nitric oxide, which relaxes the muscle beneath.', A),
  reason('Sublingual administration of drugs leads to rapid absorption', 'sublingual administration of drugs is meant to dissolve through the rich blood vessels under the tongue into the systemic circulation.', BOTH_EXPLAINS, 'The rich blood supply under the tongue takes the drug straight into the circulation.', K),
  reason('Rectal administration of drugs is recommended when the oral route is precluded', 'rectal administration of drugs leads to complete absorption.', TRUE_FALSE, 'Rectal absorption is often incomplete and irregular.', K),
  reason('Weak acids are better absorbed from the GIT', 'weak acids are rapidly ionized in the acid environment of the GIT.', TRUE_FALSE, note('in stomach acid a weak acid stays mostly un-ionised, which is why it is absorbed there. “Better absorbed” is not compared with anything in the question.'), K),
  reason('Presystemic metabolism only occurs in the liver', 'presystemic metabolism reduces the bioavailability of the administered drug.', FALSE_TRUE, 'The gut wall and gut lumen also metabolise drugs before they reach the circulation.', K),
  reason('Reserpine can cause chronic depletion of transmitter stores', 'reserpine interferes with the vesicular storage of catecholamine transmitters.', BOTH_EXPLAINS, 'Reserpine blocks the vesicle transporter, so transmitter left outside is destroyed by monoamine oxidase.', A),
  reason('Norepinephrine is the primary neurotransmitter involved in sympathetic ganglia', 'norepinephrine is the predominant transmitter of the mammalian extrapyramidal system.', BOTH_FALSE, 'Ganglia use acetylcholine, and the extrapyramidal system is mainly dopaminergic.', A),
  reason('Alpha methyltyrosine would decrease the production of norepinephrine', 'alpha methyltyrosine is a substrate for the enzyme dopa decarboxylase.', TRUE_FALSE, 'Alpha methyltyrosine blocks tyrosine hydroxylase, the rate limiting step.', A),
  reason('Cocaine in the presence of a monoamine oxidase inhibitor would produce effects similar to amphetamine', 'cocaine is a substrate for the norepinephrine transporter.', TRUE_FALSE, note('cocaine blocks the transporter and is not carried by it, so the second statement is false. Whether the first is true is arguable: both drugs raise noradrenaline at the synapse, by different means, and some keys mark both false.'), A),
  three('The fraction of the total receptors to which a drug is bound is a function of the', 'potency of the drug', 'drug concentration', 'maximum drug effect', 5, note('only (ii), the drug concentration, is counted (with the drug’s affinity it decides how many receptors are bound). The printed codes have no such choice, so one was added.'), R, [...CODE, '(ii) only is correct']),
  three('Intra-arterial injection of drugs', 'Requires a trained personnel to administer', 'Is subject to first-pass metabolism', 'Undergoes enterohepatic circulation', I_ONLY, 'It needs skill, and it goes straight into the arterial blood with no first pass.', K),
  three('Rate of drug distribution is rapid for', 'Kidney', 'Liver', 'Muscle', I_II, 'The kidney and liver have a very high blood flow; resting muscle has much less.', K),
  three('The major compartments of drug distribution are', 'Plasma (5%)', 'Intracellular fluid (35%)', 'Interstitial fluid (16%)', ALL, 'These are the usual figures as a share of body weight.', K),
  three('Consequences of pH partition:', 'Urinary acidification accelerates excretion of weak bases', 'Increase plasma pH (sodium bicarbonate) causes weakly acidic drugs to be extracted from the CNS into plasma', 'Urinary alkalinization reduces excretion of weak bases', ALL, 'A drug is trapped on the side where it is ionised.', K),
  three('Gaseous agents get rapid access to circulation because:', 'Large surface area', 'Thin border between alveoli and circulation', 'Limited blood flow', I_II, 'The lung has a large, thin surface and receives the whole cardiac output.', K),
  three('Alpha methyl tyrosine is expected to', 'Increase production of Dopa', 'Increase production of norepinephrine', 'Decrease production of Dopamine', III_ONLY, 'It blocks tyrosine hydroxylase, so less dopa, dopamine and noradrenaline are made.', A),
  three('Actions associated with the activation of α-adrenergic receptors (α1 or α2)', 'constriction of bronchial smooth muscle', 'dilation of the pupillary muscle', 'decrease in the release of norepinephrine', II_III, note('α1 dilates the pupil and α2 reduces noradrenaline release. Some texts also list a weak α1 bronchoconstriction.'), A),
  three('Epinephrine', 'activates β2 receptors in skeletal muscle', 'has predominantly α effects at low concentrations', 'increases norepinephrine levels', I_ONLY, note('at low concentrations the β effects lead. Some texts add that presynaptic β2 receptors can raise noradrenaline release.'), A),
  three('Inhibition of Dopamine β-hydroxylase', 'Decreases dopamine levels', 'Increases norepinephrine levels', 'Decreases production of norepinephrine', III_ONLY, 'The enzyme turns dopamine into noradrenaline, so blocking it lowers noradrenaline and leaves dopamine.', A),
  three('Blocker(s) of the voltage-gated calcium channels at the sympathetic nerve terminal', 'ziconotide', 'peptides from sea snails', 'carbidopa', I_II, 'Ziconotide is a sea snail peptide. Carbidopa blocks dopa decarboxylase.', A),
  one('The enzyme choline acetyltransferase:', ['Mediates uptake of acetylcholine into vesicles', 'Regulates the uptake of choline into varicosities', 'Catalyzes the synthesis of acetylcholine from choline', 'Catalyzes the hydrolysis of acetylcholine to release choline'], 2, 'It joins acetyl CoA to choline.', A),
  one('Which of the following decreases release of acetylcholine by depleting synaptic pools of calcium?', ['Clindamycin', 'Erythromycin', 'Gentamicin', 'Vancomycin'], 2, 'Aminoglycosides such as gentamicin block calcium entry into the nerve ending.', A),
  one('Which of the following is an agonist on NM receptors but causes receptor blockade at higher concentrations?', ['Atropine', 'Botulinum toxin', 'D-tubocurarine', 'Naphthoquinone', 'None of these'], 4, note('none of the four printed drugs does this, so “None of these” was added. Succinylcholine, nicotine and decamethonium are the usual examples.'), A),
  one('Activity of acetylcholine on vascular M3 receptor results in all of the following EXCEPT', ['Activation of guanyl cyclase', 'Activation of phosphodiesterase', 'Build up cGMP', 'Generation of nitric oxide'], 1, 'Nitric oxide switches on guanylyl cyclase and cGMP builds up; phosphodiesterase would remove it.', A),
  one('Pilocarpine use is contraindicated in:', ['Asthma', 'Non-obstructive bladder dysfunction', 'Severe xerostomia', 'Paralytic ileus'], 0, 'A muscarinic agonist constricts the airways. The others are conditions it can help.', A),
  curve('define drug potency', 2, 'Potency is read from the dose giving half the maximum effect, at the middle of the curve.'),
  curve('predict safety', 1, 'The steeper the slope, the smaller the step from a useful dose to too much.'),
  curve('define drug efficacy', 3, 'Efficacy is the height of the plateau, the greatest effect possible.'),
  curve('define baseline response', 0, 'The foot of the curve is the response before the drug does anything.'),
  one('A drug with a small volume of distribution would suggest that,', ['The lipid solubility of the drug is high', 'There is low plasma protein binding', 'There is high level of tissue binding', 'There is a high degree of plasma protein binding'], 3, 'A drug held on plasma proteins stays in the blood.', K),
  one('Rate of drug distribution is rapid for:', ['The skin due to large surface area', 'The muscle due to high protein mass', 'The liver due to rapid metabolism', 'The kidney due to rapid blood flow'], 3, 'How fast a drug arrives depends on blood flow.', K),
  one('Which of the following IS NOT a drug factor regarding the absorption of drugs?', ['Partition coefficient', 'Particle size', 'Mode of transport of the drug', 'pKa'], 2, note('the other three are physical properties of the drug itself. The way it is carried across depends on the membrane as well.'), K),
  one('The rate limiting step in the synthesis of adrenaline is catalyzed by:', ['dopa decarboxylase', 'monoamine oxidase', 'phenylethanolamine N-methyltransferase', 'tyrosine hydroxylase'], 3, 'Tyrosine hydroxylase is the slowest step for all the catecholamines.', A),
  one('Which of the following will be a better vasopressor in situations when cardiac stimulation is undesirable, such as during gas anesthesia?', ['Epinephrine', 'Isoprenaline', 'Norepinephrine', 'Phenylephrine'], 3, 'Phenylephrine acts on α1 receptors alone, so it raises the pressure without exciting the heart.', A),
  match('Blocks the uptake of choline', 3, 'Hemicholinium blocks the choline transporter.'),
  match('Blocks nicotinic receptors at the neuromuscular junction', 2, 'D-tubocurarine is a competitive blocker there.'),
  match('Mediates explosive acetylcholine release', 0, 'Latrotoxin from the black widow spider empties the vesicles.'),
  match('Blocks transport of acetylcholine into vesicles', 4, 'Vesamicol blocks the vesicle transporter.'),
];

const paper = (course, label, questions) => ({ course, label, source: 'Cology Mid Sample questions.pdf', questions });

export const PHARM_COLOGY_MID = [
  paper('hb3pharm1', 'Examination paper pages on kinetics, receptors and autonomic drugs', GENERAL),
  paper('hb3pharm2', 'Examination paper pages on gut and thyroid drugs', GUT),
];
