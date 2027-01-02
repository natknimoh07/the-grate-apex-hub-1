// The recalled second semester community health mid-semester paper. It was printed as True/False
// statements under shared headings: each heading is one question with its statements as the
// options, and a statement printed on its own stays True or False. Statements recalled twice
// are asked once, and items too broken to be asked are left out. The recalls' marks were not
// trusted: a doubtful or wrong one says so.
import { note } from './pharm-kit.mjs';

/** A heading and its statements; `right` lists the true ones by position. */
const group = (stem, options, right, why, tp) =>
  right.length === 1 ? [stem, options, right[0], why, tp] : [stem, options, right[0], why, tp, right.map((i) => options[i])];
const tf = (statement, truth, why, tp) => [statement, ['True', 'False'], truth ? 0 : 1, why, tp];

export const COMM2_MIDSEM = {
  course: 'hb3comm2',
  label: 'Second semester mid-semester',
  source: "SAGESSE'S COMM HEALTH midsem responses.docx",
  questions: [
    ['A man gets a good salary and lives in a well protected community. Which of the determinants is portraying here.', ['Physical', 'Social', 'Behavioural', 'Innate', 'Policy'], 1, 'Income and living conditions are social determinants.', 'determinants'],
    group('Attributes of good surveillance systems', ['Flexibility', 'Data Quality', 'Acceptability', 'Punctuality', 'Stability'], [0, 1, 2, 4], 'The listed attribute is timeliness rather than "punctuality".', 'surveillance'),
    ['Side walks on KNUST campus that facilitate physical activity constitute which of these determinants of health.', ['Behavioural', 'Biological', 'Physical', 'Policy', 'Social'], 2, 'A side walk is part of the built, physical environment.', 'determinants'],
    group('Which of the following are behavioral health determinants', ['eating vegetables and fruits each meal of the day', 'genetic predisposition to parkinson’s disease', 'living in a well spaced residential area', 'owing insurance coverage', 'walking 2 miles each day of the week'], [0, 3, 4], 'Behaviour is what a person does. Genes are innate and housing is the environment. The recall counts taking out insurance as a behaviour.', 'determinants'),
    group('Non communicable disease (which of these are examples?)', ['Infectious diseases', 'Chronic diseases', 'Digestive diseases', 'Cancer', 'Respiratory infections'], [1, 2, 3], note('the recall does not keep the exact question. Infectious diseases and respiratory infections are communicable.'), 'ncd'),
    ['Active surveillance:', ['Data is generated without solicitation', 'An example is disease notification', 'Guided by law and health policy', 'None of the above'], 3, note('the three statements describe passive surveillance, so "None of the above" was added.'), 'surveillance'],
    group('The epidemiological triad in disease causation', ['It cannot be applied to non-communicable diseases', 'The host, agent, and the environment are interconnected.'], [1], note('one recall marks the first statement true. The triad fits infections best but is also applied to non-communicable diseases.'), 'determinants'),
    group('The WHO definition of health (“a state of complete physical, mental, and social well-being, and not merely the absence of disease or infirmity”):', ['was founded in 1979', 'is known as the Alma-Ata definition'], [1], note('the definition comes from the WHO constitution (1946); the Alma-Ata declaration of 1978 repeated it.'), 'determinants'),
    group('Circle I: A,B,C,D,E. Circle II: A,B,F,G,H. Circle III: A,C,F,I,J. Answer the following based on the illustration above:', ['Each circle (i.e. I, II, III) is a Sufficient cause', 'Each piece of each circle (i.e. A-P) is a Sufficient cause', 'A piece that is part of every circle (i.e. A) is normally called a Necessary cause', 'A component cause that is part of two but not all circles (i.e. F) is normally called an Important cause', 'This is an illustration of causal pizzas'], [0, 2], 'These are causal pies: each whole pie is a sufficient cause, each slice a component cause, and a slice in every pie is necessary.', 'determinants'),
    group('Fundamental cause theory:', ['The cause affects disease outcome through multiple risk factors', 'The theory was established in 1985'], [0], 'Link and Phelan put it forward in 1995.', 'determinants'),
    tf('According to causation and association the Bradford Hill criteria is required for indisputable evidence for or against the cause and effect hypothesis', false, 'Hill said none of his points gives indisputable evidence for or against cause and effect.', 'determinants'),
    tf('Regarding association or causation experimental studies is inherently superior to observational studies in generating causal hypothesis', false, 'Experiments are better for testing a hypothesis; observation is where most hypotheses come from.', 'determinants'),
    tf('The social and physical environment can both be modified (with the wheel theory of causation)', true, 'In the wheel model the environments around the host can be changed.', 'determinants'),
  ],
};
