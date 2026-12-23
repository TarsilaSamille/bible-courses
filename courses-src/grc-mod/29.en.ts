import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Word order and conjunctions'),
  subtitle: T('και, αλλά, ότι, γιατί, αν'),
  section: T('The sentence'),
  bibleRef: ['JHN.21.16'],
  body: C(`Endings show who acts and who receives, so word order is quite free. It serves to give emphasis.

## The common order

Subject, verb, object: {Ο Ιωάννης έγραψε το βιβλίο}. The verb can come first, especially when telling an event: {Ήρθε ο Κύριος} "the Lord came".

## The object in front

When you begin with an object that is already known, a short pronoun repeats it: {Το βιβλίο το έγραψε ο Ιωάννης} "the book was written by John".

## Joining

{και} "and", {αλλά} "but", {όμως} "however", {ή} "or".

## Explaining

{γιατί} and {επειδή} "because", {για να} "in order to", {αν} "if", {όταν} "when", {ενώ} "while, although".

{Ήρθε για να μας σώσει} "he came to save us". {Αν θέλεις, έλα} "if you want, come".

## Saying that

After "know, say, believe", a fact comes with {ότι} or {πως}: {Πιστεύω ότι ζει} "I believe that he lives". A wish comes with {να}: {Θέλω να ζήσει} "I want him to live".`),
  vocab: [
    V('αλλά', 'αλλά', 'but'),
    V('όμως', 'όμως', 'however'),
    V('ή', 'ή', 'or'),
    V('επειδή', 'επειδή', 'because'),
    V('αν', 'αν', 'if'),
    V('ενώ', 'ενώ', 'while, although'),
    V('ότι', 'ότι', 'that, after "know"'),
    V('πως', 'πως', 'that, after "say"'),
    V('λοιπόν', 'λοιπόν', 'so, well then'),
    V('αλήθεια', 'αλήθεια', 'truth'),
  ],
  rules: [
    { n: '1', text: T('Fact: {ότι} or {πως}. Wish or possibility: {να}.') },
    { n: '2', text: T('Known object in front: a pronoun repeats it.') },
    { n: '3', text: T('Purpose: {για να} + verb.') },
  ],
  notes: [
    { label: T('One word for question and answer'), text: T('{γιατί} is both "why?" and "because": {Γιατί κλαις; Γιατί φοβάμαι} "Why are you crying? Because I am afraid". {επειδή} serves only for the answer.') },
  ],
  examples: [
    { text: 'σὺ οἶδας ὅτι φιλῶ σε', translit: 'si ídhas óti filó se', gloss: T('Ancient Greek, with the same ὅτι: You know that I love you.') },
    { text: 'Το γράμμα το διάβασαν οι αδελφοί.', translit: 'to ghráma to dhyávasan i adhelfí', gloss: T('The letter was read by the brothers.') },
    { text: 'Χαίρομαι γιατί είστε εδώ.', translit: 'khérome yatí íste edhó', gloss: T('I am glad because you are here.') },
  ],
  tables: [
    { caption: T('Conjunctions'), head: [T('Word'), T('Meaning'), T('Example')], rows: [['αλλά', T('but'), 'θέλω, αλλά δεν μπορώ'], ['επειδή', T('because'), 'έφυγε επειδή φοβόταν'], ['για να', T('in order to'), 'ήρθε για να δει'], ['αν', T('if'), 'αν θέλεις, έλα'], ['ότι', T('that'), 'ξέρω ότι ζει']] },
  ],
  exercise: { kind: 'choose', prompt: T('"I know that God loves me" is:'), options: [T('Ξέρω να ο Θεός με αγαπάει.'), T('Ξέρω αν ο Θεός με αγαπάει.'), T('Ξέρω ότι ο Θεός με αγαπάει.')], answer: 2, explanation: T('After "know", the fact comes with {ότι}; {αν} would be "if".') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "___ θέλεις, μπορείς να έρθεις" ("if you want, you can come").'), answer: ['αν', 'εάν'], hint: T('Condition, a two-letter word.'), explanation: T('{αν} introduces the condition; there is also the form {εάν}.') },
    { kind: 'choose', prompt: T('In {Το ψωμί το έφαγε ο Πέτρος}, the second {το} is:'), options: [T('the article of Peter'), T('the subject of the sentence'), T('a pronoun repeating "bread"')], answer: 2, explanation: T('An object in front is picked up by a short pronoun before the verb.') },
    { kind: 'match', prompt: T('Match the parts of the sentence.'), pairs: [{ a: 'Κλαίει', b: 'επειδή φοβάται' }, { a: 'Πάω στην πόλη', b: 'για να βρω ψωμί' }, { a: 'Ξέρω', b: 'ότι είσαι εδώ' }, { a: 'Αν θέλεις,', b: 'έλα μαζί μας' }], answer: [0, 1, 2, 3], explanation: T('Each conjunction asks for a meaning: cause, purpose, fact; after the condition comes the invitation.') },
  ],
};
