// Anatomy → Embryology (HB2), lessons 12–15: the development of the heart and circulation, the gut and
// body wall, the pharynx, face and lungs, and the urogenital system, neural crest and brain. The lecture
// deck stops at week 3, so these are written from standard embryology (Langman’s Medical Embryology and
// Moore’s The Developing Human, the books the course names), with Gray’s Anatomy for Students for the
// pages it covers (owner, 2026-12-20: "build them from the textbooks in the folder"). Turned into lessons
// by compact.ts.
import type { CLesson } from '@/data/topics/compact';

const GR = 'grays-anatomy-students-4e';
const GUY = 'guyton-hall-14e';

export const systemLessons: CLesson[] = [
  // ───────────────────────── Lesson 12 ─────────────────────────
  {
    title: 'Development of the Heart and the Fetal Circulation',
    description: 'How the heart tube forms, loops and is divided into four chambers, the aortic arches and veins, the circulation of the fetus, and what changes at birth.',
    objectives: [
      'Describe the formation and looping of the heart tube',
      'Explain how the atria, ventricles and outflow tract are septated',
      'Trace the fetal circulation and say which blood is most oxygenated',
      'List the changes at birth and the adult remnants of fetal structures',
    ],
    highYield: [
      'The primitive heart tube: sinus venosus, atrium, ventricle, bulbus cordis, truncus arteriosus; it loops to the right.',
      'Atrial septation: septum primum, ostium secundum, septum secundum, foramen ovale.',
      'The spiral aorticopulmonary septum divides the outflow into the aorta and pulmonary trunk (neural crest cells).',
      'The most oxygenated blood in the fetus is in the umbilical vein; the ductus venosus, foramen ovale and ductus arteriosus are shunts.',
    ],
    confusions: [{ confusion: 'The fetal lungs receive most of the blood from the right ventricle.', clarification: 'The lungs are collapsed and resistant, so most right-ventricular blood crosses the ductus arteriosus to the aorta.' }],
    recall: ['Trace the path of the most oxygenated blood from the placenta to the fetal brain.', ['Umbilical vein → ductus venosus (bypassing most of the liver) → inferior vena cava → right atrium.', 'Across the foramen ovale to the left atrium → left ventricle → ascending aorta.', 'The coronary and carotid arteries are supplied first, so the heart and brain get the best-oxygenated blood.']],
    sections: [
      {
        title: 'The heart tube and its looping',
        kind: 'pathway',
        facts: [
          'The paired endocardial tubes fuse in the cardiogenic area; the head fold brings the heart ventrally.',
          'The tube has five regions: truncus arteriosus, bulbus cordis, ventricle, atrium and sinus venosus.',
          'It loops to the right, bringing the atrium behind and above the ventricle.',
        ],
        teach: [
          'The heart is the first organ to work. It starts as two endocardial tubes in the cardiogenic mesoderm, in front of the neural plate. When the embryo folds, the two tubes are pulled together into the chest and fuse to make a single primitive heart tube, surrounded by a layer of myocardium, with a jelly between the two. The tube begins to beat by about the end of week 3.',
          'Along the tube, from the venous inflow to the arterial outflow, there are five regions: the sinus venosus, the primitive atrium, the primitive ventricle, the bulbus cordis and the truncus arteriosus. The tube grows faster than the space that holds it, so it bends in the process of looping. The bulbus and the ventricle turn to the right, and the atrium and sinus venosus move up and behind, so that the future chambers come to lie in roughly their final positions. The sinus venosus is later absorbed into the right atrium, and its right horn forms the smooth part of that chamber.',
        ],
        pages: [[GR, [179]]],
        questions: [
          ['The first part of the primitive heart tube to receive blood is the', 'Sinus venosus', ['Truncus arteriosus', 'Bulbus cordis', 'Primitive ventricle'], 'The venous inflow end.'],
          ['The heart tube loops to the', 'Right', ['Left', 'Back only', 'Front only'], 'D-looping.'],
          ['The sinus venosus mostly forms', 'The smooth part of the right atrium', ['The left ventricle wall', 'The aortic valve cusps', 'The pulmonary trunk wall'], 'Its right horn is absorbed.'],
        ],
      },
      {
        title: 'Septation of the atria and ventricles',
        kind: 'mechanism',
        facts: [
          'Endocardial cushions divide the atrioventricular canal into right and left channels.',
          'Septum primum and septum secundum overlap to make the foramen ovale (a flap valve).',
          'The interventricular septum has a muscular part and a membranous part.',
        ],
        teach: [
          'The atria are divided by two septa. A crescent-shaped septum primum grows down from the roof of the primitive atrium towards the endocardial cushions, leaving a gap, the ostium primum, which closes as the septum fuses with the cushions. Before it closes, small perforations merge to make a second opening, the ostium secundum, so that blood can still pass from right to left. A thicker septum secundum then grows down on the right side of the septum primum, leaving an oval gap, the foramen ovale. The lower part of the septum primum acts as a flap valve over it, which lets blood pass from right to left but not back.',
          'The ventricles are divided by an interventricular septum. Its main, muscular part grows up from the floor of the ventricle, and the small membranous part, closing the last gap, is formed by tissue from the endocardial cushions and the outflow septum. The membranous part is the usual site of a ventricular septal defect. After the septa and cushions are complete, the atrioventricular canals are guarded by the mitral and tricuspid valves.',
          'The endocardial (atrioventricular) cushions form on the dorsal and ventral walls of the atrioventricular canal. The superior and inferior cushions grow towards each other and fuse in the midline, forming the septum intermedium, which divides the canal into right and left openings and closes the gap at the bottom of the atrial septum and the top of the ventricular septum. Failure of these cushions to fuse causes atrioventricular septal defects, a typical feature of Down syndrome.',
        ],
        terms: [['Foramen ovale', 'The opening in the fetal atrial septum that lets blood pass from the right to the left atrium.'], ['Endocardial cushions', 'Swellings of the atrioventricular canal that help divide it and form the valves.']],
        pages: [[GR, [199]]],
        questions: [
          ['The structure formed by the fusion of the superior and inferior endocardial cushions is the', 'Septum intermedium', ['Septum primum', 'Septum secundum', 'Membranous septum of the ventricle'], 'It divides the atrioventricular canal.'],
          ['The foramen ovale lies between the', 'Right and left atria', ['Right and left ventricles', 'Aorta and pulmonary trunk', 'Right atrium and right ventricle'], 'A fetal shunt.'],
          ['The usual site of a ventricular septal defect is the', 'Membranous part of the septum', ['Muscular part of the septum', 'Septum primum', 'Septum secundum'], 'The last part to close.'],
          { tf: 'The septum secundum grows on the left side of the septum primum.', a: false, e: 'It grows on the right side of the septum primum.' },
        ],
      },
      {
        title: 'The outflow tract, the aortic arches and congenital defects',
        kind: 'clinical',
        facts: [
          'A spiral aorticopulmonary septum, formed with neural crest cells, divides the truncus and bulbus.',
          'Aortic arch 3 → common carotid; 4 → arch of aorta (left) and right subclavian root; 6 → pulmonary arteries and the ductus arteriosus.',
          'Tetralogy of Fallot, transposition and persistent truncus arise from faults in this septum.',
        ],
        teach: [
          'The outflow tract of the primitive heart is divided into the aorta and the pulmonary trunk by a septum that spirals as it grows, so that the pulmonary trunk comes from the right ventricle and the aorta from the left. Neural crest cells migrate into the swellings from which this septum forms, which is why disorders of the neural crest are associated with heart defects. Failure to spiral gives transposition of the great arteries; unequal division gives tetralogy of Fallot (pulmonary stenosis, a ventricular septal defect, an overriding aorta and a thick right ventricle); failure to divide at all gives a persistent truncus arteriosus.',
          'Blood leaves the heart through the aortic sac into six pairs of pharyngeal arch arteries. Most disappear or change: the third arch forms the common carotid arteries, the left fourth arch forms part of the aortic arch, the right fourth arch the root of the right subclavian artery, and the sixth arch forms the pulmonary arteries, with its left part remaining as the ductus arteriosus.',
        ],
        pages: [[GR, [208, 221]]],
        questions: [
          ['The sixth aortic arch on the left forms the', 'Ductus arteriosus and the pulmonary artery', ['Common carotid artery and the carotid sinus', 'Arch of the aorta and its isthmus', 'Subclavian artery on the right side'], 'Part of it stays open in the fetus.'],
          ['The aorticopulmonary septum is formed with the help of', 'Neural crest cells', ['Endodermal cells', 'Somite cells', 'Cardiac neural tube cells only'], 'Hence the link with other crest defects.'],
          ['Tetralogy of Fallot includes', 'Pulmonary stenosis, a ventricular septal defect, an overriding aorta and a thick right ventricle', ['An atrial septal defect, mitral stenosis, a small aorta and a thin right ventricle', 'A patent ductus, a bicuspid aortic valve, a coarctation and a thin left ventricle', 'Pulmonary stenosis, an atrial septal defect, a left-sided aorta and a thick left ventricle'], 'The four features.'],
        ],
      },
      {
        title: 'The fetal circulation and the changes at birth',
        kind: 'pathway',
        facts: [
          'The umbilical vein carries the most oxygenated blood; the ductus venosus, foramen ovale and ductus arteriosus are the shunts.',
          'Two umbilical arteries from the internal iliac arteries carry blood back to the placenta.',
          'At birth the shunts close; the remnants are the ligamentum arteriosum, fossa ovalis, ligamentum teres and ligamentum venosum.',
        ],
        teach: [
          'In the fetus the placenta, not the lungs, does the gas exchange. The most oxygenated blood in the fetus returns from the placenta in the umbilical vein, at about 80% saturation. Most of it bypasses the liver through the ductus venosus and enters the inferior vena cava and the right atrium, where the crista dividens directs it across the foramen ovale into the left atrium. From there it passes to the left ventricle and the ascending aorta, supplying the heart and brain with the best blood available.',
          'Blood returning from the head in the superior vena cava passes mainly to the right ventricle and the pulmonary trunk. Since the lungs are collapsed and their vessels constricted, the resistance is high and most of it passes through the ductus arteriosus into the descending aorta, below the origin of the arteries to the head. The two umbilical arteries, branches of the internal iliac arteries, then return the poorly oxygenated blood to the placenta.',
          'At birth the first breaths expand the lungs, lower pulmonary resistance and raise left atrial pressure, which presses the flap of the foramen ovale shut. The ductus arteriosus constricts in response to the high oxygen level, and the umbilical vessels contract after the cord is cut. The remnants are the fossa ovalis (foramen ovale), the ligamentum arteriosum (ductus arteriosus), the ligamentum teres of the liver (umbilical vein), the ligamentum venosum (ductus venosus) and the medial umbilical ligaments (umbilical arteries).',
        ],
        table: {
          columns: ['Fetal structure', 'Adult remnant'],
          rows: [
            ['Umbilical vein', 'Ligamentum teres of the liver'],
            ['Ductus venosus', 'Ligamentum venosum'],
            ['Foramen ovale', 'Fossa ovalis'],
            ['Ductus arteriosus', 'Ligamentum arteriosum'],
            ['Umbilical arteries', 'Medial umbilical ligaments'],
          ],
        },
        pages: [[GUY, [1064]], [GR, [221]]],
        questions: [
          ['The most oxygenated blood in the fetus is found in the', 'Umbilical vein', ['Umbilical arteries', 'Pulmonary trunk', 'Descending aorta'], 'It comes from the placenta.'],
          ['After birth the ductus arteriosus becomes the', 'Ligamentum arteriosum', ['Ligamentum teres', 'Ligamentum venosum', 'Fossa ovalis'], 'The fetal shunt from the pulmonary trunk to the aorta.'],
          ['The foramen ovale is pressed shut at birth because', 'Left atrial pressure rises above right atrial pressure', ['Right atrial pressure rises above left atrial pressure', 'The ductus venosus fills with blood', 'The septum secundum grows into it at once'], 'The first breaths lower pulmonary resistance.'],
          ['The ductus venosus allows blood from the umbilical vein to', 'Bypass most of the liver', ['Bypass the right atrium', 'Enter the pulmonary trunk', 'Return to the placenta'], 'It joins the inferior vena cava.'],
        ],
      },
    ],
  },

  // ───────────────────────── Lesson 13 ─────────────────────────
  {
    title: 'Development of the Gut, Pancreas and Ventral Body Wall',
    description: 'The foregut, midgut and hindgut, rotation of the midgut and herniation, the origin of the pancreas and liver, and the defects that follow: omphalocele, gastroschisis, Meckel’s diverticulum and Hirschsprung’s disease.',
    objectives: [
      'Name the parts of the primitive gut and the structures each forms',
      'Explain the rotation of the midgut and physiological herniation',
      'Distinguish omphalocele from gastroschisis',
      'Explain the development of the pancreas and common defects',
    ],
    highYield: [
      'The midgut herniates into the cord in week 6 and returns in week 10 after rotating 270° anticlockwise.',
      'Omphalocele is covered by amnion and sits at the umbilical ring; gastroschisis is uncovered, to the side of the cord.',
      'Meckel’s diverticulum: the vitelline duct remnant, about 2 feet from the ileocaecal valve (rule of twos).',
      'Hirschsprung’s disease: the neural crest cells fail to reach the distal bowel.',
    ],
    confusions: [{ confusion: 'Omphalocele and gastroschisis are the same defect.', clarification: 'Omphalocele has a covering sac and is often linked to other anomalies; gastroschisis has no covering and the bowel is exposed.' }],
    recall: ['Describe how the pancreas develops and one defect that can result.', ['Dorsal and ventral pancreatic buds arise from the duodenum; the ventral bud rotates behind it.', 'The two fuse: the ventral bud forms the uncinate process and the lower head; the dorsal bud the rest.', 'Annular pancreas: the ventral bud encircles the duodenum and can obstruct it.']],
    sections: [
      {
        title: 'The primitive gut and its rotation',
        kind: 'pathway',
        facts: [
          'The foregut, midgut and hindgut are supplied by the coeliac, superior mesenteric and inferior mesenteric arteries.',
          'The midgut loop herniates into the umbilical cord and returns after rotating 270° anticlockwise.',
          'Faulty rotation or return gives malrotation and volvulus.',
        ],
        teach: [
          'The endoderm that lines the folded embryo becomes the primitive gut tube, divided into the foregut, midgut and hindgut. Each part has its own artery, the coeliac trunk, the superior mesenteric artery and the inferior mesenteric artery respectively, and this is the basis of the arrangement of the blood supply of the abdominal viscera. The foregut forms the oesophagus, stomach and first part of the duodenum, as well as the liver, gallbladder and pancreas; the midgut forms the rest of the small intestine and the large intestine as far as the distal third of the transverse colon; and the hindgut the remainder, including the rectum.',
          'The midgut grows faster than the abdominal cavity, so in week 6 the midgut loop herniates into the umbilical cord, a physiological herniation, with the vitelline duct at its apex. As it does, it rotates 90° anticlockwise around the superior mesenteric artery. It returns to the abdomen in week 10 while completing a further 180° of rotation, 270° in all, which places the caecum on the right and the duodenum and colon in their final positions. If rotation is incomplete, the gut is malrotated and may twist (volvulus), obstructing it or its blood supply.',
        ],
        terms: [['Physiological herniation', 'The normal protrusion of the midgut loop into the umbilical cord in weeks 6 to 10.'], ['Vitelline duct', 'The yolk stalk joining the midgut to the yolk sac.']],
        pages: [[GR, [264, 267, 300]]],
        questions: [
          ['The midgut rotates around the', 'Superior mesenteric artery', ['Coeliac trunk', 'Inferior mesenteric artery', 'Umbilical vein'], 'Its axis.'],
          ['The total rotation of the midgut loop is', '270° anticlockwise', ['90° clockwise', '180° anticlockwise', '360° clockwise'], 'Seen from the front.'],
          ['Physiological herniation of the midgut into the cord occurs at about', 'Week 6', ['Week 2', 'Week 12', 'Week 20'], 'The gut returns in week 10.'],
        ],
      },
      {
        title: 'Ventral body wall defects and Meckel’s diverticulum',
        kind: 'clinical',
        facts: [
          'Omphalocele: bowel in a sac covered by amnion, at the umbilical ring.',
          'Gastroschisis: bowel outside the abdomen, with no covering, to the side of the umbilicus.',
          'Meckel’s diverticulum: the persisting vitelline duct, about 2 feet from the ileocaecal valve, in about 2% of people.',
        ],
        teach: [
          'If the herniated gut fails to return to the abdomen, or if the body wall folds fail to close, the baby is born with a defect of the ventral wall. An omphalocele is the failure of the gut to return: the loops lie in the base of the umbilical cord, covered by a sac of amnion, and the umbilical cord is attached to the sac. Such babies often have other abnormalities, such as chromosomal syndromes and heart defects. A hernial sac covered by amnion with the umbilical cord arising from it is therefore an omphalocele. In gastroschisis the defect is to one side of the cord, the bowel has no covering and floats in the amniotic fluid, and it is not usually linked to other anomalies.',
          'The vitelline (yolk-stalk) duct normally disappears in week 7 to 8. If part of it persists, it leaves a Meckel’s diverticulum on the antimesenteric border of the ileum. It follows the rule of twos: it occurs in about 2% of people, is about 2 feet (60 cm) from the ileocaecal valve, is about 2 inches long, and often contains two types of ectopic tissue, gastric and pancreatic. It can bleed or become inflamed like appendicitis.',
        ],
        table: {
          columns: ['', 'Omphalocele', 'Gastroschisis'],
          rows: [
            ['Covering', 'Amnion (a sac)', 'None'],
            ['Site', 'Umbilical ring; the cord arises from the sac', 'Beside the cord, usually the right'],
            ['Other anomalies', 'Common', 'Uncommon'],
          ],
        },
        pages: [[GR, [264, 300, 315]]],
        questions: [
          ['A baby is born with a hernial sac covered by amnion and with the umbilical cord attached to it. This is', 'Omphalocele', ['Gastroschisis', 'Meckel’s diverticulum', 'Umbilical hernia'], 'The gut failed to return.'],
          ['Meckel’s diverticulum is the remnant of the', 'Vitelline duct', ['Urachus', 'Allantois', 'Ductus venosus'], 'The yolk stalk.'],
          ['In Meckel’s diverticulum, the rule of twos includes that it lies about', '2 feet from the ileocaecal valve', ['2 inches from the pylorus', '2 metres from the anus', '2 cm from the umbilicus'], 'And occurs in about 2%.'],
        ],
      },
      {
        title: 'Hirschsprung’s disease and the neural crest',
        kind: 'clinical',
        facts: [
          'Neural crest cells migrate into the gut wall to form the enteric ganglia.',
          'If they fail to reach the distal colon, the segment has no ganglion cells and is permanently contracted.',
          'The baby fails to pass meconium and develops megacolon proximal to the segment.',
        ],
        teach: [
          'The neurons of the enteric nervous system, in the myenteric and submucosal plexuses, come from the neural crest. The crest cells enter the gut at the foregut and migrate down its length to the anus, reaching the rectum last, at about week 7. If migration stops before it reaches the end, the final segment has no ganglion cells (aganglionic). Without the inhibitory neurons that relax it, this segment stays contracted and cannot let the faeces through.',
          'This is Hirschsprung’s disease, or congenital aganglionic megacolon. It usually involves the rectum and sigmoid colon, and affects boys more often than girls. The newborn fails to pass meconium in the first 24 to 48 hours, the abdomen is distended and the bowel above the narrow segment becomes enormously dilated (megacolon). The diagnosis is confirmed by a rectal biopsy that shows no ganglion cells, and treatment is surgical removal of the aganglionic segment.',
        ],
        pages: [[GR, [109]]],
        questions: [
          ['Hirschsprung’s disease is caused by failure of', 'Neural crest cells to migrate to the distal bowel', ['The midgut loop to rotate fully', 'The vitelline duct to close in week 8', 'The ventral body wall to close'], 'The segment is aganglionic.'],
          ['A newborn who fails to pass meconium and has megacolon most likely has', 'Hirschsprung’s disease', ['Omphalocele', 'Gastroschisis', 'Annular pancreas'], 'No ganglion cells in the rectum.'],
          ['Enteric neurons are derived from', 'Neural crest', ['Endoderm of the gut', 'Lateral plate mesoderm', 'Surface ectoderm'], 'Cells migrate down the gut.'],
        ],
      },
      {
        title: 'The pancreas, liver and gallbladder',
        kind: 'pathway',
        facts: [
          'Dorsal and ventral pancreatic buds arise from the duodenum; the ventral bud rotates behind it and fuses with the dorsal bud.',
          'The ventral bud forms the uncinate process and part of the head; the dorsal bud forms the rest, including the body and tail.',
          'Annular pancreas: a ring of pancreas around the duodenum.',
        ],
        teach: [
          'The pancreas arises from two endodermal buds of the foregut at the duodenum. The dorsal bud appears first and is larger, and the ventral bud arises with the bile duct. When the duodenum rotates to the right, the ventral bud swings round behind the duodenum to lie below and behind the dorsal bud, and the two fuse in week 7. The ventral bud gives the uncinate process and the lower part of the head; the dorsal bud gives the upper head, the body and the tail. The main pancreatic duct forms from the ventral duct and the distal part of the dorsal duct, so that the pancreas drains through the major duodenal papilla together with the bile duct.',
          'If the tip of the ventral bud is carried both ways round the duodenum, a ring of pancreatic tissue surrounds it, an annular pancreas, which can obstruct the duodenum in the newborn and shows up as vomiting. The liver arises from the hepatic diverticulum on the ventral side of the foregut; its stalk becomes the bile duct, and the gallbladder and the cystic duct bud off from it.',
        ],
        pages: [[GR, [262, 335]]],
        questions: [
          ['The ventral pancreatic bud forms', 'The uncinate process and part of the head', ['The tail of the pancreas', 'The body of the pancreas', 'The main part of the head and the tail'], 'It swings behind the duodenum.'],
          ['An annular pancreas can cause', 'Obstruction of the duodenum', ['Obstruction of the oesophagus', 'Obstruction of the colon', 'Obstruction of the common bile duct only'], 'The ring encircles it.'],
          ['The liver and gallbladder arise from the', 'Hepatic diverticulum of the foregut', ['Dorsal pancreatic bud of the duodenum', 'Midgut loop in the cord', 'Cloaca of the hindgut'], 'The ventral foregut.'],
        ],
      },
    ],
  },

  // ───────────────────────── Lesson 14 ─────────────────────────
  {
    title: 'Development of the Pharynx, Face, Palate, Lungs and Diaphragm',
    description: 'The pharyngeal arches, the tongue and thyroid, the face and palate and their clefts, the stages of lung development, and the diaphragm.',
    objectives: [
      'Name the pharyngeal arches and the main structures each gives',
      'Describe the development of the face and palate and explain clefts',
      'Describe the stages of lung development and the role of surfactant',
      'Explain how the diaphragm forms and what a diaphragmatic hernia does to the lung',
    ],
    highYield: [
      'Cleft lip: maxillary prominence fails to fuse with the medial nasal prominence; cleft palate: palatal shelves fail to fuse.',
      'The thyroid descends from the foramen caecum of the tongue; the thyroglossal duct can leave a lingual thyroid or cyst.',
      'Lung stages: pseudoglandular, canalicular, terminal sac, alveolar; surfactant from type II cells from about week 24.',
      'Congenital diaphragmatic hernia leads to lung hypoplasia.',
    ],
    confusions: [{ confusion: 'A cleft lip and a cleft palate are the same defect.', clarification: 'They arise from different fusions (the primary palate versus the palatal shelves), though they often occur together.' }],
    recall: ['List the stages of lung development and say when the lungs can first work.', ['Pseudoglandular, canalicular, terminal sac and alveolar periods.', 'Gas exchange is first possible in the canalicular period, about week 24.', 'Type II cells make surfactant from about week 24, so babies born earlier risk respiratory distress.']],
    sections: [
      {
        title: 'The pharyngeal arches and the tongue and thyroid',
        kind: 'overview',
        facts: [
          'Five pairs of arches (1, 2, 3, 4, 6), each with a nerve, an artery, cartilage and muscle.',
          'Arch 1: mandibular (trigeminal V3); arch 2: hyoid (facial); arch 3: glossopharyngeal.',
          'The thyroid develops from the foramen caecum and descends down the thyroglossal duct.',
        ],
        teach: [
          'The head and neck are built from pharyngeal arches, bars of mesoderm and neural crest on either side of the pharynx, separated by clefts outside and pouches inside. Each arch has its own cranial nerve, artery, cartilage rod and muscle. The first arch (mandibular) supplies the muscles of mastication through the mandibular nerve and forms the mandible and the maxilla; the second arch (hyoid) supplies the muscles of facial expression through the facial nerve; the third arch is supplied by the glossopharyngeal nerve and the fourth and sixth by the vagus.',
          'The thyroid gland begins as a thickening at the foramen caecum, in the midline of the floor of the pharynx between the tongue buds, and descends in the neck in front of the hyoid bone on a stalk, the thyroglossal duct. The duct normally disappears. If thyroid tissue fails to descend, a lingual thyroid is found at the back of the tongue, which may be discovered on biopsy of a swelling in the posterior part of the tongue, and remnants of the duct form thyroglossal cysts in the midline of the neck.',
          'The tongue has a double origin. The oral part, the anterior two-thirds, forms from the paired lingual swellings and the tuberculum impar of the first arch, and the sensory nerves are the lingual nerve (general sensation) and the chorda tympani (taste). The pharyngeal part, the posterior third, forms from the hypobranchial eminence, which comes mostly from the third arch and is supplied by the glossopharyngeal nerve. The two parts meet at the V-shaped terminal sulcus, with the foramen caecum at its apex.',
        ],
        terms: [['Pharyngeal arch', 'A bar of tissue in the wall of the pharynx, each with its own nerve and artery.'], ['Thyroglossal duct', 'The path of descent of the thyroid from the foramen caecum.']],
        pages: [[GR, [1006, 1009]]],
        questions: [
          ['The nerve of the first pharyngeal arch is the', 'Mandibular division of the trigeminal nerve', ['Facial nerve of the second arch', 'Glossopharyngeal nerve of the third arch', 'Vagus nerve of the fourth arch'], 'Muscles of mastication.'],
          ['A swelling at the back of the tongue that contains thyroid tissue is due to', 'Failure of the thyroid to descend', ['A cyst of the third pouch', 'A remnant of the second cleft', 'Overgrowth of the tongue buds'], 'A lingual thyroid.'],
          ['The mucous membrane of the posterior third of the tongue develops from the', 'Hypobranchial eminence', ['Tuberculum impar', 'Lateral lingual swellings', 'Thyroglossal duct'], 'Mostly third arch; glossopharyngeal nerve.'],
          ['The thyroid gland develops from the', 'Floor of the pharynx at the foramen caecum', ['Third pharyngeal pouch and the thymus', 'Fourth pharyngeal arch cartilage', 'Neural crest of the head fold'], 'It descends on the thyroglossal duct.'],
        ],
      },
      {
        title: 'The face and palate: clefts',
        kind: 'clinical',
        facts: [
          'The face forms from the frontonasal prominence and the paired maxillary and mandibular prominences.',
          'Cleft lip: the maxillary prominence fails to fuse with the medial nasal prominence.',
          'Cleft palate: the palatal shelves fail to meet; babies have feeding, speech and ear problems.',
        ],
        teach: [
          'In the fifth to seventh weeks, the face is made by the fusion of prominences around the mouth: the frontonasal prominence above, the paired maxillary prominences at the sides and the paired mandibular prominences below. The upper lip and the primary palate are formed when each maxillary prominence fuses with the medial nasal prominence; if this fails, there is a cleft lip, on one side or both. The secondary palate is made from two palatal shelves that grow from the maxillae, turn to a horizontal position as the tongue drops and fuse in the midline in weeks 8 to 12.',
          'Failure of the shelves to fuse produces a cleft palate, which is an opening between the mouth and the nose. A baby with a severe cleft palate can have problems with sucking and feeding, with milk passing into the nose, with speech, and with repeated middle-ear infections because the muscles that open the auditory tube do not work well. A cleft lip and a cleft palate often coincide, since they involve neighbouring fusions, but they have different times and causes.',
        ],
        pages: [[GR, [1101]]],
        questions: [
          ['A cleft lip is caused by failure of fusion of the', 'Maxillary prominence and the medial nasal prominence', ['Two palatal shelves of the maxillae', 'The two mandibular prominences', 'The first and second arches'], 'Primary palate.'],
          ['Which problem may be presented by a baby with a severe cleft palate?', 'Difficulty feeding and recurrent ear infection', ['Respiratory distress from lung hypoplasia', 'Failure to pass meconium', 'A hernial sac at the umbilicus'], 'The mouth and nose are connected.'],
          ['The secondary palate is formed from the', 'Palatal shelves of the maxillae', ['Frontonasal prominence', 'Mandibular prominences', 'Medial nasal prominences'], 'They fuse in weeks 8–12.'],
        ],
      },
      {
        title: 'Lung development and surfactant',
        kind: 'pathway',
        facts: [
          'The lung bud arises from the foregut; the tracheoesophageal septum separates the trachea from the oesophagus.',
          'Four periods: pseudoglandular, canalicular, terminal sac and alveolar.',
          'Type II pneumocytes make surfactant from about week 24; its lack causes respiratory distress.',
        ],
        teach: [
          'The respiratory system begins as a ridge in the floor of the foregut that becomes a lung bud, which separates from the oesophagus by a septum. A failure of this separation causes tracheo-oesophageal fistula, often with oesophageal atresia, and shows as choking and cyanosis on the first feed. The bud branches repeatedly, in four overlapping periods: the pseudoglandular period (weeks 5 to 16), when the airways branch like a gland; the canalicular period (weeks 16 to 26), when the respiratory bronchioles and capillaries appear and gas exchange first becomes possible; the terminal sac period (from week 26) and the alveolar period, which continues after birth.',
          'Type II pneumocytes begin to make surfactant at around week 24, a mixture of phospholipids that lowers the surface tension in the alveoli so that they do not collapse when breathing out. Babies born very prematurely, with too little surfactant, develop neonatal respiratory distress syndrome. Corticosteroids given to the mother before preterm delivery speed up surfactant production. The lungs of a stillborn baby that have never breathed sink in water; if they have breathed, they float, which is used in medico-legal cases.',
        ],
        pages: [[GR, [1057]]],
        questions: [
          ['Surfactant is secreted by', 'Type II pneumocytes', ['Type I pneumocytes', 'Alveolar macrophages', 'Clara cells'], 'From about week 24.'],
          ['Gas exchange first becomes possible in the', 'Canalicular period', ['Pseudoglandular period', 'Embryonic period', 'Alveolar period'], 'Respiratory bronchioles and capillaries appear.'],
          ['A newborn who chokes and becomes cyanotic with the first feed may have', 'Tracheo-oesophageal fistula', ['Cleft palate only', 'Hirschsprung’s disease', 'A patent ductus arteriosus'], 'The septum failed to separate the two tubes.'],
        ],
      },
      {
        title: 'The diaphragm',
        kind: 'clinical',
        facts: [
          'The diaphragm forms from the septum transversum, the pleuroperitoneal membranes, the oesophageal mesentery and body wall muscle.',
          'Failure of the pleuroperitoneal membrane to close, usually on the left, allows bowel into the chest.',
          'Congenital diaphragmatic hernia compresses the lung and causes lung hypoplasia.',
        ],
        teach: [
          'The diaphragm is built from four parts: the septum transversum (the central tendon), the two pleuroperitoneal membranes, the mesentery of the oesophagus (which forms the crura) and muscle that grows in from the body wall. The pleuroperitoneal membranes close the canals between the chest and abdomen in about week 8, and the phrenic nerve, from cervical segments 3 to 5, is the nerve of the septum transversum, which is why it is so long.',
          'If a pleuroperitoneal membrane does not close, usually on the left, the abdominal contents pass through the hole into the chest. In this congenital diaphragmatic hernia the herniated bowel compresses the developing lung and the heart, so that the lung does not develop properly (pulmonary hypoplasia). The newborn is cyanotic, the chest looks bulging on one side and the abdomen flat, and the breath sounds are absent over that side.',
        ],
        pages: [[GR, [165, 167]]],
        questions: [
          ['In a congenital diaphragmatic hernia the lung is', 'Hypoplastic because the bowel compresses it', ['Overinflated because the bowel pulls on it', 'Normal, because it is not involved', 'Absent, because the bud has failed'], 'Compression during development.'],
          ['The nerve of the septum transversum is the', 'Phrenic nerve', ['Vagus nerve', 'Intercostal nerve', 'Accessory nerve'], 'C3, 4, 5.'],
          ['The central tendon of the diaphragm comes from the', 'Septum transversum', ['Pleuroperitoneal membranes', 'Oesophageal mesentery', 'Body wall muscle'], 'The first part to form.'],
        ],
      },
    ],
  },

  // ───────────────────────── Lesson 15 ─────────────────────────
  {
    title: 'Development of the Urogenital System, Neural Crest and Brain',
    description: 'The kidneys and bladder, how the sex organs develop (testis, ovary, ducts and external genitalia), the descent of the testis, the neural crest and its derivatives, and the brain vesicles.',
    objectives: [
      'Describe the three kidney systems and the origin of the metanephros',
      'Explain sexual differentiation: SRY, AMH, testosterone and DHT',
      'Describe the descent of the testis and its problems',
      'List derivatives of the neural crest and the parts of the brain from the brain vesicles',
    ],
    highYield: [
      'Pronephros, mesonephros, metanephros; the metanephros forms from the ureteric bud and the metanephric blastema.',
      'SRY → testis; Sertoli cells make AMH (paramesonephric ducts regress); Leydig cells make testosterone (mesonephric ducts persist); DHT forms the male external genitalia.',
      'The testis descends through the inguinal canal in a pouch of peritoneum, guided by the gubernaculum.',
      'Neural crest gives sensory and sympathetic ganglia, adrenal medulla, melanocytes and Schwann cells, but not ependymal cells.',
    ],
    confusions: [{ confusion: 'Without SRY the embryo needs oestrogen to become female.', clarification: 'Female development is the default: it occurs without testes or their hormones.' }],
    recall: ['Explain how an XY fetus with androgen insensitivity develops female external genitalia.', ['The testes make AMH and testosterone, but the cells cannot respond to androgens.', 'AMH still removes the uterus and tubes; the Wolffian structures do not develop.', 'External genitalia are female; there is a blind-ending vagina and no uterus.']],
    sections: [
      {
        title: 'The kidney and the bladder',
        kind: 'pathway',
        facts: [
          'Three kidney systems from the intermediate mesoderm: pronephros (non-functional), mesonephros (temporary) and metanephros (permanent kidney).',
          'The metanephros comes from the ureteric bud (collecting system) and the metanephric blastema (nephrons).',
          'The urorectal septum divides the cloaca into the urogenital sinus and the anorectal canal.',
        ],
        teach: [
          'The urinary system develops from the intermediate mesoderm, in three successive stages. The pronephros is non-functional and disappears. The mesonephros works briefly and its duct, the mesonephric (Wolffian) duct, is kept in the male. The metanephros forms the permanent kidney: the ureteric bud grows from the mesonephric duct into the metanephric blastema; the bud divides to form the ureter, renal pelvis, calyces and collecting ducts, and the blastema, induced by the bud, forms the nephrons. The kidney first lies in the pelvis and then ascends to the lumbar region, gaining its blood supply from higher and higher arteries; if the lower poles fuse, a horseshoe kidney is trapped by the inferior mesenteric artery and cannot ascend.',
          'The end of the hindgut, the cloaca, is divided by the urorectal septum into a ventral urogenital sinus, which forms the bladder and urethra, and a dorsal anorectal canal, which forms the rectum. The urachus, the remnant of the allantois, runs from the apex of the bladder to the umbilicus and becomes the median umbilical ligament.',
        ],
        terms: [['Metanephros', 'The third kidney system, which forms the permanent kidney.'], ['Cloaca', 'The end of the hindgut, divided into the urogenital sinus and the anorectal canal.']],
        pages: [[GR, [262]]],
        questions: [
          ['The permanent kidney develops from the', 'Metanephros', ['Pronephros', 'Mesonephros', 'Cloaca'], 'The third system.'],
          ['The collecting ducts of the kidney develop from the', 'Ureteric bud', ['Metanephric blastema', 'Urogenital sinus', 'Pronephric duct'], 'The nephrons come from the blastema.'],
          ['The urorectal septum divides the cloaca into', 'The urogenital sinus and the anorectal canal', ['The bladder and the kidney together', 'The ureter and the male urethra', 'The rectum and the anus only'], 'Ventral and dorsal parts.'],
        ],
      },
      {
        title: 'Sexual differentiation',
        kind: 'mechanism',
        facts: [
          'The gonads are indifferent until week 7; the SRY gene on the Y chromosome makes them testes.',
          'Sertoli cells make AMH (paramesonephric ducts regress); Leydig cells make testosterone (mesonephric ducts persist).',
          'Dihydrotestosterone forms the male external genitalia; without it the default is female.',
        ],
        teach: [
          'Until the seventh week, the gonads and ducts of an embryo are the same in both sexes: an indifferent gonad, a pair of mesonephric (Wolffian) ducts and a pair of paramesonephric (Müllerian) ducts. The SRY gene on the Y chromosome makes the gonad become a testis. The Sertoli cells then secrete anti-Müllerian hormone, which makes the paramesonephric ducts regress, and the Leydig cells secrete testosterone, which keeps the mesonephric ducts, which become the epididymis, vas deferens and seminal vesicle. Dihydrotestosterone, made from testosterone in the skin, masculinises the external genitalia.',
          'In the absence of SRY, an ovary develops. With no AMH, the paramesonephric ducts form the uterine tubes, the uterus and the upper vagina; with no testosterone, the mesonephric ducts regress; and the external genitalia stay female. Female development is therefore the default pathway. An XY fetus who develops a female external genital system, as in androgen insensitivity, has testes but no uterus or tubes, because AMH works, and a short blind vagina, and will not have the male duct structures.',
        ],
        table: {
          columns: ['Signal', 'Source', 'Effect'],
          rows: [
            ['SRY', 'Y chromosome', 'Gonad becomes a testis'],
            ['Anti-Müllerian hormone', 'Sertoli cells', 'Paramesonephric ducts regress'],
            ['Testosterone', 'Leydig cells', 'Mesonephric ducts persist'],
            ['Dihydrotestosterone', 'Skin and genital tissue', 'Male external genitalia'],
          ],
        },
        pages: [[GR, [265]]],
        questions: [
          ['The Sertoli cells of the fetal testis secrete', 'Anti-Müllerian hormone', ['Testosterone and DHT', 'Oestrogen and inhibin', 'Inhibin B and activin'], 'The Leydig cells secrete testosterone.'],
          ['In the absence of a Y chromosome, the paramesonephric ducts form the', 'Uterine tubes, uterus and upper vagina', ['Epididymis and vas deferens', 'Seminal vesicle and prostate', 'Ovary and testis'], 'The default pathway.'],
          ['An XY fetus with a female external genital system will have', 'No uterus, because anti-Müllerian hormone is made', ['A uterus and tubes, because androgens are missing', 'Ovaries, because the Y chromosome is inactive', 'Epididymis and vas deferens, because testes are present'], 'Androgen insensitivity.'],
          ['Male external genitalia develop under the influence of', 'Dihydrotestosterone', ['Anti-Müllerian hormone', 'Oestradiol', 'Progesterone'], 'Made from testosterone.'],
        ],
      },
      {
        title: 'Descent of the testis',
        kind: 'mechanism',
        facts: [
          'The gubernaculum anchors the testis to the scrotum; the processus vaginalis is the peritoneal pouch it passes into.',
          'The testis passes through the inguinal canal in the last trimester, under the influence of testosterone.',
          'Failure causes cryptorchidism; a persistent processus vaginalis allows an indirect inguinal hernia.',
        ],
        teach: [
          'The testis develops high on the posterior abdominal wall, and later moves down to the scrotum. A ligament, the gubernaculum, runs from the testis to the developing scrotum. A pouch of peritoneum, the processus vaginalis, evaginates ahead of the testis through the abdominal wall, forming the inguinal canal. In the last trimester the testis passes through the canal, helped by testosterone and a hormone from the Leydig cells, and brings its blood vessels and ducts with it, which is why the testicular arteries arise from the abdominal aorta. The processus vaginalis then closes, leaving a small sac around the testis, the tunica vaginalis.',
          'If the testis does not descend, it is called an undescended testis (cryptorchidism). It may lie in the abdomen or the inguinal canal; it fails to make sperm at body temperature, and there is a higher risk of malignancy. A persistent processus vaginalis can allow bowel into the scrotum, an indirect inguinal hernia, or fluid to collect around the testis, a hydrocele. Descent is controlled by testosterone, so the statement that testosterone is involved in descent of the testis is true.',
        ],
        pages: [[GR, [265, 266, 293]]],
        questions: [
          ['The processus vaginalis is', 'A pouch of peritoneum that passes into the scrotum', ['A ligament joining the testis to the scrotum', 'A branch of the testicular artery', 'The remnant of the mesonephric duct'], 'The gubernaculum is the ligament.'],
          ['Failure of the testis to descend is called', 'Cryptorchidism', ['Hypospadias', 'Hydrocele', 'Hermaphroditism'], 'The sperm production fails.'],
          { tf: 'Testosterone is involved in the descent of the testis.', a: true, e: 'Together with other Leydig cell hormones.' },
        ],
      },
      {
        title: 'The neural crest and the brain vesicles',
        kind: 'overview',
        facts: [
          'Neural crest gives sensory and autonomic ganglia, Schwann cells, adrenal medulla, melanocytes and much of the facial skeleton.',
          'Ependymal cells come from the neural tube, not the crest.',
          'The forebrain, midbrain and hindbrain vesicles give the cerebrum and diencephalon, the midbrain, and the pons, cerebellum and medulla.',
        ],
        teach: [
          'The neural crest is formed from the cells at the edges of the neural folds. They migrate widely and give many tissues: the sensory neurons of the dorsal root ganglia, the sympathetic and parasympathetic ganglia, the cells of the adrenal medulla, Schwann cells, melanocytes, the cells of the aorticopulmonary septum, and much of the skeleton and connective tissue of the face and neck. Ependymal cells, which line the ventricles, are not derived from the neural crest: they come from the neuroepithelium of the neural tube itself.',
          'At the top of the neural tube, three vesicles appear: the prosencephalon (forebrain), the mesencephalon (midbrain) and the rhombencephalon (hindbrain). The forebrain divides into the telencephalon, which forms the cerebral hemispheres and lateral ventricles, and the diencephalon, which forms the thalamus and hypothalamus and the third ventricle. The midbrain stays as the midbrain with the cerebral aqueduct. The hindbrain divides into the metencephalon, which forms the pons and cerebellum, and the myelencephalon, which forms the medulla; their cavity is the fourth ventricle, continuing as the central canal of the spinal cord.',
        ],
        pages: [[GR, [109]]],
        questions: [
          ['All of the following arise from neural crest cells EXCEPT', 'Ependymal cells', ['Schwann cells', 'Melanocytes', 'Dorsal root ganglion cells'], 'Ependyma comes from the neural tube.'],
          ['The metencephalon forms the', 'Pons and cerebellum', ['Medulla oblongata', 'Thalamus', 'Cerebral hemispheres'], 'The medulla comes from the myelencephalon.'],
          ['The diencephalon forms the', 'Thalamus and hypothalamus', ['Pons and cerebellum', 'Midbrain', 'Cerebral hemispheres'], 'And the third ventricle.'],
          ['The cavity of the telencephalon is the', 'Lateral ventricle', ['Third ventricle', 'Fourth ventricle', 'Cerebral aqueduct'], 'Third ventricle: diencephalon.'],
        ],
      },
    ],
  },
];

