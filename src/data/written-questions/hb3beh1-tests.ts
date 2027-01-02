import type { WrittenPaper, WrittenQuestion } from './types';

// Behavioural Science I class tests (stress, schizophrenia, depression), with model answers written
// from the psychopathology lectures and, where they are silent, standard textbook knowledge.

const BEYOND = 'The 2024 psychopathology slides do not cover this. The answer is from standard textbook knowledge, so check it with your lecturer.';
const MIXED = 'Only part of this is in the 2024 psychopathology slides; the rest is standard textbook knowledge.';
const READING = 'The paper asks about a set reading that is not in the slides. This answer is from standard textbook knowledge, so check it with your lecturer.';
const UNSURE = 'This comes from a set reading we do not have, so we cannot confirm the wording it wants. Treat this as a guide and check with your lecturer.';

const ABNORMAL = 'hb3beh1-abnormal';
const PSYCHOTIC = 'hb3beh1-schizophrenia';
const MOOD = 'hb3beh1-mood';
const TREATMENT = 'hb3beh1-treatment';

const maker = (prefix: string) => (n: string, q: string, marks: number | undefined, answer: string[], lesson?: string, note?: string): WrittenQuestion => ({ id: `${prefix}-${n}`, q, marks, answer, lesson, note });

const s = maker('beh1-stress');
const z = maker('beh1-schiz');
const d = maker('beh1-dep');

