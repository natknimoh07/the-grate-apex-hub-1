import { fact, type PastFactsByLesson } from '@/data/past-facts/types';

// Community Health I past questions that the lesson text does not state in so many words.
export const HB1_HB3COMM1_FACTS: PastFactsByLesson = {
  'hb3comm1-terms': [
    fact('99ee1f4d', 'An endemic disease is one habitually present in a population, and most of the burden of disease comes from endemic infections. It does not mean cases above what is expected (that is an epidemic), a seasonal pattern is not part of the definition, and it does not sweep through many countries at once (that is a pandemic).'),
    fact('7e229643', 'A pandemic is an epidemic that spreads across countries and continents. COVID-19 and the 2009 H1N1 influenza were pandemics; Ebola and meningitis outbreaks are not counted as pandemics.'),
    fact('6fc761a4', 'The pathogen is the organism that causes disease and the host shelters it. Invasion and colonisation of the body is infection, which is not the same thing as disease, and pathology is the study of disease.'),
    fact('3ccf6a1c', 'A subclinical infection causes no noticeable illness, a primary infection is the first, and a secondary infection takes advantage of defences the first has weakened. The prodromal period has mild early symptoms, and convalescence follows the decline.'),
    fact('7a6a704f', 'Non-communicable diseases do not pass from one person to another, so they are not contagious. Communicable diseases may be contagious. A pandemic and an epidemic differ in how far they spread.'),
    fact('3e14ef2b', 'In direct transmission the agent passes from person to person; in indirect transmission it goes through a vehicle or vector. Because infections pass on, one person’s exposure also affects others, and infectiousness depends on the agent, the host and the environment.'),
    fact('f68ffe67', 'Control reduces disease to a locally acceptable level, eradication is permanent zero incidence worldwide and extinction means the agent no longer exists anywhere. Normal flora may be resident or transient and does not normally cause disease.'),
  ],
  'hb3comm1-prevention': [
    fact('fff55041', 'Primary prevention works through health promotion and specific protection. Secondary prevention finds and treats disease early, halting its progress and so also protecting others. Primordial prevention stops risk factors appearing; limiting the consequences of symptomatic disease is tertiary prevention.'),
    fact('c9309901', 'Control is a public policy action that cuts the circulation of an agent below what people’s own behaviour would give. Elimination stops transmission in a country or region and must be kept up against imported cases; only eradication lets control measures stop.'),
  ],
  'hb3comm1-epidemiology': [
    fact('2efe74eb', 'In the history of epidemiology Hippocrates is called the father of Western medicine, William Farr was an early epidemiologist, and John Snow, a pioneer of anaesthesia and medical hygiene, traced cholera to its source. Semmelweis did not trace the cholera outbreak.'),
    fact('d4316cc1', 'Hippocrates separated medicine from religion, William Farr founded medical statistics, James Lind ran the first well known clinical trial, on scurvy, and John Snow was a leader in anaesthesia and hygiene.'),
    fact('17320f63', 'Semmelweis showed that hand disinfection cuts puerperal fever, John Snow traced the source of cholera, and James Lind, the pioneer of naval hygiene, showed how to prevent scurvy, a lack of vitamin C.'),
  ],
  'hb3comm1-measures': [
    fact('6190b27b', 'Incidence rate, also called incidence density or force of morbidity, counts new cases; its denominator is the total person-time at risk, the sum of each person’s time at risk. A count of existing cases belongs to prevalence.'),
    fact('8251cfd0', 'Point prevalence is a proportion, so it has no units, but the point in time must be stated. It is what a cross-sectional study gives, and it shows public health planners the burden of a disease. A case-control study gives neither prevalence nor incidence.'),
    fact('be65e829', 'Cumulative incidence, also called risk, is the proportion of a population at risk who become cases over a stated period, so it grows as follow-up gets longer. Incidence does not depend on how long the illness lasts; prevalence does.'),
    fact('ecc4b0a4', 'The odds of a disease are the probability of getting it divided by the probability of not getting it in a period: new cases divided by those still free of disease at the end.'),
    fact('4c21b624', 'The mid-year population is the denominator of the crude birth and crude death rates. Case fatality is worked out over the cases of the disease, and fertility rates over women of child-bearing age.'),
    fact('97d917d9', 'Live births in the year are the denominator of the infant and post-neonatal mortality rates and the maternal mortality ratio. Perinatal mortality is usually over total births, and proportional mortality over all deaths.'),
    fact('487e02d7', 'A treatment that prevents death without curing keeps people ill for longer, so prevalence rises while incidence, the rate of new cases, stays the same.'),
  ],
  'hb3comm1-descriptive': [
    fact('2712f6bb', 'A continuous variable can be grouped by its mean and standard deviation, into groups of similar size, into equal class intervals, by the groups of national summary reports or in the same groups as the population data.'),
    fact('6b8e73f6', 'Cluster sampling, as in the EPI 30 by 7 survey, is a probability method. Purposive, self-selection, convenience and snowball sampling are not, because units have no known chance of being chosen.'),
    fact('da2bff91', 'Data are quantitative or qualitative. Skewed data are better summarised by the median; in right skew the mean is the largest value. Birth order among siblings is ordinal, and a count such as deliveries in a hospital is discrete.'),
    fact('7c707a7b', 'A confidence interval for a mean assumes a normal distribution. With a small sample and unknown variance the reliability coefficient comes from Student’s t with n minus 1 degrees of freedom. A higher level of confidence makes it less likely that the value lies outside, and means and proportions have different standard errors.'),
    fact('2e7bc67e', 'The null hypothesis is everything the research hypothesis does not claim, including equality. If research says male intake exceeds female intake, the null says male intake is less than or equal to female intake.'),
  ],
  'hb3comm1-analytical': [
    fact('dc887bc9', 'A descriptive study describes and suggests hypotheses without changing anyone’s exposure. In an interventional study the investigator changes the exposure within the study population to test a hypothesis.'),
    fact('b3ffd3b1', 'Case-control and cohort studies differ mainly in how subjects are chosen: by outcome in a case-control study and by exposure in a cohort. Case-control studies need not wait for the outcome and suit rare diseases, not rare exposures.'),
    fact('83fecdc8 57f4e4e4', 'A cohort study starts with people free of the disease, in exposed and unexposed groups that are alike and represent the population. It is slow, large and costly, gives incidence, can follow several outcomes and exposures, and has less recall bias than a case-control study.'),
    fact('0ce0af73 befab731', 'A case-control study is relatively cheap and quick, with no follow-up to lose people from. It compares the proportion of cases and of controls with the exposure; recall bias, biased assessment and defining cases are its problems, and it cannot give incidence.'),
    fact('e166eef6', 'The fundamental difference between observational and experimental studies is that in an experiment the investigator decides who gets the suspected factor. A control group, equal group sizes, comparable groups or looking forward do not mark the difference.'),
    fact('c6c02025 329cb284', 'Taking people with a disease (for example endometrial or lip cancer) and comparable people without it, then asking about past exposure (oestrogen or smoking), is a case-control study: observational and retrospective, often matched on age and other factors.'),
    fact('41665bcb', 'Giving one group vitamin C and another a placebo, allocated at random, to see which gets fewer colds is a clinical trial, an experimental study.'),
    fact('272949e6 685dc591 fb5dc9e6', 'Following people who are free of a disease forward from their exposure, such as their diet, is a cohort study: a prospective observation. The usual retrospective design is the case-control study, although a cohort can be rebuilt from old records.'),
  ],
  'hb3comm1-validity': [
    fact('11b1243e', 'Sensitivity is the share of people with the disease who test positive and specificity the share without it who test negative. High sensitivity gives few false negatives, high specificity few false positives, and the two cannot be swapped.'),
    fact('3e27288e', 'A more sensitive test raises the negative predictive value. When a disease is rare most positive results are false positives, and judging accuracy depends on the gold standard used.'),
  ],
  'hb3comm1-screening': [
    fact('7bcd213e', 'Screening is secondary prevention, not primary: it looks for disease in its pre-clinical phase. A screening test is not meant to be diagnostic, and the chance of harm from it should be lower than the chance of benefit.'),
    fact('13d94ad3', 'Mass screening covers a whole population, multiple screening uses two or more tests, targeted screening covers those at high risk such as close relatives, and opportunistic screening uses the chance of a visit made for something else.'),
    fact('b2001ae7', 'The yield of screening is the amount of previously unrecognised disease it finds. It rises with the prevalence of the disease and the sensitivity of the programme.'),
  ],
  'hb3comm1-outbreak': [
    fact('c10310a9', 'A point source outbreak can be explosive, with a rapid rise in cases and few secondary cases. When disease passes from person to person secondary contacts rise quickly. Cases are defined by illness, time and place, so they may or may not have had the suspected exposure.'),
    fact('f6177f2f', 'Early in an investigation the diagnosis is established, cases are described and data and specimens collected. Control need not wait until the analysis is finished or the responsible agent is named.'),
    fact('f0a2080b 358bef45', 'An epidemic curve is usually a histogram of cases by time of onset. It suggests the type of outbreak and helps estimate the incubation period and time of exposure, but it does not show herd immunity.'),
    fact('f0135d4c', 'John Snow’s cholera study had a biologically plausible hypothesis, compared exposed and unexposed households, used a spot map and led to action, the removal of a pump handle, without any multivariate model.'),
    fact('082e24ac', 'A case definition needs clinical criteria limited by time, place and person. It must not include the exposure under investigation.'),
    fact('1087539d', 'Hyperendemic means persistently high occurrence, endemic the usual constant level, sporadic irregular and infrequent cases, epidemic more than expected and pandemic an epidemic across countries.'),
  ],
};
