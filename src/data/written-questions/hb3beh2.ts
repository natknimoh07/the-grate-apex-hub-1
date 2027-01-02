import type { WrittenPaper, WrittenQuestion } from './types';

// Behavioural Science II, end-of-year essay papers (2016 to 2019). The case stories are as printed;
// model answers are written from the lectures and, where they are silent, standard textbook knowledge.

const BEYOND = 'The lectures we have do not cover this directly. The answer is from standard textbook knowledge, so check it with your lecturer.';
const JUDGE = 'This is a judgement on the case: other well-argued answers can earn the mark.';

const q = (id: string, text: string, marks: number, answer: string[], story: string, lesson?: string, note?: string): WrittenQuestion => ({ id, q: text, marks, answer, story, lesson, note });

// ---------- 2018 ----------

const BOAKYE = `Boakye is a 20 year old male from Chenkyen in the Eastern Region who was referred to you for psychotherapy because of recent “bizarre behaviors”. The referral source added that Boakye had been observed using marijuana and declining in his academic performance, showing signs of anxiety, social isolation, angry outbursts in class and seems very suspicious of the motives of any of his friends who attempt to help him. Boakye is also reportedly “hearing voices” that tell him not to attend lectures or not to eat the food his roommates share. He also claims to “sees things” that others do not see.

After his parents received this report of his recent behaviors at school, they had him hospitalized. Following three weeks of hospital admission, he was temporarily withdrawn from the university and returned to his parents’ home. His parents arranged for the psychiatrist to see him on an outpatient basis. As at the time he was being referred to you, his hallucinations and paranoia were significantly reduced although still present at times. While his parents were encouraged by the reduction of inappropriate behaviors, but they were now concerned that Boakye was “not doing anything with his life”. On a typical day he would sleep late, watch TV most of the day, not go out of the house or interact much with friends but simply stay in his room. This has increasingly led to difficult relationship with the family who criticize him for being lazy and for not “getting on with his life”. The results of these stressful interactions were further withdrawal and increasing frustration on the part of both parents and Boakye. These are basically why your services as psychologist is being sought to provide individual therapy to Boakye.`;

const AKOSUA = `Akosua Mansah who graduated with a first class degree in Biology several years ago has subsequently gone to obtain a PhD and is working as a research scientist at the local research institute of the university. She reported at your consulting room this morning accompanied by her sister and two brothers and an uncle with no specific complaints except that she is coming because all her people are in a conspiracy to undo her and take over her massive empire of acquisitions of life. She talks clutching at her abdominal region grimacing and looking suspiciously into a corner of the room.`;

const AKOSUA_2 = `${AKOSUA}

She looked very well dressed and spoke very clearly and eloquently in flawless Queen’s English reflecting her many years abroad studying at the London School of Tropical Hygiene. She confides in you that she believes her people have managed to extract her intestines and have located them at an unknown destination and her main preoccupation now is to find them and work on them. She also informs you that her people are using her for their own pleasure because of her long absence from the country.`;

const AKOSUA_3 = `Akosua, in spite of her obvious foreign looks and accent, is quite concerned about the environment and goes into a monologue about environmental degradation that is going on unchecked. She blames it all on the lack of attention to nature and artificial culture of consumerism. “If only we would eat our own natural products and foods and not import foreign produced food we would be okay.” She claims she wants to marry a young palm wine tapper who lives in the village in spite of the fact that he earns very little and has no formal education. She goes on: “all contrary to my mother’s strong objection.” She claims that her mother has advised her to use her “head” because she is being emotional and “at the level of emotions there is no moral obligation”. She informs you that she is very confused and would like your advice on the matter. She also prefers to go to her maternal village to live now because over there people are more natural and there is no electricity and the environmental degradation is minimal. People in the city live as though they have no conscience littering everywhere with reckless abandon. She claims this is all intrinsically evil. Morality, she continues, is essentially teleological, and people must live by their conscience.

Akosua was eventually diagnosed as having a delusional disorder for which she was admitted for a few weeks.`;

const AMA = `Ama, 13 years of age and the first born of two siblings was brought to the clinic by her mother. The mother complained that Ama is very forgetful, lacks concentration, has an unsteady gait and falls sometimes. Her academic performance is very poor. She added that the younger sibling, who is 9 years old is academically good and requires little assistance with school work. However, helping Ama with her homework is a herculean task. She alleged that when assisting her with school work she “seems to be in a world of her own”. In addition, the mother stated further that, Ama sometimes becomes aggressive for no apparent reason and destroys some of her valuable items like school bag and exercise books. The mother described her as clumsy with doing tasks that require fine motor movements e.g. threading the needle.

Ama, although 13 years old, is in primary three because she has repeated every class. The parents’ attention has been drawn to the challenges that Ama faces by her class teachers and head teacher over the years. According to the mother, she realized that her daughter is slow with her academic work but thought that she will grow out of it and will improve since some children are slow learners. She further explained that although Ama is aggressive at times, she is pleasant, co-operative and obedient. “Her father and I kept telling ourselves that her academic work will definitely become better with time”.

Upon interview, mother delivered Ama at the age of 28 years. She stated that pregnancy was smooth. However she recalled that she had febrile illness on two occasions, but was treated and recovered after a short period. Ama was delivered through caesarean section because labour was unduly delayed. Again the health professionals were deeply concerned that the baby was distressed during labour. Ama had to be resuscitated after delivery. In terms of her developmental milestones, Ama sat, crawled and walked at 8, 12 and 16 months respectively. She uttered his first words at 16 months.

The assessment confirmed the mother’s observation that Ama is very forgetful, lacks concentration, and has an unsteady gait with intermittent falls. Her mental age is far below her chronological age. Further assessment of her self-help skills showed that she needed supervision to perform most of them.`;

const MAAME = `Maame Mensah was a 25 year old trader who reported at the Behavioral Sciences Department to see a Psychiatrist for treatment for headaches, burning sensations and heaviness in the head, frequent dizziness leading to occasional collapses. Thorough physical and laboratory investigations by the Psychiatrist pointed to the fact that the patient was experiencing hysteria. The Psychiatrist therefore referred the patient to the Clinical Psychologist for personality assessment and possible intervention. As is the teaching practice at the Behavioral Sciences with MBCHB students on orientation, three of them were assigned to collect additional information on her personality before presenting to the Psychologist. The students decided as a first step to allow the patient to present her layman’s view of her personality and following that, a real psycho-assessment using the four broad personality assessments by the Psychologist.`;

const MAAME_2 = `${MAAME}

After the interview the students met to discuss their findings in preparation for the presentations to the Psychologist. Rather unusually the definition for Personality became a source of disagreement. They could not agree on one all-embracing definition for personality and to make matters worse, all the authors they referred for definitions did present each in his/her own words. A Human Biology (HB) III student who was in the department that time intervened by pointing out that the authors’ seemingly varying personality definitions were after all not different from each other.

Family history revealed that Maame had had a very difficult childhood especially in her early “Stages of Personality development”. Moreover these early childhood difficulties had affected her development to the extent that her adult personality had been characterized by paranoid personality tendencies. As a further step of acquiring more information on her personality, the psychologist assessed her Perception of herself as a fully functioning individual and self-Actualization.`;

const FELICIA = `${MAAME_2}

In response to questions concerning her past medical and treatment history, Felicia mentioned all the places she had sort treatment. She had been to two different fetish shrines; a prayer camp at Atasemanso; a herbalist at Nhyiaso where she had undergone various ritual and spiritual interventions without success. She explained that she went to all those places for treatment because she suspected some spiritual forces from her family were behind all her problems.`;

const PSY = 'hb3beh1-schizophrenia';

