// Biochemistry → Blood Coagulation and Fibrinolysis: 50 more practice questions for lesson 4 (owner,
// 2026-12-07), written from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/blood-coagulation-and-fibrinolysis/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions4: Q[] = [
  // ─── S1 Keeping clotting local ─────────────────────────────────────
  mcq('lq4-1-1', 'clot-limitation', 'Why must clotting be kept local?', 'If it spread, the blood would solidify', ['If it spread, the blood would dissolve', 'If it spread, the vessels would dilate', 'If it spread, the platelets would vanish'], { explanation: 'Slide 59.' }),
  mcq('lq4-1-2', 'clot-limitation', 'How does fibrin itself limit clotting?', 'It binds thrombin and holds it in the clot', ['It dissolves thrombin in the plasma in healthy people', 'It activates plasmin at once', 'It releases heparin'], { explanation: 'Removes the last active enzyme.' }),
  mcq('lq4-1-3', 'clot-limitation', 'What is the half-life of activated clotting factors like?', 'Short', ['Very long', 'Unlimited', 'Equal to red cells'], { explanation: 'Slide 60.' }),
  mcq('lq4-1-4', 'clot-limitation', 'Which of these removes activated factors?', 'The liver and the reticuloendothelial system', ['The skin and the lung', 'The brain and the heart', 'The gut and the pancreas in the cell in the fed state'], { explanation: 'Slide 60.' }),
  mcq('lq4-1-5', 'clot-limitation', 'What does blood flow do to activated factors?', 'Dilutes them and carries them away', ['Concentrates them at the wound in most cells', 'Activates them further', 'Stores them in platelets'], { explanation: 'Limits clot extension.' }),
  tf({ id: 'lq4-1-6', conceptId: 'clot-limitation', statement: 'Specific inhibitors in plasma inactivate clotting factors.', answer: true, explanation: 'Slide 60.' }),
  tf({ id: 'lq4-1-7', conceptId: 'clot-limitation', statement: 'Clotting intensity is the same everywhere in the circulation.', answer: false, explanation: 'It is intense at the wound only.' }),
  fill('lq4-1-8', 'clot-limitation', 'Fibrin adsorbs ____, removing the last active factor of the cascade.', ['thrombin'], { explanation: 'Slide 59.' }),
  // ─── S2 Antithrombin III and heparin ───────────────────────────────
  mcq('lq4-2-1', 'antithrombin-heparin', 'What is the most important natural inhibitor of clotting?', 'Antithrombin III', ['Albumin', 'Plasmin', 'Fibrinogen under normal conditions'], { explanation: 'A plasma protein.' }),
  mcq('lq4-2-2', 'antithrombin-heparin', 'How does antithrombin inactivate thrombin?', 'It forms an irreversible complex with it', ['It cuts thrombin into pieces', 'It phosphorylates thrombin', 'It dissolves thrombin in lipid'], { explanation: 'Slide 61.' }),
  mcq('lq4-2-3', 'antithrombin-heparin', 'Which other factors does antithrombin inhibit?', 'IXa, Xa, XIa and plasmin', ['VIIa, Va and VIIIa in the liver', 'XIIIa, I and II', 'III, IV and VI'], { explanation: 'Slide 61.' }),
  mcq('lq4-2-4', 'antithrombin-heparin', 'What is heparin?', 'A negatively charged polysaccharide (glycosaminoglycan)', ['A positively charged protein as part of the pathway during the first step', 'A neutral lipid', 'A small nucleotide'], { explanation: 'Found in mast cells.' }),
  mcq('lq4-2-5', 'antithrombin-heparin', 'How much does heparin increase antithrombin’s affinity?', 'About a hundred-fold', ['About two-fold', 'About ten-fold', 'About a million-fold'], { explanation: 'Slide 61.' }),
  mcq('lq4-2-6', 'antithrombin-heparin', 'What does heparin do to antithrombin?', 'Changes its shape so it binds clotting enzymes faster', ['Cuts it so it becomes active', 'Binds calcium so it becomes free', 'Adds phosphate so it becomes inactive at the same time in healthy people'], { explanation: 'Neutralises thrombin almost instantly.' }),
  mcq('lq4-2-7', 'antithrombin-heparin', 'Why is heparin used for a clot in the lung or leg?', 'It acts within minutes', ['It acts only after several days', 'It dissolves the clot at once', 'It makes platelets sticky'], { explanation: 'Unlike warfarin.' }),
  mcq('lq4-2-8', 'antithrombin-heparin', 'What happens in inherited antithrombin III deficiency?', 'A tendency to dangerous thrombosis', ['A tendency to severe bleeding in most tissues', 'A tendency to anaemia', 'No effect'], { explanation: 'Less inhibition.' }),
  tf({ id: 'lq4-2-9', conceptId: 'antithrombin-heparin', statement: 'Antithrombin III is also called heparin cofactor.', answer: true, explanation: 'Slide 61.' }),
  tf({ id: 'lq4-2-10', conceptId: 'antithrombin-heparin', statement: 'Heparin works by inhibiting vitamin K.', answer: false, explanation: 'Warfarin does; heparin boosts antithrombin.' }),
  // ─── S3 Fibrinolysis: plasmin ──────────────────────────────────────
  mcq('lq4-3-1', 'plasmin-activators', 'What is fibrinolysis?', 'The dissolving of fibrin', ['The making of fibrin', 'The cross-linking of fibrin', 'The storing of fibrin'], { explanation: 'Slide 65.' }),
  mcq('lq4-3-2', 'plasmin-activators', 'Which enzyme dissolves fibrin?', 'Plasmin', ['Thrombin', 'Factor Xa', 'Heparin'], { explanation: 'Fibrinolysin.' }),
  mcq('lq4-3-3', 'plasmin-activators', 'What is the inactive precursor of plasmin?', 'Plasminogen', ['Prothrombin', 'Fibrinogen', 'Antithrombin'], { explanation: 'Circulates in plasma.' }),
  mcq('lq4-3-4', 'plasmin-activators', 'Which is the most important plasminogen activator?', 'Tissue plasminogen activator (TPA)', ['Urokinase from blood', 'Streptokinase from bacteria during the first step', 'Heparin'], { explanation: 'From endothelium.' }),
  mcq('lq4-3-5', 'plasmin-activators', 'What does urokinase do in the urinary tract?', 'Keeps it free of clots', ['Makes clots to seal wounds', 'Activates complement', 'Destroys urea'], { explanation: 'Made by the kidney.' }),
  mcq('lq4-3-6', 'plasmin-activators', 'What triggers the plasma activator?', 'Factor XII and the kallikrein system', ['Thrombin and fibrinogen', 'Vitamin K and calcium', 'Heparin and antithrombin in healthy people'], { explanation: 'Slide 66.' }),
  mcq('lq4-3-7', 'plasmin-activators', 'Why does plasmin form on the clot?', 'Plasminogen and TPA both bind fibrin, so activation is efficient there', ['Plasminogen is made only in the clot in the cell in the fed state at the same time', 'TPA is destroyed everywhere else', 'Heparin is only present in the clot'], { explanation: 'Slides 70–71.' }),
  mcq('lq4-3-8', 'plasmin-activators', 'What does plasmin make from fibrin?', 'Soluble fibrin degradation products', ['Insoluble fibrinogen in most cells in the liver', 'Cross-linked fibrin', 'Platelet aggregates'], { explanation: 'FDPs.' }),
  mcq('lq4-3-9', 'plasmin-activators', 'What inactivates plasmin that escapes into the blood?', 'Antiplasmins, including α₂-macroglobulin', ['Heparin and warfarin under normal conditions', 'Albumin and globulin', 'Thrombin and calcium'], { explanation: 'Slide 73.' }),
  mcq('lq4-3-10', 'plasmin-activators', 'Which clotting factors can plasmin degrade?', 'Factors V, VIII and XIII', ['Factors II, VII and IX in the fed state', 'Factors III and IV', 'Factors X and XI'], { explanation: 'Slide 72.' }),
  tf({ id: 'lq4-3-11', conceptId: 'plasmin-activators', statement: 'Plasmin is a trypsin-like enzyme.', answer: true, explanation: 'Slide 65.' }),
  tf({ id: 'lq4-3-12', conceptId: 'plasmin-activators', statement: 'TPA has a low affinity for fibrin.', answer: false, explanation: 'High affinity.' }),
  fill('lq4-3-13', 'plasmin-activators', 'Fibrin degradation products are abbreviated ____.', ['FDPs', 'FDP'], { explanation: 'Slide 65.' }),
  // ─── S4 Aspirin and thrombolytic drugs ─────────────────────────────
  mcq('lq4-4-1', 'antiplatelet-thrombolytics', 'What do activated platelets make from arachidonic acid?', 'Thromboxane A₂', ['Prostacyclin', 'Leukotriene B₄', 'Histamine'], { explanation: 'Makes platelets aggregate.' }),
  mcq('lq4-4-2', 'antiplatelet-thrombolytics', 'Which enzyme does aspirin block?', 'Cyclo-oxygenase-1', ['Phospholipase A₂', 'Thromboxane synthase', 'Lipoxygenase'], { explanation: 'COX-1.' }),
  mcq('lq4-4-3', 'antiplatelet-thrombolytics', 'How does aspirin block the enzyme?', 'It acetylates a serine in the active site', ['It binds iron in the active site in the liver', 'It cleaves the enzyme in two', 'It removes a phosphate'], { explanation: 'Serine 530.' }),
  mcq('lq4-4-4', 'antiplatelet-thrombolytics', 'Why does aspirin’s effect last for the platelet’s life?', 'Platelets have no nucleus to make new enzyme', ['Aspirin stays in the blood for ten days as part of the pathway', 'Aspirin is stored in platelet granules', 'Aspirin cannot be broken down'], { explanation: 'About ten days.' }),
  mcq('lq4-4-5', 'antiplatelet-thrombolytics', 'What daily dose of aspirin is typical for prevention?', '75–81 mg', ['750–810 mg', '7.5–8.1 mg', '7.5–8.1 g'], { explanation: 'Slide 75.' }),
  mcq('lq4-4-6', 'antiplatelet-thrombolytics', 'What do thrombolytic drugs do?', 'Activate plasminogen so plasmin dissolves existing clots', ['Block plasminogen so clots stay', 'Cross-link fibrin so clots harden', 'Remove calcium so clots stop forming at the same time in healthy people'], { explanation: 'Clot-busters.' }),
  mcq('lq4-4-7', 'antiplatelet-thrombolytics', 'Which thrombolytic is made by streptococci?', 'Streptokinase', ['Urokinase in most tissues', 'TPA', 'Heparin'], { explanation: 'Slide 77.' }),
  mcq('lq4-4-8', 'antiplatelet-thrombolytics', 'When are thrombolytics used?', 'Soon after a heart attack or stroke from a clot', ['Before surgery to prevent bleeding', 'During pregnancy to prevent anaemia during the first step', 'After a wound to speed clotting'], { explanation: 'Also for pulmonary embolism.' }),
  mcq('lq4-4-9', 'antiplatelet-thrombolytics', 'What is the main risk of thrombolytics?', 'Bleeding', ['Clotting', 'Infection', 'Anaemia'], { explanation: 'They dissolve clots.' }),
  tf({ id: 'lq4-4-10', conceptId: 'antiplatelet-thrombolytics', statement: 'Low-dose aspirin reduces thromboxane A₂ in platelets.', answer: true, explanation: 'Slide 75.' }),
  tf({ id: 'lq4-4-11', conceptId: 'antiplatelet-thrombolytics', statement: 'Aspirin works by inhibiting factor Xa.', answer: false, explanation: 'It inhibits COX-1.' }),
  multi('lq4-4-12', 'antiplatelet-thrombolytics', 'Which are thrombolytics? Select all that apply.', ['Streptokinase', 'Urokinase', 'Tissue plasminogen activator'], ['Warfarin', 'Aspirin'], { explanation: 'Slide 69.' }),
];
