import type { WrittenPaper, WrittenQuestion } from './types';

// Behavioural Science I written papers: mid-semester 2025 (section B) and February 2024.
// Model answers are written from the psychopathology lectures; where the slides do not cover a
// question, the note says so.

const BEYOND = 'The 2024 psychopathology slides do not cover this. The answer is from standard textbook knowledge, so check it with your lecturer.';
const MIXED = 'Only part of this is in the 2024 psychopathology slides; the rest is standard textbook knowledge.';

const ABNORMAL = 'hb3beh1-abnormal';
const PSYCHOTIC = 'hb3beh1-schizophrenia';
const MOOD = 'hb3beh1-mood';
const ANXIETY = 'hb3beh1-anxiety';
const TREATMENT = 'hb3beh1-treatment';

const w = (n: string, q: string, marks: number, answer: string[], lesson?: string, note?: string): WrittenQuestion => ({ id: `beh1-m25-${n}`, q, marks, answer, lesson, note });

const READING = 'The paper asks about a set reading that is not in the slides. This answer is from standard textbook knowledge, so check it with your lecturer.';

const f = (n: string, q: string, marks: number, answer: string[], lesson?: string, note?: string): WrittenQuestion => ({ id: `beh1-m24-${n}`, q, marks, answer, lesson, note });