const P2018: WrittenPaper = {
  id: 'beh2-2018',
  course: 'hb3beh2',
  label: 'End of year, May 2018 (essay paper)',
  about: 'Four case studies, 15 marks each.',
  questions: [
    q('beh2-18-1a', 'What is your diagnostic impression of Boakye? Justify your diagnosis.', 3, [
      'Impression: schizophrenia (paranoid type), with marijuana use to be taken into account',
      'Justification: hallucinations (hearing voices, seeing things), paranoid suspicion, social isolation, decline in functioning and negative symptoms',
    ], BOAKYE, PSY, 'DSM-5 also asks for signs lasting at least 6 months and for substance-induced psychosis to be ruled out, so say that these need checking.'),
    q('beh2-18-1b', 'What are some personal vulnerability factors that you see in Boakye? That is, how is Boakye’s behavior(s) contributing to his condition?', 2, [
      'Using marijuana, which worsens psychotic symptoms and raises the risk of relapse',
      'Social isolation and withdrawal',
      'Inactivity and an irregular sleep pattern',
    ], BOAKYE, PSY),
    q('beh2-18-1c', 'What family factors are also affecting Boakye’s condition and could possibly affect his treatment too?', 2, [
      'Criticism: calling him lazy and telling him to get on with his life',
      'High expressed emotion and stressful interactions, with frustration on both sides',
      'These raise the risk of relapse and deepen his withdrawal',
    ], BOAKYE, PSY),
    q('beh2-18-1d', 'Explain what is meant by recovery as a process and what is meant by recovery as remission?', 2, [
      'As a process: the person gradually rediscovers meaning in life, comes to terms with themselves as a person with a mental disability and finds realistic fulfilment',
      'As remission: symptoms are gone or so reduced that they no longer significantly interfere with daily life',
    ], BOAKYE, PSY),
    q('beh2-18-1e', 'From the passage, give one example of a positive symptom and one example of a negative symptom.', 2, [
      'Positive: hearing voices, seeing things, or paranoid ideas',
      'Negative: social withdrawal, or not doing anything all day (lack of motivation)',
    ], BOAKYE, PSY),
    q('beh2-18-1f', 'Let’s say the goal of your therapy with Boakye is rehabilitation to improve his psychosocial functioning and reduce his symptoms. What Behavioural coping skills could you help him cultivate so that he could be better adapted to his surroundings (family, friends, and colleagues at school)?', 2, [
      'A daily routine with regular sleep and planned activities',
      'Social skills: starting and keeping conversations, handling criticism',
      'Stress management and relaxation',
      'Taking medication as prescribed and avoiding marijuana',
      'Noticing early warning signs and asking for help',
    ], BOAKYE, PSY),
    q('beh2-18-1g', 'How could you help the family too in their relationship with Boakye? In other words, what could the family do (behaviors and skills) to help Boakye’s recovery?', 2, [
      'Teach them about the illness, so they see that withdrawal is a symptom and not laziness',
      'Reduce criticism and hostility; praise small steps and communicate calmly',
      'Support medication and follow-up, watch for warning signs, and encourage activity without pushing too hard',
    ], BOAKYE, PSY),
    q('beh2-18-2a', 'What aspect of her social history has been reported here above?', 1, [
      'Her education and occupation (a PhD research scientist)',
    ], AKOSUA, undefined, BEYOND),
    q('beh2-18-2b', 'What is the significance of social history for a doctor? Illustrate with two examples.', 2, [
      'It shows the circumstances that cause or worsen illness and that affect treatment',
      'Example: occupation may expose a person to hazards or stress, and income decides whether medicine can be afforded',
      'Example: family and living conditions show who can support the patient at home',
    ], AKOSUA, 'hb3beh2-biopsychosocial'),
    q('beh2-18-2c', 'Give two other aspects of the social history you know.', 1, [
      'Marital status and family', 'Housing and living conditions', 'Alcohol, tobacco and drug use', 'Religion and culture', 'Diet, travel and income',
    ], AKOSUA, undefined, `${BEYOND} Any two.`),
    q('beh2-18-2d', 'What is the importance of non-verbal cues in clinical history taking? Give two examples to explain your point.', 2, [
      'They tell the doctor what the patient may not say, and may confirm or contradict the words',
      'Example: clutching and grimacing at the abdomen suggests pain or distress',
      'Example: looking suspiciously into a corner suggests suspicion or a hallucination',
    ], AKOSUA, 'hb3beh2-assessment'),
    q('beh2-18-2e', 'What ethical theory uses the pleasure principle?', 1, ['Hedonism'], AKOSUA_2, 'hb3beh2-consequences'),
    q('beh2-18-2f', 'Give two criticisms of it.', 1, [
      'Not everything pleasant is good, and much that is good is unpleasant',
      'Some pleasures are unworthy or harmful',
      'There is no proof that pleasure is the good',
      'Pleasure changes with mood and habit',
    ], AKOSUA_2, 'hb3beh2-consequences', 'Any two.'),
    q('beh2-18-2g', 'What ethical theory would support Akosua’s naturalism?', 1, ['Scholasticism (natural law: the good accords with the natural order)'], AKOSUA_3, 'hb3beh2-consequences'),
    q('beh2-18-2h', 'Give a valid criticism of it.', 1, [
      'It treats human nature as unchanging and may block progress; spectacles, anaesthesia and vaccines also interfere with nature',
      'People who do not share its religious starting point may not accept it',
    ], AKOSUA_3, 'hb3beh2-consequences', 'Any one.'),
    q('beh2-18-2i', '“….at the level of emotions, there is no moral obligation” Who is the proponent of this theory, and what is his contribution to ethics?', 3, [
      'Immanuel Kant',
      'Feelings cannot be commanded, only deeds: duty comes from reason and a good will',
      'The categorical imperative: act only on a rule you could will as a universal law, and treat people as ends, never merely as means',
    ], AKOSUA_3, 'hb3beh2-duty'),
    q('beh2-18-2j', 'What is meant by intrinsic evil?', 1, ['An act that is wrong in itself, whatever the motive or circumstances'], AKOSUA_3, 'hb3beh2-moralact'),
    q('beh2-18-2k', 'Morality, she continues, is essentially teleological. What do you understand by this?', 1, [
      'Actions are judged by their end (telos): the goal or results they lead to',
    ], AKOSUA_3, 'hb3beh2-consequences'),
    q('beh2-18-3a', 'What is the likely diagnosis?', 1, ['Intellectual disability, moderate level'], AMA, 'hb3beh1-disability', 'Moderate fits the need for supervision with most self-help skills. A formal IQ and adaptive behaviour assessment would confirm the level.'),
    q('beh2-18-3b', 'Give three possible causes.', 3, [
      'Fever (infection) in the mother during pregnancy',
      'Prolonged, delayed labour with fetal distress',
      'Lack of oxygen at birth (she needed resuscitation)',
    ], AMA, 'hb3beh1-disability-causes'),
    q('beh2-18-3c', 'Patient is very forgetful. State one theory of forgetting and briefly explain it.', 2, [
      'Encoding failure: attention was elsewhere, so the information never reached long-term memory',
      'Or interference: old learning blocks new (proactive) or new learning blocks old (retroactive)',
      'Or poor retrieval cues: the memory is there but cannot be reached',
    ], AMA, 'hb3beh1-forgetting', 'Give one theory only.'),
    q('beh2-18-3d', 'State three questions you would ask to assess her short-term memory.', 2, [
      'Repeat these numbers after me',
      'Remember these three objects and name them again in a few minutes',
      'What did I just ask you to do? or What did you eat this morning?',
    ], AMA, 'hb3beh1-memory', BEYOND),
    q('beh2-18-3e', 'State three questions you would ask to assess her level of intelligence.', 2, [
      'A simple sum suited to her schooling',
      'How are an orange and a banana alike?',
      'What would you do if you found money belonging to someone else?',
      'General knowledge: name the days of the week',
    ], AMA, 'hb3beh1-intelligence', `${BEYOND} Any three. A proper answer uses a standard test given by a psychologist.`),
    q('beh2-18-3f', 'Ama is thirteen years old. According to Piaget’s theory of Cognitive Development what stage is she in? State three characteristics of this stage.', 2, [
      'By her age: the formal operational stage (12 years onwards)',
      'Abstract thought',
      'Forming and testing hypotheses',
      'Reasoning about ideas and possibilities, not only real things',
    ], AMA, 'hb3beh1-piaget', 'Because of her disability she is likely to be working at an earlier stage; it is worth saying so.'),
    q('beh2-18-3g', 'State three self-help skills.', 2, ['Bathing', 'Dressing', 'Feeding', 'Using the toilet', 'Grooming'], AMA, 'hb3beh1-disability', 'Any three.'),
    q('beh2-18-3h', 'State and explain three things that you would do to help manage the child and her parents.', 3, [
      'Explain the diagnosis to the parents and give emotional support, so that expectations are realistic',
      'Refer her for special education suited to her level',
      'Train her step by step in self-help and social skills, with praise',
      'Manage aggression by finding its triggers and rewarding calm behaviour',
      'Check and treat associated problems, such as the unsteady gait',
    ], AMA, 'hb3beh1-disability-causes', 'Any three, each explained.'),
    q('beh2-18-4a', 'Mention the contemporary word/designation for hysteria in the Diagnostic Statistical Manual (DSM)?', 1, ['Functional neurological symptom disorder (conversion disorder)'], MAAME, 'hb3beh2-freud'),
    q('beh2-18-4b', 'Apart from interview mention a single broad personality assessment method you know the psychologist would prefer to use for the patient’s personality assessment if he/she were a pure adherent to the (i) Social Learning - Cognitive personality theoretical viewpoint (ii) Trait theoretical personality viewpoint.', 2, [
      '(i) Observation (behavioural assessment)',
      '(ii) Objective tests (self-report questionnaires)',
    ], MAAME, 'hb3beh2-assessment'),
    q('beh2-18-4c', 'In a sentence or using a single word explain why the layman’s view of personality cannot entirely be discounted.', 2, ['It is descriptive: it describes real characteristics (traits) of people'], MAAME, 'hb3beh2-concept'),
    q('beh2-18-4d', 'How would you (in a sentence) have convinced the clinical students that the authors were not disagreeing after all if you were the HB III student?', 1, [
      'Every definition uses the same key ideas: distinctive, relatively enduring patterns of affect, behaviour and cognition',
    ], MAAME_2, 'hb3beh2-concept'),
    q('beh2-18-4e', '(i) Mention and in a sentence explain the two possible outcomes of the last (8th) Psychosocial stages as proposed by Erik Erickson. (ii) In a sentence explain what happens during the chief Freudian stage of Psychosexual Development.', 3, [
      'Integrity: looking back on life with a sense that it was worthwhile',
      'Despair: looking back with regret',
      'Phallic stage (3 to 6): the child desires the parent of the other sex, sees the other parent as a rival, and settles this by identifying with that parent',
    ], MAAME_2, 'hb3beh2-erikson'),
    q('beh2-18-4f', 'Mention two (2) characteristics of Paranoid Personality Disorder.', 2, [
      'Lifelong distrust and suspicion of others',
      'Reading the motives of others as malicious',
      'Seeing hidden threats in friendly remarks',
      'Bearing grudges',
    ], MAAME_2, 'hb3beh2-disorders', 'Any two.'),
    q('beh2-18-4g', 'In not more than three sentences explain how an individual achieves a fully functioning state using the concept of the “self” as theorized by Carl Rogers.', 2, [
      'The person receives genuineness, unconditional positive regard and empathy',
      'The real self and the ideal self then come to agree (congruence)',
      'Free of conditions of worth, the person accepts themselves and grows towards self-actualisation',
    ], MAAME_2, 'hb3beh2-humanism'),
    q('beh2-18-4h', 'From the immediate past paragraph, explain Felicia’s Locus of Control (LOC).', 2, [
      'External locus of control',
      'She believes outside forces (spiritual forces from her family) control what happens to her, not her own actions',
    ], FELICIA, 'hb3beh2-sociallearning', 'The paper calls the patient Maame and then Felicia: it is the same person.'),
  ],
};

