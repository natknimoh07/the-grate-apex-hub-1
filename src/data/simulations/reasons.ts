// "Why?" questions (owner, 2026-12-23: learners tapped an answer without
// knowing the reason). After every prediction, and to finish every challenge,
// the learner picks the mechanism. The first option is always the right one;
// the screen shuffles them. Wrong options are common mix-ups, written as long
// as the right one (tests/simulation-reasons.test.mjs).
import type { SimulationId } from '@/data/lesson-types';

export type Reason = readonly [right: string, wrong: string, wrong: string];

/** Simulation → prediction id ("s1-01", without the topic) → the reasons. */
export const PREDICTION_REASONS: Partial<Record<SimulationId, Record<string, Reason>>> = {
  'cardiac-cycle': {
    's1-01': ['The beat gets shorter and diastole loses most of the time', 'Systole and diastole shorten by exactly the same proportion', 'Systole gets longer because the heart has to work harder'],
    's1-02': ['Ventricular pressure is above atrial but still below aortic pressure', 'Ventricular pressure is already higher than the pressure in the aorta', 'The atria are contracting and pushing the last blood into the ventricles'],
  },
  'sounds-jvp': {
    's2-01': ['Blood leaks back through a valve that should be shut in systole', 'Blood is forced forward through a valve that has become narrow', 'Blood leaks back from the aorta while the ventricle is filling'],
    's2-02': ['More venous return makes the right ventricle take longer to eject it', 'More blood in the left ventricle makes the aortic valve shut later', 'The heart rate falls, so both valves shut later by the same amount'],
  },
  'pv-loop': {
    's3-01': ['The valve opens later and shuts sooner, so less blood leaves with each beat', 'The ventricle fills less because the high pressure blocks the mitral valve', 'The heart muscle contracts less strongly when the aorta is stiff and full'],
    's3-02': ['Stretched muscle fibres contract with more force', 'A fuller ventricle lowers the pressure in the aorta', 'More filling releases adrenaline onto the muscle fibres'],
    's3-03': ['The muscle squeezes harder, so it empties itself further', 'The ventricle fills with less blood before it contracts', 'The aortic valve opens against a lower pressure than before'],
  },
  'vessel-flow': {
    's4-01': ['Flow depends on the radius to the fourth power, not on its square', 'Flow depends on the cross-section, which is the radius squared', 'Flow depends directly on the radius, but the vessel is also longer'],
    's4-02': ['Thin blood flows faster, so its Reynolds number is higher', 'Thin blood flows more slowly, so its layers begin to separate', 'Thin blood sticks to the wall, which makes the vessel narrower'],
  },
  'capillary-starling': {
    's5-01': ['Less oncotic pull means less fluid comes back into the capillary', 'Low protein raises the blood pressure inside the capillary', 'Low protein makes the capillary wall leak red cells into the tissue'],
    's5-02': ['A higher pressure still pushes fluid out at the venous end', 'The plasma proteins are lost as the venous pressure rises', 'The lymph vessels start to carry fluid back into the tissue'],
  },
  'baroreflex': {
    's6-01': ['The baroreceptors fire less, which frees the sympathetic nerves to act', 'The baroreceptors fire more, which switches on the sympathetic nerves', 'The heart itself senses that there is less blood and speeds up to match'],
    's6-02': ['The medulla gets no news of the fall, so it does not respond', 'The medulla knows, but the arterioles can no longer constrict', 'The vagus fires at full strength once its nerves have been cut'],
  },
  'shock': {
    's7-01': ['The veins are empty, and the reflex speeds up the heart', 'The heart is failing, so blood backs up in the neck veins', 'The vessels have dilated, so the skin is warm and the veins are full'],
    's7-02': ['Blood pools in the legs and no vessels constrict to make up for it', 'Standing makes the heart pump more blood than the vessels can hold', 'The diabetic heart muscle is too weak to pump blood up to the head'],
  },
  'cerebral-flow': {
    's8-01': ['Brain arterioles dilate enough to keep the flow steady', 'The heart sends a larger share of its output to the brain', 'Brain arterioles constrict, which holds the pressure up in the head'],
    's8-02': ['CO₂ makes the brain’s own arterioles relax', 'CO₂ raises the pressure inside the skull', 'CO₂ makes the heart beat harder and faster'],
  },
  'ecg': {
    's9-01': ['No impulse gets through, so a slower pacemaker lower down takes over', 'Every second impulse gets through, so the rate is exactly halved', 'The SA node slows down to protect the ventricles from the block'],
    's9-02': ['Conduction through the AV node is slow, but every impulse gets through', 'Conduction through the ventricles is slow and follows another path', 'Every second impulse is lost in the AV node before the ventricles'],
  },
  'receptor-adaptation': {
    's1-01': ['A bigger generator potential reaches threshold more often each second', 'Each action potential becomes taller when the stimulus is stronger', 'The fibre conducts its impulses faster when the stimulus is stronger'],
    's1-02': ['The generator potential fades until it is below threshold', 'The nerve fibre runs out of sodium and cannot fire again', 'The brain blocks the signal because it is no longer interesting'],
    's1-03': ['It adapts slowly, so its generator potential lasts', 'It is stimulated more strongly than the touch receptor', 'It adapts quickly and then starts firing again from the beginning'],
  },
  'stretch-reflex': {
    's2-01': ['The spindle is already tight, so the same tap stretches it more', 'The quadriceps itself is stronger when the patient is anxious', 'The Golgi tendon organ fires more and adds to the contraction'],
    's2-02': ['The afferent signal from the spindle cannot get into the cord', 'The motor signal cannot get out to the quadriceps', 'The spindle has been destroyed along with its nerve supply'],
    's2-03': ['The same Ia signal also inhibits the motor neurons of the hamstrings', 'The hamstrings are stretched, so their own reflex relaxes them', 'The brain tells the hamstrings to let go before the tap arrives'],
    's2-04': ['The Golgi tendon organs inhibit it, which protects the tendon from tearing', 'The muscle spindles stop firing because the muscle is so tight', 'The motor neuron runs out of transmitter after such a long effort'],
  },
  'sensory-tracts': {
    's3-01': ['Pain fibres cross as soon as they enter the cord', 'Pain fibres cross only when they reach the medulla', 'Pain fibres never cross, but the brain reads them as the other side'],
    's3-02': ['Vibration fibres stay on their own side until they reach the medulla', 'Vibration fibres cross in the cord just above where they enter', 'Vibration fibres run on both sides, but the right side is larger'],
    's3-03': ['Above the medulla, both pathways have already crossed', 'The two pathways cross inside the thalamus itself', 'The right thalamus receives only the fibres that did not cross below'],
  },
  'pain-gate': {
    's4-01': ['C fibres are slow, and their substance P builds up over many seconds', 'Aδ fibres keep firing for longer than C fibres after an injury', 'The brain switches the fast pain off as soon as it has been noticed'],
    's4-02': ['Touch fibres inhibit pain transmission in the dorsal horn', 'Rubbing carries the substance P away in the blood', 'Touch fibres travel to the brain and block the thalamus from there'],
    's4-03': ['Endorphins and enkephalins block transmission in the cord', 'The injured tissue stops making the chemicals that cause pain', 'The C fibres are cut off from the skin until the wound has healed'],
  },
  'dorsal-horn': {
    's5-01': ['It takes input only from the C and Aδ pain fibres', 'It takes input only from the descending fibres', 'It is switched off by the wide dynamic range cell beside it'],
    's5-02': ['It receives both touch and pain fibres, and adds their input together', 'It receives only pain fibres, so the touch was being ignored', 'It is excited by the nociceptive-specific cell in the lamina above'],
    's5-03': ['They inhibit the relay cells in the dorsal horn', 'They stop the pain fibres from firing in the skin', 'They send the pain signal up a different tract instead'],
  },
  'motor-lesion': {
    's6-01': ['The muscle has lost its own supply from the lower motor neuron', 'The muscle has lost its control from the motor cortex', 'The muscle has lost its blood supply along with the nerve'],
    's6-02': ['Spinal shock passes and the reflex arc has no control from above', 'The cut fibres grow back across the gap and reconnect with the cord', 'The muscle becomes stronger as it learns to work without the brain'],
    's6-03': ['Its lower motor neuron is still alive and goes on supplying the muscle', 'The right cortex takes over and moves the right leg normally', 'A stroke affects only sensation, so the muscle is still being used'],
  },
  'cerebellar-reach': {
    's7-01': ['The movement is no longer braked in time to stop', 'The arm muscles have become stronger than normal', 'The patient cannot see or feel where the target is'],
    's7-02': ['There is more time for feedback to correct it', 'The cerebellum recovers when it has less to do', 'A slow movement uses only the muscles nearest the shoulder'],
  },
  'basal-ganglia': {
    's8-01': ['Without dopamine the striatum puts too strong a brake on movement', 'Without dopamine the motor cortex can no longer reach the muscles', 'Without dopamine the striatum goes silent and the brake is released'],
    's8-02': ['Losing striatal neurons weakens the brake on movement', 'Losing striatal neurons strengthens the brake on movement', 'Losing striatal neurons stops the substantia nigra making dopamine'],
  },
  'brain-lesion': {
    's9-01': ['Broca’s area plans the movements of speech', 'Broca’s area works out what words mean', 'Broca’s area carries sound from the ear to the cortex'],
    's9-02': ['The primary visual cortex still works and receives the image', 'The other eye takes over the whole of her vision', 'The visual association area is only needed in the dark'],
    's9-03': ['The hippocampus files new memories into long-term storage', 'The hippocampus is where all of our old memories are kept', 'The hippocampus keeps us awake enough to notice new things'],
  },
  'breathing-mechanics': {
    's1-01': ['The chest expands more, which stretches the closed pleural space', 'The lungs push outwards on the pleura as they fill with air', 'The airways close a little, so the air cannot reach the pleura'],
    's1-02': ['Nothing holds the lung out any more, so its own recoil shuts it', 'The air pushes the lung down with more than atmospheric pressure', 'The breathing muscles stop when they sense air around the lung'],
    's1-03': ['Narrow tubes resist flow, so the same effort moves less air', 'Narrow tubes make the lung tissue stiffer and harder to stretch', 'Narrow tubes make the pressure in the pleural space rise to zero'],
  },
  'spirometry': {
    's2-01': ['The abdomen pushes the diaphragm up', 'The breathing muscles relax completely', 'Gravity pulls air into the lower parts of the lungs'],
    's2-02': ['Stiff lungs cannot expand to their full size', 'Narrow airways trap air in the lungs', 'The chest muscles have become weak and thin'],
    's2-03': ['Tidal volume and inspiratory reserve are two parts of the same space', 'Vital capacity counts only the air that is left after breathing out', 'A bigger breath makes the residual volume smaller by the same amount'],
  },
  'lung-compliance': {
    's3-01': ['High surface tension in the fluid lining makes the alveoli pull shut', 'The premature lung has too much elastic tissue in its walls', 'Without surfactant the airways fill with mucus and close up'],
    's3-02': ['A stiff lung opens less for the same pull from the muscles', 'Scar tissue blocks the bronchioles so no air can pass', 'A stiff lung raises the pressure needed to breathe out'],
    's3-03': ['Lost elastic fibres leave the lung easy to stretch', 'Extra elastic fibres pull the lung open more easily', 'The walls between the alveoli become thick and hold them open'],
  },
  'alveolar-ventilation': {
    's4-01': ['Every breath loses the same 150 ml to dead space, however small', 'Fast breathing makes the dead space itself much larger', 'Fast breathing leaves no time for gas to cross the membrane'],
    's4-02': ['Fewer breaths means the dead space is paid for less often', 'Slow breathing makes the dead space shrink towards zero', 'Slow breathing raises the minute volume above its normal value'],
    's4-03': ['The tube holds stale air that is breathed in first', 'The tube narrows the airway so that less air can flow', 'The tube lowers the amount of O₂ in the air around the diver'],
  },
  'o2-dissociation': {
    's5-01': ['This part of the curve is almost flat, near its top', 'This part of the curve is at its steepest', 'Haemoglobin holds the same O₂ at every pressure'],
    's5-02': ['This part of the curve is the steep part', 'This part of the curve is nearly flat', 'Haemoglobin loses all of its O₂ at once below 40 mmHg'],
    's5-03': ['H⁺ binds haemoglobin and weakens its grip on O₂', 'H⁺ binds haemoglobin and tightens its grip on O₂', 'H⁺ takes the place of O₂ on the iron of each haem group'],
    's6-01': ['Heat weakens the grip of haemoglobin on its O₂', 'Heat makes the lungs take up more O₂ than before', 'Heat makes more O₂ dissolve in the plasma than usual'],
    's6-02': ['Fetal haemoglobin binds 2,3-DPG poorly', 'Fetal blood contains much more 2,3-DPG', 'Fetal haemoglobin carries its O₂ dissolved in plasma'],
    's6-03': ['CO takes binding sites and tightens the grip of the rest', 'CO lowers the PO₂ of the air that reaches the alveoli', 'CO takes binding sites and loosens the grip of the rest'],
  },
  'vq-matching': {
    's7-01': ['With no fresh air, the blood has nothing to exchange with', 'With no blood flow, the gas in the alveolus never changes', 'The blood gives its O₂ back to the empty alveolus as it passes'],
    's7-02': ['Little blood passes, so little of the alveolar O₂ is taken away', 'More blood passes, so more O₂ is brought to the alveolus', 'The air at the top of the lung contains more O₂ when we breathe in'],
    's7-03': ['O₂ crosses the membrane less easily than CO₂', 'CO₂ crosses the membrane less easily than O₂', 'O₂ is a larger molecule and cannot pass through scar tissue'],
  },
  'breathing-control': {
    's8-01': ['CO₂ makes the CSF acid, which drives the central receptors', 'CO₂ pushes O₂ off haemoglobin, which drives the carotid bodies', 'CO₂ relaxes the airways, so more air flows in with each breath'],
    's8-02': ['The carotid bodies sense dissolved O₂, which is still normal', 'The carotid bodies sense O₂ content, which is still normal', 'The carotid bodies stop working when the blood is too thin'],
    's8-03': ['H⁺ in the blood drives the carotid and aortic chemoreceptors', 'H⁺ in the blood slows the heart, so the lungs make up for it', 'H⁺ uses up the O₂ in the blood, which drives the central receptors'],
  },
  'altitude-hypoxia': {
    's9-01': ['Air pressure is lower, so its O₂ pressure is lower', 'Mountain air contains a smaller percentage of O₂', 'Cold air makes the alveolar membrane thicker and slower'],
    's9-02': ['Erythropoietin has slowly raised the haemoglobin', 'The barometric pressure has slowly risen again', 'The tissues have stopped using as much O₂ as before'],
    's9-03': ['Blue colour needs about 5 g/dl of reduced haemoglobin to show at all', 'Blue colour needs a low PO₂ in the alveoli, which is normal here', 'Anaemic blood holds its O₂ so tightly that none is ever released'],
  },
  'renal-vessels': {
    's1-01': ['Blood is held back inside the glomerulus', 'Less blood is let into the glomerulus', 'More blood is sent through the peritubular capillaries'],
    's1-02': ['Less NaCl reaches the macula densa', 'More NaCl reaches the macula densa', 'More blood stretches the wall of the afferent arteriole'],
    's1-03': ['Its long loop needs vessels that follow it into the medulla', 'Its glomerulus is much larger and needs a second blood supply', 'Its loop stays in the cortex, where the straight vessels begin'],
  },
  'glomerular-filtration': {
    's2-01': ['The afferent arteriole constricts as pressure rises', 'The efferent arteriole constricts as pressure rises', 'The glomerular membrane becomes less leaky at high pressure'],
    's2-02': ['The afferent arteriole is constricted by noradrenaline', 'The afferent arteriole is dilated by noradrenaline', 'The capsule fills with urine that cannot drain into the tubule'],
    's2-03': ['Capsular pressure opposes filtration, so it is subtracted', 'Capsular pressure helps filtration, so it has to be added on', 'Capsular pressure replaces the oncotic pressure in the sum'],
  },
  'glucose-tm': {
    's3-01': ['More glucose is filtered than the carriers can take back', 'The carriers run backwards when plasma glucose is this high', 'High glucose makes the glomerulus leak sugar it normally holds back'],
    's3-02': ['The carriers still have spare capacity to take it back', 'The extra glucose is not filtered at the glomerulus', 'The extra glucose is stored in the cells of the tubule'],
    's3-03': ['The Na⁺ gradient that pulls glucose into the cell is lost', 'The glucose carriers themselves run on ATP directly', 'The filtered glucose is held back by the glomerulus instead'],
  },
  'urine-concentration': {
    's4-01': ['Aquaporins open, so water leaves the collecting duct', 'Aquaporins close, so water stays in the collecting duct', 'More salt is secreted into the urine in the collecting duct'],
    's4-02': ['Salt is no longer pumped out of the thick limb into the medulla', 'Water is no longer able to leave the descending limb', 'More salt is pumped out, so the medulla becomes too strong'],
    's4-03': ['Without ADH the duct is watertight, so water is lost', 'Alcohol is filtered and holds water in the tubule', 'Alcohol raises the GFR so high that the tubule cannot keep up'],
  },
  'renal-clearance': {
    's5-01': ['The tubule secretes a little creatinine as well', 'The tubule reabsorbs a little creatinine as well', 'Creatinine is filtered more easily because it is smaller'],
    's5-02': ['All the filtered glucose is reabsorbed', 'Glucose is too large to be filtered at all', 'Glucose is used up by the kidney before it is filtered'],
    's5-03': ['Excretion doubles too, so the ratio does not change', 'The kidney slows its filtration to protect itself', 'The extra inulin is reabsorbed, so excretion stays the same'],
    's5-04': ['Less of each millilitre of blood is plasma', 'Thicker blood flows faster through the kidney', 'More red cells make the kidney filter more plasma'],
  },
  'micturition': {
    's6-01': ['The detrusor relaxes as the bladder fills', 'The urine is reabsorbed as fast as it arrives', 'The external sphincter lets a little urine out each time'],
    's6-02': ['The contraction is strong and keeps itself going', 'The bladder empties by gravity until its neck is level', 'The person stops as soon as the urge has disappeared'],
    's6-03': ['The parasympathetic supply to the detrusor is lost', 'The external sphincter is locked shut by the cut nerve', 'The sympathetic supply to the detrusor has been lost'],
  },
  'acid-base': {
    's7-01': ['CO₂ and water form H₂CO₃, which releases H⁺', 'CO₂ uses up the H⁺ that is already in the plasma', 'CO₂ stops the kidney from making any new HCO₃⁻'],
    's7-02': ['The kidney has had time to make new HCO₃⁻', 'The lungs have had time to blow the CO₂ off', 'The CO₂ has slowly turned into HCO₃⁻ and lost its acid'],
    's7-03': ['Acid drives the breathing harder, which blows CO₂ off', 'Acid is turned into CO₂, which collects in the blood', 'The kidney removes CO₂ from the blood within two hours'],
  },
  'feedback-axis': {
    's1-01': ['Less T4 means less negative feedback on the pituitary', 'The failing thyroid sends a signal that asks for more TSH', 'The pituitary fails along with the gland that it controls'],
    's1-02': ['The tablets shut down ACTH, so nothing drives the adrenal cortex', 'The tablets damage the cells of the adrenal cortex directly', 'The gland stores its cortisol while the tablets do its work'],
    's1-03': ['The fault is in the pituitary that controls it, not the gland', 'The fault is in the adrenal gland, which ignores feedback', 'The fault appeared second, after another illness had begun'],
  },
  'adh-water': {
    's2-01': ['Volume receptors sense the loss and call for ADH', 'Blood loss makes the plasma more concentrated at once', 'The kidney senses the loss and releases its own ADH'],
    's2-02': ['It switches ADH off, so water is not taken back', 'It switches ADH on, so more water is pushed out', 'It makes the glomerulus filter far more water than normal'],
    's2-03': ['Too much water is kept, which dilutes the Na⁺', 'Too much Na⁺ is lost in the urine with the water', 'Too much Na⁺ moves into the cells when ADH is high'],
  },
  'growth-hormone': {
    's3-01': ['GH frees fat for fuel and so spares the glucose', 'GH is needed to store glucose when food is short', 'GH is released whenever the child is not growing'],
    's3-02': ['The growth plates in the bones are still open', 'The child’s bones are softer and stretch', 'The child has more GH receptors than an adult has'],
    's3-03': ['The growth plates of the bones have already fused', 'The adult pituitary makes a weaker form of GH', 'The adult liver no longer responds to GH at all'],
  },
  'thyroid-axis': {
    's4-01': ['Less T4 is made, so its negative feedback on TSH weakens', 'Iodine normally blocks the release of TSH directly', 'The pituitary needs iodine to know how much TSH to make'],
    's4-02': ['The heart muscle makes more β receptors for it', 'The heart is stretched by the swollen gland', 'The thyroid releases adrenaline along with its T4'],
    's4-03': ['A failed pituitary cannot answer TRH, however much is given', 'The hypothalamus is already making too much TRH', 'The thyroid blocks TRH before it reaches the pituitary'],
  },
  'adrenal-axis': {
    's5-01': ['Low cortisol lifts the brake it keeps on the pituitary', 'The dying gland releases the ACTH that it had stored', 'Low aldosterone makes the pituitary release more ACTH'],
    's5-02': ['Aldosterone makes the tubule lose K⁺ as it keeps Na⁺', 'Aldosterone pushes K⁺ into the cells and out of plasma', 'Aldosterone makes the tubule keep K⁺ and lose Na⁺ instead'],
    's5-03': ['Renin is released and angiotensin II drives the adrenal', 'ACTH rises with the blood loss and is the main drive for it', 'The adrenal senses that its own blood flow has fallen'],
  },
  'glucose-insulin': {
    's6-01': ['Glucose itself enters and stimulates the β cells', 'Glucagon rises first and calls for insulin', 'The liver releases insulin that it had stored'],
    's6-02': ['Without insulin, cells do not take up glucose', 'Without insulin, the gut absorbs far more glucose', 'Without insulin, the kidney makes glucose from protein'],
    's6-03': ['Insulin drives K⁺ into the cells along with the glucose', 'Insulin makes the kidney pass more K⁺ in the urine', 'Insulin swaps K⁺ for glucose, so it leaves the cells'],
  },
  'calcium': {
    's7-01': ['PTH is what keeps plasma calcium up', 'PTH is what stores calcium in the bones', 'The thyroid was making the calcium that is now missing'],
    's7-02': ['Less calcium is absorbed, so plasma Ca²⁺ dips', 'More calcium is absorbed, so plasma Ca²⁺ climbs', 'Vitamin D normally acts as a substitute for PTH in bone'],
    's7-03': ['It switches off the osteoclasts that break down bone', 'It switches on the osteoblasts to eat bone', 'It stops the kidney from making active vitamin D'],
  },
  'gut-transit': {
    's1-01': ['Its folds and villi give a huge surface full of carriers', 'Its strong acid breaks the food into small units', 'Its contents stay there for longer than in the colon'],
    's1-02': ['Fat in the duodenum signals the stomach to slow down', 'Fat blocks the carriers for other nutrients', 'Fat floats, so it is the first part to leave the stomach'],
    's1-03': ['A bulky, soft residue makes the colon push harder', 'Fibre is digested faster than the rest of the meal', 'Fibre stops the small intestine from absorbing water'],
  },
  'nutrient-digestion': {
    's2-01': ['Fat stays in large drops that lipase cannot get into', 'Lipase is made in the liver and arrives with the bile', 'Bile is the enzyme that splits fat into fatty acids'],
    's2-02': ['Trypsin is never switched on', 'Pepsin is never switched on', 'Amino acid carriers are never made'],
    's2-03': ['Only single sugars can be absorbed by the villi', 'Lactose is destroyed by the stomach acid', 'Lactose is absorbed only by the wall of the colon'],
  },
  'gut-water': {
    's3-01': ['Water follows the solutes that are absorbed there', 'Water is pumped across the wall by its own ATPase', 'Water is absorbed only once it has reached the colon'],
    's3-02': ['Cl⁻ pours into the gut and water follows it', 'The toxin destroys the villi that absorb water', 'The toxin makes the colon push its contents too quickly'],
    's3-03': ['SGLT1 still works and brings Na⁺ and water in', 'The glucose binds the toxin and makes it harmless', 'The salt closes the Cl⁻ channels that the toxin opened'],
  },
  'saliva': {
    's4-01': ['Sour taste is the strongest drive to the parasympathetic nerves', 'The acid burns the tongue, which releases saliva from the wound', 'The acid draws water out of the glands by osmosis through the ducts'],
    's4-02': ['The ducts take out salt but let no water follow', 'The ducts add water to the saliva as it flows past', 'The ducts take out water but leave the salt behind'],
    's4-03': ['Sympathetic nerves give a small, protein-rich flow', 'Sympathetic nerves give a large flow of watery saliva', 'Anxiety breaks down the gland, which releases its protein'],
  },
  'pancreatic-secretion': {
    's5-01': ['Acid releases secretin, which acts on the duct cells', 'Acid releases CCK, which acts on the duct cells', 'Acid passes into the pancreas and is neutralised there'],
    's5-02': ['They release CCK, which acts on the acinar cells there', 'They release secretin, which acts on the acinar cells', 'They pass into the pancreas and are used to build enzymes'],
    's5-03': ['This phase is carried by the vagus from the brain', 'This phase is carried by secretin in the blood', 'This phase is carried by sympathetic nerves to the gut'],
  },
  'gastric-phases': {
    's6-01': ['The brain drives the stomach through the vagus before food arrives', 'The smell of food reaches the stomach and irritates it', 'The empty stomach fills with acid that it had been storing'],
    's6-02': ['The order from the brain travels in the vagus', 'The parietal cells die when the vagus is cut', 'The vagus normally stops gastrin from being made'],
    's6-03': ['The duodenum sends back signals that inhibit the stomach', 'The stomach has used up all the acid that it can make', 'The duodenum takes over and makes the acid for itself'],
  },
  'gut-muscle': {
    's7-01': ['The slow waves rise further above threshold', 'The slow waves come much more often', 'The slow waves fall further below threshold'],
    's7-02': ['The slow waves no longer reach threshold', 'The slow waves stop completely in the muscle', 'The blood supply to the muscle has been cut off'],
    's7-03': ['The duodenum signals the stomach to wait', 'The acid makes the pylorus stay wide open', 'The duodenum pushes its contents back into the stomach'],
  },
  'defecation': {
    's8-01': ['The rectum is stretched, which starts the reflex', 'The external sphincter relaxes as the rectum fills', 'The sigmoid colon contracts against a closed anus'],
    's8-02': ['The puborectalis sling relaxes', 'The puborectalis sling contracts', 'The internal sphincter pulls the rectum forwards'],
    's8-03': ['That nerve holds the voluntary sphincter shut', 'That nerve holds the internal sphincter shut', 'That nerve makes the rectum relax and store faeces'],
  },
  'bilirubin': {
    's9-01': ['The liver cannot conjugate it as fast as it is made', 'The bile duct is blocked by the broken red cells', 'The liver cells die and spill out their bilirubin'],
    's9-02': ['The liver has already conjugated it, but it cannot drain', 'The liver stops conjugating as soon as the duct is blocked', 'The stone breaks down red cells as they pass through the liver'],
    's9-03': ['Fat releases CCK, which makes it contract', 'Fat releases secretin, which makes it fill', 'The bile is reabsorbed when a meal arrives'],
  },
  'male-tract': {
    's1-01': ['Testosterone leaves in the blood, not in the duct', 'Testosterone is made by the prostate, not the testes', 'The ducts grow back together within a few days'],
    's1-02': ['Most of semen comes from the glands, not the testes', 'The testes make more fluid to replace the lost sperm', 'Sperm make up about half of the volume of the semen'],
    's1-03': ['Sperm production depends on local testosterone', 'Leydig cells are the cells that turn into sperm', 'Leydig cells feed the sperm inside the tubules'],
  },
  'spermatogenesis': {
    's2-01': ['Meiosis I separates the paired chromosomes', 'Mitosis copies the whole set into each cell', 'Meiosis II separates the paired chromosomes'],
    's2-02': ['Sperm leave the tubule before they are able to swim', 'Sperm can already swim when they leave the tubule', 'Sperm are made from stem cells in the epididymis'],
    's2-03': ['Its surface coat has to be stripped first', 'Its tail has to grow to its full length first', 'It has to finish its second meiotic division first'],
  },
  'testis-control': {
    's3-01': ['Spermatogenesis needs a cooler temperature', 'Leydig cells stop when they are too warm', 'Warm sperm swim away before they are counted'],
    's3-02': ['The drug itself adds to the level in the blood', 'The drug makes his Leydig cells work much harder', 'The drug stops the liver from removing testosterone'],
    's3-03': ['With LH suppressed, the tubules lose their testosterone', 'The high testosterone in the blood poisons the sperm cells', 'The drug blocks the ducts that carry the sperm out of the testis'],
  },
  'androgens': {
    's4-01': ['More of it is bound and cannot act', 'More of it is broken down in the liver', 'Less of it is made by the Leydig cells'],
    's4-02': ['DHT, not testosterone, shapes the external parts', 'Testosterone shapes the external genitalia', 'Estrogen shapes the external genitalia in boys'],
    's4-03': ['Low testosterone lifts the negative feedback on LH', 'The failing testes make and release their own LH', 'The pituitary has failed together with the testes'],
  },
  'ovarian-cycle': {
    's5-01': ['Meiosis started before birth and then paused', 'Meiosis starts afresh at the beginning of every cycle', 'Meiosis is completed before the girl is born'],
    's5-02': ['It fills with follicular fluid as it matures', 'It divides into several smaller follicles', 'It is filled by blood from the last period'],
    's5-03': ['hCG from the embryo keeps it alive', 'FSH from the pituitary keeps it alive', 'The uterus sends progesterone back to it'],
  },
  'menstrual-cycle': {
    's6-01': ['High estrogen now has a positive feedback effect', 'Falling estrogen removes the brake on the pituitary', 'Rising progesterone makes the pituitary release LH'],
    's6-02': ['Progesterone raises the body’s set point', 'Estrogen raises the body’s set point', 'The growing endometrium gives off heat'],
    's6-03': ['hCG from the embryo keeps the corpus luteum going', 'The placenta has already replaced the ovary', 'LH from the pituitary stays high all through pregnancy'],
  },
  'ovulation-disorders': {
    's7-01': ['Prolactin suppresses GnRH in the hypothalamus', 'Prolactin damages the follicles in the ovary', 'Prolactin takes the place of LH at its receptor'],
    's7-02': ['The hypothalamus sends out less GnRH', 'The muscles use up the estrogen as fuel', 'The ovary has run out of follicles very early'],
    's7-03': ['Estrogen normally holds bone resorption back', 'Estrogen normally carries calcium into the gut', 'High FSH dissolves the calcium out of the bones'],
  },
  'lifespan': {
    's8-01': ['Kisspeptin wakes up the GnRH neurons in the brain', 'The ovaries start first and switch the brain on', 'The growing bones release GnRH into the blood'],
    's8-02': ['Breast tissue responds early to rising estrogen', 'Bleeding comes first and breast growth follows', 'Pubic hair appears only once the periods have begun'],
    's8-03': ['Few follicles are left in the ovaries to make estrogen', 'The pituitary grows larger as a woman gets older', 'The ovaries make more estrogen than they did before'],
  },
  'fertilisation': {
    's9-01': ['It is where the sperm and the egg usually meet', 'It is the only part of the tube with a lining', 'It is where the ovary releases its egg directly'],
    's9-02': ['It divides for days while the tube carries it along', 'It implants in the tube and then breaks free again', 'It stays in the ampulla until the lining is ready'],
    's9-03': ['hCG does the work of LH on the corpus luteum', 'hCG stops the uterus from taking up progesterone', 'hCG turns the corpus luteum into the placenta'],
  },
  'labour-lactation': {
    's10-01': ['The stretched cervix signals for more oxytocin', 'The stretched cervix signals for less oxytocin', 'The placenta squeezes out the oxytocin that it stored'],
    's10-02': ['Prostaglandins raise the Ca²⁺ inside the uterine muscle', 'Prostaglandins relax the muscle between contractions', 'Prostaglandins are the food the uterine muscle runs on'],
    's10-03': ['Milk that is not let down slows further production', 'Milk is turned back into blood when a mother is upset', 'Distress makes the breast release all its milk at once'],
  },
  'aqueous-humour': {
    's1-01': ['Fluid is made as before but leaves more slowly', 'The eye makes more fluid when the drain is blocked', 'The lens swells up and takes the space of the fluid'],
    's1-02': ['Less comes in while the same drainage carries on', 'The drain opens wider when less fluid is being made', 'The vitreous takes up the fluid that is left over'],
    's1-03': ['The aqueous is made but cannot reach the drain at all', 'The closed iris stops light from reaching the nerve', 'The iris presses directly on the head of the nerve'],
  },
  'accommodation': {
    's2-01': ['Near light spreads out and needs more bending', 'Near light is brighter and needs a smaller pupil', 'Near light arrives parallel and needs less bending'],
    's2-02': ['The eye bends light too much for its length', 'The eye bends light too little for its length', 'The lens is too stiff to change its shape at all'],
    's2-03': ['The old lens is too stiff to round up', 'The ageing eyeball has grown too long', 'The old retina no longer responds to the light'],
  },
  'phototransduction': {
    's3-01': ['cGMP falls, so its cation channels close', 'cGMP rises, so its cation channels open', 'Light opens Na⁺ channels, so Na⁺ rushes in'],
    's3-02': ['The rod is now more negative than in the dark', 'The rod is now less negative than in the dark', 'The rod has used up all of its stored glutamate'],
    's3-03': ['There is less rhodopsin to catch the light', 'There is less glutamate for the rod to release', 'The pupil cannot open wide without vitamin A'],
  },
  'visual-fields': {
    's4-01': ['The crossing fibres carry the outer fields', 'The crossing fibres carry the inner fields', 'The tumour presses on the nerve of one eye only'],
    's4-02': ['The tract carries one half of the view from both eyes', 'The tract carries the whole of the view from the left eye', 'The tract carries only the fibres that crossed at the chiasm'],
    's4-03': ['All of the fibres from that eye run in its own nerve', 'Half of its fibres have already crossed over there', 'The left nerve takes over the outer half of its field'],
  },
  'pupil-reflex': {
    's5-01': ['The midbrain sends its signal to both of the sides', 'The light passes through to the other eye', 'Both optic nerves carry the light from the right eye'],
    's5-02': ['No signal from the lit eye reaches the midbrain', 'The left oculomotor nerve has been cut as well', 'The left pupil responds only to light in the left eye'],
    's5-03': ['Its own motor supply has been cut', 'Its own optic nerve has been cut', 'The light in the left eye does not reach the midbrain'],
  },
  'sound-transmission': {
    's6-01': ['They normally match air to the fluid behind', 'They normally protect the ear by blocking sound', 'They normally turn the sound into nerve impulses'],
    's6-02': ['High notes peak at the stiff base', 'High notes peak at the floppy apex', 'High notes make the whole membrane move together'],
    's6-03': ['Sound over 85 dB can damage the cochlear hair cells', 'Sound over 85 dB can damage only the eardrum', 'Sound is dangerous only when it causes pain at once'],
  },
  'hearing-loss': {
    's7-01': ['Bone conduction goes round the blockage', 'Bone conduction is blocked by wax as well', 'Wax makes the cochlea itself less sensitive'],
    's7-02': ['Noise kills the hair cells there first', 'Noise makes the eardrum thicker over time', 'Noise damages the hearing part of the brain'],
    's7-03': ['Each ear is heard by the cortex on both sides of the brain', 'Each ear is heard only by its own side of the brain', 'The cortex plays no part in what we do with sounds'],
  },
  'vestibular': {
    's8-01': ['The fluid lags behind and bends the cupula', 'The fluid moves ahead of the turning head', 'The otoliths slide backwards inside the canal'],
    's8-02': ['The fluid has caught up and now turns with the head', 'The hair cells have been worn out by turning', 'The brain has switched off the signal to save effort'],
    's8-03': ['The fluid keeps moving after the head stops', 'The fluid stops at the same time as the head', 'The eyes keep turning and carry the head along'],
  },
  'taste': {
    's9-01': ['Sweet needs that pathway to release ATP', 'Sweet enters the cell through a Na⁺ channel', 'Sugar can no longer dissolve in the saliva'],
    's9-02': ['Salt enters through its own channel', 'Salt uses the same G-protein as sugar', 'Salt acts on the nerve ending, not on a cell'],
    's9-03': ['The back third of the tongue has its own nerve supply', 'Bitter taste always travels in its own nerve', 'The back third is supplied by the trigeminal nerve'],
  },
  'smell': {
    's10-01': ['More receptors are bound, so more channels open', 'Each impulse is larger when the smell is stronger', 'More receptor cells grow when the smell is stronger'],
    's10-02': ['Fewer molecules get through to the cilia', 'The mucus digests the receptors on the cilia', 'The cold virus blocks the olfactory cortex directly'],
    's10-03': ['The axons are torn before they reach the bulb', 'The receptor cells have been torn off the mucosa', 'The odour leaks away through the crack in the bone'],
  },
};

