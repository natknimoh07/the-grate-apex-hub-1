// Questions for Ghanaian Sign Language (owner, 2026-12-24), only from the two sources the owner gave:
// the course's sign language book (pictures, practice sentences, lesson exercises with their printed
// answers, tips) and the "Concept of Deafness" slides. Pure. Four kinds:
//   pictures   "What is being signed?", one drawing from the book (data/sign-pictures.ts)
//   sentences  a sentence in signing order, and what it means in English
//   exercise   the book's exercise for that video, options in the book's own order, with its key
//   facts      the book's tips and introduction, and the slides
// Exercise N of the book is matched to the video "Exercise N" by its number.
import { SIGN_PICTURES, type SignRow } from '@/data/sign-pictures';

/** `answer` is the place of the right option in `options`. */
export type SignQuestion = { id: string; ask: string; lead?: string; picture?: string; options: readonly string[]; answer: number; why?: string };

export const QUESTIONS_PER_ROUND = 10;
export const signPicture = (id: string) => `/figures/sign-language/${id}.png`;

// Signs that look the same in a drawing, or mean nearly the same: never offered against each other.
const ALIKE: readonly (readonly string[])[] = [
  ['You', 'Them / they', 'This'], ['Your', 'Their'], ['Come', 'Go'], ['Better', 'Best'], ['Boy', 'Man'], ['Girl', 'Woman'],
  ['With', 'Without'], ['Get in', 'Get out'], ['Improve', 'Decline'], ['Borrow', 'Lend / loan'], ['Laugh', 'Smile'],
  ['Mouse', 'Rat'], ['Bird', 'Duck', 'Chicken'], ['Universe', 'World'], ['Sun', 'Sunshine'], ['Doctor', 'Nurse'],
  ['Much', 'Many', 'More'], ['Little', 'Small'], ['Want', 'Must / need'], ['Search / look for', 'Look at', 'Find'],
  ['Reject', 'Forgive / excuse', 'Rub'], ['Damage', 'Break'], ['Add', 'Total / sum'], ['Boil', 'Cook'],
  ['Cold / chilly', 'Cool / refresh'], ['Ignorant', 'Stupid'], ['Smart', 'Wisdom'], ['Proud / arrogant', 'Boasting'],
  ['Afraid / fear', 'Dread'], ['Enough / full', 'Full (satisfied)'], ['Tuberculosis (TB)', 'Sick'], ['Clear / bright', 'Beautiful'],
  ['Take up / adopt', 'Drop'], ['Well', 'Sick'], ['Think', 'Don’t know'], ['Wine', 'Beer'], ['Aim / goal', 'Agree'],
  ['Discourage', 'Disappoint', 'Frustrate'], ['Up', 'High'], ['Down', 'Low'], ['After', 'Before'], ['Late', 'Early'],
  ['Protect / guard', 'Save'], ['Escape / disappear', 'Abandon'], ['Last year', 'Year'], ['Last week', 'Week'],
  ['Student', 'Learn'], ['Teacher', 'Teach'], ['Mother', 'Father'], ['Learn', 'Teach'], ['Breast', 'Arm'], ['Obey', 'Disobey'],
];
const alike = (a: string, b: string) => ALIKE.some((group) => group.includes(a) && group.includes(b));

export function shuffled<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const order = [...items];
  for (let index = order.length - 1; index > 0; index -= 1) {
    const other = Math.floor(random() * (index + 1));
    [order[index], order[other]] = [order[other], order[index]];
  }
  return order;
}

function choose(id: string, right: string, wrong: readonly string[], random: () => number) {
  const options = shuffled([right, ...wrong], random);
  return { id, options, answer: options.indexOf(right) };
}

export const signRows = (lessonId: string): readonly SignRow[] => SIGN_PICTURES[lessonId] ?? [];

const askFor = (lessonId: string) =>
  lessonId === 'gsl-31' ? 'Which letter is this?' : lessonId === 'gsl-32' ? 'Which number is this?' : lessonId === 'gsl-33' ? 'What is this hand shape called?' : 'What is being signed?';

/** One question for every drawing of a lesson, in a random order; the wrong options are other signs of that lesson. */
export function pictureQuestions(lessonId: string, random: () => number = Math.random): SignQuestion[] {
  const rows = signRows(lessonId);
  // Lesson 2 has only four signs of its own, so its wrong options may also come from Lesson 1.
  const pool = rows.length < 8 ? [...new Map([...signRows('gsl-01'), ...rows].map((row) => [row[1], row])).values()] : rows;
  return shuffled(rows, random).map(([picture, name, how]) => {
    const rivals = shuffled(pool.filter((row) => row[0] !== picture && !alike(row[1], name)), random).slice(0, 3);
    return { ...choose(`${lessonId}:${picture}`, name, rivals.map((row) => row[1]), random), ask: askFor(lessonId), picture, ...(how ? { why: how } : {}) };
  });
}

/** Drawings from several lessons together, each sign once. */
export function mixedPictureQuestions(lessonIds: readonly string[], random: () => number = Math.random): SignQuestion[] {
  const seen = new Set<string>();
  return shuffled(lessonIds.flatMap((id) => pictureQuestions(id, random)), random).filter((question) => {
    const name = question.options[question.answer];
    if (seen.has(name)) return false;
    seen.add(name);
    return true;
  });
}