const MIDSEM_2024: WrittenPaper = {
  id: 'beh1-midsem-2024',
  course: 'hb3beh1',
  label: 'Mid-semester, February 2024',
  about: 'Psychopathology, schizophrenia, depression and anxiety.',
  questions: [
    f('1', 'Name and explain two types of delusions.', 4, [
      'Erotomanic: a false belief that another person is in love with you',
      'Nihilistic: a conviction that a major catastrophe will happen',
      'Somatic: preoccupation with health and the working of the organs',
      'Persecutory: a belief that others are plotting against, tormenting or trying to kill you',
      'Referential: a belief that happenings around you are directed at you',
      'Grandeur: a belief that you are famous or powerful',
    ], PSYCHOTIC, 'Any two, each named and explained.'),
    f('2', 'Three phases of Schizophrenia are:', 3, [
      'Prodromal: gradual early changes such as withdrawal and falling functioning',
      'Active (acute): delusions, hallucinations and disorganised behaviour',
      'Residual: the main symptoms settle, while withdrawal and blunted emotion may remain',
    ], PSYCHOTIC, MIXED),
    f('3', 'Name two principles of the cognitive treatment approach.', 2, [
      'Thoughts and feelings are connected with behaviour',
      'Maladaptive responses come from cognitive distortions (faulty thinking patterns)',
      'The individual is the decision maker and can choose how to behave',
    ], TREATMENT, 'Any two.'),
    f('4', 'What is meant by High Expressed Emotions (HEE) in families and its effect on schizophrenia?', 2, [
      'Much criticism, hostility or emotional over-involvement towards the person',
      'It raises the risk of relapse',
    ], PSYCHOTIC, MIXED),
    f('5', 'Name three areas of assessment when working with persons with schizophrenia:', 3, [
      'Associative looseness, ambivalence and cognitive or language changes',
      'Social and behavioural manifestations',
      'Risk to self or others',
      'Environmental safety',
      'Coping, sleep, self-esteem, grooming and hygiene, social isolation, communication and family interaction',
    ], PSYCHOTIC, 'Any three.'),
    f('6', 'Give three diagnostic criteria for abnormality:', 3, ['Impairment', 'Deviance', 'Distress'], ABNORMAL),
    f('7', 'Pathology is manifested by:', 3, [
      'Signs: what can be observed and recorded',
      'Symptoms: what the person experiences and reports',
      'Issues: problems in living',
    ], ABNORMAL),
    f('8', 'What is the main assumption of the biological model of psychopathology?', 1, [
      'Psychological illnesses have a physiological or biological cause: abnormal behaviour, thinking and emotion come from biological dysfunction',
    ], ABNORMAL),
    f('9', 'List three ways by which people with schizophrenia and their families can keep symptoms under control and help patients stay well.', 3, [
      'Keep taking the medication and attend follow-up',
      'Learn about the illness and the early warning signs of relapse',
      'Keep the home calm and supportive, with little criticism',
      'Avoid alcohol and street drugs',
      'Use psychosocial help: therapy, social skills training, stress management and support groups',
    ], PSYCHOTIC, `${MIXED} Any three.`),
    f('10', 'Per your reading, what is the best way to support someone in the active phase of schizophrenia? And why?', 2, [
      'Get professional care quickly, because the active symptoms need medication and the person may be at risk',
      'Stay calm, keep the person safe, listen, and do not argue about the delusions, because confrontation increases distress',
    ], PSYCHOTIC, READING),
    f('11', 'What kind of home environment is best for people with schizophrenia?', 2, [
      'A calm, supportive home with low expressed emotion: little criticism, hostility or over-involvement',
      'A predictable routine with enough care and social support',
    ], PSYCHOTIC, MIXED),
    f('12', 'Name two protective factors and two risk factors in the Vulnerability Stress Model.', 4, [
      'Protective: supportive family, keeping to medication, good coping and social skills',
      'Risk: genetic vulnerability, stressful life events, a hostile or critical family, drug use',
    ], PSYCHOTIC, `${MIXED} Two of each.`),
    f('13', 'Name two conditions that can co-morbid (occur with) schizophrenia:', 2, [
      'Depression and suicide',
      'Substance abuse',
      'Obsessive-compulsive symptoms',
      'Anxiety, including panic attacks',
      'Learning disabilities, epilepsy and other medical conditions',
    ], PSYCHOTIC, 'Any two.'),
    f('14', 'What is Seasonal Affective Disorder (SAD)?', 1, [
      'Depression that returns at a particular season of the year, usually winter, and lifts when the season changes',
    ], MOOD, BEYOND),
    f('15', 'Name two medical conditions that can cause depression:', 2, [
      'Hypothyroidism', 'Anaemia', 'Diabetes', 'Malnutrition', 'Hormone changes after childbirth', 'Premenstrual syndrome', 'Chronic pain', 'Infectious hepatitis',
    ], MOOD, 'Any two.'),
    f('16', 'Name and explain three defense mechanisms.', 3, [
      'Repression: pushing painful thoughts or memories into the unconscious',
      'Denial: refusing to accept a painful reality',
      'Projection: seeing your own unacceptable feelings in someone else',
      'Displacement: moving a feeling from its real target to a safer one, for example anger at a boss taken out at home',
      'Rationalisation: giving an acceptable but untrue reason for your behaviour',
      'Reaction formation: behaving in the opposite way to what you really feel',
    ], ABNORMAL, 'Any three, each explained. Do not mix up projection and displacement.'),
    f('17', 'According to your readings, give one of the reasons given for treating depression differently in the elderly.', 1, [
      'Older people are more sensitive to side effects',
      'They often have other illnesses and take several medicines, which can interact',
      'Depression may look like dementia or physical illness',
    ], TREATMENT, READING),
    f('18', 'According to your readings on depression, name and explain two effective relapse prevention strategies for a depressed person.', 4, [
      'Continue medication for as long as the doctor advises, even after feeling better, because stopping early invites relapse',
      'Attend follow-up and psychotherapy, which builds skills for handling negative thinking',
      'Know your warning signs and stressors and plan what to do about them',
      'Keep regular sleep, activity and social support',
    ], TREATMENT, `${READING} Any two.`),
    f('19', 'Name one criterion that distinguishes ‘normal’ depression from clinical depression.', 1, [
      'Increasing impairment of normal functioning (work, school, relationships)',
      'Continuous, pervasive low mood',
      'Irrational or exaggerated loss of self-esteem',
      'Marked change in sleep, appetite or sex drive',
    ], MOOD, 'Any one.'),
    f('20', 'List three symptoms of mania.', 3, [
      'Inflated self-esteem or grandiosity', 'Decreased need for sleep', 'Flight of ideas', 'Pressured, rapid speech', 'Distractibility', 'Increased activity or agitation', 'Risky behaviour such as buying sprees',
    ], MOOD, 'Any three.'),
    f('21', 'List three dangerous (lethal) indicators in suicide ideation.', 3, [
      'A suicide plan', 'Previous suicidal behaviour', 'Severe symptoms such as hopelessness and poor sleep', 'Poor social support or broken communication', 'A debilitating medical illness', 'Age and sex', 'Acute or chronic stress',
    ], MOOD, 'Any three.'),
    f('22', 'Bipolar I and Bipolar II are distinguished by the experience of mania. Which one of these two has manic episodes?', 1, ['Bipolar I. Bipolar II has hypomanic episodes, not manic ones.'], MOOD),
    f('23', 'In your readings on depression, there are some tips for how to relate and communicate with a depressed person. Name and explain two of these.', 4, [
      'Listen without judging, so the person feels heard',
      'Be calm and patient: recovery takes time',
      'Speak simply, about one thing at a time, because concentration is poor',
      'Do not tell them to “snap out of it”; depression is not a choice',
      'Take any talk of suicide seriously and get help',
      'Encourage them to seek and continue treatment',
    ], TREATMENT, `${READING} Any two.`),
    f('24', 'Dysthymia and major depression are distinguished by:', 1, [
      'Time: dysthymia is chronic, lasting longer',
      'Severity: major depression is more severe',
    ], MOOD),
    f('25', 'Name three symptoms of anxiety.', 3, [
      'Restlessness or tension', 'Muscle tension', 'Sweating and cold hands and feet', 'Diarrhoea or frequent urination', 'Difficulty falling asleep', 'Dizziness', 'Rapid heartbeat', 'Tingling of the skin', 'Poor attention and concentration',
    ], ANXIETY, 'Any three.'),
    f('26', 'Name and explain any two types of anxiety.', 4, [
      'Generalised anxiety disorder: long-term, low-level, fairly continuous worry',
      'Panic disorder: repeated unexpected panic attacks and worry about the next one',
      'Social phobia: anxiety in social or performance situations, from fear of embarrassment',
      'Obsessive-compulsive disorder: intrusive thoughts and the acts done to reduce the anxiety',
      'Post-traumatic stress disorder: re-experiencing a traumatic event, with avoidance and arousal',
      'Stress-related anxiety: symptoms tied to a major life stressor',
    ], ANXIETY, 'Any two, each explained.'),
    f('27', 'What distinguishes everyday ‘normal’ type of anxiety from pathological anxiety?', 3, [
      'Pathological anxiety is irrational (it does not make sense)',
      'It is uncontrollable (the person cannot stop it at will)',
      'It is disruptive (it prevents normal functioning)',
    ], ANXIETY),
    f('28', 'What are the key characteristics of a panic attack?', 3, [
      'Comes “out of the blue”', 'Very brief', 'Extremely intense surge of anxiety, with symptoms such as chest pain and fear of losing control',
    ], ANXIETY),
    f('29', 'List the key features of post-traumatic stress disorder (PTSD).', 2, [
      'Re-experiencing', 'Avoidance, with emotional numbing', 'Increased arousal',
    ], ANXIETY),
    f('30', 'What are the key diagnostic features of obsessive-compulsive disorder?', 2, [
      'Obsessions: intrusive thoughts that cause marked anxiety or distress',
      'Compulsions: repeated acts whose goal is to reduce that anxiety',
    ], ANXIETY),
  ],
};