// What the textbook pages add (data/textbook-notes/), by section title: only for sections that cite pages.
const NOTES: Record<string, string> = {
  'The heart tube and its looping': 'Gray’s Anatomy for Students describes the adult heart’s position and its right-sided and left-sided chambers, which helps to see why the tube must loop: the final heart lies obliquely in the chest, with the right ventricle to the front and the left atrium at the back. The book also shows the sinus venosus remnant as the smooth-walled part of the right atrium.',
  'Septation of the atria and ventricles': 'Gray’s Anatomy for Students describes the interior of the right and left atrium and points out the fossa ovalis on the atrial septum, with the limbus, as the scar of the fetal foramen ovale. This shows in the adult what the two septa left behind and where an atrial septal defect lies.',
  'The outflow tract, the aortic arches and congenital defects': 'Gray’s Anatomy for Students describes the adult arch of the aorta, the pulmonary trunk and the ligamentum arteriosum that joins them, and the way the left recurrent laryngeal nerve hooks round the ligament. This explains in the adult why the left sixth arch and the ductus matter.',
  'The fetal circulation and the changes at birth': 'Guyton explains the fetal circulation in terms of pressures: the lungs are collapsed with a very high resistance so that little blood flows through them, and the right atrial pressure is higher than the left until the first breaths. Gray’s Anatomy for Students describes the adult remnants of the fetal vessels, including the ligamentum arteriosum.',
  'The primitive gut and its rotation': 'Gray’s Anatomy for Students describes the embryology of the abdominal organs in outline: the midgut loop, its rotation around the superior mesenteric artery and the physiological herniation, and it explains the final positions of the caecum, appendix and colon in the adult.',
  'Ventral body wall defects and Meckel’s diverticulum': 'Gray’s Anatomy for Students describes Meckel’s diverticulum with the rule of twos and notes that it can contain gastric mucosa and so bleed, and it discusses the umbilical hernia and the persistent vitelline duct.',
  'Hirschsprung’s disease and the neural crest': 'Gray’s Anatomy for Students introduces the neural crest early in its general chapter, listing the tissues that arise from it, including the enteric ganglia, and that is the background for understanding why a failure of migration leaves a segment of bowel without nerve cells.',
  'The pancreas, liver and gallbladder': 'Gray’s Anatomy for Students describes the adult pancreas, with the uncinate process and the head wrapped by the duodenum, and its two ducts, which in the adult shows the result of the fusion of the two buds. It also covers annular pancreas as a clinical point.',
  'The pharyngeal arches and the tongue and thyroid': 'Gray’s Anatomy for Students describes the thyroid and the thyroglossal duct in the head and neck chapter, noting that thyroglossal cysts and a lingual thyroid are due to the path of descent, which runs from the foramen caecum to the front of the neck.',
  'The face and palate: clefts': 'Gray’s Anatomy for Students describes the palate in the head and neck chapter and the clinical cases of cleft lip and cleft palate, with the problems of feeding, speech and hearing that follow.',
  'Lung development and surfactant': 'Gray’s Anatomy for Students describes the alveolar lining and its type II cells and surfactant, which explains why the premature baby is at risk.',
  'The diaphragm': 'Gray’s Anatomy for Students gives the nerve supply and the apertures of the diaphragm and describes congenital diaphragmatic hernia, which usually occurs through the posterolateral opening on the left.',
  'The kidney and the bladder': 'Gray’s Anatomy for Students notes the abdominal kidney embryology in its description of the position of the kidney, including pelvic and horseshoe kidneys, and explains the course of the ureter in relation to the ureteric bud.',
  'Sexual differentiation': 'Gray’s Anatomy for Students describes the gonads, ducts and external genitalia of the adult male and female, with the remnants of the embryonic ducts (such as the appendix of the testis), which shows what is left of the Wolffian and Müllerian systems.',
  'Descent of the testis': 'Gray’s Anatomy for Students describes the inguinal canal, the processus vaginalis and the gubernaculum, and links the persistence of the processus to indirect inguinal hernias and hydroceles.',
  'The neural crest and the brain vesicles': 'Gray’s Anatomy for Students introduces the neural crest in its overview of the nervous system and tabulates its derivatives, including the sensory and autonomic ganglia and the Schwann cells.',
};
for (const lesson of systemLessons) for (const section of lesson.sections) section.note = section.pages?.length ? NOTES[section.title] : undefined;

export const lessons = systemLessons;