// ---------- Sentences: the book's practice sentences, [signed, English] ----------
const SENTENCES: Readonly<Record<string, readonly (readonly [string, string])[]>> = {
  'gsl-03': [
    ['YOUR NAME WHAT', 'What is your name?'], ['SHE (pointing) WHERE', 'Where is she?'], ['HOW YOU', 'How are you?'],
    ['THEM (pointing at each) GOOD WHICH', 'Which of them is good?'], ['WHO TOLD YOU', 'Who told you?'], ['YOU DEAF', 'Are you a deaf person?'],
    ['SIGN LANGUAGE YOU LIKE', 'Do you like sign language?'], ['TODAY MONDAY', 'Is today Monday?'],
    ['THIS MORNING WILL YOU MEET HER (pointing)', 'Will you meet her this morning?'], ['ME SIGN NICE', 'Do I sign nicely?'],
    ['MY NAME K.O.F.I (spelling)', 'My name is Kofi.'], ['THIS MORNING HE (pointing) FINE', 'He was fine this morning.'],
  ],
  'gsl-04': [
    ['YOUR FRIEND WHERE', 'Where is your friend?'], ['YOU WORRY WHY', 'Why are you worried?'], ['STUDENTS GOOD WHICH', 'Which of the students is good?'],
    ['BAD STUDENT WHERE', 'Where is the bad student?'], ['YOU WORK WHERE', 'Where do you work?'], ['TEACHER YOU LIKE', 'Do you like the teacher?'],
    ['YOU COME AGAIN WILL YOU', 'Will you come again?'], ['YOU STUDENT', 'Are you a student?'], ['TEACHER SAD', 'Is the teacher sad?'],
    ['TODAY I BETTER', 'I am better today.'], ['I WILL TEACH YOU AGAIN', 'I will teach you again.'], ['YOU, BROTHER HAVE HOW MANY', 'How many brothers do you have?'],
    ['YOUR FATHER SAD WHY', 'Why is your father sad?'], ['CHILDREN WHERE', 'Where are the children?'], ['YOUR FATHER WHO', 'Who is your father?'],
    ['YOUR UNCLE TEACHER', 'Is your uncle a teacher?'], ['CHILD YOU HAVE', 'Do you have a child?'], ['YOU MARRY ME WILL YOU', 'Will you marry me?'],
    ['MY FAMILY I LOVE', 'I love my family.'], ['I MARRY SUNDAY', 'I will marry on Sunday.'], ['ME YEAR 20', 'I am 20 years old.'],
  ],
  'gsl-05': [
    ['YOUR FAVOURITE TEACHER WHO', 'Who is your favourite teacher?'], ['YESTERDAY HAPPENED WHAT', 'What happened yesterday?'], ['MY BIG BOOK WHERE', 'Where is my big book?'],
    ['WE GOING SCHOOL AGAIN WHEN', 'When are we going to school again?'], ['YOUR ANSWER WHAT', 'What is your answer?'], ['YOU ANSWER THAT QUESTION CAN YOU', 'Can you answer that question?'],
    ['YOU CLASS AGAIN HAVE', 'Do you have class again?'], ['BOOK SMALL', 'Is the book small?'], ['YOU TOMORROW READ ALL BOOK CAN', 'Can you read all the book tomorrow?'],
    ['YOU FROM K.U.M.A.S.I', 'Are you from Kumasi?'], ['WE ALL MUST GO CLASS', 'We must all go to class.'], ['MY SCHOOL BETTER', 'My school is better.'],
    ['YESTERDAY I ASKED MY MOTHER', 'I asked my mother yesterday.'], ['YOUR FATHER I DON’T KNOW', 'I don’t know your father.'], ['BOOK I HAVE NONE', 'I don’t have any book.'],
  ],
  'gsl-06': [
    ['TOMORROW YOU WILL SLEEP WHERE', 'Where will you sleep tomorrow?'], ['LAST WEEK PEOPLE DIE HOW MANY', 'How many people died last week?'], ['BLIND STUDENT WHERE', 'Where is the blind student?'],
    ['YOU GO HOSPITAL WHY', 'Why are you going to the hospital?'], ['YESTERDAY YOU WAKE WHEN', 'When did you wake up yesterday?'], ['YOU NURSE', 'Are you a nurse?'],
    ['DOCTOR GOOD', 'Is the doctor good?'], ['YOU FEEL SOME PAINS', 'Do you feel some pains?'], ['THIS EVENING BATH AGAIN WILL YOU', 'Will you bath again this evening?'],
    ['MONDAY GO SCHOOL HOSPITAL CAN YOU', 'Can you go to the school hospital on Monday?'], ['I NEED SOME BLOOD', 'I need some blood.'], ['YESTERDAY HIS BROTHER DIE', 'His brother died yesterday.'],
    ['MEDICINE TASTE NICE', 'The medicine has a nice taste.'], ['YESTERDAY MANY PEOPLE SICK', 'Many people were sick yesterday.'], ['ME STOMACH (pointing) PAIN', 'My stomach is paining me.'],
  ],
  'gsl-08': [
    ['YOU CHURCH GO WHAT', 'What church do you attend?'], ['SCHOOL LIBRARY WHERE', 'Where is the school library?'], ['YOU WILL VISIT ME WHEN', 'When will you visit me?'],
    ['MY BOOK YOU WILL KEEP WHERE', 'Where will you keep my book?'], ['YOU GOT BOOK WHEN', 'When did you receive the book?'], ['YOUR SCHOOL LIBRARY HAVE', 'Does your school have a library?'],
    ['YOU PLAY AGAIN WILL YOU', 'Will you play again?'], ['NEXT WEEK HOMEWORK YOU HAVE', 'Do you have homework next week?'], ['YOU SPELL YOUR NAME CAN', 'Can you spell your name?'],
    ['TEACHER YOU UNDERSTAND', 'Do you understand the teacher?'], ['WE WILL MEET NEXT WEEK FRIDAY', 'We will meet next week Friday.'], ['YOUR SIGN NOT CLEAR', 'Your signing is not clear.'],
    ['LAST WEEK I HERE', 'Last week I was here.'], ['NEXT YEAR I GO SCHOOL', 'Next year I will go to school.'],
  ],
  'gsl-09': [
    ['YOU TALKING ABOUT WHAT', 'What are you talking about?'], ['YOU ALWAYS SAD WHY', 'Why are you always sad?'], ['SCHOOL TOILET WHERE', 'Where is the school toilet?'],
    ['YOU WILL SEND ME WHEN', 'When will you send me?'], ['YOU HELP ME HOW', 'How can you help me?'], ['YOU WAIT MY MOTHER CAN YOU', 'Can you wait for my mother?'],
    ['IDEA GOOD', 'Is that a good idea?'], ['YOU COME BEFORE ME TOMORROW CAN YOU', 'Can you come before me tomorrow?'], ['YOU SIGN LANGUAGE WANT STOP LEARNING', 'Do you want to stop learning sign language?'],
    ['THEY (pointing) SAME', 'Are they the same?'], ['YOU ALWAYS TALKING IN CLASS', 'You are always talking in class.'], ['TOMORROW I WILL COME TIME 7 MORNING', 'I will come at 7 am tomorrow.'],
    ['YESTERDAY MY FATHER SENT ME', 'My father sent me yesterday.'], ['I HAVE GIVE TO MY MOTHER', 'I have given it to my mother.'], ['SIGN LANGUAGE SPOKEN LANGUAGE NOT SAME', 'Sign language is different from spoken language.'],
  ],
  'gsl-10': [
    ['YOU WILL BUY WHAT', 'What will you buy?'], ['MY GROUP PEOPLE WHERE', 'Where are my group members?'], ['MONEY YOU KEEP WHERE', 'Where did you keep the money?'],
    ['ME SIT WHERE', 'Where can I sit?'], ['ME SEE FROM HERE HOW', 'How can I see from here?'], ['YOUR AUNT SELL (person)', 'Is your aunt a trader?'],
    ['MY FATHER SCHOOL CONTROL CAN YOU', 'Can you control my father’s school?'], ['MONEY YOU HAVE', 'Do you have some money?'], ['MY UNCLE HAS PLENTY MONEY', 'My uncle has plenty of money.'],
    ['I NEED SOME TRAINING', 'I need some training.'], ['MAYBE AFTER SCHOOL I GO HOME', 'Maybe I will go home after school.'], ['I CAN’T SIT (down) AGAIN', 'I can’t sit down again.'],
  ],
};