// ---------- 2019 ----------

const AGARTHA = `Agartha A, a 48 year old woman referred from the Hypertensive Clinic came to see a Psychologist at the Psychiatric Clinic. She was a known hypertensive and diabetic patient receiving treatment from the accompanying well-known consultant since 2010 with both of her medical conditions very well amenable and successfully controlled by her medication and going about her normal duties. A couple of weeks prior to her referral, not only had Agartha’s blood pressure and sugar levels spiraled out of control, she had started experiencing strange serious medical symptoms without any demonstrable biological bases.`;

const AGARTHA_2 = `${AGARTHA}

After direct questioning it became apparent that Agartha had been seriously adversely affected by series of combined distressing events which led to changes in her treatment response, the strange symptoms reported above, her “high fever” and her eventually admission to the hospital. First, her business had collapsed and had been pushing herself so hard to sustain her family. Apparently Agartha was a business woman and according to her, all the above medical conditions and symptoms were manageable until the Ghana Customs, Excise and Preventive Services (CEPS) confiscated her imported goods which she attributed to her husband’s folly and in her layman’s personality view “lack of personality”.`;

const AGARTHA_3 = `Moments after receiving the bad news she started experiencing throbbing headache in the frontal lobe, trembling, dizziness, sweating, palpitation and eventually passed out just to “wake up” on a hospital bed. Secondly, her marital relationship of 26 good years began to “crumble” and moreover her husband fell ill and admitted to a hospital after she had recovered. Somehow she was forced by the circumstance to take care of her husband with resentment and a deep sense of ambivalence. She complained “before he was taken ill, my husband’s natural conscientiousness and self-actualized qualities had radically given way for very bad narcissistic personality disordered tendencies”`;

const AGARTHA_4 = `Over and above all the distressing events described above, she started experiencing what her fellow church Christian mothers described as “menopausal symptoms”. In response to questions concerning her past medical/ treatment history, Agartha said her help seeking behavior had taken her to a number of non-conventional treatment centers such as fetish shrines, prayer camps; Chinese homeopathic clinics etc., where she had undergone various rituals and spiritual interventions without success. Agatha’s main reason for seeking help from those “places” was because she suspected some spiritual forces, fate, and powerful others from her family as being behind all her problems.`;

const YAA = `Yaa Konadu, a fifty five (55) year old lady comes to your consulting room looking sharply dressed, wearing sufficient make-up to cover her mood. She takes her seat after the exchange of initial pleasantries. She reports that she has been referred by a mutual friend who thinks you can help her with her problem. She intimates that: “I am fed up, I think if you don’t help me I will go crazy”. She adds that life seems to be a continuous tragic event after another and she is wondering when it will all end.`;

const YAA_2 = `After a long conversation she openly admits that the environment seems too loose and people don’t seem to care much about anything and this is distressing her because she was not brought up that way. There is too much environmental pollution, destruction of trees, throwing things around without any care and all that is wrong with society at large. She blames city life for the malaise and now wants to go back to the village where there may be more quiet and peace. She adds that she misses the Yam festival and the celebration of fellowship and fun and community concerns expressed at these festivals.`;

const YAA_3 = `Your patient seems to be running away from something or someone and soon it becomes clear that she is very unhappy with her husband whom she describes as no better than an enemy. She gives a detailed history of an unhappy marriage and confides in you that being a Christian she has done her fair share of carrying her cross. She argues that she loves her husband all the same because of her solid Christian principles of love even of enemy.`;

const YAA_4 = `In the course of your discussion, your patient asks if moving away to the village is wrong since she wants to enjoy the rest of her life in peace. She also wants to know if there is such a thing as something that is wrong in-itself or intrinsically wrong?`;

const DELA = `Dela is an attractive young woman but seems to be unable to maintain a stable sense of self-worth and self-esteem. Her confidence in her ability to “hold on to men” is at a low ebb, having just parted ways with “the love of her life”. In the last year alone, she confesses to having had six “serious relationships”. Why did they end? “Irreconcilable differences”. The commencement of each affair was “a dream come true” and the men were all and one “Prince Charming”. But then she invariably found herself in the stormy throes of violent fights over seeming trifles. She tried to “hang in there”, but the more she invested in the relationships, the more distant and “vicious” her partners became. Finally, they abandoned her, claiming that they are being “suffocated” by her clinging and drama queen antics.

One minute she can conquer the world, careless and “free at last” (“It’s their loss. I would have made the perfect wife had they known how to treat me right”) - the next instant, she hyperventilates with unsuppressed anxiety, bordering on a panic attack (“I am not getting any younger, you know - who would want me when I am forty and penniless?”)

Dela likes to “live dangerously, on the edge.” She does drugs occasionally - “not a habit, just for recreation”, she assures you. She is a shopaholic and often finds herself mired in debts. She also binges on food, especially when she is stressed or depressed which seems to occur quite often. She could not come up with any girlfriends that she “really trusts”. She explained that her childhood had been traumatic having been sexually abused by her maternal uncle so “I have learned not to trust anyone!”

She sought therapy because she is having intrusive thoughts about killing herself. Her suicidal ideation often manifests in minor acts of self-injury and self-mutilation. Prior to such self-destructive acts, she sometimes hears derisive and contemptuous voices but she knows that “they are not real”, just “reactions to the stress of being the target of persecution and vilification” by her former mates.`;

const EFIA = `Efia Amponsah, 16 years of age and the last born of four siblings was brought to the clinic by her mother. The mother complained that Efia has not been in any school programme. No school was willing to admit her because she was very destructive and had some anger outbursts which she exhibited from the age of four to about 13 years. In addition, she had not acquired speech at age 4 as expected. Efia was however, admitted to a school for 3 days at age 5 but had to come home because the school authorities could not cope with her exhibits. After searching for a school for her and not being successful the mother therefore managed her at home. According to the mother she realised that her daughter’s growth in all areas - developmental, intelligence, daily living skills and speech were all very slow. Her growth is stunted because although 16 years, she looks like a 9 year old. In addition, she has an unsteady gait and falls sometimes and also has hearing problems. Her academic performance is nothing to write home about as she has not acquired any writing skills except scribbling lines. The mother stated that because her speech was unduly delayed, she could not help her with the basics of reading as she did for the first three children who are all doing well at school.

However, managing Efia at home has become difficult because she has to be under supervision most of the time. According to the mother, because of her daughter she had to stop work to be able to take care of her and give her the maximum support. Getting helpers at home has also not solved the problem because of the peculiar nature of her daughter’s condition. She has to go back to work in order to be able to adequately support the children. She further explained that although Efia is aggressive at times, she listens, and for the past 2 years has become more co-operative and obedient. However, she performs all her self-help skills under supervision.

Upon interview, the mother delivered Efia at the age of 36 years. She stated that pregnancy was smooth. However, she recalled that she fell on the tiled floor at home during the fifth month of pregnancy. She was taken to the hospital, detained for a few hours and discharged. The health professionals assured the mother that the baby would be fine. Delivery was smooth, though slightly delayed. Efia had to be resuscitated after delivery. In terms of her developmental milestones, Efia sat, crawled and walked at 2, 4, and 5 years respectively. She uttered her first words at 5 years.

The assessment confirmed the mother’s observation that Efia has stunted growth. In addition, she has an unsteady gait with intermittent falls and also some hearing problems. Her mental age is far below her chronological age. Further assessment of her self-help skills showed that she needed supervision to perform all of them`;