export const BEH1_WRITTEN: WrittenPaper[] = [
  {
    id: 'beh1-midsem-2025',
    course: 'hb3beh1',
    label: 'Mid-semester 2025, written section',
    about: 'Short answers, mostly one to four marks.',
    questions: [
      w('1', 'List 3 areas in which physicians may educate patients about their mental health condition.', 3, [
        'The condition itself: what it is, its likely causes and what to expect',
        'Treatment: the options, how to take medicines, side effects and why not to stop early',
        'Warning signs of relapse and what to do when they appear',
        'Coping with stress and healthy daily habits',
        'Clearing up myths, misconceptions and stigma',
      ], TREATMENT, `${MIXED} Any three areas are enough.`),
      w('2', 'Give 2 benefits of involving families in mental health treatment.', 2, [
        'Family members understand the condition better and manage behaviour better at home',
        'Less conflict, criticism and stigma in the home',
        'Better support for the patient and better adherence to treatment',
        'Side effects, relapse and risk of self-harm are noticed and reported early',
      ], PSYCHOTIC, 'Any two.'),
      w('3', 'Give 3 innovative measures that can be used to curb different forms of addiction.', 3, [
        'Anonymous telephone or online helplines',
        'Mobile phone apps and text reminders that track use and support recovery',
        'Online and in-person peer support groups that share recovery stories',
        'School and social media campaigns designed with young people',
        'Rewards for staying abstinent (contingency management)',
      ], undefined, `${BEYOND} The question is open: any realistic, clearly explained measure should count.`),
      w('4', 'Give 3 diagnostic criteria for addiction.', 3, [
        'Loss of control: using more or for longer than intended, or failing to cut down',
        'Craving: a strong urge to use',
        'Harm to work, study or relationships while use continues',
        'Use in risky situations, or despite knowing it causes harm',
        'Tolerance: needing more for the same effect',
        'Withdrawal symptoms when use stops',
      ], undefined, `${BEYOND} These follow DSM-5 substance use disorder. Any three.`),
      w('5a', 'Name 2 of each. Genetic vulnerability in the etiology and prognosis of a mental health condition.', 2, [
        'Having a close biological relative with the disorder',
        'Having an identical twin with the disorder (about 40 to 50% risk in schizophrenia, against about 9 to 10% for a fraternal twin)',
        'Inherited differences in brain chemistry or brain development',
      ], PSYCHOTIC, 'Any two. A parent with the disorder and a sibling with it are both the same point, family history.'),
      w('5b', 'Name 2 of each. Environmental vulnerability in the etiology and prognosis of a mental health condition.', 2, [
        'Stressful life events',
        'A home with much criticism, hostility, over-involvement or confusing relationships',
        'Trauma',
        'Poor relationship between caregiver and child',
        'Poor social support',
        'Substance use',
      ], PSYCHOTIC, 'Any two.'),
      w('6', 'Given a genetic vulnerability for a mental health condition, name 2 personal and environmental buffers that would promote a good prognosis.', 2, [
        'Personal: good coping and stress management, insight and keeping to treatment, healthy self-esteem, avoiding drugs and alcohol',
        'Environmental: supportive family and friends, a calm home with little criticism, access to care, work or school that accommodates the person',
      ], PSYCHOTIC, MIXED),
      w('7', 'Name the 3 aspects of the cognitive triad.', 3, [
        'A negative view of the self',
        'A negative view of the world',
        'A negative view of the future',
      ], MOOD),
      w('8', 'List 2 key diagnostic criteria of psychopathology.', 2, [
        'Clinically significant impairment in personal, social or work life',
        'Distress',
        'Deviance from what is expected',
      ], ABNORMAL, 'Any two. The slides: psychopathology involves impairment, deviance and distress.'),
      w('9', 'In what 2 ways can grief be differentiated from clinical depression?', 2, [
        'In grief there is no significant loss of self-esteem',
        'The sadness of grief is clearly related to the loss',
        'Grief eases with grief work and time',
      ], MOOD, 'Any two. The slides give these three.'),
      w('10', 'Name 3 medical conditions that can induce depressive symptoms.', 3, [
        'Hypothyroidism',
        'Anaemia',
        'Diabetes',
        'Malnutrition',
        'Hormone changes after childbirth',
        'Premenstrual syndrome',
        'Chronic pain',
        'Infectious hepatitis',
      ], MOOD, 'Any three.'),
      w('11', 'Name 2 possible causes of abnormal behaviour according to the psychodynamic perspective.', 2, [
        'Unconscious conflicts that began in childhood',
        'A fragile ego that cannot withstand the stresses of life',
        'Insecure or ambivalent attachment to the mother or caregiver',
        'Anger turned inwards (in depression)',
        'Overuse of defence mechanisms to keep painful feelings unconscious',
      ], ABNORMAL, 'Any two.'),
      w('12', 'Name 3 practical ways of self-care and responsibility in relating to others from a humanistic perspective.', 3, [
        'Develop good boundaries: do not depend on others’ approval to feel worthy, and take criticism constructively',
        'Develop realistic expectations and limitations: your worth is not only what you achieve',
        'Accept that not everything can be neat and predictable, and learn patience',
      ], ABNORMAL),
      w('13', 'Name 2 assumptions of Interpersonal Therapy (IPT).', 2, [
        'Improving how a person functions with other people relieves symptoms',
        'Treatment works on current problems and relationships rather than childhood or development',
      ], TREATMENT),
      w('14', 'List 4 of the five key diagnostic features of psychotic disorders.', 4, [
        'Delusions',
        'Hallucinations',
        'Disorganised thinking or speech',
        'Grossly disorganised or abnormal motor behaviour, including catatonia',
        'Negative symptoms',
      ], PSYCHOTIC, 'Any four.'),
      w('15', 'In your assessment of Schizophrenia, name 2 manifestations of associative looseness in a patient.', 2, [
        'Inability to organise thoughts logically',
        'Inability to follow a single idea to a logical conclusion',
        'Unrelated or irrelevant ideas and thoughts',
        'Magical thinking',
      ], PSYCHOTIC, 'Any two.'),
      w('16', 'In your assessment of patients’ environmental safety, name 1 area you would assess.', 1, [
        'Whether the patient is able to cooperate well enough',
        'Whether there is enough social support',
        'The level of care needed',
      ], PSYCHOTIC, 'Any one.'),
      w('17', 'Name 3 indicators of serious suicidal ideation.', 3, [
        'A past suicide attempt that needed help from others',
        'Repeated thoughts of suicide, with or without a plan',
        'Repeated thoughts about death',
        'A bleak, hopeless view of life, with recent events that support it',
        'Family history of depression, or of preoccupation with suicide',
        'Withdrawal, apathy and talk of wanting to die, or reckless behaviour',
        'A sudden calm or cheerfulness while “putting the house in order”',
      ], MOOD, 'Any three.'),
      w('18', 'Name 3 diagnostic criteria for Obsessive Compulsive Disorder (OCD).', 3, [
        'Obsessions: repeated, unwanted, intrusive thoughts that cause marked anxiety or distress',
        'Compulsions: repeated acts or rituals done to reduce that anxiety',
        'They take much time, cause distress or disrupt normal life',
      ], ANXIETY, MIXED),
      w('19', 'Name 3 diagnostic criteria for Post-Traumatic Stress Disorder (PTSD).', 3, [
        'Exposure to an extremely traumatic event',
        'Re-experiencing it: flashbacks and nightmares',
        'Avoiding reminders of it, with emotional numbing',
        'Increased arousal',
      ], ANXIETY, 'Any three.'),
      w('20', 'Name 3 key diagnostic features of a Panic Attack.', 3, [
        'It comes on suddenly, often “out of the blue”, and peaks within about 10 minutes',
        'It is brief',
        'It is an extremely intense surge of fear or discomfort',
        'At least four symptoms, such as palpitations, sweating, trembling, breathlessness, chest pain, dizziness or fear of dying',
      ], ANXIETY, 'Any three.'),
      w('21', 'How is Panic Disorder differentiated from a Panic Attack?', 1, [
        'A panic attack is a single sudden episode, which can occur in several conditions',
        'Panic disorder has repeated unexpected attacks with ongoing worry about having another one',
      ], ANXIETY),
      w('22', 'How is neurosis differentiated from psychosis?', 1, [
        'In neurosis the person is distressed but stays in touch with reality, usually with insight',
        'In psychosis contact with reality is lost, with delusions or hallucinations, and insight is usually poor',
      ], PSYCHOTIC, MIXED),
      w('23', 'Differentiate between Type I and Type II errors.', 1, [
        'Type I error: rejecting a null hypothesis that is true (a false positive)',
        'Type II error: failing to reject a null hypothesis that is false (a false negative)',
      ], undefined, 'A research statistics question, not in the psychopathology slides.'),
      w('24', 'How is Major Depressive Disorder (MDD) differentiated from Dysthymia?', 2, [
        'By duration and severity',
        'Major depressive disorder: one or more major depressive episodes, which are more severe',
        'Dysthymia: a milder depression that is chronic',
      ], MOOD, 'The slides say dysthymia lasts at least 1 year. DSM-5 asks for at least 2 years in adults and 1 year in children and adolescents.'),
      w('25', 'What does HEE stand for? And what is the impact on patient recovery?', 1, [
        'High expressed emotion: much criticism, hostility or emotional over-involvement from family or carers',
        'It raises the risk of relapse and slows recovery, in schizophrenia and in other conditions',
      ], PSYCHOTIC, MIXED),
      w('26', 'What is the basic assumption in Humanistic-Existential approach to therapy?', 2, [
        'People are innately good and innately driven towards self-actualisation',
        'Whether they reach it depends on the social environment and on learned conditions of worth',
      ], TREATMENT),
      w('27', 'What are the 4 stages of the Judith Herman’s approach to treating Post Traumatic Stress Disorder?', 2, [
        'Safety',
        'Remembrance',
        'Mourning',
        'Reconnection',
      ], ANXIETY, `${BEYOND} Herman’s model is usually written as three stages: safety, remembrance and mourning, and reconnection. This paper asks for four, so remembrance and mourning are listed apart.`),
      w('28', 'Define the diathesis-stress model.', 1, [
        'A disorder appears when an underlying vulnerability (the diathesis, for example genetic) meets enough stress from the environment',
      ], ABNORMAL, MIXED),
      w('29', 'Give 1 limitation each on the nurture and nature theoretical orientation.', 2, [
        'Nature: it does not account enough for the environment and learning',
        'Nurture: it does not account enough for genes and biology',
      ], ABNORMAL, MIXED),
      w('30', 'Define the biopsychosocial model.', 2, [
        'Health and illness, including abnormal behaviour, result from biological, psychological and social factors acting together',
      ], 'hb3beh2-biopsychosocial'),
    ],
  },
  MIDSEM_2024,
];