export const sentenceCount = (lessonId: string) => SENTENCES[lessonId]?.length ?? 0;

export function sentenceQuestions(lessonId: string, random: () => number = Math.random): SignQuestion[] {
  const all = SENTENCES[lessonId] ?? [];
  return shuffled(all, random).map(([signed, english]) => ({
    ...choose(`${lessonId}:s:${signed}`, english, shuffled(all.filter((row) => row[1] !== english), random).slice(0, 3).map((row) => row[1]), random),
    ask: 'What does this mean in English?',
    lead: signed,
  }));
}

// ---------- The book's lesson exercises: "Watch the video and use it to select the correct answer" ----------
const EXERCISES: Readonly<Record<string, readonly [key: string, options: string]>> = {
  'gsl-41': ['ACBADBCADC', `
Thursday|Tuesday|Friday|Wednesday
His / hers|Your|Their|Our
Thursday|Friday|Tuesday|Saturday
This|That|Their|Them / they
Afternoon|Good|Morning|Day
Morning|Good|Day|Their
Yourself|Saturday|Sunday|We / us
Tuesday|T|Their|This
Monday|Wednesday|Sunday|Saturday
Our|Me / I|Yourself|We / us`],
  'gsl-42': ['DCBDDABCCABACCBCCBCDADDADDCDAC', `
Who|Where|Which|Why
Sign|Nice|Meet|Language
Fine|Like|Sign|When
Why|What|How|Nice
Where|That|This|Today
Colour|Blue|Brown|Yellow
Yesterday|Deaf|Tomorrow|Home
Sign|Language|When|Meet
White|Red|Black|Colour
Which|When|Where|Who
He is fine this morning.|I am fine this morning.|We are fine this morning.|They are fine this morning.
Where is she?|Who are you?|Who are they?|Who told you?
When are we meeting this morning?|Where are we meeting this morning?|When are we meeting this afternoon?|Where are we meeting this afternoon?
You sign nice.|I like sign language.|He likes sign language.|Do you like sign language?
Is the colour red?|Is the colour black?|Is the colour yellow?|Is the colour white?
She told me this morning.|She told me today.|She told me yesterday.|She said I am deaf.
Good morning|Good day|Good afternoon|Good evening
What is your name?|What is my name?|What is her name?|What are their names?
I like black colours.|I like white colours.|I like blue colours.|I like green colours.
I will meet you on Monday.|I will meet you on Tuesday.|I will meet you on Wednesday.|I will meet you on Friday.
Do I sign fine?|Do I sign nicely?|Do I sign well?|Do I speak nicely?
Do they have oranges?|Does she like oranges?|Do you have oranges?|Do you like oranges?
Where are the oranges?|What is the name of this orange?|Who said it is oranges?|Where are my oranges?
What colour does she like?|Which colour do I like?|Which colour do they like?|What colour will he like?
I met her yesterday.|I met them yesterday.|We are meeting tomorrow.|I will meet her tomorrow.
Sign your name.|Sign my name.|What is your name?|Your sign name is nice.
Who told you?|Who gave it to you?|Who will tell you?|Why did he tell you?
Which of them is bad?|Which of them is nice?|Which of them is hearing?|Which of them is deaf?
Is she deaf?|Is she hearing?|Is she good?|Can she speak?
Are you a deaf person?|Is he a deaf person?|Who is a deaf person?|Do you like deaf people?`],
  'gsl-43': ['DCBCADCABDABDABBCBBAADCDCACBCC', `
Person|People|Friend|Hate
Like|Hate|Love|Anger
Worry|Happy|Sad|Angry
Thanks|Good|Better|Bad
Go|Sign|Come|Can
Live / life|Happy|Teach|Feel
Good|Better|Tomorrow|Bad
Student|Learn|Teacher|Teach
Have|Can|Person|Anger
Fast|Slow|Again|Learn
Where is your friend?|Who is your friend?|Where is your friend going?|Which of them is your friend?
I am better today.|I am good today.|I am bad today.|I am alive today.
Is the teacher angry?|Is the teacher worried?|Is the teacher crying?|Is the teacher sad?
I will meet the student again.|I will meet the teacher again.|I will meet that person again.|I will meet my friend again.
Where do you work?|Are you a worker?|Can you work on that?|Do you have work?
Is the teacher bad?|Is the teacher good?|Is the student bad?|Is the student good?
Do you hate the teacher?|Do you love the teacher?|Do you like the teacher?|Do you love the student?
How is the feeling today?|How was the feeling yesterday?|I had that feeling yesterday.|I am feeling better today.
People like white colours.|People like blue colours.|The teacher likes yellow colours.|This guy likes yellow colours.
The student will learn that again.|The teacher will teach that again.|He will learn that again.|My friend will teach that again.
He is a bad person.|He is a bad friend.|I have a bad friend.|My friend is very bad.
I was worried yesterday.|I am worried today.|She was worried yesterday.|She is worried today.
I can work fast.|They can work fast.|He can work fast.|This is fast work.
Tomorrow I will go to work.|Yesterday I went to work.|I will come to you tomorrow.|Tomorrow I will work again.
I hate bad students.|I hate bad teachers.|The bad teacher hates me.|The bad boy hates me.
My best friend is sad.|My best friend is worried.|My best friend is angry.|My friend doesn’t cry.
Please sign that again.|Please sign fast for me.|Please sign slow again.|People sign slow.
The teacher was happy yesterday.|The student came here yesterday.|The teacher was worried yesterday.|The angry people came today.
You can go again.|I will come again.|He will go there again.|My friend will come again.
Please teach again.|Please sign again.|Please learn how to sign.|Please be a student.`],
  'gsl-44': ['ADCBBACADACACAABACDCCBCDBBCCAC', `
Many|All|Finish / done|Big
Space|Room|Office|House
Church|Office|Computer|House
Call|Contact|Touch|Ask
Chair|Table|Sit|Put
Much|Many|More|Most
Father|Born|Old / age|Mother
People|Many|Group|Family
Baby|Auntie|Uncle|Child
Family|Man|Born|Brother
I am 50 years old.|I am 20 years old.|I am 10 years old.|I am 100 years old.
Where are the children?|Where are the babies?|Who is your child?|Who is your brother?
Is your uncle in the house?|Is your auntie in the house?|Is your brother home?|Is your sister home?
My father has divorced my mother.|My father has not divorced my mother.|My parents are talking about divorce.|My parents taught me about divorce.
Are you done with the homework?|Can you finish with the homework?|I am done with the homework.|He will finish with the homework.
I will contact my father Monday.|I will contact my mother Monday.|She will contact my mother this Monday.|I will talk to her this Tuesday.
I love people’s families.|I like their families.|People have lovely families.|I love people in my family.
How many brothers do you have?|How many people are in your family?|How many sisters do you have?|Do you have a brother?
Will you marry her?|Will you marry me?|Are you married?|Please marry me.
I have 5 brothers and a sister.|I have big brothers and a sister.|I have a brother and 5 sisters.|I have five siblings.
I will marry on Friday.|I will marry on Saturday.|I will marry on Wednesday.|Did you marry on Saturday?
Who is your father?|Where is your father?|Is your father here?|Which one is your father?
Where is the nice table?|Where is the nice chair?|This is a nice table.|This is a nice chair.
Do you have a child?|How many children do you have?|Is he your child?|Do you know the child?
Is the woman a teacher?|Is your sister a teacher?|Is your auntie a teacher?|Is your uncle a teacher?
Is this your house?|Where is your house?|Who is in your house?|Which is your house?
Why are you different from your wife?|Why did you divorce your wife?|Why are they divorced?|Did you divorce your wife?
How big is your family?|Do you have a big family?|How is your wife?|Where is your family?
Where is the baby?|When did you give birth?|Were you born yesterday?|Where is the child?
Where is the blue table?|Where is the yellow chair?|Is that my yellow table?|Do you have a blue table?`],
  'gsl-45': ['ADBDACABCCDBBABCBBCABDDCDBCADC', `
Know|Think|Ask|Answer
School|House|Office|Class
Question|Answer|Ask|Talk
Here|Want|Big|All
Never|Yes|Can|Must
Answer|Know|Ask|Question
Favourite|Ask|Pray|Want
Write|Want|Book|Read
Small|Little|Happen|When
Where is your favourite teacher?|Do you have a favourite teacher?|Who is your favourite student?|Who is your favourite teacher?
Can you start the work again?|I have started the work already.|When are you starting the work again?|He has to start the work again.
My school is good.|My school is better.|My school is bad.|My school is best.
I have class again.|He is in class again.|You don’t have class again.|Do you have class again?
Where is my school book?|Who has written in my school book?|What is school book?|How much is the school book?
Can you read all the book tomorrow?|I read all the book yesterday.|Have you read all the book?|You have to read all the book tomorrow.
I told my mother yesterday.|I asked my mother yesterday.|I told my father yesterday.|I asked my father yesterday.
What did he say yesterday?|What happened yesterday?|When is it happening today?|What will happen tomorrow?
I don’t know your father.|I don’t know your mother.|I don’t know your parents.|I don’t know your uncle.
Can you read the question?|Do you know the question?|Can you write the question?|Can you answer that question?
When are we going to school again?|Why are you going to school again?|Where are you going to school again?|When are we going to read again?
Please think more about him.|Sorry, I think much about you.|Please, I have to think about it.|Sorry for thinking about me.
Is the book here?|Is the book big?|The book is not small.|Is the book small?
What is your answer?|What is your question?|Where is your answer?|Tell me your answer.
We need some blue books.|I must have some yellow books.|She needs some green books.|They have some white books.
Do you have class today?|Did you have class yesterday?|Is the class closed today?|When is your class today?
Read more books.|Read all your books.|Look at all the books.|The school has all your books.
The school has more computers.|The school computer is mine.|The school computers are many.|The school has books on computer.
I want the answer.|I don’t want to talk.|Give me an answer.|I don’t want to answer.
I don’t know the answer.|I don’t want the answer.|I don’t need the answer.|I know the question.
Are you from the house?|Where did you go last time?|Where are you going?|Where are you from?`],
  'gsl-46': ['AABDCBBCDDBCCDCBDCCAACBACCDBCC', `
Week|Now|Ask|Keep
Understand|Think|One|Know
This|Time|Than|That
Long|Time|Minute|Library
Live|Last|Late|Back
Add|Year|Hold|Get
Past|Last week|Last year|Late
Receive|Year|Add|With
Library|More|Keep|Visit
Hour|Than|Late|Minute
We will meet next week Friday.|We met last week Friday.|We will meet again on Friday.|They will meet next week Friday.
Can you spell my name?|Can you sign my name?|Can you spell your name?|Can you sign your name?
When will you buy the book?|You received the book yesterday.|When did you buy the book?|When did you receive the book?
Next week I will go to school.|Next year I will go to school.|Next month I will go to school.|Next time I will go to school.
Do you know the teacher?|Do you know the student?|Do you understand the teacher?|Do you think the teacher is good?
Will you play again?|Will you visit again?|Will you stay again?|Will you go again?
Where will you buy my book?|Where will you keep my book?|Where will you receive the book?|Where will you read my book?
Will you give me homework next week?|Will you keep your homework next week?|Will you do your homework next week?|Do you have homework next week?
Your time is not clear.|Your words are not clear.|Your signing is not clear.|Your name is not clear.
Where is the school library?|Will you visit the school library?|Which of them is the school library?|Have you visited the school library?
Last week I went there.|Last week they were here.|Last week I was here.|Next week I will be here.
Please visit me.|When will you visit me?|Will you visit me again?|Why don’t you visit me?
Does your school have a librarian?|What is the name of the school librarian?|Where is the school library?|Does your school have a library?
What church do you attend?|What school do you attend?|What is your favourite school?|What church does your family attend?
I will play with you again.|They will play with you again.|I must play again.|Playing again is necessary.
Where did you go last month?|Where did you go yesterday?|Where did you go last year?|Where did you go last time?
Are you done reading?|Are you done schooling?|Are you done writing?|I am done reading.
What work do you do?|Where will you work in future?|What work will you do tomorrow?|What work do you like most?
It is obvious your friend is not good.|It is obvious my teacher is not good.|It is obvious the student is not good.|It is obvious your parents are bad.
Will you visit me?|Will you keep it with me?|Will you get it for me?|Will you play with me?`],
  'gsl-47': ['ADBDBDDABDBDCACCCCABABACCCBDDC', `
Same|Take|And|After
Give|Before|Put|After
Call / summon|Wait|Come|Hold
Take|Put|Out|Stop
Rotate|Always|Turn|About
Call / summon|Send|Take|Help
Wait|Different|Near|Before
Think|Idea|For|Because
Stop|Some|Cut|Different
For|Because|Think|Idea
I gave it to my father yesterday.|I gave it to my mother yesterday.|I will give it to my mother tomorrow.|He gave it to my wife yesterday.
Have you sent them?|I have been sent.|Will you send me?|I will send it to him.
I like that good idea.|That idea is very good.|Is that a good idea?|I have a very good idea.
Why are you always sad?|Who is always sad?|Why are you always talking about sadness?|Why is the girl sad?
I will come at 7 pm tomorrow.|I will come at 7 am tomorrow.|He came yesterday at 7 pm.|I will go today at 7 pm.
Can you find my book?|I have to find your book.|They have found your book.|He never found my book.
Do you want to help me?|Can I help you?|Who wants to help me?|Why do you want to help her?
Who are you talking about?|Who are you talking to?|What are you telling me?|When are we talking about that?
Sign language is the same as spoken language.|Sign language is different from spoken language.|Sign language is better than spoken language.|Sign language is different.
Where is the school toilet?|Do you have a toilet in the school?|Who is going to the school toilet?|When are you going to the school toilet?
He will never talk in class again.|Do not talk in class.|You are always talking in class.|You never talk in class.
The book is under the table.|The book is on the chair.|Take the book to the table.|Put the book on the table.
I will not accept that.|Can you accept that?|Do you have to accept that?|He will not accept this.
My father’s room is dirty.|His room is very dirty.|My parents’ room is not dirty.|The room for my parents is dirty.
Keep learning sign language.|He has stopped learning sign language.|Do you want to start learning sign language?|Do you want to stop learning sign language?
Call my brother for me today.|I have to call my sister today.|I called your brother yesterday.|I can call your sister tomorrow.
What happened after you got home?|What happened at home?|Where is your home?|Tell me what happened to you.
Please come and talk to my sister.|Please wait and talk to my brother.|Please wait and talk to my sister.|Please call and talk to my sister.
Where is the boy’s home?|Send the boy to his house.|Send the girl to my house.|I sent the boy to my home.
Take the student’s books home.|Take the same books to the students.|Buy different books for the students.|Buy the same books for the students.`],
};