/** Simulation → challenge id → the reasons. */
export const CHALLENGE_REASONS: Partial<Record<SimulationId, Record<string, Reason>>> = {
  'cardiac-cycle': {
    coronary: ['A faster beat steals time mainly from diastole', 'A faster beat steals time mainly from systole', 'The coronary arteries fill mainly during systole'],
    shut: ['Ventricular pressure lies between atrial and arterial', 'Ventricular pressure is lower than atrial pressure', 'Ventricular pressure is higher than arterial pressure'],
  },
  'sounds-jvp': {
    'systolic-backflow': ['The mitral valve leaks while the ventricle contracts', 'The mitral valve is too narrow while the ventricle fills', 'The aortic valve leaks while the ventricle is relaxing'],
    'diastolic-forward': ['A narrow mitral valve makes the filling flow turbulent', 'A leaking mitral valve lets blood back into the atrium', 'A narrow aortic valve makes ejection turbulent and noisy'],
  },
  'pv-loop': {
    standing: ['Rate and contractility make up for the lost filling', 'A faster heart gives each beat more time to fill', 'More contractility brings the pooled blood back up'],
    exercise: ['Output is stroke volume times rate, and both can rise', 'Output depends on heart rate and hardly on stroke volume', 'Output rises only when the aortic pressure rises as well'],
  },
  'vessel-flow': {
    double: ['A small change in radius has a fourth-power effect', 'Flow doubles only when the radius is doubled as well', 'A wider vessel makes the blood itself less viscous'],
    bruit: ['Thin blood has a higher Reynolds number', 'Thick blood has a higher Reynolds number', 'Thin blood pulls the vessel wall inwards'],
  },
  'capillary-starling': {
    dry: ['With a weak pull inwards, the push outwards must be less', 'With a weak pull inwards, the push outwards must be greater', 'Lowering capillary pressure puts protein back into the plasma'],
  },
  'baroreflex': { buffer: ['The reflex slows the heart and opposes the rise', 'The reflex speeds up the heart and adds to the rise', 'The drug wears off as soon as the pressure starts to rise'] },
  'shock': { 'high-jvp': ['The heart cannot take blood forward, so it backs up', 'The blood volume is too low to fill the neck veins', 'The vessels are wide open, so blood pools in the legs'] },
  'cerebral-flow': { perfuse: ['Perfusion pressure is arterial minus intracranial', 'Perfusion pressure is arterial plus intracranial', 'High skull pressure makes the brain vessels dilate'] },
  'ecg': {
    twenty: ['Twenty squares of 0.04 s is 0.8 s, or 75 a minute', 'Twenty squares of 0.2 s is 4 s, or 15 beats a minute', 'Twenty squares of 0.04 s is 0.8 s, or 80 beats a minute'],
    'every-second': ['Some beats are dropped without the PR getting longer', 'The PR gets longer each time until a beat is dropped', 'No beats get through and the ventricles beat alone'],
  },
  'receptor-adaptation': { steady: ['Only a slowly adapting receptor still fires after 8 s', 'Only a rapidly adapting receptor still fires after 8 s', 'Any receptor keeps firing if the stimulus is strong'] },
  'stretch-reflex': { reinforce: ['Tightening the spindle makes it more sensitive', 'Tightening the tendon organ makes it fire sooner', 'More γ drive makes the quadriceps itself contract'] },
  'sensory-tracts': {
    'pain-only': ['Only the crossed pain tract on the right is damaged', 'Only the uncrossed pain tract on the left is damaged', 'The right dorsal column carries pain from the left leg'],
    'brown-sequard': ['Movement and vibration run on the same side, pain crosses', 'Movement and vibration cross in the cord, pain does not cross', 'All three pathways cross in the cord just above their entry'],
  },
  'pain-gate': { ease: ['The two act at different places, so they add up', 'Rubbing releases the drug that the brain is short of', 'Both act on the skin, where the injury has happened'] },
  'dorsal-horn': { 'wdr-only': ['Touch drives the WDR cell but not the NS cell', 'Touch drives the NS cell but not the WDR cell', 'A weak pinprick is felt only by the WDR cell'] },
  'motor-lesion': { which: ['The lower motor neuron is intact but has lost its control', 'The lower motor neuron is cut, so the reflex is exaggerated', 'The cord is cut right across, so a little movement is left'] },
  'cerebellar-reach': { careful: ['Slowing down gives feedback time to brake the hand', 'Slowing down makes the damaged cerebellum recover', 'Slowing down makes the arm lighter and easier to stop'] },
  'basal-ganglia': { chorea: ['Losing striatal neurons takes the brake off', 'Losing striatal neurons puts the brake on harder', 'Losing dopamine takes the brake off movement'] },
  'brain-lesion': {
    diagnose: ['Understanding fails while speech still flows', 'Speech fails while understanding is still good', 'Hearing fails, so he cannot follow the words'],
    agnosia: ['The image arrives, but it cannot be matched to a meaning', 'The image never reaches the primary visual cortex at all', 'The image is seen by one hemisphere and named by neither'],
  },
  'breathing-mechanics': { asthma: ['Salbutamol relaxes the muscle round the bronchioles', 'Salbutamol makes the diaphragm contract more strongly', 'Salbutamol makes the lung tissue easier to stretch'] },
  'spirometry': { biggest: ['Big, trained lungs with the diaphragm free to move', 'Big, trained lungs with the abdomen pushing upwards', 'Stiff lungs hold on to more of the air they take in'] },
  'lung-compliance': { rds: ['Surfactant lowers surface tension so the alveoli open', 'Surfactant raises surface tension so the alveoli open', 'Surfactant builds new elastic fibres in the baby’s lung'] },
  'alveolar-ventilation': { snorkel: ['Deeper breaths waste a smaller share on dead space', 'Faster breaths waste a smaller share on dead space', 'Deeper breaths make the snorkel tube hold less air'] },
  'o2-dissociation': { exercise: ['Heat, acid, CO₂ and 2,3-DPG all loosen the grip on O₂', 'Heat, acid, CO₂ and 2,3-DPG all tighten the grip on O₂', 'Heat and acid make the lungs load more O₂ than they normally do'] },
  'vq-matching': { reopen: ['Fresh air again matches the blood flow', 'Blood flow is cut down to match the air', 'More air than blood gives the best gases'] },
  'breathing-control': { oxygen: ['The low O₂ is what keeps this patient breathing', 'The high CO₂ is what keeps this patient breathing', 'More O₂ always makes a patient breathe more deeply'] },
  'altitude-hypoxia': { summit: ['More O₂ in the air makes up for its low pressure', 'More O₂ in the air raises the barometric pressure', 'More O₂ makes the bone marrow work within minutes'] },
  'renal-vessels': { balance: ['Narrowing the way out holds the pressure up', 'Narrowing the way out lets the pressure fall', 'Widening the way out brings more blood back in'] },
  'glomerular-filtration': { range: ['The afferent arteriole can dilate only so far', 'The efferent arteriole can dilate only so far', 'The oncotic pressure falls as blood pressure falls'] },
  'glucose-tm': { load: ['Less is filtered, so the carriers can keep up', 'Less is filtered, so the carriers have to stop', 'A lower GFR lowers the glucose in the plasma'] },
  'urine-concentration': { di: ['ADH lets water leave the duct into the medulla', 'ADH pumps salt out of the duct into the medulla', 'ADH stops the glomerulus from filtering so much'] },
  'renal-clearance': { rbf: ['Only 55% of the blood is plasma', 'Only 45% of the blood is plasma', 'All the blood is filtered each minute'] },
  'micturition': { empty: ['The detrusor contracts while the sphincters relax', 'The detrusor relaxes while the sphincters contract', 'The abdomen squeezes urine past a closed sphincter'] },
  'acid-base': { breathe: ['Faster breathing blows off CO₂ within minutes', 'The kidney replaces the lost HCO₃⁻ within minutes', 'The acid breaks down by itself as the hours pass'] },
  'feedback-axis': { replace: ['The tablets restore the feedback on the pituitary', 'The tablets repair the gland so it can work again', 'The tablets act on the pituitary in place of TSH'] },
  'adh-water': { concentrate: ['Osmoreceptors sense the loss and raise ADH', 'Osmoreceptors sense the loss and lower ADH', 'The kidney runs out of water that it can filter'] },
  'growth-hormone': { raise: ['Fasting and sleep are natural signals for GH', 'High blood sugar is the natural signal for GH', 'Cortisol acts on the pituitary to raise the GH'] },
  'thyroid-axis': { goitre: ['With T4 back, TSH stops driving the gland', 'With T4 back, TSH drives the gland harder', 'Iodine shrinks the gland without changing TSH'] },
  'adrenal-axis': { addison: ['The tablets act as cortisol and bring feedback back', 'The tablets act as ACTH and wake up the adrenal gland', 'The tablets act as aldosterone and keep more Na⁺ in'] },
  'glucose-insulin': { dose: ['The dose has to match the glucose that arrives', 'The largest dose is always the safest for a meal', 'The dose has to match the glucagon in the blood'] },
  'calcium': { hypopara: ['More vitamin D raises absorption from the gut', 'More vitamin D makes the parathyroids grow back', 'More calcitonin brings calcium out of the bones'] },
  'gut-transit': { absorbed: ['Fat slows the stomach, so absorption starts later', 'Fat speeds the stomach, so absorption ends sooner', 'Fat is absorbed in the colon, so it takes longer'] },
  'nutrient-digestion': { protein: ['Without trypsin, the other proteases stay inactive', 'Without pepsin, no protein can be digested at all', 'Without bile, the proteases cannot reach their food'] },
  'gut-water': { rehydrate: ['Glucose carries Na⁺ in and water follows', 'Glucose closes the Cl⁻ channels in the crypts', 'Plain water is absorbed faster than ORS is'] },
  'saliva': { dry: ['The gland is driven by ACh at M receptors, now blocked', 'The gland is driven by the taste itself, not nerves', 'The gland is driven by noradrenaline, which is blocked'] },
  'pancreatic-secretion': { digest: ['The vagus strengthens what secretin and CCK do', 'The vagus replaces secretin and CCK completely', 'The vagus stops acid from entering the duodenum'] },
  'gastric-phases': { ulcer: ['The proton pump is the last step for every one of the stimuli', 'The vagus is the only thing that drives the parietal cell', 'Histamine is made only when the vagus has been cut first'] },
  'gut-muscle': { empty: ['ACh gives the antrum more spikes and more force', 'ACh gives the antrum more slow waves each minute', 'Noradrenaline gives the antrum more spikes and force'] },
  'defecation': { empty: ['The decision relaxes the sling and the external sphincter', 'The decision relaxes the internal sphincter by itself alone', 'The decision contracts the sling to push the faeces out'] },
  'bilirubin': { clear: ['Once the duct is open, conjugated bilirubin drains', 'Once the duct is open, fewer red cells are broken', 'A fatty meal pushes the bilirubin past the stone'] },
  'male-tract': { 'two-jobs': ['Sperm leave by the ducts, testosterone by the blood', 'Sperm leave by the blood, testosterone by the ducts', 'Both leave by the ducts, but testosterone goes first'] },
  'spermatogenesis': { ready: ['It needs time in the tubule, epididymis and female tract', 'It needs only the time in the tubule, as it can swim at once', 'It needs time in the tubule and then can fertilise in an hour'] },
  'testis-control': { restore: ['His own LH must return, and the testes must be cool', 'His blood testosterone must rise, and the testes be warm', 'His FSH must fall, and the testes must be kept cool'] },
  'androgens': { locate: ['The fault is above the testes, in the pituitary', 'The fault is in the testes, so LH cannot be made', 'The fault is in SHBG, which binds LH in the blood'] },
  'ovarian-cycle': { graafian: ['It is largest just before the LH surge ruptures it', 'It is largest just after the LH surge has ruptured it', 'It is largest in the first days, when FSH is highest'] },
  'menstrual-cycle': { fertile: ['High estrogen thins the mucus and triggers LH', 'High progesterone thins the mucus and triggers LH', 'Low estrogen thins the mucus and releases the LH'] },
  'ovulation-disorders': { 'high-fsh': ['The ovary has failed, so feedback on FSH is lost', 'The pituitary has failed, so its FSH leaks out', 'The hypothalamus has failed, so FSH is not held back'] },
  'lifespan': { delay: ['Too little fat keeps the hypothalamus switched off', 'Too little fat keeps the bones from growing longer', 'Too little fat uses up the estrogen that she makes'] },
  'fertilisation': { pregnancy: ['The embryo’s hCG has to replace LH', 'The mother’s FSH has to replace LH', 'The sperm bring the hCG that is needed'] },
  'labour-lactation': { deliver: ['Oxytocin and prostaglandins are both needed', 'Oxytocin alone is enough if there is time', 'Prolactin does the work once labour begins'] },
  'aqueous-humour': { treat: ['Less coming in balances the poor drainage', 'Less coming in opens the drainage up again', 'More coming in flushes the blocked drain clear'] },
  'accommodation': { glasses: ['A concave lens spreads the light a little first', 'A concave lens bends the light more strongly', 'A convex lens spreads the light a little first'] },
  'phototransduction': { saturate: ['Bright light clears cGMP and closes the channels', 'Bright light builds up cGMP and opens the channels', 'Bright light destroys the cone’s stored glutamate'] },
  'visual-fields': { homonymous: ['Behind the chiasm, one tract carries the same half of both fields', 'In front of the chiasm, one nerve carries half of both fields', 'At the chiasm, the crossing fibres carry the same half of both'] },
  'pupil-reflex': { consensual: ['The left eye can still signal both sides', 'The right eye can still signal its own side', 'The right pupil is moved by the optic nerve'] },
  'sound-transmission': { protect: ['Blocking the canal cuts the sound before it arrives', 'Blocking the canal makes the hair cells grow stronger', 'Blocking the canal raises the pitch to a safer level'] },
  'hearing-loss': { 'one-sided': ['Above the cochlear nuclei each ear reaches both sides', 'Above the cochlear nuclei each ear reaches one side only', 'The auditory nerve carries sound from both of the ears'] },
  'vestibular': { dizzy: ['The fluid keeps moving once the head has stopped', 'The fluid stops moving once the head has stopped', 'The cupula breaks when the head turns too quickly'] },
  'taste': { mask: ['Sweet needs the gustducin pathway to be heard', 'Sweet is tasted only at the front of the tongue', 'Sweet enters through a channel that is now closed'] },
  'smell': { 'through-cold': ['A stronger odour gets enough molecules through', 'A stronger odour thins the mucus as it passes', 'A stronger odour goes round the mucus to the bulb'] },
};