const P2019: WrittenPaper = {
  id: 'beh2-2019',
  course: 'hb3beh2',
  label: 'End of year, May 2019 (essay paper)',
  about: 'Four case studies, 15 marks each.',
  questions: [
    q('beh2-19-1a', 'Mention the contemporary Diagnostic and Statistical Manual (DSM) diagnosis for the underlined phrase: “serious medical symptoms without any demonstrable biological bases”.', 1, [
      'Functional neurological symptom disorder (conversion disorder), among the somatic symptom and related disorders',
    ], AGARTHA, 'hb3beh2-freud'),
    q('beh2-19-1b', 'In not more than two (2) sentences each and using their most important concepts/constructs, briefly explain all four broad theories of human personality: (i) Psychodynamic/Psychoanalytic (ii) Social Learning Cognitive (iii) Humanistic and (iv) Trait.', 8, [
      'Psychoanalytic: behaviour is ruled largely by unconscious conflicts from early childhood. The id, ego and superego compete, and defence mechanisms manage the anxiety',
      'Social learning cognitive: personality is learned from association, consequences and watching others, worked on by thinking. Behaviour, person and environment shape one another (reciprocal determinism)',
      'Humanistic: people are free and able to grow towards self-actualisation. Unconditional positive regard lets the real and ideal self agree',
      'Trait: personality is made of enduring traits on a continuum. The Big Five are openness, conscientiousness, extraversion, agreeableness and neuroticism',
    ], AGARTHA, 'hb3beh2-freud'),
    q('beh2-19-1c', 'Apart from interview mention a single broad personality assessment method the psychologist would prefer to use for the patient’s personality assessment, if he/she were a pure adherent to (i) Psychoanalytic personality theoretical viewpoint (ii) Social Learning Cognitive theoretical viewpoint.', 1, [
      '(i) Projective tests (Rorschach, Thematic Apperception Test)',
      '(ii) Observation (behavioural assessment)',
    ], AGARTHA, 'hb3beh2-assessment'),
    q('beh2-19-1d', 'Upon the gross abuses, the layman’s view of personality cannot easily be discounted, why (in a sentence or using a word)?', 1, ['It is descriptive: it picks out real characteristics of people'], AGARTHA_2, 'hb3beh2-concept'),
    q('beh2-19-1e', 'In a sentence each explain two cardinal characteristics of each of (i) Conscientious person, (ii) Self-actualized, and (iii) Narcissistic personality disorder.', 3, [
      'Conscientious: organised, and reliable',
      'Self-actualised: accepts themselves and others, and keeps growing towards their full potential',
      'Narcissistic: grandiose with a need for admiration, and lacks empathy',
    ], AGARTHA_3, 'hb3beh2-clusterb'),
    q('beh2-19-1f', 'The underlined phrase perfectly captures one’s subjective perception and attribution of control according to the Social learning Cognitive point of view: “she suspected some spiritual forces, fate, and powerful others from her family as being behind all her problems”. In a sentence each explain two examples of what comes to mind.', 1, [
      'External locus of control: she believes fate, spirits and powerful others decide what happens to her',
      'Internal locus of control, the opposite: a person believes their own actions decide what happens',
    ], AGARTHA_4, 'hb3beh2-sociallearning'),
    q('beh2-19-2a', 'What ethical theory presents life as described by Yaa above?', 1, ['Existentialism (life as struggle and suffering)'], YAA, 'hb3beh2-duty'),
    q('beh2-19-2b', 'Name one of its proponents.', 1, ['Kierkegaard', 'Sartre', 'Nietzsche', 'Camus', 'Schopenhauer (forerunner)'], YAA, 'hb3beh2-duty', 'Any one.'),
    q('beh2-19-2c', 'Name an ethicist who would support Yaa’s naturalism.', 1, ['Thomas Aquinas', 'Augustine'], YAA_2, 'hb3beh2-consequences', 'Either one.'),
    q('beh2-19-2d', 'Give one criticism of this ethical position.', 2, [
      'It treats human nature as unchanging and may block progress, since medicine itself interferes with nature',
      'People who do not share its religious starting point may not accept it',
    ], YAA_2, 'hb3beh2-consequences', 'One is enough.'),
    q('beh2-19-2e', 'Yaa seems to know her social environment, why is it necessary for a doctor to know the social environment in which he or she works?', 2, [
      'The social environment affects health and illness, for example stress, noise and pollution',
      'It shapes how patients see illness, seek help and follow treatment, so care can be fitted to them',
    ], YAA_2, 'hb3beh2-biopsychosocial'),
    q('beh2-19-2f', 'Kant proposes love of enemies. What explanation does he give to support his position?', 2, [
      'Warm feelings cannot be commanded, so the duty is practical love',
      'We do good to an enemy because it is right, from duty and not from feeling',
    ], YAA_3, 'hb3beh2-duty'),
    q('beh2-19-2g', 'What is Kant’s contribution to Ethics?', 4, [
      'The only thing good without limit is a good will: acting from duty as reason commands',
      'Deontology: some acts are right or wrong in themselves, whatever the results',
      'The categorical imperative: act only on a rule you could will as a universal law',
      'Treat people always as an end, never merely as a means (the root of informed consent)',
      'Autonomy: freedom is obeying a law one’s own reason gives',
    ], YAA_3, 'hb3beh2-duty'),
    q('beh2-19-2h', 'What do you say?', 2, [
      'Moving to the village for peace is not wrong in itself; weigh her duties to others and her reasons',
      'Yes, there are acts said to be intrinsically wrong: wrong in themselves whatever the motive or circumstances',
      'Other theories, such as utilitarianism, deny this and judge by results, so name the theory you use',
    ], YAA_4, 'hb3beh2-moralact', JUDGE),
    q('beh2-19-3a', 'What issues underlie her condition that you believe can help you better conceptualize or understand her presenting problems?', 1, [
      'Childhood sexual abuse and inability to trust',
      'Unstable sense of self-worth and fear of being abandoned',
      'Worry about age, money and being alone',
    ], DELA, 'hb3beh1-abnormal'),
    q('beh2-19-3b', 'What symptoms are here that are suggestive of mania?', 1, [
      'Grandiose talk (she can conquer the world)',
      'Risky behaviour: drugs, living on the edge and spending sprees',
    ], DELA, 'hb3beh1-mood', 'Her unstable moods and relationships also suggest borderline personality disorder, which should be considered.'),
    q('beh2-19-3c', 'Let say you later found out that Dela’s strong belief that all the men were madly in love with her are untrue and only existed in her head. What kind of delusion would this be?', 1, ['Erotomanic delusion'], DELA, PSY),
    q('beh2-19-3d', 'Her ineffective and dysfunctional approaches to relationships with others and self needs to be changed. You believe that to be the best that you can be in a relationship requires that you are the best you can be as an individual. From a humanistic-existential perspective, in the area of self-care, responsibility, and goals name three (3) ways of doing this in practice that you can suggest to Dela.', 2, [
      'Develop good boundaries and not depend on others’ approval to feel worthy',
      'Develop realistic expectations and goals',
      'Accept that not everything can be predictable, and learn patience',
    ], DELA, 'hb3beh1-abnormal'),
    q('beh2-19-3e', 'If you wanted to ascertain if Dela’s hyperventilation and ‘unsuppressed anxiety’ is a panic attack, what else would be evident? In other words, what are the key differentiating symptoms of panic attack?', 2, [
      'Sudden onset, reaching a peak within about 10 minutes, and brief',
      'At least four of: palpitations, sweating, trembling, choking, breathlessness, chest pain, nausea, dizziness, tingling, fear of losing control or of dying',
    ], DELA, 'hb3beh1-anxiety'),
    q('beh2-19-3f', 'Dela is clearly suicidal. What key assessments can you do or key questions can you ask to determine the severity and potential lethality of her suicidal ideation?', 2, [
      'Is there a plan, and are the means available?',
      'Any earlier attempt or self-harm, and how serious?',
      'How hopeless does she feel, and how is her sleep?',
      'Who supports her, and what recent losses or stresses are there?',
      'Drug or alcohol use and medical illness',
    ], DELA, 'hb3beh1-mood'),
    q('beh2-19-3g', 'If you thought that she has schizophrenic tendencies how would she present to you? In other words, what are the classic symptoms of schizophrenia?', 2, [
      'Delusions', 'Hallucinations', 'Disorganised thinking or speech', 'Disorganised or abnormal motor behaviour', 'Negative symptoms',
    ], DELA, PSY),
    q('beh2-19-3h', 'What important symptoms would she report to you or you can ask about to help you make a diagnosis of clinical depression – if you believed that she was depressed?', 2, [
      'Low mood or emptiness, often continuous', 'Loss of interest or pleasure', 'Loss of self-esteem', 'Changes in sleep, appetite and sex drive', 'Impaired work and relationships', 'Thoughts of death or suicide',
    ], DELA, 'hb3beh1-mood'),
    q('beh2-19-3i', 'If you thought that Dela was exhibiting a Post-Traumatic Stress Disorder (PTSD), what symptoms would you see or would she report to you? In other words, what are the cardinal symptoms of PTSD?', 2, [
      'Re-experiencing (flashbacks, nightmares)', 'Avoidance and emotional numbing', 'Increased arousal',
    ], DELA, 'hb3beh1-anxiety'),
    q('beh2-19-3j', 'If you were working from a psychodynamic perspective, how would you theoretically explain Dela’s problems? In other words, how does psychodynamic theory explain psychotic behavior like schizophrenia?', 1, [
      'Unconscious conflicts from childhood and a fragile ego that cannot withstand stress',
      'Insecure or ambivalent early attachment',
    ], DELA, PSY),
    q('beh2-19-4a', 'What is the likely diagnosis?', 1, ['Intellectual disability, severe level'], EFIA, 'hb3beh1-disability', 'Severe fits the very late milestones and need for supervision in all self-help skills. A formal assessment would confirm the level.'),
    q('beh2-19-4b', 'Give three possible causes.', 3, [
      'Injury from the fall in the fifth month of pregnancy', 'Delayed delivery', 'Lack of oxygen at birth (she needed resuscitation)', 'Older age of the mother (36), which raises the risk of chromosome disorders',
    ], EFIA, 'hb3beh1-disability-causes', 'Any three.'),
    q('beh2-19-4c', 'How would you define Intellectual disability/Mental retardation?', 3, [
      'Significantly low intellectual functioning', 'Together with poor adaptive behaviour', 'Beginning in the developmental period (before 18)',
    ], EFIA, 'hb3beh1-disability'),
    q('beh2-19-4d', 'Individuals with more than one sensory and or intellectual disability are referred to as?', 1, ['People with multiple disabilities (multiply handicapped)'], EFIA, 'hb3beh1-disability', BEYOND),
    q('beh2-19-4e', 'The mother stated that patient’s intellectual development is slow. How would you define intelligence?', 3, [
      'The ability to learn from experience', 'To reason and solve problems', 'To adapt to the environment',
    ], EFIA, 'hb3beh1-nature'),
    q('beh2-19-4f', 'State three self-help skills.', 2, ['Bathing', 'Dressing', 'Feeding', 'Using the toilet', 'Grooming'], EFIA, 'hb3beh1-disability', 'Any three.'),
    q('beh2-19-4g', 'State and explain four things that you would do to help manage the child and her parents.', 4, [
      'Explain the condition and support the parents, including the mother’s need to work',
      'Train self-help skills step by step with praise',
      'Manage aggression by finding triggers and rewarding calm behaviour',
      'Refer for hearing assessment and treatment, and speech therapy',
      'Arrange special education or a day centre, and respite for the family',
      'Check the gait and growth for medical causes',
    ], EFIA, 'hb3beh1-disability-causes', 'Any four, each explained.'),
  ],
};