/** The exercise's questions in the order of its video. */
export function exerciseQuestions(lessonId: string): SignQuestion[] {
  const exercise = EXERCISES[lessonId];
  if (!exercise) return [];
  return exercise[1].trim().split('\n').map((line, index) => ({
    id: `${lessonId}:q${index + 1}`,
    ask: `Question ${index + 1}: what is being signed in the video?`,
    options: line.split('|'),
    answer: 'ABCD'.indexOf(exercise[0][index]),
  }));
}

// ---------- Facts: [question, right answer, three wrong ones, why] ----------
type Fact = readonly [ask: string, right: string, wrong: readonly [string, string, string], why?: string];
/** The slides on deafness are not in any video: they have their own place on the page. */
export const DEAFNESS = 'deafness';

const FACTS: Readonly<Record<string, readonly Fact[]>> = {
  [DEAFNESS]: [
    ['Which range of frequencies can humans hear?', '20 Hz to 20,000 Hz', ['2 Hz to 2,000 Hz', '200 Hz to 200,000 Hz', '1,000 Hz to 50,000 Hz'], 'We hear best from 1,000 to 5,000 Hz, where human speech is centred.'],
    ['Human speech is centred in which range, where we hear best?', '1,000 to 5,000 Hz', ['20 to 200 Hz', '200 to 500 Hz', '10,000 to 20,000 Hz']],
    ['What are sounds below the range of human hearing called?', 'Infrasound', ['Ultrasound', 'Monosound', 'Undertone'], 'Sounds above the range are ultrasound.'],
    ['Which loudness is within the normal hearing threshold?', '0 to 25 dB', ['26 to 40 dB', '41 to 55 dB', '56 to 70 dB'], 'Hearing loss starts above 25 dB.'],
    ['A hearing threshold of 35 dB is which degree of hearing loss (WHO)?', 'Mild', ['Moderate', 'Severe', 'Profound'], 'Mild is 26 to 40 dB.'],
    ['A hearing threshold of 50 dB is which degree of hearing loss (WHO)?', 'Moderate', ['Mild', 'Moderately severe', 'Profound'], 'Moderate is 41 to 55 dB.'],
    ['Which hearing threshold is moderately severe hearing loss (WHO)?', '56 to 70 dB', ['26 to 40 dB', '41 to 55 dB', '71 to 90 dB'], 'Moderate is 41 to 55 dB and severe is 71 to 90 dB.'],
    ['A hearing threshold of 80 dB is which degree of hearing loss (WHO)?', 'Severe', ['Mild', 'Moderately severe', 'Profound'], 'Severe is 71 to 90 dB.'],
    ['A hearing threshold above 91 dB is which degree of hearing loss (WHO)?', 'Profound', ['Moderate', 'Moderately severe', 'Severe']],
    ['Who is described as deaf, in the medical sense?', 'Someone who cannot understand speech by sound alone', ['Someone who understands speech only with a hearing aid', 'Someone who has a mild loss of hearing in one ear', 'Someone who can hear speech but cannot speak at all'], 'With or without hearing aids or other devices; they depend on visual communication.'],
    ['How do people who are hard of hearing usually communicate?', 'Through spoken language', ['Through sign language only', 'Through writing only', 'Through an interpreter'], 'They can benefit from hearing aids, cochlear implants and captioning.'],
    ['Which is the leading cause of deafness?', 'Exposure to noise', ['Trauma to the head', 'Rubella in pregnancy', 'Mumps in childhood']],
    ['Which of these is a congenital cause of deafness?', 'Rubella during pregnancy', ['Otitis media in childhood', 'Fluid behind the eardrum', 'Long exposure to noise'], 'The others are acquired.'],
    ['Which of these is an acquired cause of deafness?', 'Otitis media', ['Family history', 'Rh factor', 'Maternal diabetes'], 'Otitis media is an infection of the ear. The others act before birth.'],
    ['A person lost their hearing after learning to speak. What is this called?', 'Post-lingual deafness', ['Pre-lingual deafness', 'Congenital deafness', 'Central deafness'], 'Most people with hearing loss have post-lingual deafness.'],
    ['Which is typical of prelingual deafness?', 'Slow development of language', ['Loss of a language already spoken', 'Hearing that returns with age', 'Deafness that starts in old age'], 'The person was born deaf or lost hearing in infancy.'],
    ['Which hearing loss comes from disease or obstruction in the outer or middle ear?', 'Conductive', ['Sensorineural', 'Central', 'Mixed'], 'Medical or surgical treatment can help, and so can hearing aids.'],
    ['Which hearing loss comes from damage to the hair cells of the inner ear or their nerves?', 'Sensorineural', ['Conductive', 'Central', 'Mixed'], 'It ranges from mild to profound.'],
    ['Why may a hearing aid not help in sensorineural hearing loss?', 'Louder sounds may still be distorted', ['The outer ear is always fully blocked', 'The eardrum has always burst', 'The loss is always a mild one'], 'It often affects some frequencies more than others.'],
    ['Which statement about conductive hearing loss is right?', 'It affects all frequencies evenly', ['It affects only high frequencies', 'It always gives a profound loss', 'It cannot be treated by any surgery'], 'It does not result in severe losses.'],
    ['Damage to the nerves or nuclei of the central nervous system gives which hearing loss?', 'Central', ['Mixed', 'Conductive', 'Sensorineural'], 'The damage is in the pathways to the brain or in the brain itself.'],
    ['What is mixed hearing loss?', 'Conductive and sensorineural loss together', ['Conductive and central loss taking turns', 'Loss in one ear, then in the other', 'Loss that comes and goes with ear infections']],
    ['What does “Deaf” with a capital D mean?', 'Deafness as a cultural identity', ['Deafness that is very profound', 'Deafness present from birth', 'Deafness in both of the ears'], 'A small “d” is for the physical absence of hearing.'],
    ['Which of these terms should be avoided?', 'Deaf and dumb', ['Hard of hearing', 'Deaf person', 'Deaf signer'], '“Deaf and mute” and “stone deaf” should be avoided too.'],
    ['A wheelchair or glasses that go with the person belong to which environment?', 'Micro-environment', ['Meso-environment', 'Macro-environment', 'Social environment']],
    ['Policies, laws and the attitudes of a whole society belong to which environment?', 'Macro-environment', ['Micro-environment', 'Meso-environment', 'Personal environment']],
    ['Transport and the attitudes of others nearby belong to which environment?', 'Meso-environment', ['Micro-environment', 'Macro-environment', 'Personal environment']],
    ['What is an impairment?', 'A loss or abnormality of a body structure or function', ['A barrier in the environment that a person must face', 'A negative attitude of society towards a person', 'A limit on the activities a person can do because of attitudes'], 'Disability comes from the impairment meeting personal and environmental barriers.'],
    ['Which statement about sign languages is right?', 'They are real languages with their own grammar', ['They are spoken languages shown with the hands', 'They are one language shared by the whole world', 'They are sets of gestures that have no grammar'], 'There are hundreds of sign languages; none is universal.'],
    ['Which sign language did Ghanaian Sign Language come from?', 'American Sign Language', ['British Sign Language', 'Nigerian Sign Language', 'Australian Sign Language']],
    ['ASL and the Sign Language of the Netherlands came from which language?', 'French Sign Language', ['British Sign Language', 'Irish Sign Language', 'Swedish Sign Language']],
    ['Which sign languages are related to British Sign Language?', 'New Zealand and Australian', ['American and Netherlands', 'French and Irish', 'Ghanaian and American']],
    ['Which sign language is native to a village in the Eastern Region of Ghana?', 'Adamorobe Sign Language', ['Ghanaian Sign Language', 'American Sign Language', 'French Sign Language'], 'The village is Adamorobe; the language is called AdaSL.'],
    ['Who is known as the father of sign language and deaf education in Ghana?', 'Andrew Foster', ['Richard Adade', 'Thomas Gallaudet', 'Laurent Clerc'], 'A deaf Black American who came to Ghana in 1957.'],
    ['When did Andrew Foster come to Ghana?', '1957', ['1947', '1966', '1987'], 'He died in a plane crash in 1987.'],
    ['What is the official standing of Ghanaian Sign Language?', 'It is not yet recognised as an official language', ['It has been an official language since 1957', 'It is official only in the Eastern Region', 'It is official only in the schools for deaf children']],
    ['Which view of deafness is linked with doctors and advises surgery?', 'The medical view', ['The social view', 'The cultural-linguistic view', 'The national view']],
    ['Which view sees Deaf people as a minority culture with their own language?', 'The cultural-linguistic view', ['The medical view', 'The social view', 'The audiological and surgical view']],
    ['What does a health worker gain most from learning sign language?', 'Talking directly with deaf clients', ['Treating hearing loss without tests', 'Replacing the need for hearing aids', 'Teaching deaf clients how to speak'], 'It breaks the communication barrier between health workers and deaf clients.'],
  ],
  'gsl-31': [
    ['How many hand shapes does the manual alphabet use for its 26 letters?', '22', ['18', '24', '26'], 'Some letters share a hand shape and differ in direction or movement.'],
    ['Which two letters have the same hand shape, turned a different way?', 'H and U', ['A and B', 'C and F', 'E and W'], 'So do K and P, G and L, and I and J.'],
    ['Which letters are signed with a movement?', 'J and Z', ['A and S', 'M and N', 'B and D']],
    ['Which hand should you sign the alphabet with?', 'Your dominant hand', ['Always the right hand', 'Always the left hand', 'Each hand in turn']],
  ],
  'gsl-33': [
    ['What is fingerspelling?', 'Spelling a word with the signs for its letters', ['Signing a word with the one sign for its meaning', 'Drawing a word’s letters in the air', 'Writing a word on the palm of the hand'], 'It is used for names, places and technical words.'],
    ['When may your hand bounce while fingerspelling?', 'When a letter comes twice in a row', ['After every vowel in the word', 'At the start of each new word you spell', 'Whenever you spell quickly']],
    ['Where should you look while fingerspelling?', 'At your viewer', ['At your hand', 'At the floor', 'At your other hand'], 'Keep eye contact, and do not block your face.'],
    ['Which way should your palm face for most letters?', 'Outward', ['Inward', 'Upward', 'Downward'], 'G, H, J, P and Q need a different direction.'],
    ['You are spelling two words. What should you do with your hands?', 'Use the same hand for both words', ['Change hands between the words', 'Use both of your hands at once', 'Move the hand along as you spell']],
    ['You are spelling a word your viewer has not met. How should you spell it?', 'Slowly at first, then faster', ['Fast at first, then slowly', 'As fast as you possibly can sign', 'With the face covered'], 'Slow and clear is better than fast and sloppy.'],
    ['You do not know a sign. What can you do?', 'Spell the word and ask “sign how”', ['Say the word loudly and then wait', 'Make up a new sign for the word', 'Leave the word out completely']],
  ],
  'gsl-01': [
    ['How do you sign possession, such as “your” or “their”?', 'With the flat hand', ['With the index finger', 'With the fist', 'With the thumb'], '“You” and “they” use the index finger.'],
  ],
  'gsl-03': [
    ['What should your eyebrows do when you ask a yes/no question?', 'Go up', ['Go down', 'Stay still', 'Go up, then down'], 'The eyes widen and the head or body may tilt forward.'],
    ['What should your eyebrows do when you ask who, what, when, where, how or why?', 'Go down', ['Go up', 'Stay still', 'Go up, then down']],
  ],
  'gsl-04': [
    ['Which words does Ghanaian Sign Language leave out?', 'Articles and forms of “be”', ['Verbs and their subjects', 'Question words and names', 'Words for the time and the place'], 'There is no sign for a, an, the, am, is or are in the sentence.'],
    ['Where does the time go in a sentence about the past or the future?', 'At the beginning', ['At the end', 'After the verb', 'After the object'], 'For example: YESTERDAY I GO HOME.'],
    ['Which sign turns “teach” into “teacher” and “learn” into “student”?', 'The person sign', ['The plural sign', 'The question sign', 'The possessive sign'], 'Not every word for a person uses it: “doctor” does not.'],
    ['How do you sign “very sad”?', 'Sign “sad” with more force and expression', ['Sign “sad” with the other hand, then nod', 'Sign “sad” before the word “I”', 'Spell “very” before every sign']],
    ['You sign “give”, moving from your body towards your friend. What does it mean?', 'I give you', ['You give me', 'He gives me', 'They give us'], 'The direction shows who does it and who receives it.'],
    ['Which of these is a plain verb, which does not change direction?', 'Love', ['Help', 'Show', 'Teach']],
  ],
  'gsl-05': [
    ['Which sign is used to say that you do not have something?', 'NONE', ['NOT', 'NEVER', 'NO'], 'For example: BOOK I HAVE NONE.'],
    ['What usually goes with the signs NOT and NONE?', 'Shaking the head', ['Nodding the head', 'Raising the eyebrows', 'Closing the eyes']],
    ['Which of these is a non-manual marker?', 'A facial expression', ['A hand shape', 'A palm direction', 'A fingerspelled word'], 'So are tilting the head, raising the shoulders and mouthing.'],
  ],
  'gsl-06': [
    ['Which classifier hand shows small, round things?', 'F', ['B', 'C', 'V'], 'B is for flat things, C for thick or round, pole-like things.'],
    ['Which classifier hand, upside down, shows a person walking?', 'V', ['B', 'C', 'F']],
    ['Which classifier hand shows rope-like or twisted things?', 'R', ['B', 'F', 'L']],
  ],
  'gsl-08': [
    ['Which is one way to make a sign plural?', 'Repeat the sign', ['Sign it with the left hand', 'Sign it with eyes closed', 'Sign it before the verb'], 'You can also add a number, a quantifier or a classifier.'],
  ],
  'gsl-09': [
    ['How many parameters make up a sign?', 'Five', ['Three', 'Four', 'Seven'], 'Hand shape, location, palm orientation, movement and non-manual features.'],
    ['What is an iconic sign?', 'A sign that looks like what it means', ['A sign that is spelled letter by letter', 'A sign that has two or more meanings', 'A sign that needs only one hand'], '“House” and “tree” are iconic; “easy” and “morning” are arbitrary.'],
    ['Where is the signing space?', 'From the waist to just above the head', ['From the knees up to the shoulders', 'From the chin up to well above the head', 'From the waist down to the knees']],
    ['One parameter of a sign is changed. What usually happens?', 'The meaning changes', ['Nothing changes', 'It becomes a letter', 'It becomes a question']],
  ],
  'gsl-10': [
    ['What is an initialised sign?', 'A sign made with the first letter of the word', ['A sign made at the start of a sentence', 'A sign that shows the name of the signer', 'A sign that every beginner learns first'], '“Family” is signed with the “F” hand.'],
    ['“Family” and “organisation” are the same basic sign. What is different?', 'The hand shape', ['The movement', 'The place', 'The speed'], '“Organisation” uses the “O” hand and “family” the “F” hand.'],
  ],
};

export const factCount = (id: string) => FACTS[id]?.length ?? 0;

export function factQuestions(id: string, random: () => number = Math.random): SignQuestion[] {
  return shuffled(FACTS[id] ?? [], random).map(([ask, right, wrong, why]) => ({ ...choose(`${id}:f:${ask}`, right, wrong, random), ask, ...(why ? { why } : {}) }));
}
