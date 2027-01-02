// "Behave Alex.pdf": the behavioural science mid-semester paper of 2025, Section A (ten
// best-answer questions). The copy is a marked script: where the examiner's mark and our own
// reading could differ, a note says so.
import { note } from './pharm-kit.mjs';

const Q = (stem, options, a, why, tp) => [stem, options, a, why, tp];
const A = 'abnormal';
const S = 'schizophrenia';

export const BEH1_MIDSEM_2025 = {
  course: 'hb3beh1',
  label: 'Behavioural science mid-semester 2025',
  source: 'Behave Alex.pdf',
  questions: [
    Q('Statistics on mental health:', ['Approximately 1-3% of Ghanaians suffer from severe mental health conditions', 'Approximately 1-2% of Ghanaians suffer from severe mental health conditions', 'Approximately 3% of Ghanaians suffer from severe mental health conditions', 'Approximately 1% of Ghanaians suffer from severe mental health conditions'], 0, note('the marked script was credited for 1 to 3%. Figures for Ghana vary: the World Health Organization has estimated about 3%.'), A),
    Q('Barriers to mental healthcare:', ['Fear of being labeled ‘mad’ is a culturally determined behaviour', 'Limited mental health professionals is an accessibility issue', 'Lack of understanding and support from family is a cultural stigma', 'Psychiatric illness is contagious'], 1, 'Too few trained workers makes care hard to reach, which is a barrier of access. Mental illness is not contagious.', A),
    Q('Stigma associated with mental conditions:', ['Support from the nuclear family reduces stigma', 'Increasing accessibility to inexpensive mental health care is a stigma reduction strategy', 'Patient, family, and community education is an effective means to reduce stigma', 'Adherence to medication regimen reduces stigma'], 2, 'Stigma comes from fear and wrong beliefs, so educating the patient, family and community is the direct way to reduce it.', A),
    Q('Relativity in psychopathology means __________', ['That individuals with mental disorders cannot be classified', 'That there is a fine line between normality and abnormality', 'That the manifestation of psychopathology may differ from person to person', 'That there are varying degrees of severity in psychopathology'], 2, note('the marked script was credited for the third option. The lecture slide also speaks of relativity when it discusses the fine line between normal and abnormal.'), A),
    Q('Symptoms and signs of pathology', ['Signs are experienced subjectively by a person', 'Symptoms are observable', 'Coughing is an example of a symptom', 'Depressed mood is a symptom'], 3, 'A symptom is felt and reported by the patient, such as low mood. A sign is observed by others, such as coughing.', A),
    Q('The descriptive aspect of diagnostic psychopathology consists of', ['Natural history, signs, and symptoms', 'Underlying causes of the observed behaviour', 'Primarily signs and symptoms', 'Interaction of genes and environment'], 0, 'The lecture says the descriptive side rests on signs, symptoms and natural history and states what the disorder is. The underlying causes are the psychological side.', A),
    Q('Sam explains away his poor grades by claiming that too much emphasis on grades actually interferes with a well-rounded university education and points to some ‘quality time’ spent with friends being just as worthwhile. What defense mechanism is Sam using here?', ['Repression', 'Denial', 'Projection', 'Rationalization'], 3, 'Rationalisation gives an acceptable-sounding reason for something that is hard to face.', A),
    Q('The ___ theoretical perspective on the etiology of psychopathology posits that abnormal behaviour is the result of inappropriate learning', ['Behavioural', 'Cognitive', 'Psychodynamic', 'Humanistic'], 0, 'The behavioural view is that abnormal behaviour is learnt, through conditioning and reinforcement.', A),
    Q('When a patient presents mainly with delusion and hallucinations of persecutory or grandiose type symptoms, it is likely that she/he has', ['Residual schizophrenia', 'Paranoid schizophrenia', 'Hallucinatory schizophrenia', 'Catatonic schizophrenia'], 1, 'Paranoid schizophrenia is marked by persecutory or grandiose delusions with hallucinations. DSM-5 no longer uses the subtypes.', S),
    Q('Examples of negative symptoms in schizophrenia include all except', ['Racing thoughts', 'Disheveled appearance', 'Social withdrawal', 'Avolition'], 0, 'Negative symptoms are things that are lost, such as drive, self-care and social contact. Racing thoughts is something added.', S),
  ],
};
