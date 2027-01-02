// HB3 lessons (owner, 2026-12-28), written from the HB3 lecture decks (content/HB3, not committed).
// They use the same shape and rules as the HB1 lessons written in the app (data/hb1-lessons/), and
// join that list, so practice, flashcards, review and Ask AI work for them too.
import type { Hb1Lesson } from '@/data/hb1-lessons';

import { mbTypes } from '@/data/hb3-lessons/mb-types';
import { mbGrowth } from '@/data/hb3-lessons/mb-growth';
import { mbControl } from '@/data/hb3-lessons/mb-control';
import { mbAntibiotics } from '@/data/hb3-lessons/mb-antibiotics';
import { mbGenetics } from '@/data/hb3-lessons/mb-genetics';
import { mbPathogenicity } from '@/data/hb3-lessons/mb-pathogenicity';
import { mbStaph } from '@/data/hb3-lessons/mb-staph';
import { mbStrep } from '@/data/hb3-lessons/mb-strep';
import { mbNeisseria } from '@/data/hb3-lessons/mb-neisseria';
import { mbRods } from '@/data/hb3-lessons/mb-rods';
import { mbTetanus } from '@/data/hb3-lessons/mb-tetanus';
import { mbGangrene } from '@/data/hb3-lessons/mb-gangrene';
import { mbEnterobact } from '@/data/hb3-lessons/mb-enterobact';
import { mbSalmonella } from '@/data/hb3-lessons/mb-salmonella';
import { mbVibrio } from '@/data/hb3-lessons/mb-vibrio';
import { mbCampylo } from '@/data/hb3-lessons/mb-campylo';
import { mbPseudomonas } from '@/data/hb3-lessons/mb-pseudomonas';
import { mbHaemophilus } from '@/data/hb3-lessons/mb-haemophilus';
import { mbZoonoses } from '@/data/hb3-lessons/mb-zoonoses';
import { mbTb } from '@/data/hb3-lessons/mb-tb';
import { mbTbCare } from '@/data/hb3-lessons/mb-tbcare';
import { mbLeprosy } from '@/data/hb3-lessons/mb-leprosy';
import { mbSyphilis } from '@/data/hb3-lessons/mb-syphilis';
import { mbLepto } from '@/data/hb3-lessons/mb-lepto';
import { mbChlamydia } from '@/data/hb3-lessons/mb-chlamydia';
import { mbVaginosis } from '@/data/hb3-lessons/mb-vaginosis';
import { mbMycology } from '@/data/hb3-lessons/mb-mycology';
import { mbMycoses } from '@/data/hb3-lessons/mb-mycoses';
import { mbOpportunistic } from '@/data/hb3-lessons/mb-opportunistic';
import { mbAntifungals } from '@/data/hb3-lessons/mb-antifungals';
import { pzIntro } from '@/data/hb3-lessons/pz-parasites';
import { pzGut } from '@/data/hb3-lessons/pz-amoebae';
import { pzFlagellates } from '@/data/hb3-lessons/pz-giardia';
import { pzKinetoplast } from '@/data/hb3-lessons/pz-trypanosomes';
import { pzMalaria } from '@/data/hb3-lessons/pz-malaria';
import { pzRoundworms } from '@/data/hb3-lessons/pz-roundworms';
import { pzHookworm } from '@/data/hb3-lessons/pz-hookworm';
import { pzFilaria } from '@/data/hb3-lessons/pz-filaria';
import { pzOncho } from '@/data/hb3-lessons/pz-oncho';
import { pzFlukes } from '@/data/hb3-lessons/pz-flukes';
import { pzTapeworms } from '@/data/hb3-lessons/pz-tapeworms';
import { pvIntro } from '@/data/hb3-lessons/pv-intro';
import { pvTests } from '@/data/hb3-lessons/pv-tests';
import { pvHerpes } from '@/data/hb3-lessons/pv-herpes';
import { pvCmvebv } from '@/data/hb3-lessons/pv-cmvebv';
import { pvAdenohpv } from '@/data/hb3-lessons/pv-adenohpv';
import { pvHepae } from '@/data/hb3-lessons/pv-hepae';
import { pvHepbcd } from '@/data/hb3-lessons/pv-hepbcd';
import { pvPicorna } from '@/data/hb3-lessons/pv-picorna';
import { pvInfluenza } from '@/data/hb3-lessons/pv-influenza';
import { pvMeasles } from '@/data/hb3-lessons/pv-measles';
import { pvHiv } from '@/data/hb3-lessons/pv-hiv';
import { pvArbo } from '@/data/hb3-lessons/pv-arbo';
import { pvFilopox } from '@/data/hb3-lessons/pv-filopox';
import { pvPrions } from '@/data/hb3-lessons/pv-prions';
import { pvVaccines } from '@/data/hb3-lessons/pv-vaccines';
import { beh2Concept } from '@/data/hb3-lessons/beh2-concept';
import { beh2Freud } from '@/data/hb3-lessons/beh2-freud';
import { beh2Defence } from '@/data/hb3-lessons/beh2-defence';
import { beh2Stages } from '@/data/hb3-lessons/beh2-stages';
import { beh2Erikson } from '@/data/hb3-lessons/beh2-erikson';
import { beh2Humanism } from '@/data/hb3-lessons/beh2-humanism';
import { beh2Conditioning } from '@/data/hb3-lessons/beh2-conditioning';
import { beh2Sociallearning } from '@/data/hb3-lessons/beh2-sociallearning';
import { beh2Traits } from '@/data/hb3-lessons/beh2-traits';
import { beh2Assessment } from '@/data/hb3-lessons/beh2-assessment';
import { beh2Disorders } from '@/data/hb3-lessons/beh2-disorders';
import { beh2Clusterb } from '@/data/hb3-lessons/beh2-clusterb';
import { beh2Biopsychosocial } from '@/data/hb3-lessons/beh2-biopsychosocial';
import { beh2Socialization } from '@/data/hb3-lessons/beh2-socialization';
import { beh2Ethics } from '@/data/hb3-lessons/beh2-ethics';
import { beh2Moralact } from '@/data/hb3-lessons/beh2-moralact';
import { beh2Consequences } from '@/data/hb3-lessons/beh2-consequences';
import { beh2Duty } from '@/data/hb3-lessons/beh2-duty';
import { comm2Entry } from '@/data/hb3-lessons/comm2-entry';
import { comm2Diagnosis } from '@/data/hb3-lessons/comm2-diagnosis';
import { comm2Determinants } from '@/data/hb3-lessons/comm2-determinants';
import { comm2Surveillance } from '@/data/hb3-lessons/comm2-surveillance';
import { comm2Epidemic } from '@/data/hb3-lessons/comm2-epidemic';
import { comm2Elimination } from '@/data/hb3-lessons/comm2-elimination';
import { comm2Ncd } from '@/data/hb3-lessons/comm2-ncd';
import { comm2Bigfour } from '@/data/hb3-lessons/comm2-bigfour';
import { comm2Control } from '@/data/hb3-lessons/comm2-control';
import { comm2Promotion } from '@/data/hb3-lessons/comm2-promotion';
import { haemHaemopoiesis } from '@/data/hb3-lessons/haem-haemopoiesis';
import { haemRedcell } from '@/data/hb3-lessons/haem-redcell';
import { haemIron } from '@/data/hb3-lessons/haem-iron';
import { haemOverload } from '@/data/hb3-lessons/haem-overload';
import { haemMegaloblastic } from '@/data/hb3-lessons/haem-megaloblastic';
import { haemHaemolytic } from '@/data/hb3-lessons/haem-haemolytic';
import { haemSickle } from '@/data/hb3-lessons/haem-sickle';
import { haemThalassaemia } from '@/data/hb3-lessons/haem-thalassaemia';
import { haemWhite } from '@/data/hb3-lessons/haem-white';
import { haemHaemostasis } from '@/data/hb3-lessons/haem-haemostasis';
import { haemInherited } from '@/data/hb3-lessons/haem-inherited';
import { haemAcquired } from '@/data/hb3-lessons/haem-acquired';
import { haemThrombophilia } from '@/data/hb3-lessons/haem-thrombophilia';
import { haemAnticoagulants } from '@/data/hb3-lessons/haem-anticoagulants';
import { haemMalignancy } from '@/data/hb3-lessons/haem-malignancy';
import { haemLeukaemia } from '@/data/hb3-lessons/haem-leukaemia';
import { haemMyeloma } from '@/data/hb3-lessons/haem-myeloma';
import { haemLymphoma } from '@/data/hb3-lessons/haem-lymphoma';
import { beh1Abnormal } from '@/data/hb3-lessons/beh1-abnormal';
import { beh1Anxiety } from '@/data/hb3-lessons/beh1-anxiety';
import { beh1Disability } from '@/data/hb3-lessons/beh1-disability';
import { beh1DisabilityCauses } from '@/data/hb3-lessons/beh1-disability-causes';
import { beh1Forgetting } from '@/data/hb3-lessons/beh1-forgetting';
import { beh1Intelligence } from '@/data/hb3-lessons/beh1-intelligence';
import { beh1Memory } from '@/data/hb3-lessons/beh1-memory';
import { beh1Mood } from '@/data/hb3-lessons/beh1-mood';
import { beh1Nature } from '@/data/hb3-lessons/beh1-nature';
import { beh1Piaget } from '@/data/hb3-lessons/beh1-piaget';
import { beh1Schizophrenia } from '@/data/hb3-lessons/beh1-schizophrenia';
import { beh1Treatment } from '@/data/hb3-lessons/beh1-treatment';
import { beh1Variation } from '@/data/hb3-lessons/beh1-variation';
import { path2Accumulation } from '@/data/hb3-lessons/path2-accumulation';
import { path2Adaptation } from '@/data/hb3-lessons/path2-adaptation';
import { path2Amyloid } from '@/data/hb3-lessons/path2-amyloid';
import { path2Apoptosis } from '@/data/hb3-lessons/path2-apoptosis';
import { path2Autoimmunity } from '@/data/hb3-lessons/path2-autoimmunity';
import { path2Chromosomes } from '@/data/hb3-lessons/path2-chromosomes';
import { path2Ebola } from '@/data/hb3-lessons/path2-ebola';
import { path2Environment } from '@/data/hb3-lessons/path2-environment';
import { path2Filariasis } from '@/data/hb3-lessons/path2-filariasis';
import { path2Injury } from '@/data/hb3-lessons/path2-injury';
import { path2Leishmaniasis } from '@/data/hb3-lessons/path2-leishmaniasis';
import { path2Mendelian } from '@/data/hb3-lessons/path2-mendelian';
import { path2Necrosis } from '@/data/hb3-lessons/path2-necrosis';
import { path2Neoplasia } from '@/data/hb3-lessons/path2-neoplasia';
import { path2Nonclassical } from '@/data/hb3-lessons/path2-nonclassical';
import { path2Numerical } from '@/data/hb3-lessons/path2-numerical';
import { path2Nutrition } from '@/data/hb3-lessons/path2-nutrition';
import { path2Type1 } from '@/data/hb3-lessons/path2-type1';
import { path2Types234 } from '@/data/hb3-lessons/path2-types234';
import { comm1Analytical } from '@/data/hb3-lessons/comm1-analytical';
import { comm1Causation } from '@/data/hb3-lessons/comm1-causation';
import { comm1Descriptive } from '@/data/hb3-lessons/comm1-descriptive';
import { comm1Epidemiology } from '@/data/hb3-lessons/comm1-epidemiology';
import { comm1Measures } from '@/data/hb3-lessons/comm1-measures';
import { comm1Outbreak } from '@/data/hb3-lessons/comm1-outbreak';
import { comm1Prevention } from '@/data/hb3-lessons/comm1-prevention';
import { comm1Screening } from '@/data/hb3-lessons/comm1-screening';
import { comm1Terms } from '@/data/hb3-lessons/comm1-terms';
import { comm1Validity } from '@/data/hb3-lessons/comm1-validity';
import { path1AcuteCells } from '@/data/hb3-lessons/path1-acute-cells';
import { path1AcuteVascular } from '@/data/hb3-lessons/path1-acute-vascular';
import { path1CellCycle } from '@/data/hb3-lessons/path1-cellcycle';
import { path1Chronic } from '@/data/hb3-lessons/path1-chronic';
import { path1Haemodynamics } from '@/data/hb3-lessons/path1-haemodynamics';
import { path1Histotech } from '@/data/hb3-lessons/path1-histotech';
import { path1Injury } from '@/data/hb3-lessons/path1-injury';
import { path1Introduction } from '@/data/hb3-lessons/path1-introduction';
import { path1Mediators } from '@/data/hb3-lessons/path1-mediators';
import { path1Repair } from '@/data/hb3-lessons/path1-repair';
import { path1Shock } from '@/data/hb3-lessons/path1-shock';
import { path1Signalling } from '@/data/hb3-lessons/path1-signalling';
import { ph1Intro } from '@/data/hb3-lessons/ph1-intro';
import { ph1Targets } from '@/data/hb3-lessons/ph1-targets';
import { ph1Signalling } from '@/data/hb3-lessons/ph1-signalling';
import { ph1DoseResponse } from '@/data/hb3-lessons/ph1-doseresponse';
import { ph1Antagonism } from '@/data/hb3-lessons/ph1-antagonism';
import { ph1OrganBath } from '@/data/hb3-lessons/ph1-organbath';
import { ph1PkBasics } from '@/data/hb3-lessons/ph1-pk-basics';
import { ph1PkMovement } from '@/data/hb3-lessons/ph1-pk-movement';
import { ph1Absorption } from '@/data/hb3-lessons/ph1-absorption';
import { ph1Distribution } from '@/data/hb3-lessons/ph1-distribution';
import { ph1Metabolism } from '@/data/hb3-lessons/ph1-metabolism';
import { ph1Interactions } from '@/data/hb3-lessons/ph1-interactions';
import { ph1Excretion } from '@/data/hb3-lessons/ph1-excretion';
import { ph1Ans } from '@/data/hb3-lessons/ph1-ans';
import { ph1Cholinergic } from '@/data/hb3-lessons/ph1-cholinergic';
import { ph1NicMusc } from '@/data/hb3-lessons/ph1-nicmusc';
import { ph1La } from '@/data/hb3-lessons/ph1-la';
import { ph1AdrTransmission } from '@/data/hb3-lessons/ph1-adr-transmission';
import { ph1Adrenoceptors } from '@/data/hb3-lessons/ph1-adrenoceptors';
import { ph1Sympathomimetics } from '@/data/hb3-lessons/ph1-sympathomimetics';
import { ph1AdrBlockers } from '@/data/hb3-lessons/ph1-adr-blockers';
import { ph2Diuretics1 } from '@/data/hb3-lessons/ph2-diuretics1';
import { ph2Diuretics2 } from '@/data/hb3-lessons/ph2-diuretics2';
import { ph2Lipids } from '@/data/hb3-lessons/ph2-lipids';
import { ph2Raas } from '@/data/hb3-lessons/ph2-raas';
import { ph2Vasodilators } from '@/data/hb3-lessons/ph2-vasodilators';
import { ph2Coag1 } from '@/data/hb3-lessons/ph2-coag1';
import { ph2Coag2 } from '@/data/hb3-lessons/ph2-coag2';
import { ph2Git1 } from '@/data/hb3-lessons/ph2-git1';
import { ph2Git2 } from '@/data/hb3-lessons/ph2-git2';
import { ph2Angina } from '@/data/hb3-lessons/ph2-angina';
import { ph2Antianginals } from '@/data/hb3-lessons/ph2-antianginals';
import { ph2Hf1 } from '@/data/hb3-lessons/ph2-hf1';
import { ph2Hf2 } from '@/data/hb3-lessons/ph2-hf2';
import { ph2Arrhythmia } from '@/data/hb3-lessons/ph2-arrhythmia';
import { ph2Antiarrhythmics } from '@/data/hb3-lessons/ph2-antiarrhythmics';

