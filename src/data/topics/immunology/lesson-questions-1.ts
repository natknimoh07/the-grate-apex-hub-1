// Biochemistry → Immunology: more practice questions for lesson 1 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/immunology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions1: Q[] = [
  // ─── S1 Immunity ───────────────────────────────────────────────────
  mcq('lq1-1-1', 'immunity-definition', 'What does “immunis” mean in Latin?', 'Exempt', ['Strong', 'Infected', 'Healthy'], { explanation: 'Exempt from disease.' }),
  mcq('lq1-1-2', 'immunity-definition', 'Who recorded that plague survivors could nurse the sick safely?', 'Thucydides', ['Hippocrates', 'Galen', 'Jenner'], { explanation: 'Athens, 430 BC.' }),
  mcq('lq1-1-3', 'immunity-definition', 'What is the immune system?', 'Molecules, cells, tissues and organs protecting against microbes, toxins and tumour cells', ['Only white blood cells under normal conditions as part of the pathway during the first step', 'Only antibodies', 'Only the thymus'], { explanation: 'IN slide 4.' }),
  mcq('lq1-1-4', 'immunity-definition', 'Which is a harmful immune response?', 'Rejection of a transplanted organ', ['Killing a bacterium', 'Neutralising a toxin in the fed state', 'Making memory cells'], { explanation: 'Also allergies and autoimmunity.' }),
  mcq('lq1-1-5', 'immunity-definition', 'What are autoimmune diseases?', 'The body attacks itself', ['The body ignores microbes', 'The body fights only viruses', 'The body fails to make cells'], { explanation: 'Immune system gone wrong.' }),
  tf({ id: 'lq1-1-6', conceptId: 'immunity-definition', statement: 'Some immune protection is general and some is specific.', answer: true, explanation: 'Non-specific and specific.' }),
  // ─── S2 The first vaccines ─────────────────────────────────────────
  mcq('lq1-2-1', 'vaccination-history', 'What was variolation?', 'Introducing smallpox material to give mild protective infection', ['Using cowpox to vaccinate in the liver in most tissues in the cell', 'Using a killed virus', 'Using antibodies'], { explanation: 'Lady Mary Wortley Montagu.' }),
  mcq('lq1-2-2', 'vaccination-history', 'Where did Lady Mary Wortley Montagu observe it?', 'Constantinople', ['London as part of the pathway', 'Paris', 'Athens'], { explanation: '1718.' }),
  mcq('lq1-2-3', 'vaccination-history', 'Who performed the first vaccination in 1798?', 'Edward Jenner', ['Louis Pasteur', 'Robert Koch', 'Paul Ehrlich'], { explanation: 'Using cowpox.' }),
  mcq('lq1-2-4', 'vaccination-history', 'What did Jenner notice?', 'Milkmaids who had cowpox did not catch smallpox', ['Cows were immune to smallpox at the same time in healthy people', 'Smallpox caused cowpox', 'Boys never catch smallpox'], { explanation: 'IN slide 8.' }),
  mcq('lq1-2-5', 'vaccination-history', 'Why was Jenner’s method safer than variolation?', 'Cowpox is a mild disease', ['It used dead smallpox in most tissues', 'It used antibodies', 'It used heat'], { explanation: 'Less risk.' }),
  mcq('lq1-2-6', 'vaccination-history', 'What disease did Jenner’s work help eradicate?', 'Smallpox', ['Polio', 'Measles', 'Rabies'], { explanation: 'Worldwide.' }),
  mcq('lq1-2-7', 'vaccination-history', 'What did Pasteur discover from the chicken cholera culture?', 'Ageing weakened the bacteria and protected the chickens', ['Heat killed the bacteria', 'Chickens were naturally immune during the first step in most cells', 'The bacteria became stronger'], { explanation: 'Attenuation.' }),
  mcq('lq1-2-8', 'vaccination-history', 'Where does the word vaccine come from?', 'Vacca, Latin for cow', ['Vacuum', 'Vaccus, Greek for germ', 'Vaso, for vessel'], { explanation: 'In honour of Jenner.' }),
  mcq('lq1-2-9', 'vaccination-history', 'What happened at Pouilly-le-Fort in 1881?', 'Vaccinated sheep survived anthrax while unvaccinated died', ['Pasteur discovered rabies in healthy people under normal conditions', 'Jenner vaccinated a boy', 'Koch found tuberculosis'], { explanation: 'Heat-attenuated anthrax.' }),
  mcq('lq1-2-10', 'vaccination-history', 'Who was Joseph Meister?', 'The boy who received Pasteur’s rabies vaccine and survived', ['The boy Jenner vaccinated in the cell in the fed state at the same time', 'A sheep farmer', 'An assistant of Pasteur'], { explanation: '1885.' }),
  tf({ id: 'lq1-2-11', conceptId: 'vaccination-history', statement: 'Jenner is often called the father of immunology.', answer: true, explanation: 'IN slide 21.' }),
  // ─── S3 Cells or serum? ────────────────────────────────────────────
  mcq('lq1-3-1', 'cellular-humoral-debate', 'Who discovered phagocytes?', 'Elie Metchnikoff', ['Emil von Behring', 'Paul Ehrlich', 'Jules Bordet'], { explanation: '1883.' }),
  mcq('lq1-3-2', 'cellular-humoral-debate', 'What did Metchnikoff propose?', 'Cells were the main defenders', ['Serum was the main defender', 'The thymus was the main defender', 'Antitoxin was the main defender'], { explanation: 'Cell-mediated immunity.' }),
  mcq('lq1-3-3', 'cellular-humoral-debate', 'What did von Behring and Kitasato show?', 'Serum from immunised animals protects others', ['Cells transfer immunity', 'Phagocytes eat bacteria', 'T cells mature in the thymus in most cells in the liver'], { explanation: 'Diphtheria antitoxin.' }),
  mcq('lq1-3-4', 'cellular-humoral-debate', 'What is antitoxin?', 'A serum substance that neutralises toxin', ['A cell that kills toxins under normal conditions', 'A drug', 'A vaccine'], { explanation: '1890.' }),
  mcq('lq1-3-5', 'cellular-humoral-debate', 'Who won the 1901 Nobel prize for serum therapy?', 'Emil von Behring', ['Metchnikoff in the fed state', 'Pasteur', 'Jenner'], { explanation: 'IN slide 14.' }),
  mcq('lq1-3-6', 'cellular-humoral-debate', 'What fraction of serum was identified as antibodies in the 1930s?', 'The gamma-globulin fraction', ['The albumin fraction in the liver', 'The alpha fraction', 'The lipid fraction'], { explanation: 'Elvin Kabat.' }),
  mcq('lq1-3-7', 'cellular-humoral-debate', 'Why is it called humoral immunity?', 'It is carried in body fluids (humors)', ['It relies on humans as part of the pathway', 'It uses humus', 'It needs humidity'], { explanation: 'Slide text.' }),
  mcq('lq1-3-8', 'cellular-humoral-debate', 'What did Merrill Chase show?', 'Tuberculosis immunity was transferable by white cells, not serum', ['Serum transfers TB immunity at the same time in healthy people under normal conditions', 'TB is a toxin', 'T cells make antibody'], { explanation: '1940s.' }),
  mcq('lq1-3-9', 'cellular-humoral-debate', 'Which cell underlies both cellular and humoral immunity?', 'The lymphocyte', ['The neutrophil', 'The macrophage', 'The platelet'], { explanation: '1950s.' }),
  mcq('lq1-3-10', 'cellular-humoral-debate', 'Which lymphocytes mature in the thymus?', 'T lymphocytes', ['B lymphocytes', 'NK cells only', 'Plasma cells'], { explanation: 'Cellular immunity.' }),
  mcq('lq1-3-11', 'cellular-humoral-debate', 'Which lymphocytes make antibodies?', 'B lymphocytes', ['T lymphocytes', 'Neutrophils', 'Mast cells'], { explanation: 'Bruce Glick’s chickens.' }),
  mcq('lq1-3-12', 'cellular-humoral-debate', 'Who showed that dendritic cells activate T cells?', 'Steinman', ['Miller', 'Cooper', 'Chase'], { explanation: 'IN slide 22.' }),
  tf({ id: 'lq1-3-13', conceptId: 'cellular-humoral-debate', statement: 'Both the cellular and the humoral view turned out to be right.', answer: true, explanation: 'Slide text.' }),
  // ─── S4 How specificity arises ─────────────────────────────────────
  mcq('lq1-4-1', 'clonal-selection', 'Which theory did Paul Ehrlich propose?', 'A selective theory with fixed side-chain receptors', ['An instructional template theory in most tissues in the cell', 'A random theory', 'A serum theory'], { explanation: 'Lock and key.' }),
  mcq('lq1-4-2', 'clonal-selection', 'What did instructional theories propose?', 'Antigen acts as a template for antibody folding', ['Antigen selects fixed receptors during the first step', 'Antibodies are inherited', 'Cells eat antigen'], { explanation: 'Pauling.' }),
  mcq('lq1-4-3', 'clonal-selection', 'Why were instructional theories disproved?', 'Antibodies have fixed gene-determined sequences', ['Antigens vary too much', 'Antibodies are not proteins in healthy people under normal conditions', 'Templates are impossible'], { explanation: 'IN slide 18.' }),
  mcq('lq1-4-4', 'clonal-selection', 'What does clonal selection say?', 'Each lymphocyte carries receptors for one antigen, fixed before exposure', ['Antigen shapes the antibody', 'All lymphocytes recognise all antigens in the cell in the fed state at the same time', 'Receptors are made after exposure'], { explanation: 'Accepted theory.' }),
  mcq('lq1-4-5', 'clonal-selection', 'What does antigen do in clonal selection?', 'Selects the matching lymphocytes, which multiply into a clone', ['Creates new receptors', 'Kills all lymphocytes', 'Changes the antibody gene in most cells in the liver in most tissues'], { explanation: 'Slide text.' }),
  tf({ id: 'lq1-4-6', conceptId: 'clonal-selection', statement: 'The body contains millions of lymphocytes with different receptors.', answer: true, explanation: 'Slide text.' }),
];
