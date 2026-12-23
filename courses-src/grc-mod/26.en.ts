import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Negation'),
  subtitle: T('δεν, μην, όχι, τίποτα'),
  section: T('Adverbs and negation'),
  bibleRef: ['JHN.15.5'],
  body: C(`Greek has three words for "no" and "not", each with its place.

## δεν

It denies a fact, in any tense, and comes before everything that goes with the verb: {δεν γράφω}, {δεν έγραψα}, {δεν έχω γράψει}, {δεν θα γράψω}, {δεν το ξέρω}.

## μη, μην

It goes with {να}, with prohibitions and with {ας}: {να μην πάω}, {Μη φοβάστε!}, {ας μην πάμε}. Write {μην} before a vowel and before {κ}, {π}, {τ}, {ξ}, {ψ}, and usually {μη} elsewhere.

## όχι

It is the answer: {Όχι, ευχαριστώ} "No, thank you". It also denies a single word: {όχι εγώ} "not I".

## Nobody, nothing, never

{κανένας} or {κανείς} "nobody", {τίποτα} "nothing", {ποτέ} "never", {πουθενά} "nowhere". In a sentence they also need {δεν}, where standard English avoids two negatives: {Δεν ξέρω τίποτα} "I know nothing", {Δεν ήρθε κανείς} "nobody came". On their own, as an answer, they are enough: {Τίποτα}.

## Neither, nor

{ούτε … ούτε}: {Δεν έχω ούτε ψωμί ούτε νερό} "I have neither bread nor water".`),
  vocab: [
    V('όχι', 'όχι', 'no, as an answer'),
    V('κανένας', 'κανένας', 'nobody, no'),
    V('κανείς', 'κανένας', 'nobody'),
    V('τίποτα', 'τίποτα', 'nothing'),
    V('πουθενά', 'πουθενά', 'nowhere'),
    V('ούτε', 'ούτε', 'neither, nor'),
    V('καταλαβαίνω', 'καταλαβαίνω', 'to understand'),
    V('φόβος', 'φόβος', 'fear'),
    V('τέλος', 'τέλος', 'end'),
    V('πια', 'πια', 'any more, with δεν'),
  ],
  rules: [
    { n: '1', text: T('Fact: {δεν}. Wish and command: {μη}, {μην}. Answer: {όχι}.') },
    { n: '2', text: T('Order: {δεν} + {θα} + pronoun + verb.') },
    { n: '3', text: T('{τίποτα}, {κανείς}, {ποτέ} in a sentence need {δεν}.') },
  ],
  notes: [
    { label: T('Where δεν comes from'), text: T('{δεν} is what is left of ancient {οὐδέν} "nothing". In John 15:5 we see the whole word, next to another negative: {οὐ δύνασθε ποιεῖν οὐδέν} "you can do nothing".') },
  ],
  examples: [
    { text: 'χωρὶς ἐμοῦ οὐ δύνασθε ποιεῖν οὐδέν', translit: 'khorís emú u dhínasthe piín udhén', gloss: T('Ancient Greek: Without me you can do nothing.') },
    { text: 'Χωρίς εμένα δεν μπορείτε να κάνετε τίποτα.', translit: 'khorís eména dhen boríte na kánete típota', gloss: T('Today\'s Greek: Without me you can do nothing.') },
    { text: 'Δεν θα σε ξεχάσω ποτέ.', translit: 'dhen tha se ksekháso poté', gloss: T('I will never forget you.') },
  ],
  tables: [
    { caption: T('Where "not" stands'), head: [T('Tense'), T('Affirmative'), T('Negative')], rows: [[T('present'), 'γράφω', 'δεν γράφω'], [T('aorist'), 'έγραψα', 'δεν έγραψα'], [T('future'), 'θα γράψω', 'δεν θα γράψω'], [T('perfect'), 'έχω γράψει', 'δεν έχω γράψει'], [T('with να'), 'να γράψω', 'να μη γράψω'], [T('command'), 'γράψε', 'μη γράψεις']] },
  ],
  exercise: { kind: 'choose', prompt: T('"I will not go" is:'), options: [T('Θα δεν πάω.'), T('Μη θα πάω.'), T('Δεν θα πάω.')], answer: 2, explanation: T('{δεν} comes before {θα}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "___ καταλαβαίνω τίποτα" ("I understand nothing").'), answer: 'δεν', hint: T('It denies a fact, in the present.'), explanation: T('{τίποτα} in a sentence comes with {δεν}.') },
    { kind: 'choose', prompt: T('Someone asks {Θέλεις νερό;}. To refuse, you say:'), options: [T('Δεν, ευχαριστώ.'), T('Μην, ευχαριστώ.'), T('Όχι, ευχαριστώ.')], answer: 2, explanation: T('As an answer, "no" is {όχι}; {δεν} and {μην} need a verb.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'κανείς', b: T('nobody') }, { a: 'τίποτα', b: T('nothing') }, { a: 'ποτέ', b: T('never') }, { a: 'πουθενά', b: T('nowhere') }], answer: [0, 1, 2, 3], explanation: T('They speak of person, thing, time and place.') },
  ],
};