export const HB3_LESSONS: Hb1Lesson[] = [
  // Pharmacology I (first semester): principles of drug action, then the practical.
  ph1Intro, ph1Targets, ph1Signalling, ph1DoseResponse, ph1Antagonism,
  ph1PkBasics, ph1PkMovement, ph1Absorption, ph1Distribution, ph1Metabolism, ph1Interactions, ph1Excretion,
  ph1Ans, ph1Cholinergic, ph1NicMusc, ph1La,
  ph1AdrTransmission, ph1Adrenoceptors, ph1Sympathomimetics, ph1AdrBlockers, ph1OrganBath,
  // Pharmacology II (second semester): systems pharmacology.
  ph2Diuretics1, ph2Diuretics2, ph2Raas, ph2Vasodilators, ph2Coag1, ph2Coag2, ph2Git1, ph2Git2,
  ph2Angina, ph2Antianginals, ph2Hf1, ph2Hf2, ph2Arrhythmia, ph2Antiarrhythmics, ph2Lipids,
  // Pathology I (first semester), in teaching order.
  path1Introduction, path1AcuteVascular, path1AcuteCells, path1Signalling, path1Mediators, path1Chronic,
  path1Repair, path1Haemodynamics, path1Shock, path1CellCycle, path1Injury, path1Histotech,
  // Community Health I (first semester).
  comm1Terms, comm1Prevention, comm1Causation, comm1Epidemiology, comm1Measures, comm1Descriptive,
  comm1Analytical, comm1Screening, comm1Validity, comm1Outbreak,
  // Pathology II (second semester).
  path2Adaptation, path2Injury, path2Necrosis, path2Apoptosis, path2Accumulation,
  path2Chromosomes, path2Numerical, path2Mendelian, path2Nonclassical,
  path2Type1, path2Types234, path2Autoimmunity, path2Amyloid,
  path2Environment, path2Nutrition, path2Filariasis, path2Leishmaniasis, path2Ebola, path2Neoplasia,
  // Behavioural Science I (first semester).
  beh1Intelligence, beh1Nature, beh1Variation, beh1Disability, beh1DisabilityCauses, beh1Memory, beh1Forgetting,
  beh1Piaget, beh1Abnormal, beh1Schizophrenia, beh1Mood, beh1Anxiety, beh1Treatment,
  // Haematology (second semester).
  haemHaemopoiesis, haemRedcell, haemIron, haemOverload, haemMegaloblastic,
  haemHaemolytic, haemSickle, haemThalassaemia, haemWhite, haemHaemostasis,
  haemInherited, haemAcquired, haemThrombophilia, haemAnticoagulants, haemMalignancy,
  haemLeukaemia, haemMyeloma, haemLymphoma,
  // Community Health II (second semester).
  comm2Entry, comm2Diagnosis, comm2Determinants, comm2Surveillance, comm2Epidemic,
  comm2Elimination, comm2Ncd, comm2Bigfour, comm2Control, comm2Promotion,
  // Behavioural Science II (second semester): personality, then ethics.
  beh2Concept, beh2Freud, beh2Defence, beh2Stages, beh2Erikson,
  beh2Humanism, beh2Conditioning, beh2Sociallearning, beh2Traits, beh2Assessment, beh2Disorders,
  beh2Clusterb, beh2Biopsychosocial, beh2Socialization, beh2Ethics, beh2Moralact,
  beh2Consequences, beh2Duty,
  // Virology (second semester, course hb3paravir).
  pvIntro, pvTests, pvHerpes, pvCmvebv, pvAdenohpv,
  pvHepae, pvHepbcd, pvPicorna, pvInfluenza, pvMeasles,
  pvHiv, pvArbo, pvFilopox, pvPrions, pvVaccines,
  // Parasitology (second semester, course hb3paravir).
  pzIntro, pzGut, pzFlagellates, pzKinetoplast, pzMalaria,
  pzRoundworms, pzHookworm, pzFilaria, pzOncho, pzFlukes,
  pzTapeworms,
  // Microbiology (first semester).
  mbTypes, mbGrowth, mbControl, mbAntibiotics, mbGenetics,
  mbPathogenicity, mbStaph, mbStrep, mbNeisseria, mbRods,
  mbTetanus, mbGangrene, mbEnterobact, mbSalmonella, mbVibrio,
  mbCampylo, mbPseudomonas, mbHaemophilus, mbZoonoses, mbTb, mbTbCare,
  mbLeprosy, mbSyphilis, mbLepto, mbChlamydia, mbVaginosis,
  mbMycology, mbMycoses, mbOpportunistic, mbAntifungals,
];