// ---------- 2016 ----------

const KOFI = `Kofi Boakye is a 20 years old third year university student who is referred to you for expert evaluation and feedback to your consulting colleague. Information on his file showed that he was admitted at D4 of the KATH for complaints of sudden onset of palpitations, sweating, loss of breath, dizziness, general weakness, and feelings of “I am going to die” that started about four months prior. The episodes last for a brief time but it appears to be an intense experience. Before admission at KATH, he had experienced about three such episodes and received treatment in several facilities including the Tafo Hospital.

Boakye comes from an unusually large family of 28 siblings. His father married several wives but is a reportedly responsible parent. The father is a pastor with several churches within the city of Kumasi and beyond.

On presentation he looked weak and could not talk without the support of a nurse. He was somewhat well groomed; his speech was coherent and logical though there were indications of persecutory paranoia because he reported that some enemies are after his father and entire family.

On admission, several tests had been carried out to determine the cause of his complaints. However, all tests failed to indicate any physiological pathology in his heart or any where else in the body. Yet, Boakye continues to report same symptoms and refuses to be discharged. He is afraid that once he is discharged, he may become ill again and may not survive it this time. He explained that being on admission gives him “security” because the “nurses will be there to help” him should he get ill.

He explained during the interview that his fears are not unfounded. Even though the tests have “failed” to reveal any pathology, “I still feel pain in my heart”. Moreover, prior to admission at KATH, he had been admitted two times at the Tafo Hospital for same symptoms until he got better. He added that “it often comes at night and when I am not at the hospital; I am afraid that if it comes again I will die this time”.

Boakye further disclosed that a prophet had predicted “this illness” and this prophet is “very powerful because what he says comes to pass”. The prophet had assured him that he will not die from this illness because he has prayed for him. Boakye appeared conflicted because even though he seemed to believe this prophet, he also showed an intense fear of possible and impending death because “this could just be the beginning of the illness the prophet talked about”.

After several hours with Boakye, he tells you that he feels very distressed and frustrated about his condition and is contemplating suicide should he experience it again upon discharge. He explained that his frustration stems from the fact that the doctors “continue to tell me that there is nothing wrong with me; yet I feel all these things in my body. They don’t believe me; I don’t know why they have sent me to psychiatry. I don’t have any problems that I am thinking about”.`;

const NYARKO = `Nyarko is a 23 years old university graduate. She is engaged to be married in a few months. She comes to you with complaints of insomnia, day time fatigue, poor appetite, and a general sadness because of a recent “problem” with a sudden onset. When you probe further, she discloses that of late she has had occasional “accidents” or involuntary voiding of urine unto her bed at night. Understandably, she is very concerned about her impending marriage to Kwame Ketewa because of these “accidents”. Somehow, she is convinced that the problem is the result of the machination of some family members who do not “want me to be happy in life”.

Night time has become “something I fear”. She adds that when she is able to fall asleep, she wakes up every so often “to check” and or use the restroom to “make sure that I do not urinate on the bed”. The whole experience is very bothersome and inexplicable to her since she has no prior history of the condition.`;

const MANSAH = `${AKOSUA}`;

const MANSAH_2 = `${AKOSUA_2}`;

const MANSAH_3 = `Akosua, in spite of her obvious foreign looks and accent, is quite concerned about the environment and goes into a monologue about environmental degradation that is going on unchecked. She blames it all on the lack of attention to nature and artificial culture of consumerism. “If only we would eat our own natural products and foods and not import foreign produced food we would be okay.” She claims she prefers to go to her maternal village to live now because over there people are more natural and there is no electricity and the environmental degradation is minimal. People in the city live as though they have no conscience littering everywhere with reckless abandon. She claims this is all intrinsically evil. Morality, she continues, is essentially teleological, and people must live by their conscience.

Akosua was eventually diagnosed as having a delusional disorder for which she was admitted for a few weeks.`;

