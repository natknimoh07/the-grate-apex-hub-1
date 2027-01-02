// "SAGESSE'S T and F Questions Combined.pdf", pages 9 to 16: the printed 2017 behavioural science
// mid-semester examination (Human Biology, third year) and two pages of a second printed paper on
// personality and social behaviour. Each heading is kept as printed with its statements under it.
// No printed key: every answer was worked out from the psychopathology lectures.
// Items 42 to 67 are not in the scan. Items of the second paper that repeat the mid-semester
// paper word for word are kept once.
import { T } from './tf-kit.mjs';

const A = 'abnormal';
const SZ = 'schizophrenia';
const M = 'mood';
const AX = 'anxiety';

const MIDSEM = [
  T('On depression and its treatment:',
    'Interpersonal therapy model suggests that patient’s interpersonal relations, though significant, does not play a significant role in both the onset and maintenance of major depressive disorder (MDD)|Interpersonal therapy for MDD focuses on primary areas such as unresolved grief and role transitions|Cognitive Behavioural Therapy (CBT) is a treatment of choice for a large subset of MDD patients with comorbid personality disorders|CBT is equally effective to antidepressant medication in alleviating MDD among outpatients|In Behaviour Therapy (BT), therapist focus on procedures designed to change how patient looks at childhood experiences', 'FTFTF',
    '', M,
    'interpersonal therapy holds that relationships do play a large part, and works on grief and role changes. CBT does about as well as antidepressants in outpatients, and behaviour therapy changes present behaviour, not views of childhood. The third statement is the doubtful one: a personality disorder usually makes the response poorer, so it is marked false here.'),
  T('Mental Disorder is conceptualized as',
    'Risk of death|Significant behavioural or psychological syndrome|Distress|Disability|Inability to function at work', 'TTTTT',
    '', A,
    'the manual describes a clinically significant behavioural or psychological syndrome with distress, disability, or a much higher risk of death, pain or loss of freedom. Inability to work is one form of disability.'),
  T('Criteria for abnormality include:',
    'Personal distress|Disregard for safety|Interpersonal deficits|Deviation from social norms', 'TFFT',
    '', A,
    'the lecture’s tests are statistical rarity, breaking social norms, maladaptive behaviour and personal distress. Some books also count danger to self or others, which would change the second statement.'),
  T('On Schizophrenia – conceptualization, theories of causes:',
    'Schizophrenia is a heterogeneous disorder|The term ‘dementia praecox’ also means ‘severe mental illness’|Emil Kraepelin first conceptualized schizophrenia as a ‘family’ of disorders|Eugen Bleuer first used the term ‘dementia praecox’|Evidence suggests that birth complications do not play a role in the development of schizophrenia|The term schizophrenia is a Greek word meaning ‘severed mind’|Having [a parent] with schizophrenia raises a child’s risk of having the disorder from 10% to 20%|If one identical twin has schizophrenia, the risk of the other twin developing it is approximately 50%', 'TFFFFTFT',
    '', SZ,
    'dementia praecox means early (premature) dementia, and it was used before Bleuler, who coined schizophrenia and wrote of a group of schizophrenias. Birth complications do raise risk. A child with one affected parent has a risk of about 10%, up from about 1% in everyone. The words “a parent” are missing on the printed paper.'),
  T('On Schizophrenia – conceptualization, theories of causes (continued):',
    'Environmental stressors, like urban birth, may lead to changes in brain functioning and predispose someone to schizophrenia|Maternal exposure to viral infection during pregnancy has been associated with increased rate of schizophrenia in offspring|There is no single sign or symptom that is characteristic of all schizophrenia patients|Abnormal fetal development, such as low birth weight or reduced head size, increase the rate of developing the disorder|Schizophrenia is diagnosed by confirming typical signs and symptoms, ruling out other potential causes, and noting the presence of disability and deterioration of functioning over time|Some antipsychotic medications may cause obesity which causes other medical conditions like diabetes and sleep apnea|Evidence shows that people who abuse amphetamines, cocaine manifests psychotic symptoms|Antipsychotic medications that control positive symptoms of schizophrenia facilitate dopamine receptors in vitro|People who later develop schizophrenia often have neuromotor abnormalities in infancy and early childhood|New developments in the psychopharmacology of schizophrenia focus on multiple neurotransmitter systems', 'TTTTTTTFTT',
    'Only one statement is false: antipsychotic medicines block dopamine receptors, they do not facilitate them.', SZ),
  T('Psychiatric rehabilitation is based on the assumption that adequate community functioning and adaptation is a function of:',
    'Characteristics of the individual|Supportiveness of the environment|Intact families|What is required in the environment for adequate functioning', 'TTFT',
    'Functioning depends on the person, on what the setting demands and on the support it gives. An intact family is not one of the three.', SZ),
  T('Assumptions in the medical model etiology of schizophrenia include:',
    'That schizophrenia is a monolithic biological disease|That symptoms of schizophrenia are the most important targets of treatment|That psychotherapy, though important, is not sole or primary treatment for schizophrenia|That psychiatrists are primary care providers and should collaborate essentially with psychologists to treat the disorder', 'TTTF',
    '', SZ,
    'the medical model treats a single biological disease, aims at its symptoms and puts medicines first with the psychiatrist in charge. The last statement is doubtful: other professionals have a supporting place in that model, not an essential partnership.'),
  T('Psychodynamic theory explaining the etiology of schizophrenia suggests that',
    'Schizophrenia may be due to a fragile ego that is unable to withstand very stressful demands of life|Environment is barely significant in determining cause and course of the disorder|Relationship with mother or primary care giver is marked by ambivalence|It can arise because of emotional conflicts that arise from a disparity between psychological needs and socio-cultural expectations|Freud believed that schizophrenia was due to sexual conflicts and fixations', 'TFTTT',
    '', SZ,
    'psychodynamic theory points to a weak ego, a troubled early relationship and inner conflict, so the environment matters a great deal. The last statement follows Freud’s own account of an early fixation, which modern evidence does not support.'),
  T('The goals of cognitive behavioral therapy include:',
    'Modification of patient’s thoughts, attitudes and beliefs and behaviors|Reduction of neurotic anxiety by helping patient become aware of, accept and integrate unconscious impulses into consciousness|Reduce unwanted behaviors through behavioral monitoring|Help the individual become a more effective decision maker in his/her own life|Enhance the individual’s roles and expectations in interpersonal relations', 'TFTFF',
    '', M,
    'cognitive behavioural therapy changes thoughts and behaviour and monitors the behaviour. Bringing unconscious impulses into awareness is psychodynamic, and working on roles is interpersonal. Helping people to choose for themselves is read here as a humanistic aim, though some keys accept it.'),
  T('Regarding treatment, which of the following statements are true and which ones are false?',
    'Benzodiazepines are effective in treating acute stress-induced anxiety|For generalized anxiety disorder, buspirone is the medication of choice|Differential diagnosis is important because some medications are most effective for certain disorders more than others|In this form of therapy, a gradual exposure to the fear object is called flooding', 'TTTF',
    '', AX,
    'the lecture gives benzodiazepines for acute anxiety and buspirone or an SSRI for generalised anxiety disorder (current guidelines often start with an SSRI). Gradual exposure is systematic desensitisation. Flooding is full exposure at once.'),
  T('On the neurobiological theories of etiology of schizophrenia:',
    'Hyperactivity of the dopamine system may underlie the experience of delusions and hallucinations|Serotonin depreciation may cause hallucinations|Brains of schizophrenic patients may be structurally or functionally neuropathological|Area of highest brain activity in schizophrenic patients is the frontal lobe', 'TFTF',
    'Extra dopamine activity is linked to delusions and hallucinations, serotonin is described as raised rather than lowered, brain changes are seen on scans, and the frontal lobes tend to be less active.', SZ),
  T('Positive symptoms of schizophrenia include:',
    'Racing thoughts|Psychomotor retardation|Undressing in public|Blunted affect', 'TFTF',
    '', SZ,
    'positive symptoms are something added. Slowing and blunted affect are losses. Undressing in public is disorganised behaviour. The lecture lists racing thoughts as positive, although it is more typical of mania.'),
  T('Psychiatric rehabilitation:',
    'Focuses on the reduction of disability|Focuses on the identification of signs and symptoms of illness|Goal of psychiatric rehabilitation is to improve psychosocial functioning|Promotion of skills for effective adaptation of the individual to the environment|Removal of symptoms through medical intervention', 'TFTTF',
    'Rehabilitation reduces disability and builds the skills to live well. Finding and removing symptoms is the work of diagnosis and medical treatment.', SZ),
  T('Negative symptoms of schizophrenia include:',
    'Blunted affect|Neglect of personal hygiene and grooming|Psychomotor agitation|Catatonic postures or behaviours', 'TTFT',
    '', SZ,
    'negative symptoms are losses such as blunted affect and self-neglect, and agitation is not one. The lecture counts catatonic postures here, although many books list them under abnormal movement.'),
  T('On the types of schizophrenia:',
    'A schizophrenic patient who is easily angered and prone to violent behavior is likely suffering from a disorganized type|A schizophrenic patient who is currently not experiencing positive or negative symptoms but have had prior experience of the disorder is categorized as an undifferentiated type|A patient who has excessive motoric inactivity or excessive activity may be of the residual type|A patient who exhibits speech deficits characterized by loose associations and inappropriate affect would be categorized as a disorganized type', 'FFFT',
    'Anger and violence with suspicion point to the paranoid type, a past illness with little left now is the residual type, and extremes of movement are the catatonic type. Loose associations with inappropriate affect are the disorganised type.', SZ),
  T('Social and behavioral manifestation of schizophrenia include:',
    'Regression|Dependency|Social isolation|Hyperactivity', 'TTTF',
    '', SZ,
    'regression, dependence and withdrawal are the usual social effects. Hyperactivity is marked false here, although catatonic excitement can occur.'),
  T('On depression and suicide:',
    'In Major Depressive Disorder (MDD), twice as many women are affected as men|For both men and women, MDD is most common among young adults and persons in mid-adult years|Among school age children, MDD it affects more boys than girls|Major Depressive Disorder has three categories|The risk of suicide is particularly high in MDD|Suicide is most likely during the recovery phase of a depressive episode|Suicide is more likely in persons experiencing an inner conflict and some relational discord', 'TTFFTTT',
    '', M,
    'women are affected about twice as often and young and middle adults most. In school-age children boys and girls are affected about equally. The fourth statement is unclear: the disorder is usually split into single and recurrent episodes, which is two. Suicide risk is high, most of all in early recovery.'),
  T('On depression and suicide (continued):',
    'Bipolar II is differentiated from Bipolar I by the occurrence of mania in Bipolar II|Lethality factors in suicide include the presence of a severe terminal illness|Hypomanic episode is differentiated from a manic episode by greater intensity and severity in the former|When a patient cycles between depressive episodes and hypomanic episodes, the patient can be correctly diagnosed as having bipolar II|Red flags for hypomanic episodes are decreased need for sleep and absence of daytime fatigue|Cylothymic category of bipolar disorder is differentiated by a chronic, yet more severe, constellation of symptoms|More men commit suicide and more women attempt suicide', 'FTFTTFT',
    'Mania belongs to bipolar I, hypomania is the milder form, and cyclothymia is long-lasting but less severe. Serious physical illness raises suicide risk, and needing little sleep without tiredness is a warning of hypomania.', M),
  T('On Anxiety:',
    'Pathological anxiety is differentiated from normal anxiety by whether or not the individual can or cannot control it|Kobby is constantly worrying that something might go wrong. You can safely say that he has a stress-related anxiety|Hyperthyriodism is a medical condition that may produce biomedical changes that induce anxiety include|When anxiety and depression co-exist, it is best to treat the anxiety and expect that the depressive symptoms to resolve', 'TFTF',
    'Anxiety that cannot be controlled is pathological. Constant worry about everything is generalised anxiety, not worry about one stress. An overactive thyroid can cause anxiety, and when both are present the depression is treated first.', AX),
  T('On recovery of schizophrenia:',
    'Recovery is both a process and an outcome|Recovery as an outcome implies that the patient is rediscovering meaning in his or her life|Recovery as a process implies that the patient’s symptoms are in remission; reduced or is no longer significantly interfering with daily living', 'TFF',
    'The two meanings are swapped in the second and third statements. As an outcome it means remission, and as a process it means finding meaning while living with the illness.', SZ),
  T('On course and prognosis of schizophrenia:',
    'Short-term outcomes can be positive when people collaborate with treatment providers|Using drugs or alcohol doubles the risk for relapse in schizophrenia|In the short-term, when schizophrenic patients discontinue their medication, many experience relapse|Long-term outcomes in schizophrenia continue to be negative even when people have access to appropriate services|20-50% of people with schizophrenia attempt suicide and about 10% die by it|While suicide in schizophrenia may have multiple causes, including command hallucinations, intense anxiety is generally a major precipitating factor', 'TTTFTF',
    'Good services can give good long-term results, so the fourth statement is false. The usual trigger of suicide is depression, not intense anxiety.', SZ),
  T('On differential diagnosis of schizophrenia and bipolar disorders:',
    'It is often not possible to differentiate between schizophrenia and bipolar disorder with psychotic features during the initial psychotic episode|Both schizophrenia and bipolar can present with same psychotic symptoms|Agitation and mood symptoms are common during acute psychotic episodes in people with schizophrenia', 'TTT',
    'The two can look the same in a first episode. The later course and the response to treatment tell them apart.', SZ),
  T('Cognitive theories on schizophrenia suggest that:',
    'It involves slowness of processing|It has reduced relational capacity|It has reduced processing capacity|It is impaired in stress management skills|It has impaired selective attention|It has reduced cognitive coordination and context processing abilities', 'TFTFTT',
    '', SZ,
    'the cognitive accounts are slow processing, limited capacity, poor selective attention and poor coordination and use of context. Stress management belongs to the stress and vulnerability view. “Relational capacity” is not one of the usual terms.'),
  T('On treatment options:',
    'The goal of cognitive behavioral therapy is to enhance patient’s perception of self-acceptance and self-worth|Humanistic-existential therapy focuses on the assessment and enhancement of individual’s roles and expectations in interpersonal relations|Free association and interpretation is a technique of treatment for psychodynamic therapies|Aversion therapy is a form of operant conditioning|Gradually exposing patients to feared stimulus in a relaxed state is called systematic desensitization|Group therapy dynamics can help modify patient’s behavior at the cognitive and interpersonal levels|My depressed patient who also has a sexual dysfunction may be best treated with nefazodone', 'FFTFTTT',
    '', M,
    'self-worth is the humanistic goal, roles and expectations are interpersonal therapy, and aversion therapy rests on classical conditioning. Nefazodone causes few sexual side effects, but it has been withdrawn in many countries because of liver damage.'),
];

