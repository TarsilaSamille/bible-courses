import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Reporting speech, and asking'),
  subtitle: T('λέγει ὅτι…; τίς; ποῦ; πῶς;'),
  section: T('The sentence'),
  bibleRef: ['JHN.4.19', 'MRK.8.29', 'MRK.4.38', '1CO.12.29', 'JHN.4.1'],
  body: C(`There are two ways of reporting what someone said or thought.

## With {ὅτι}

{θεωρῶ ὅτι προφήτης εἶ σύ} "I see that you are a prophet". Greek keeps the tense of the original words. John 4:1 says that the Pharisees {ἤκουσαν… ὅτι Ἰησοῦς… βαπτίζει}: the verb is present, but we say "heard that Jesus was baptizing".

{ὅτι} can also open a direct quotation. Then it works like quotation marks and is not translated.

## With an infinitive

{τίνα με λέγετε εἶναι;} "who do you say that I am?". The subject of the infinitive is {με}, accusative, and {τίνα} matches its case.

## Question words

{τίς} "who?", {τί} "what? why?", {ποῦ} "where?", {πῶς} "how?", {πότε} "when?", {πόθεν} "from where?".

## Which answer is expected?

With {οὐ}, the question expects "yes": {οὐ μέλει σοι;} "don't you care?". With {μή}, it expects "no": {μὴ πάντες ἀπόστολοι;} "are all apostles?", that is, "not all are, are they?".`),
  vocab: [
    V('τίς', 'τίς', 'who? which?'),
    V('ποῦ', 'ποῦ', 'where?'),
    V('πῶς', 'πῶς', 'how?'),
    V('πότε', 'πότε', 'when?'),
    V('πόθεν', 'πόθεν', 'from where?'),
    V('θεωρέω', 'θεωρέω', 'to see, to perceive'),
    V('μέλει', 'μέλει', 'it matters'),
    V('ἀπόστολος', 'ἀπόστολος', 'apostle, messenger'),
    V('διδάσκαλος', 'διδάσκαλος', 'teacher'),
    V('ἀπόλλυμι', 'ἀπόλλυμι', 'to destroy; to perish'),
  ],
  rules: [
    { n: '1', text: T('After {ὅτι}, Greek keeps the tense of the original words.') },
    { n: '2', text: T('Question with {οὐ}: expects "yes". With {μή}: expects "no".') },
    { n: '3', text: T('{τίς} with an acute asks; {τις} without an accent is "someone, some".') },
  ],
  notes: [
    { label: T('{Μήτι}, the hesitant question'), text: T('{μήτι} usually expects "no" but can show doubt. The Samaritan woman says in John 4:29: {μήτι οὗτός ἐστιν ὁ Χριστός;} "could this be the Christ?". The tone is that of someone beginning to consider the idea.') },
  ],
  examples: [
    { text: 'κύριε, θεωρῶ ὅτι προφήτης εἶ σύ', translit: 'kyrie, theōrō hoti prophētēs ei sy', gloss: T('Sir, I see that you are a prophet.') },
    { text: 'ὑμεῖς δὲ τίνα με λέγετε εἶναι;', translit: 'hymeis de tina me legete einai?', gloss: T('But you, who do you say that I am?') },
    { text: 'διδάσκαλε, οὐ μέλει σοι ὅτι ἀπολλύμεθα;', translit: 'didaskale, ou melei soi hoti apollymetha?', gloss: T('Teacher, don\'t you care that we are perishing?') },
    { text: 'μὴ πάντες ἀπόστολοι;', translit: 'mē pantes apostoloi?', gloss: T('Are all apostles?') },
  ],
  tables: [
    { caption: T('τίς, τί: who? what?'), head: [T('Case'), T('Masculine and feminine'), T('Neuter')], rows: [[T('nominative singular'), 'τίς', 'τί'], [T('genitive singular'), 'τίνος', 'τίνος'], [T('dative singular'), 'τίνι', 'τίνι'], [T('accusative singular'), 'τίνα', 'τί'], [T('nominative plural'), 'τίνες', 'τίνα'], [T('genitive plural'), 'τίνων', 'τίνων'], [T('dative plural'), 'τίσι(ν)', 'τίσι(ν)'], [T('accusative plural'), 'τίνας', 'τίνα']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which answer does {μὴ πάντες προφῆται;} expect?'), options: [T('yes'), T('someone\'s name'), T('no')], answer: 2, explanation: T('A question with {μή} expects "no": not all are prophets.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in "where?": "___ ἐστιν ὁ βασιλεύς;" ("where is the king?").'), answer: 'ποῦ', hint: T('It begins with {π} and has a circumflex.'), explanation: T('{ποῦ} asks about place; {πῶς} asks about manner.') },
    { kind: 'choose', prompt: T('In {τίνα με λέγετε εἶναι;}, why is {με} accusative?'), options: [T('It is the subject of {λέγετε}.'), T('It shows possession.'), T('It is the subject of the infinitive {εἶναι}.')], answer: 2, explanation: T('The subject of an infinitive is accusative: "that I am". The subject of {λέγετε} is "you".') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'τίς', b: T('who?') }, { a: 'πῶς', b: T('how?') }, { a: 'πόθεν', b: T('from where?') }, { a: 'πότε', b: T('when?') }], answer: [0, 1, 2, 3], explanation: T('Three of them begin with {π}; the ending helps to tell them apart: {-θεν} shows origin.') },
  ],
};