const P2016: WrittenPaper = {
  id: 'beh2-2016',
  course: 'hb3beh2',
  label: 'End of year, May 2016 (essay paper)',
  about: 'Four case studies, 15 marks each.',
  questions: [
    q('beh2-16-1a', 'What is your diagnostic impression of Boakye?', 2, [
      'Panic disorder: repeated sudden attacks of palpitations, sweating, breathlessness, dizziness and fear of dying, with lasting fear of the next one and no physical cause',
      'He also clings to the hospital, where help is near, and now has suicidal thoughts',
    ], KOFI, 'hb3beh1-anxiety', JUDGE),
    q('beh2-16-1b', 'What psycho-social factors are contributing to his condition that helps you conceptualize or explain what is going with Boakye?', 2, [
      'A prophet’s prediction of “this illness”, which he believes',
      'Belief that enemies are after his father and family',
      'A very large polygamous family, with a busy father and perhaps little personal attention',
      'Being admitted gives him security, which keeps the sick role going',
      'Doctors telling him nothing is wrong, so he feels disbelieved',
    ], KOFI, 'hb3beh2-biopsychosocial', 'Any two, explained.'),
    q('beh2-16-1c', 'Define the concept of psychosomatic disorder.', 1.5, [
      'A physical illness or physical symptoms in which psychological factors, such as stress and emotion, play an important part in starting or worsening it',
    ], KOFI, 'hb3beh2-biopsychosocial', BEYOND),
    q('beh2-16-1d', 'Define the concept of stress-diathesis model of illness.', 1.5, [
      'Illness appears when stress acts on an existing vulnerability (the diathesis: genetic, biological or psychological)',
      'The greater the vulnerability, the less stress is needed',
    ], KOFI, 'hb3beh2-biopsychosocial', BEYOND),
    q('beh2-16-1e', 'After speaking with Boakye, you see that he is clearly suicidal. What key questions/assessment can you ask or do to determine the severity and potential lethality of his suicidal ideation so that you can advice your colleague about the safety of discharge?', 2, [
      'How often do the thoughts come, and how strong are they?',
      'Do you have a plan, and the means to carry it out?',
      'Do you intend to act? Have you tried before?',
      'Check depression, alcohol or drug use and family history',
      'Check what protects him (faith, family) and whether he can keep safe and get help',
    ], KOFI, 'hb3beh1-mood'),
    q('beh2-16-1f', 'If you thought that Boakye has schizophrenic tendencies, because of his paranoia, how would he present to you? In other words, what are the classic symptoms of schizophrenia?', 2, [
      'Delusions', 'Hallucinations', 'Disorganised speech', 'Grossly disorganised or catatonic behaviour', 'Negative symptoms such as loss of drive and withdrawal',
    ], KOFI, PSY),
    q('beh2-16-1g', 'What other condition could be co-existing with the primary diagnosis that you have given that would explain the suicidal ideation?', 1, ['Major depressive disorder'], KOFI, 'hb3beh1-mood'),
    q('beh2-16-1h', 'Your colleague tells you in confidence that he believes that Boakye’s condition is simply “psychological” and wants to discharge him into your care for further treatment. What areas of Boakye’s life would you explore to help you further understand the possible etiology of his condition?', 2, [
      'Family relationships and childhood', 'Studies and stress at university', 'Religious beliefs and the prophet’s influence', 'Friends, relationships and money', 'Drug and alcohol use', 'What was happening when the attacks began four months ago',
    ], KOFI, 'hb3beh2-biopsychosocial', 'Any four.'),
    q('beh2-16-1i', 'What sort of treatment option would you consider would be most effective for the alleviation of Boakye’s symptoms?', 1, ['Cognitive behavioural therapy (with breathing and relaxation; medicine such as an SSRI if needed)'], KOFI, 'hb3beh1-treatment'),
    q('beh2-16-2a', 'What is your diagnosis of Nyarko?', 1, [
      'Enuresis: bed-wetting of new (secondary) onset in an adult, with low mood and anxiety',
    ], NYARKO, undefined, `${BEYOND} Bed-wetting that starts in an adult needs a medical cause, such as a urine infection or diabetes, excluded first.`),
    q('beh2-16-2b', 'If you conclude that Nyarko has a major depression what additional information, aside what you already know from the passage would you need to know to confirm a diagnosis of major depression?', 2, [
      'Whether the symptoms have lasted at least 2 weeks, nearly every day',
      'Loss of interest or pleasure',
      'Feelings of worthlessness or guilt, poor concentration, slowing or agitation',
      'Thoughts of death or suicide',
      'No past mania, and no drug or medical cause',
    ], NYARKO, 'hb3beh1-mood'),
    q('beh2-16-2c', 'What symptoms or complaints would Nyarko report to you if she had a case of mania?', 2, [
      'Elevated or irritable mood for about a week', 'Much less need for sleep', 'Talking fast with racing thoughts', 'Grandiose ideas', 'Distractibility and much activity', 'Risky behaviour, such as overspending',
    ], NYARKO, 'hb3beh1-mood'),
    q('beh2-16-2d', 'If Nyarko had an Obsessive Compulsive Disorder (OCD), what symptoms would she report to you? In other words, what are the symptoms of OCD?', 2, [
      'Obsessions: unwanted thoughts, images or urges that keep coming back and cause anxiety',
      'Compulsions: repeated acts or mental rituals, such as checking or washing, done to reduce that anxiety',
      'They take much time and upset daily life',
    ], NYARKO, 'hb3beh1-anxiety'),
    q('beh2-16-2e', 'How is major depression differentiated from dysthymia?', 2, [
      'Major depression: more severe episodes lasting at least 2 weeks',
      'Dysthymia (persistent depressive disorder): milder low mood on most days for at least 2 years',
    ], NYARKO, 'hb3beh1-mood'),
    q('beh2-16-2f', 'Drawing from your knowledge about conditioning, explain how her bedwetting could be the result of classical conditioning; how could you use operant conditioning as method of treatment for her?', 4, [
      'Normally a full bladder becomes the signal that wakes a person. Bed-wetting can be seen as that link not working, or weakened: anxiety that has become paired with bed and night disturbs sleep and bladder control',
      'Operant treatment: praise and reward dry nights, for example on a chart, and reward steps such as emptying the bladder before bed',
      'Do not punish wet nights',
    ], NYARKO, 'hb3beh2-conditioning', JUDGE),
    q('beh2-16-2g', 'What practical advice would you give that can help Nyarko apart from or in addition to the treatment above?', 2, [
      'Have a medical check first', 'Drink less in the evening and avoid alcohol and caffeine', 'Empty the bladder before sleeping', 'Use a protective sheet', 'Relaxation and a regular sleep routine', 'Talk with her partner',
    ], NYARKO, undefined, BEYOND),
    q('beh2-16-3a', 'What aspect of her social history has been reported here above?', 1, ['Her education and occupation (a PhD research scientist)'], MANSAH, undefined, BEYOND),
    q('beh2-16-3b', 'What is the significance of social history for a doctor? Illustrate with two examples.', 2, [
      'It shows the circumstances that cause or worsen illness and that affect treatment',
      'Example: occupation may expose a person to hazards or stress, and income decides whether medicine can be afforded',
      'Example: family and living conditions show who can support the patient at home',
    ], MANSAH, 'hb3beh2-biopsychosocial'),
    q('beh2-16-3c', 'Give two other aspects of the social history you know.', 1, [
      'Marital status and family', 'Housing and living conditions', 'Alcohol, tobacco and drug use', 'Religion and culture', 'Diet, travel and income',
    ], MANSAH, undefined, `${BEYOND} Any two.`),
    q('beh2-16-3d', 'What is the importance of non-verbal cues in clinical history taking?', 2, [
      'They tell the doctor what the patient may not say, and may confirm or contradict the words',
      'Example: clutching and grimacing at the abdomen suggests pain or distress',
    ], MANSAH, 'hb3beh2-assessment'),
    q('beh2-16-3e', 'What ethical theory uses the pleasure principle?', 1, ['Hedonism'], MANSAH_2, 'hb3beh2-consequences'),
    q('beh2-16-3f', 'Give two criticisms of it.', 2, [
      'Not everything pleasant is good, and much that is good is unpleasant',
      'Some pleasures are unworthy or harmful',
      'There is no proof that pleasure is the good',
      'Pleasure changes with mood and habit',
    ], MANSAH_2, 'hb3beh2-consequences', 'Any two.'),
    q('beh2-16-3g', 'What ethical theory would support Akosua’s naturalism?', 1, ['Scholasticism (natural law: the good accords with the natural order)'], MANSAH_3, 'hb3beh2-consequences'),
    q('beh2-16-3h', 'Give a valid criticism of it.', 1, [
      'It treats human nature as unchanging and may block progress; spectacles, anaesthesia and vaccines also interfere with nature',
      'People who do not share its religious starting point may not accept it',
    ], MANSAH_3, 'hb3beh2-consequences', 'Any one.'),
    q('beh2-16-3i', 'What is meant by conscience here?', 1, ['The judgement of one’s reason about whether an act is right or wrong: “I ought, or ought not, to do this”'], MANSAH_3, 'hb3beh2-moralact'),
    q('beh2-16-3j', 'What is meant by intrinsic evil?', 1, ['An act that is wrong in itself, whatever the motive or circumstances'], MANSAH_3, 'hb3beh2-moralact'),
    q('beh2-16-3k', 'Morality, she continues, is essentially teleological. What do you understand by this?', 2, [
      'Actions are judged by their end (telos): the goal or good they aim at',
      'An act is right when it leads towards that end',
    ], MANSAH_3, 'hb3beh2-consequences'),
    q('beh2-16-4a', 'List Four (4) broad personality assessment methods you know the psychologist could use for personality assessment.', 2, [
      'Interview', 'Observation (behavioural assessment)', 'Projective tests', 'Objective tests (self-report questionnaires)',
    ], MAAME, 'hb3beh2-assessment'),
    q('beh2-16-4b', 'Of the four broad assessment methods you have listed in a. above; explain (in not more than two sentences each) two examples of what the psychologist would prefer to use if he/she were a pure adherent of psychoanalytic theory.', 2, [
      'Projective tests, for example the Rorschach: the person says what they see in inkblots, and unconscious material shows itself',
      'Thematic Apperception Test: the person tells stories about pictures, revealing hidden motives and conflicts',
    ], MAAME, 'hb3beh2-assessment'),
    q('beh2-16-4c', 'In a sentence explain why the layman’s view of personality cannot entirely be discounted.', 1, ['It is descriptive: it describes real characteristics (traits) of people'], MAAME, 'hb3beh2-concept'),
    q('beh2-16-4d', 'How would you (in a sentence) have convinced your colleagues that the authors were not disagreeing after all if you were the HB III student?', 1, [
      'Every definition uses the same key ideas: distinctive, relatively enduring patterns of affect, behaviour and cognition',
    ], MAAME_2, 'hb3beh2-concept'),
    q('beh2-16-4e', 'In the personality course, two theorists clearly outlined their “Stages of Personality Development”. In what two (2) ways are they similar (Please use a table to compare but details of stages are not needed please)', 2, [
      'Freud and Erikson: both describe stages that come in a fixed order, tied to age',
      'Both hold that each stage has a conflict or task, and how it is settled shapes the adult personality',
    ], MAAME_2, 'hb3beh2-erikson'),
    q('beh2-16-4f', 'List two (2) characteristics of Paranoid Personality Disorder.', 2, [
      'Lifelong distrust and suspicion of others', 'Reading the motives of others as malicious', 'Seeing hidden threats in friendly remarks', 'Bearing grudges',
    ], MAAME_2, 'hb3beh2-disorders', 'Any two.'),
    q('beh2-16-4g', 'In not more than three sentences explain how an individual achieves a fully functioning state using the concept of the “self” as theorized by Carl Rogers.', 2, [
      'The person receives genuineness, unconditional positive regard and empathy',
      'The real self and the ideal self then come to agree (congruence)',
      'Free of conditions of worth, the person accepts themselves and grows towards self-actualisation',
    ], MAAME_2, 'hb3beh2-humanism'),
    q('beh2-16-4h', 'From the immediate past paragraph, explain Felicia’s Locus of Control (LOC).', 1, [
      'External locus of control: she believes outside (spiritual) forces control what happens to her',
    ], FELICIA, 'hb3beh2-sociallearning', 'The paper calls the patient Maame and then Felicia: it is the same person.'),
    q('beh2-16-4i', 'Mention the two underlined defense mechanisms explained in inverted commas in the last paragraph.', 2, [
      'Repression: pushing painful thoughts and memories out of conscious awareness',
      'Displacement: turning anger from its real target (her husband) to safer ones (children and pets)',
    ], `${FELICIA}

Psychosocial assessment revealed that she divorced a few months before the incidence of her presenting complaints. Her failed marriage was a difficult topic to discuss. However, with difficulty she informed the therapist that she blamed herself for all her woes in that marriage. She explained that “she started pushing most of her unpleasant anxiety provoking cognitions (such as painful thoughts and memories) out of her conscious awareness” and “and diverting her emotions (e.g anger) away from its natural target (her husband) whenever they quarreled towards less threatening targets such as her children and pets”. To her, the above underlined defense mechanisms worsened her already ailing marital relationship and led to its dissolution. She insisted she still could not understand why she did what she did and would be pleased if the Psychologist could help with a psychological explanation for her behavior.`, 'hb3beh2-defence'),
  ],
};

