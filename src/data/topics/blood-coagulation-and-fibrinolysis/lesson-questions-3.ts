// Biochemistry → Blood Coagulation and Fibrinolysis: 50 more practice questions for lesson 3 (owner,
// 2026-12-07), written from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/blood-coagulation-and-fibrinolysis/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions3: Q[] = [
  // ─── S1 Thrombin ───────────────────────────────────────────────────
  mcq('lq3-1-1', 'prothrombin-thrombin', 'What activates prothrombin?', 'Factor Xa with factor Va on a phospholipid surface', ['Factor IXa with factor VIIIa on collagen', 'Factor XIIa with kallikrein in plasma', 'Plasmin with fibrin in the clot'], { explanation: 'Cut at two places.' }),
  mcq('lq3-1-2', 'prothrombin-thrombin', 'How many chains does thrombin have?', 'Two, A and B', ['One', 'Three under normal conditions', 'Six'], { explanation: 'Mass 33.7 kDa.' }),
  mcq('lq3-1-3', 'prothrombin-thrombin', 'Which enzymes does the B chain of thrombin resemble?', 'Trypsin, chymotrypsin and elastase', ['Pepsin, rennin and lipase', 'Amylase, maltase and lactase', 'Catalase, peroxidase and oxidase in the fed state'], { explanation: 'A serine protease.' }),
  mcq('lq3-1-4', 'prothrombin-thrombin', 'Which active-site sequence marks thrombin as a serine esterase?', 'Gly-Asp-Ser-Gly-Gly-Pro', ['His-Cys-Asp-Lys-Lys-Ala', 'Gly-Gly-Cys-Cys-Pro-Pro', 'Ser-Ser-Thr-Thr-Gly-Gly'], { explanation: 'Slide 33.' }),
  mcq('lq3-1-5', 'prothrombin-thrombin', 'Which bond does thrombin cut?', 'Arg–Gly', ['Lys–Glu', 'Cys–Cys', 'Ser–Thr'], { explanation: 'Specific.' }),
  mcq('lq3-1-6', 'prothrombin-thrombin', 'Which factors does thrombin also activate?', 'V, VIII and XIII, and platelets', ['II, VII and IX only', 'XII and XI only', 'Fibrinogen and heparin in the liver'], { explanation: 'Positive feedback.' }),
  mcq('lq3-1-7', 'prothrombin-thrombin', 'Why is thrombin a target of anticoagulant drugs?', 'It is the central enzyme of clotting', ['It is the only enzyme in plasma', 'It is made by platelets only', 'It is destroyed by heparin in the liver'], { explanation: 'Many drugs inhibit it.' }),
  tf({ id: 'lq3-1-8', conceptId: 'prothrombin-thrombin', statement: 'Thrombin speeds up its own production.', answer: true, explanation: 'Powerful positive feedback.' }),
  tf({ id: 'lq3-1-9', conceptId: 'prothrombin-thrombin', statement: 'Prothrombin is the active form of the enzyme.', answer: false, explanation: 'It is the inactive precursor.' }),
  fill('lq3-1-10', 'prothrombin-thrombin', 'Prothrombin is clotting factor number ____.', ['II', '2', 'two'], { explanation: 'Factor II.' }),
  // ─── S2 Phospholipid and calcium ───────────────────────────────────
  mcq('lq3-2-1', 'phospholipid-calcium', 'Where do clotting reactions mainly occur?', 'On the phospholipid surface of activated platelets', ['Freely in the plasma', 'Inside red cells', 'In the cytosol of the liver as part of the pathway'], { explanation: 'Slide 34.' }),
  mcq('lq3-2-2', 'phospholipid-calcium', 'What happens to platelet phospholipids on activation?', 'Negatively charged phospholipids become exposed on the surface', ['Positively charged phospholipids are removed from the surface at the same time', 'All phospholipids are hidden inside', 'Phospholipids are converted into cholesterol'], { explanation: 'Normally hidden.' }),
  mcq('lq3-2-3', 'phospholipid-calcium', 'By how much can this surface concentrate the factors?', 'As much as 10⁴-fold', ['About two-fold', 'About ten-fold', 'About 10¹⁰-fold in most tissues'], { explanation: 'Speeds reactions.' }),
  mcq('lq3-2-4', 'phospholipid-calcium', 'Why is clotting confined to the injury site?', 'The surface exists only where platelets are activated', ['Calcium is present only at wounds during the first step', 'Fibrin forms only at wounds', 'Heparin is absent from wounds'], { explanation: 'A local surface.' }),
  mcq('lq3-2-5', 'phospholipid-calcium', 'What does calcium do?', 'Bridges negatively charged factors and negatively charged phospholipid', ['Activates factor XII directly in healthy people under normal conditions as part of the pathway', 'Cleaves fibrinogen', 'Inactivates thrombin'], { explanation: 'Slide 37.' }),
  mcq('lq3-2-6', 'phospholipid-calcium', 'Which substances stop blood clotting in tubes?', 'Citrate, oxalate and EDTA', ['Glass, kaolin and silicone', 'Sodium, potassium and chloride', 'Albumin, globulin and fibrin'], { explanation: 'They remove calcium.' }),
  mcq('lq3-2-7', 'phospholipid-calcium', 'How is clotting restarted in the laboratory?', 'By adding calcium back', ['By adding more citrate', 'By adding more heparin', 'By cooling the sample'], { explanation: 'Used in clotting tests.' }),
  tf({ id: 'lq3-2-8', conceptId: 'phospholipid-calcium', statement: 'Factors II, VII, IX and X all need calcium anchoring.', answer: true, explanation: 'Slide 37.' }),
  tf({ id: 'lq3-2-9', conceptId: 'phospholipid-calcium', statement: 'Clotting proceeds normally without calcium.', answer: false, explanation: 'It stops.' }),
  fill('lq3-2-10', 'phospholipid-calcium', 'Citrate, oxalate and EDTA prevent clotting by binding ____.', ['calcium', 'Ca2+', 'Ca²⁺'], { explanation: 'Slide 36.' }),
  // ─── S3 Vitamin K and γ-carboxyglutamate ───────────────────────────
  mcq('lq3-3-1', 'vitamin-k-gla', 'What is the prothrombin complex?', 'Factors II, VII, IX and X', ['Factors I, V, VIII and XIII', 'Factors III, IV, VI and XII', 'Factors XI, XII, V and VIII'], { explanation: 'Vitamin K-dependent.' }),
  mcq('lq3-3-2', 'vitamin-k-gla', 'What modification do these factors undergo?', 'Glutamate is converted into γ-carboxyglutamate', ['Serine is converted into phosphoserine', 'Lysine is converted into hydroxylysine', 'Tyrosine is converted into iodotyrosine in the cell'], { explanation: 'An extra carboxyl group.' }),
  mcq('lq3-3-3', 'vitamin-k-gla', 'When does this happen?', 'After the protein is built, in the liver', ['During translation on the ribosome in most cells', 'In the blood plasma', 'In the platelet'], { explanation: 'Post-translational.' }),
  mcq('lq3-3-4', 'vitamin-k-gla', 'Why is γ-carboxyglutamate better at binding calcium?', 'It has two neighbouring carboxyl groups forming a pincer', ['It has one carboxyl and one amino group', 'It has a sulphur atom that binds calcium', 'It has an aromatic ring that traps calcium under normal conditions'], { explanation: 'Glutamate is weak.' }),
  mcq('lq3-3-5', 'vitamin-k-gla', 'What happens without vitamin K?', 'The factors are made but cannot bind calcium and do not work', ['The factors are not made at all', 'The factors are made in excess', 'The factors bind calcium too strongly in the fed state at the same time'], { explanation: 'Lack the extra carboxyl groups.' }),
  mcq('lq3-3-6', 'vitamin-k-gla', 'Which drugs block vitamin K recycling?', 'Warfarin and dicoumarol', ['Heparin and aspirin', 'Streptokinase and urokinase', 'Citrate and EDTA'], { explanation: 'Anticoagulants and rat poisons.' }),
  mcq('lq3-3-7', 'vitamin-k-gla', 'Why does warfarin take days to work?', 'It acts on the making of new factors', ['It must be activated by the kidney in the liver', 'It binds slowly to calcium', 'It destroys platelets first'], { explanation: 'Existing factors remain.' }),
  mcq('lq3-3-8', 'vitamin-k-gla', 'Which drug is used when rapid anticoagulation is needed?', 'Heparin', ['Warfarin', 'Dicoumarol', 'Vitamin K'], { explanation: 'Acts within minutes.' }),
  mcq('lq3-3-9', 'vitamin-k-gla', 'Where does vitamin K come from?', 'Green vegetables and gut bacteria', ['Red meat and sunlight as part of the pathway', 'Dairy fat and kidney', 'Bone and muscle'], { explanation: 'Fat-soluble.' }),
  mcq('lq3-3-10', 'vitamin-k-gla', 'Why does obstructive jaundice cause vitamin K deficiency?', 'Bile cannot reach the intestine to help absorb the vitamin', ['The liver cannot make bile acids from the vitamin at the same time', 'The gut bacteria are killed by bilirubin', 'The vitamin is lost in the urine'], { explanation: 'Fat-soluble.' }),
  mcq('lq3-3-11', 'vitamin-k-gla', 'Why are newborns at risk of vitamin K deficiency?', 'Little crosses the placenta and the gut has no bacteria yet', ['Their liver makes too much bile', 'Their diet is rich in green vegetables in most tissues in the cell', 'Their platelets destroy the vitamin'], { explanation: 'Slide 42.' }),
  mcq('lq3-3-12', 'vitamin-k-gla', 'Why are babies given vitamin K at birth?', 'To prevent haemorrhagic disease of the newborn', ['To prevent jaundice in the newborn', 'To prevent anaemia in the newborn', 'To prevent infection in the newborn during the first step'], { explanation: 'Routine injection.' }),
  tf({ id: 'lq3-3-13', conceptId: 'vitamin-k-gla', statement: 'γ-Carboxyglutamate is a strong calcium chelator.', answer: true, explanation: 'Slide 39.' }),
  tf({ id: 'lq3-3-14', conceptId: 'vitamin-k-gla', statement: 'Vitamin K deficiency causes excessive clotting.', answer: false, explanation: 'It causes bleeding.' }),
  // ─── S4 Haemophilia ────────────────────────────────────────────────
  mcq('lq3-4-1', 'haemophilia', 'How are haemophilias A and B inherited?', 'X-linked recessive', ['Autosomal dominant', 'Autosomal recessive', 'Mitochondrial'], { explanation: 'Men are mostly affected.' }),
  mcq('lq3-4-2', 'haemophilia', 'Why are women usually unaffected?', 'They have a second normal X chromosome', ['They have no X chromosome', 'They make extra factor VIII', 'They have no clotting factors in healthy people'], { explanation: 'Carriers.' }),
  mcq('lq3-4-3', 'haemophilia', 'Which factor is lacking in haemophilia A?', 'Factor VIII', ['Factor IX in the cell', 'Factor XI', 'Factor V'], { explanation: 'Over 80%.' }),
  mcq('lq3-4-4', 'haemophilia', 'Which factor is lacking in haemophilia B?', 'Factor IX', ['Factor VIII', 'Factor XI', 'Factor X'], { explanation: 'Christmas disease, about 15%.' }),
  mcq('lq3-4-5', 'haemophilia', 'Which factor is lacking in haemophilia C?', 'Factor XI', ['Factor VIII', 'Factor IX', 'Factor V'], { explanation: 'Rare.' }),
  mcq('lq3-4-6', 'haemophilia', 'What does congenital parahaemophilia lack?', 'Factor V', ['Factor VIII', 'Factor IX', 'Factor XI'], { explanation: 'Slide 45.' }),
  mcq('lq3-4-7', 'haemophilia', 'What is haemarthrosis?', 'Bleeding into joints', ['Bleeding into the brain', 'Bleeding into the urine', 'Bleeding into the gut'], { explanation: 'Damages joints over time.' }),
  mcq('lq3-4-8', 'haemophilia', 'Which complication can kill by asphyxiation?', 'Haematomas of the head and neck', ['Haematuria', 'Haemarthrosis', 'Bruising of the skin in most cells'], { explanation: 'Slide 46.' }),
  mcq('lq3-4-9', 'haemophilia', 'What is the treatment?', 'Replacing the missing factor', ['Giving vitamin K under normal conditions', 'Giving warfarin', 'Giving aspirin'], { explanation: 'Factor concentrate.' }),
  tf({ id: 'lq3-4-10', conceptId: 'haemophilia', statement: 'Both haemophilia A and B affect the intrinsic activation of factor X.', answer: true, explanation: 'VIIIa and IXa act together.' }),
  tf({ id: 'lq3-4-11', conceptId: 'haemophilia', statement: 'Haemophilia B is more common than haemophilia A.', answer: false, explanation: 'A is over 80%.' }),
  // ─── S5 Von Willebrand factor and kallikreins ──────────────────────
  mcq('lq3-5-1', 'vwf-kallikrein', 'What is von Willebrand factor?', 'A large glycoprotein that is not an enzyme', ['A serine protease that cuts fibrinogen in the fed state', 'A phospholipid that binds calcium', 'A hormone that raises blood pressure'], { explanation: 'A sticky bridge.' }),
  mcq('lq3-5-2', 'vwf-kallikrein', 'Where is vWF made?', 'By vessel endothelium and megakaryocytes', ['By the liver only', 'By red cells only', 'By the kidney only in the liver in most tissues'], { explanation: 'Slide 50.' }),
  mcq('lq3-5-3', 'vwf-kallikrein', 'What are vWF’s two main jobs?', 'Helping platelets stick to collagen and carrying factor VIII', ['Cutting fibrinogen and activating factor X as part of the pathway', 'Binding calcium and activating protein C', 'Dissolving fibrin and inhibiting thrombin'], { explanation: 'Protects VIII.' }),
  mcq('lq3-5-4', 'vwf-kallikrein', 'What is von Willebrand disease?', 'The most common inherited bleeding disorder', ['A rare X-linked bleeding disorder', 'A clotting disorder with excess thrombosis at the same time', 'An acquired disorder due to vitamin K lack'], { explanation: 'Mucosal bleeding.' }),
  mcq('lq3-5-5', 'vwf-kallikrein', 'Which symptoms are typical of vWD?', 'Bleeding from gums and nose and heavy periods', ['Bleeding into joints without injury only in most tissues', 'Bleeding into the brain only', 'No bleeding but clots'], { explanation: 'Platelets do not stick.' }),
  mcq('lq3-5-6', 'vwf-kallikrein', 'What may high vWF levels predict?', 'Thrombosis', ['Haemorrhage', 'Anaemia', 'Infection'], { explanation: 'Slides 50–52.' }),
  mcq('lq3-5-7', 'vwf-kallikrein', 'What does plasma kallikrein release from kininogen?', 'Bradykinin', ['Heparin', 'Thrombin', 'Plasmin'], { explanation: 'A vasodilator.' }),
  mcq('lq3-5-8', 'vwf-kallikrein', 'What does bradykinin do?', 'Dilates vessels and makes them leaky', ['Constricts vessels and seals them during the first step', 'Dissolves fibrin', 'Activates platelets'], { explanation: 'Acute inflammation.' }),
  tf({ id: 'lq3-5-9', conceptId: 'vwf-kallikrein', statement: 'Kallikreins are serine proteases.', answer: true, explanation: 'Slide 47.' }),
  tf({ id: 'lq3-5-10', conceptId: 'vwf-kallikrein', statement: 'vWF is an enzyme.', answer: false, explanation: 'It is not.' }),
];