const PAGES_MOOD = [
  T('On delusions, hallucinations, depression and suicide',
    'Delusions and hallucinations that are primarily grandiose or persecutory type reflect disorganized type of schizophrenia|Delusions and hallucinations that are primarily grandiose or persecutory type reflect paranoid type of schizophrenia|Delusions and hallucinations are symptomatic of mood disorders|One of the best predictors of suicide is a sense of hopelessness|More women than men attempt suicide', 'FTTTT',
    'Grandiose or persecutory ideas mark the paranoid type. Severe mood disorders can also have delusions and hallucinations, hopelessness is a strong warning of suicide, and women attempt it more often.', M),
  T('Regarding treatment, when depression is co-morbid with anxiety:',
    'When depression is co-morbid with anxiety, treatment of the anxiety will help alleviate the depression|When depression is co-morbid with anxiety, with the treatment of the depression the anxiety symptoms will generally subside', 'FT',
    'Treat the depression and the anxiety usually settles. A tranquilliser alone can leave the depression to get worse.', AX),
];

const PAGES_STRESS = [
  T('On Stress and illness:',
    'Conditions of organic damage stemming in part from emotional problems are often referred to as hypochondriasis|Conditions of organic damage stemming in part from emotional problems are often referred to as psychological disorders|Stress-diathesis view of etiology of a disorder refers to the interaction between genetic susceptibility and non-genetic influences|Stress diathesis view of etiology of a disorder refers to the chances of developing a full blown disorder is probabilistic|Stress causes conditions of inflammation and immunosuppression and contributes to onset of illness', 'FFTTT',
    'Real organ damage partly caused by emotion is a psychophysiological (psychosomatic) disorder, not hypochondriasis. The stress and diathesis view joins an inherited risk with life stress, so illness is a matter of chance, not certainty.', 'stress'),
  T('On stress and vulnerability to bacterial and viral infections:',
    'Stress hormones suppress the proliferation of lymphocytes|Stress hormones trigger the release of glucocorticoids|Stress hormones accelerate the “hardening” of the arteries|Stress hormones trigger release of digestive acids|In response to various stressors, organisms exhibit shrinkage of the spleen', 'TTTTT',
    '', 'stress',
    'stress hormones hold back lymphocytes, drive cortisol release and speed artery disease, and long stress shrinks the spleen and thymus. The fourth is doubtful: short alarm slows digestion, while long stress is linked to more stomach acid and ulcers.'),
];

const SOURCE = "SAGESSE'S T and F Questions Combined.pdf";
const paper = (course, label, questions) => ({ course, label, source: SOURCE, questions });

export const BEH_2017 = [
  paper('hb3beh1', 'Behavioural science mid-semester 2017', MIDSEM),
  paper('hb3beh1', 'Personality and social behaviour paper pages on mood and anxiety', PAGES_MOOD),
  paper('hb3beh2', 'Personality and social behaviour paper pages on stress and illness', PAGES_STRESS),
];