// ---------- 2017 ----------

const ABEL = `Abel, 9 years of age, and the third born of four siblings was brought to the clinic by the mother. Presenting complaints were that he was forgetful, lacks concentration and has short attention span. According to the mother, unlike her older siblings aged 14 and 11 whom she was able to assist with their school work when they were Abel’s age, it has been difficult to teach him. She alleged that when assisting him with school work he concentrates for a short period and “seems to be in a world of his own”; he loses concentration and switches on to something else. In addition he quarrels with the younger sibling aged 6 especially when they have to share confectionary; he always says that his is smaller, although this is not the case. He sometimes has problem with quantity. His three siblings are all doing well at school.

Abel although 9 years, is in primary two, where he has repeated twice. The head teacher of Abel’s school drew the parents’ attention to the problem about 6 months ago. The mother asserted that she realized that her son is slow with his academic work but thought that as he grew up he would improve. She further expressed that “He is pleasant, co-operative and obedient” and she kept telling myself that his academic work will definitely become better with time.

Upon interview, mother delivered Abel at the age of 37 years. She alleged that pregnancy was smooth just like her first two, except that she had febrile illness on two occasions, but was treated and recovered after a short period. The child was delivered through caesarean section. In addition, getting to the end of the third trimester the mother bled vaginally which made it necessary for the caesarean section to be done. The child had to be resuscitated after delivery. Abel sat, crawled and walked at 8, 12 and 16 months respectively. He uttered his first words at 15 months.

The assessment confirmed the mother’s observation that patient has very short attention span and lacks concentration. He has not acquired some of the basic academic skills upon which to build on, to aid his academic progress. His mental age is lower than his chronological age but Abel has the potential to benefit from regular school. He is neither aggressive nor destructive and co-operates with siblings and parents. In addition he can perform all his self-help skills with ease.`;

const MARY = `Mary is a 45year-old mother of three – a 13, 11 and 7year-old. She is self-referred to you for therapy because of the decision to divorce her husband of 15 years. The divorce was precipitated by an infidelity of the husband which has resulted in the birth of two children aside her own three. She has rented an apartment and moved out of her husband’s home. Up until the time she decided to come and see you, she admitted that she and the husband have not discussed his infidelity in any depth because “he is the quite type…and he won’t engage”.

In your first session with her, she cried throughout and could hardly speak. You could also tell that she is very angry at her husband for this “betrayal”. Subsequent sessions, she reported of an inexplicable “fear” which would come over her during the day, particularly in the early morning or on awakening. She described multiple losses in the last couple of months – loss of home, loss of neighborhood with its conveniences and attachments to friends, loss of family support for her decision to divorce and loss of her children because the husband “has taken them away to be with him”. She also reported a massive surge of “fatigue” characterized by dizziness and a lack of energy for “anything”. Mary also talks about sleep disturbances, changes in appetite, and inability to concentrate at work. You are very concerned about Mary because she ended your last session with “sometimes I don’t even know if life is worth living”.`;

const FELICITY = `Felicity is a thirty five year old mother of four. She reports that a friend of hers first talked to her about the psychiatric services which she received from your outfit. She adds that but for your timely intervention she wouldn’t know what to do with herself. Her physical complaints included headache and stomach upset and feeling of pain all over her body of about five days duration. A couple of days earlier she had tried to end it all. She intimated that she is feeling extremely guilty because she had gone against her conscience. She admits that she knew what she had done was wrong and not in keeping with her strict Christian upbringing. She adds: “Doctor I am doomed”. Life is not worth living, she adds. She informs you that she tries to live an upright life but only to realize that one effort to avoid falling is followed by another temptation. “I feel like giving up completely”.`;

const FELICITY_2 = `${FELICITY}

No sooner had you enquired than she went into a soliloquy giving a litany a complaints about how difficult she has had life. From a lonely childhood to a conflicted adolescence to a terrible marriage to single parenthood having divorced her husband who she complains is: “like all men, insensitive and uncaring and only interested in their career and what have you…”`;

const FELICITY_3 = `${FELICITY_2}

She ends her litany with a complaint that people can be difficult and even inhumane. They live their lives as though there will be no judgment or that there will be no tomorrow, such an absurdity of life. “Doctor, I try the best I can to live responsibly, a life with a purpose, focused and for others”. You conclude painfully that this woman, like many others under similar circumstance, is depressed and will benefit from psychotherapy whereupon you refer her to the appropriate quarters.`;

const OSEI = `Mr Osei Wusu, a retired National Bureau of Investigation (BNI) operative and a self-styled Kumasi based business man, voluntarily self-referred to a church Counselor for help with what he described as a comorbid personality disorder which to him had been causing significant personal and social distress and making his occupational functioning very difficult. He intimated he had experienced two different kinds of personality disorder in his lifetime; one during early adolescence and the other after adulthood. Although these disorders were initially not the original focus of clinical attention he described his experiences as follows;

i. A pervasive pattern of grandiosity (e.g., exaggerating his achievements and talents, expecting to be recognized as superior without commensurate achievements), heightened need for attention and admiration, and, who 1. believed that he was “special” and unique and could only be understood by, or should associate with, other special or high-status people 2. required excessive admiration. 3. Had been interpersonally exploitative (taking advantage of others to achieve his own ends) 4. had often been envious of others or believed that others were envious of him, and 5. Had showed gross arrogance, haughty behaviors or attitudes which sometimes proved very embarrassing, among others.

ii. A pervasive distrust and suspiciousness of others such that other people’s initiatives were interpreted by him as malevolent; as evidenced by ‘1. Suspecting, without sufficient basis, that others were exploiting, harming, or deceiving him, 2. Preoccupation with unjustified doubts about the loyalty/ trustworthiness of friends and associates, 3. Reluctance to confide in others because of unwarranted fear that the information will be used maliciously against him, etc.`;

const OSEI_2 = `${OSEI}

He traced the genesis of the above disorders to his early secondary school days when his class/ dormitory mates used to nickname him “antiso” to the extent that back home his family (especially parents) even noticed and made comments to that effect. This somehow forced him to rely more on some weird defense mechanisms in order to cope.`;

const OSEI_3 = `${OSEI_2}

The counselor upon realizing the above complaint/ diagnosis was above his capability as a pure adherent of “Psychoanalytic” theory and for that matter “Psychodynamic” practitioner, referred him to a Clinical Psychologist at the Behavioral Sciences Department for an “Eclectic” intervention`;

const OSEI_4 = `${OSEI_3}

The Clinical Psychologist decided as a first step to allow the patient to present his layman’s view of his personality. Family history revealed that Mr Osei Wusu had had a very difficult childhood especially in his early “Stages of Personality development”. Moreover these early childhood difficulties had affected his development to the extent that his adult personality had been characterized by Borderline personality tendencies. To acquire more information on his personality, the psychologist assessed his Perception of himself as a fully functioning and a self-Actualization individual.`;