export const BEH1_TESTS: WrittenPaper[] = [
  {
    id: 'beh1-test-stress',
    course: 'hb3beh1',
    label: 'Class test: stress and psychopathology',
    questions: [
      s('1', 'In not more than 3 sentences, comment on the statement ‘stress is an individual experience’.', undefined, [
        'The same event can stress one person badly and hardly affect another',
        'What matters is how the person sees the event and whether they feel able to cope with it',
        'Personality, past experience, support and health all change the response',
      ], undefined, MIXED),
      s('2', 'Differentiate between a stressor and what is stress.', undefined, [
        'A stressor is the event or demand that puts pressure on a person',
        'Stress is the body’s and mind’s response to it',
      ], undefined, BEYOND),
      s('3', 'What is the key to managing stress?', undefined, [
        'Changing how you see the stressor and how you respond to it',
        'The 4 A’s: avoid unnecessary stress, alter the situation, adapt yourself, accept what you cannot change',
      ], 'hb3beh1-anxiety', MIXED),
      s('4', 'What is psychoneuroimmunology (PNI)? What is its relation to stress and illness?', undefined, [
        'The study of how the mind, the nervous system, hormones and the immune system affect one another',
        'Long-lasting stress raises stress hormones such as cortisol, which weaken immune defences',
        'This makes infections, slow healing and other illness more likely',
      ], undefined, BEYOND),
      s('5', 'Motivation for positive change includes (name three).', undefined, [
        'A wish for better health',
        'Family and relationships that matter to the person',
        'Personal goals and values',
        'Discomfort with the present situation, with belief that change is possible',
      ], undefined, UNSURE),
      s('6', 'According to your reading on stress, give 3 examples of ill health conditions that can set in because of stress.', undefined, [
        'High blood pressure and heart disease', 'Peptic ulcer and irritable bowel', 'Tension headache', 'Depression and anxiety', 'Frequent infections', 'Sleep problems',
      ], undefined, `${READING} Any three.`),
      s('7', 'List and explain 3 examples of things (of our attitudes, beliefs, environment) that can make us stress resilient (able to withstand stress).', undefined, [
        'A positive but realistic way of seeing problems: they are challenges that can be handled',
        'A sense of control and good problem-solving',
        'Supportive family and friends',
        'Faith, meaning and clear goals',
        'Healthy habits: sleep, exercise and rest',
      ], undefined, `${BEYOND} Any three, each explained.`),
      s('8', 'Name 3 components of psychopathology.', undefined, [
        'Impairment', 'Deviance', 'Distress',
      ], ABNORMAL, 'The slides say psychopathology involves impairments, deviance and distress. “Signs, symptoms and issues” is asked in question 9.'),
      s('9', 'Define and differentiate between symptoms, signs and issues within pathology.', undefined, [
        'Symptoms are experienced by the person and reported by them, for example low mood or palpitations',
        'Signs can be observed and recorded objectively, for example crying',
        'Issues are problems in living, for example losing a job, and are the ideas and concerns behind the symptoms',
      ], ABNORMAL),
      s('10', 'Briefly explain the behavioural theory of psychopathology.', undefined, [
        'Behaviour is shaped largely by experience and the environment',
        'Abnormal behaviour results from inappropriate learning and observation, where maladaptive behaviour is rewarded',
        'It works through classical conditioning (associations) and operant conditioning (rewards and punishments)',
      ], ABNORMAL),
    ],
  },
  {
    id: 'beh1-test-schizophrenia',
    course: 'hb3beh1',
    label: 'Class test: schizophrenia',
    about: 'Total 50 marks on the paper.',
    questions: [
      z('1', 'Three phases of Schizophrenia are:', 3, ['Prodromal', 'Active (acute)', 'Residual'], PSYCHOTIC, MIXED),
      z('2', 'Name two characteristics of the first phase of Schizophrenia.', 2, [
        'Social withdrawal', 'Falling performance at school or work', 'Less care for hygiene and appearance', 'Odd ideas, poor sleep and poor concentration',
      ], PSYCHOTIC, `${BEYOND} Any two.`),
      z('3', 'A person in the second phase of schizophrenia may experience:', 1, ['Delusions, hallucinations and disorganised speech or behaviour'], PSYCHOTIC, MIXED),
      z('4', 'Give 3 positive symptoms of schizophrenia.', 3, ['Delusions', 'Hallucinations', 'Disorganised or pressured speech', 'Racing thoughts', 'Hyperactivity'], PSYCHOTIC, 'Any three.'),
      z('5', 'Give 3 negative symptoms of schizophrenia.', 3, ['Lack of motivation (avolition)', 'Inability to feel pleasure (anhedonia)', 'Social withdrawal', 'Flat affect', 'Not talking much'], PSYCHOTIC, 'Any three.'),
      z('6', 'The main class of drugs used to treat schizophrenia are called:', 1, ['Antipsychotics'], PSYCHOTIC),
      z('7', 'List some (3) ways by which people with schizophrenia and their families can keep symptoms under control and stay well.', 3, [
        'Keep taking the medication and attend follow-up', 'Learn the early warning signs of relapse', 'Keep the home calm, with little criticism', 'Avoid alcohol and street drugs', 'Use therapy, skills training, stress management and support groups',
      ], PSYCHOTIC, `${MIXED} Any three.`),
      z('8', 'What is the best way to support someone in the active phase of schizophrenia? And why?', 2, [
        'Get professional care quickly, because active symptoms need medication and the person may be at risk',
        'Stay calm, keep them safe and do not argue about delusions, because confrontation increases distress',
      ], PSYCHOTIC, READING),
      z('9', 'What kind of home environment is best for people with schizophrenia?', 3, [
        'Calm and supportive', 'Low expressed emotion: little criticism, hostility or over-involvement', 'A predictable routine and enough care',
      ], PSYCHOTIC, MIXED),
      z('10', 'What is your understanding of the Vulnerability Stress Model as an interactive and transactional model?', 5, [
        'A person carries a vulnerability (genetic or brain-based) that alone may not cause illness',
        'Stress from life or the family can push a vulnerable person past their threshold into an episode',
        'Protective factors (medication, coping skills, supportive family) lower the risk',
        'Interactive: vulnerability, stress and protection act on one another, not separately',
        'Transactional: influence runs both ways over time, for example the illness raises family strain, which then raises the risk of relapse',
      ], PSYCHOTIC, MIXED),
      z('11', 'Name 2 protective factors and 2 risk factors in the Vulnerability Stress Model.', 4, [
        'Protective: supportive family, medication, good coping and social skills',
        'Risk: genetic vulnerability, stressful life events, a critical family, drug use',
      ], PSYCHOTIC, `${MIXED} Two of each.`),
      z('12', 'Psychological attributes of individuals or their social environment that play a contributing role to the onset, course, or treatment of a schizophrenic disorder is referred to as:', 1, ['Psychosocial factors'], PSYCHOTIC, UNSURE),
      z('13', 'Most of the evidence regarding early behavioral signs of a vulnerability to schizophrenia have come from what have been termed as ______ studies.', 1, ['High-risk studies (following children of parents with schizophrenia)'], PSYCHOTIC, READING),
      z('14', 'These studies are designed to answer ______ important questions.', 1, [
        'High-risk studies ask who among those at risk will develop the disorder, which early signs predict it and what protects the others',
      ], PSYCHOTIC, 'The blank wants a number from the set reading, which we do not have. Check it with your lecturer.'),
      z('15', 'Potential vulnerability markers fall into three broad categories, namely:', 3, [
        'Stable vulnerability indicators: present before, during and after episodes',
        'Mediating vulnerability indicators: present throughout but worse during episodes',
        'Episode indicators: present only during an episode',
      ], PSYCHOTIC, UNSURE),
      z('16', 'In not more than three sentences, give your understanding of High Expressed Emotions (HEE) in families and its effects on the course of schizophrenia.', 3, [
        'HEE is much criticism, hostility or emotional over-involvement towards the person',
        'It is a steady source of stress',
        'It raises the risk of relapse',
      ], PSYCHOTIC, MIXED),
      z('17', 'Name 2 premorbid predictors in schizophrenia.', 2, [
        'Poor social adjustment in childhood and adolescence', 'Attention, memory and learning difficulties', 'Withdrawn or odd (schizoid or schizotypal) personality', 'Family history',
      ], PSYCHOTIC, `${BEYOND} Any two.`),
      z('18', 'Name 1 cause of schizophrenia according to the psychodynamic theory.', 1, ['A fragile ego that cannot withstand the stresses of life', 'Emotional conflict between psychological needs and what society expects', 'Insecure or ambivalent attachment to the mother'], PSYCHOTIC, 'Any one.'),
      z('19', 'Name 1 cause of schizophrenia according to the developmental theory.', 1, ['Impaired relationship between caregiver and child', 'Trauma', 'Anxious over-involvement or inconsistent parenting', 'A family with much negativity and confusing relationships'], PSYCHOTIC, 'Any one.'),
      z('20', 'List 3 types of schizophrenia.', 3, ['Disorganised', 'Paranoid', 'Catatonic', 'Undifferentiated', 'Residual'], PSYCHOTIC, 'Any three. DSM-5 no longer uses these types, but the course teaches them.'),
      z('21', 'Name and explain 2 types of delusion.', 4, [
        'Erotomanic: a false belief that someone is in love with you', 'Nihilistic: a conviction that a catastrophe will happen', 'Somatic: preoccupation with health and the organs', 'Persecutory: others are plotting to harm you', 'Referential: happenings are directed at you', 'Grandeur: you are famous or powerful',
      ], PSYCHOTIC, 'Any two, each explained.'),
    ],
  },
  {
    id: 'beh1-test-depression',
    course: 'hb3beh1',
    label: 'Class test: depression',
    questions: [
      d('1', 'Give 3 of the questions a doctor may ask to help him/her diagnose depression.', 3, [
        'Have you felt sad, empty or hopeless most days in the last two weeks?', 'Have you lost interest or pleasure in things you used to enjoy?', 'Have your sleep, appetite or energy changed?', 'Do you feel worthless or guilty, or find it hard to concentrate?', 'Have you had thoughts that life is not worth living, or of harming yourself?',
      ], MOOD, `${MIXED} Any three.`),
      d('2', 'What is Seasonal Affective Disorder (SAD)?', 2, ['Depression that returns at a particular season, usually winter', 'It lifts when the season changes'], MOOD, BEYOND),
      d('3', 'What specific event characterizes Post-Partum Depression?', 1, ['Childbirth'], MOOD),
      d('4', 'Depression with Psychosis is characterized by a) ______ or b) ______.', 2, ['Hallucinations', 'Delusions'], MOOD, BEYOND),
      d('5', 'How is major depression different from Dysthymia?', 2, ['Severity: major depression is more severe', 'Duration: dysthymia is milder but chronic'], MOOD),
      d('6', 'Name and explain 2 risk factors in depression according to the Stress-Vulnerability Model in your reading.', 4, [
        'Biological vulnerability: family history and changes in brain neurotransmitters', 'Stressful events, especially loss or disruption of important relationships', 'Negative ways of thinking about the self, world and future', 'Alcohol or drug use',
      ], MOOD, `${READING} Any two.`),
      d('7', 'Can depression occur secondary to a physical illness?', 2, ['Yes', 'For example hypothyroidism, anaemia, diabetes, malnutrition, chronic pain or infectious hepatitis; some medicines can also cause it'], MOOD),
      d('8', 'Is depression treated differently in the elderly? Why?', 2, ['Yes', 'They are more sensitive to side effects, often have other illnesses, and their medicines can interact'], TREATMENT, READING),
      d('9', 'According to your reading, name and explain 3 strategies for effective relapse prevention in depression.', 3, [
        'Continue medication for as long as advised, because stopping early invites relapse', 'Continue psychotherapy and follow-up', 'Know the warning signs and plan what to do', 'Keep regular sleep, activity and social support',
      ], TREATMENT, `${READING} Any three.`),
      d('10', 'Mention 3 tips for communication with depressed persons.', 3, [
        'Listen without judging', 'Be calm and patient', 'Speak simply, one thing at a time', 'Do not tell them to “snap out of it”', 'Take talk of suicide seriously and get help',
      ], TREATMENT, `${READING} Any three.`),
      d('bonus-1', 'List the structures of the Limbic System.', 5, [
        'Hippocampus', 'Amygdala', 'Cingulate gyrus', 'Parahippocampal gyrus', 'Hypothalamus and mammillary bodies', 'Fornix', 'Anterior nuclei of the thalamus',
      ], undefined, BEYOND),
      d('bonus-2', 'How is Psychosis different from Neurosis?', 1, ['In psychosis contact with reality is lost', 'In neurosis the person is distressed but stays in touch with reality'], PSYCHOTIC, MIXED),
    ],
  },
];