const P2017: WrittenPaper = {
  id: 'beh2-2017',
  course: 'hb3beh2',
  label: 'End of year, May 2017 (essay paper)',
  about: 'Four case studies, 15 marks each.',
  questions: [
    q('beh2-17-1a', 'What is the likely diagnosis?', 2, ['Intellectual disability, mild'], ABEL, 'hb3beh1-disability', 'Mild fits: he can manage all self-help skills and can still benefit from regular school.'),
    q('beh2-17-1b', 'Give three (3) possible causes.', 3, [
      'Fever (infection) in the mother during pregnancy', 'Bleeding late in pregnancy (antepartum haemorrhage)', 'Lack of oxygen at birth (he needed resuscitation)', 'The mother’s age',
    ], ABEL, 'hb3beh1-disability-causes', 'Any three.'),
    q('beh2-17-1c', 'Abel has conservation problems. Which theory supports this and at what stage?', 1, [
      'Piaget’s theory of cognitive development: conservation is not yet grasped in the preoperational stage (2 to 7 years)',
    ], ABEL, 'hb3beh1-piaget'),
    q('beh2-17-1d', 'According to the above theory which stage does Abel have to be in?', 1, ['The concrete operational stage (about 7 to 11 or 12 years), since he is 9'], ABEL, 'hb3beh1-piaget'),
    q('beh2-17-1e', 'State two (2) key characteristics of the above stage.', 2, [
      'Logical thought about real, concrete things', 'Conservation: quantity stays the same when shape changes', 'Reversibility and classification',
    ], ABEL, 'hb3beh1-piaget', 'Any two.'),
    q('beh2-17-1f', 'What three (3) questions would you ask to assess his level of intelligence?', 1.5, [
      'A simple sum suited to his schooling', 'How are an orange and a banana alike?', 'What would you do if you found money belonging to someone else?', 'Name the days of the week',
    ], ABEL, 'hb3beh1-intelligence', `${BEYOND} Any three. A proper answer uses a standard test given by a psychologist.`),
    q('beh2-17-1g', 'State three (3) self-help skills.', 1.5, ['Bathing', 'Dressing', 'Feeding', 'Using the toilet', 'Grooming'], ABEL, 'hb3beh1-disability', 'Any three.'),
    q('beh2-17-1h', 'State three (3) things that you would do to help the child and her parents.', 3, [
      'Explain the diagnosis and support the parents, so that expectations are realistic',
      'Keep him in school with extra, step by step teaching and praise',
      'Short tasks with few distractions to help attention',
      'Check hearing, sight and health',
    ], ABEL, 'hb3beh1-disability-causes', 'Any three. The paper says “her parents” but the child is a boy.'),
    q('beh2-17-2a', 'Based on the above information, what is your diagnostic impression of Mary?', 1, ['Major depressive disorder'], MARY, 'hb3beh1-mood'),
    q('beh2-17-2b', 'State the evidence supporting your diagnosis. What other important information or symptoms would you want to inquire about to help you confirm your diagnosis and rule out other possible diagnostic impression?', 4, [
      'Evidence: crying and low mood, fatigue and no energy, sleep and appetite changes, poor concentration, thoughts that life is not worth living, after many losses',
      'Ask how long and how often (2 weeks or more), loss of interest, guilt or worthlessness',
      'Ask about past mania (bipolar disorder), panic attacks, alcohol or drugs, and medical causes',
    ], MARY, 'hb3beh1-mood'),
    q('beh2-17-2c', 'What symptoms or complaints would Mary report to you if she were presenting with panic attacks?', 2, [
      'A sudden surge of intense fear that peaks within minutes', 'Palpitations, sweating, trembling', 'Breathlessness, chest pain, choking', 'Dizziness, tingling, chills or flushes', 'Fear of dying, losing control or going mad',
    ], MARY, 'hb3beh1-anxiety'),
    q('beh2-17-2d', 'Given Mary’s statement at the last session, you suspect suicidal ideation. How would you assess the seriousness of her suicidal ideation?', 2, [
      'Ask directly about thoughts, how often and how strong', 'Plan and means', 'Intent', 'Past attempts and family history', 'Depression, alcohol, losses and what protects her, such as her children',
    ], MARY, 'hb3beh1-mood'),
    q('beh2-17-2e', 'What underlying issues in the marriage do you perceive could be contributing to Mary’s presenting problem?', 2, [
      'The husband’s infidelity and the two children from it', 'Poor communication: they have never discussed it', 'Anger and a sense of betrayal, and separation from her children',
    ], MARY),
    q('beh2-17-2f', 'If Mary had an obsessive-compulsive disorder (OCD) what symptoms would she present to you?', 2, [
      'Obsessions: unwanted thoughts that keep coming back and cause anxiety', 'Compulsions: repeated acts done to reduce that anxiety, such as checking or washing',
    ], MARY, 'hb3beh1-anxiety'),
    q('beh2-17-2g', 'What treatment option would you use with Mary? And why?', 2, [
      'Psychotherapy such as cognitive behavioural therapy or interpersonal therapy, with an antidepressant if the depression is severe',
      'Why: it deals with her losses, relationship and negative thoughts, and her safety must be watched',
    ], MARY, 'hb3beh1-treatment', JUDGE),
    q('beh2-17-3a', '“……. she had gone against her conscience.” At what level of conscience can one go against her conscience?', 2, [
      'The third level: the judgement “I ought (or ought not) to do this”',
    ], FELICITY, 'hb3beh2-moralact'),
    q('beh2-17-3b', '“Doctor, I am doomed” What type of moral actions can lead to one’s doom?', 2, [
      'Intrinsically evil acts: acts held to be wrong in themselves',
    ], FELICITY, 'hb3beh2-moralact', 'This is the lecture’s moral language. With a real patient who has tried to take her life, never agree that she is doomed: assess her safety first.'),
    q('beh2-17-3c', 'Explain your choice in (b) above with the aid of an example.', 2, [
      'Such an act is wrong whatever the motive or circumstances',
      'Example: deliberately killing an innocent person',
    ], FELICITY, 'hb3beh2-moralact', JUDGE),
    q('beh2-17-3d', '“…..she tries to live an upright life but only to realize that one effort to avoid falling is followed by another temptation.” What type of ethical theory explains this feeling about life in general?', 1, [
      'Existentialism: life is felt as absurd and a repeated struggle',
    ], FELICITY, 'hb3beh2-duty', JUDGE),
    q('beh2-17-3e', 'Give two criticisms of this theory.', 2, [
      'It gives no objective standard of right and wrong', 'It is gloomy and may lead to despair', 'It overstates how free people are',
    ], FELICITY, 'hb3beh2-duty', 'Any two.'),
    q('beh2-17-3f', 'Among adolescents in Western society, a feeling of conflict and confusion is normal, however among a particular society it is the opposite. Name the particular society.', 1, [
      'Samoa (from Margaret Mead’s study of Samoan girls)',
    ], FELICITY_2, 'hb3beh2-socialization', 'Mead’s Samoan account has since been strongly disputed.'),
    q('beh2-17-3g', 'What explains this “adolescence- free-of conflict”?', 2, [
      'Their way of bringing up children (socialisation): a gradual, relaxed passage into adult roles with few conflicting choices and pressures',
    ], FELICITY_2, 'hb3beh2-socialization'),
    q('beh2-17-3h', 'Give three (3) characteristics of the Human Moral Action.', 3, [
      'Done with knowledge', 'Done freely', 'Deliberate (willed)', 'So it can be judged good or bad, and the person is responsible',
    ], FELICITY_3, 'hb3beh2-moralact', 'Any three.'),
    q('beh2-17-4a', 'Mention the DSM disorders described in (i, ii) above', 2, [
      '(i) Narcissistic personality disorder', '(ii) Paranoid personality disorder',
    ], OSEI, 'hb3beh2-clusterb'),
    q('beh2-17-4b', 'During the course of the lectures we discussed the wrong usage of “antiso” as a personality disorder by students. (i) In a sentence explain the intended meaning (of the personality disorder) when students nickname a fellow student “antiso” and (ii) In a sentence describe the actual personality disorder “antiso” stands for as enshrined in the (Diagnostic and the Statistical Manual (DSM 5)', 2, [
      '(i) Students mean someone who keeps to themselves and avoids company',
      '(ii) Antisocial personality disorder: a lasting pattern of disregarding and violating the rights of others from about age 15, with deceit and no remorse',
    ], OSEI_2, 'hb3beh2-clusterb'),
    q('beh2-17-4c', 'The Freudian theory (also designated as “Psychoanalytic” or “Psychodynamic” theory) offers a comprehensive intrapsychic explanation of human distinctive relatively enduring ways of thinking feeling and behaving; In not more than two sentences each explain the core basic principle/tenet of this theory using the (i) Psychoanalytic designation (ii) Psychodynamic designation', 2, [
      '(i) Psychoanalytic: behaviour is analysed in terms of unconscious material, much of it from early childhood',
      '(ii) Psychodynamic: the id, ego and superego are forces that push against one another, and this movement of mental energy shapes behaviour',
    ], OSEI_3, 'hb3beh2-freud'),
    q('beh2-17-4d', 'In this contemporary era Eclecticism is deemed to be the best approach to clinical psychotherapeutic interventions. In a sentence what does Eclectic intervention mean?', 1, [
      'Using whatever ideas and techniques from different theories best suit the patient, not one theory only',
    ], OSEI_3, 'hb3beh2-freud'),
    q('beh2-17-4e', 'During the personality course we discussed four broad personality assessment methods. (i) in a single sentence or word explain the single most important weakness of a broad personality assessment method the therapist would prefer to use if he/she was a pure adherent of psychoanalytic theoretical viewpoint (ii) in a sentence explain the single most important strength of the broad method the therapist would prefer to use if he/she was a pure adherent to the contemporary trait theoretical viewpoint.', 3, [
      '(i) Projective tests are subjective: different examiners may read the same answer differently',
      '(ii) Objective tests are standardised, so scoring is the same whoever does it and people can be compared',
    ], OSEI_3, 'hb3beh2-assessment'),
    q('beh2-17-4f', 'The Social Learning /Cognitive theory explains personality by what they refer to as “Reciprocal Determinism”. Briefly (in not more than two sentences) explain it', 2, [
      'Behaviour, the person (thoughts and feelings) and the environment each shape the others, and together they make personality',
    ], OSEI_4, 'hb3beh2-sociallearning'),
    q('beh2-17-4g', 'The humanist explain personality in terms of the subjective viewpoint of the self. In not more than three sentences explain how an individual achieves a fully functioning state using the concept of the “self” as theorized by Carl Rogers', 2, [
      'The person receives genuineness, unconditional positive regard and empathy',
      'The real self and the ideal self then come to agree (congruence)',
      'Free of conditions of worth, the person accepts themselves and grows towards self-actualisation',
    ], OSEI_4, 'hb3beh2-humanism'),
    q('beh2-17-4h', 'The trait theorists explain personality by the fact that humans inherit characteristic building blocks they refer to as traits. In other words they explain individual uniqueness/ differences in terms of the …..(i)….. and the …..(ii)….. of traits every individual inherits from his/ Her parents. Please fill in the gaps with a word each.', 1, [
      '(i) number (strength)', '(ii) combination',
    ], OSEI_4, 'hb3beh2-traits'),
  ],
};

export const BEH2_WRITTEN: WrittenPaper[] = [P2016, P2017, P2018, P2019];
