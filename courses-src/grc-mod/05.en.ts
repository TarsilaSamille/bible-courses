import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('The present in -ω'),
  subtitle: T('γράφω, διαβάζω, πιστεύω'),
  section: T('The verb'),
  bibleRef: ['JHN.9.25', 'MRK.4.37'],
  body: C(`If you know {έχω}, you already know the present of hundreds of verbs. Take off {-ω} and add the ending of the person.

## The endings

{γράφω} (ghráfo) "I write", {γράφεις} (ghráfis), {γράφει} (ghráfi), {γράφουμε} (ghráfume), {γράφετε} (ghráfete), {γράφουν} (ghráfun). The accent stays on the same syllable in every person.

## I write, I am writing

The Greek present covers both ideas: {διαβάζω} (dhyavázo) is "I read" and also "I am reading". The context decides.

## Verbs to remember

{πιστεύω} (pistévo) "I believe", {βλέπω} (vlépo) "I see", {θέλω} (thélo) "I want", {ξέρω} (kséro) "I know", {μένω} (méno) "I live, I stay", {κάνω} (káno) "I do, I make".

## They write

For "they", conversation accepts {γράφουν} and {γράφουνε} (ghráfune).

## In a sentence

{Ο μαθητής γράφει} "the disciple writes". {Οι μαθητές γράφουν} "the disciples write". A neuter plural also takes a plural verb: {τα παιδιά διαβάζουν} (ta pedhyá dhyavázun) "the children read".`),
  vocab: [
    V('γράφω', 'γράφω', 'to write (ghráfo)'),
    V('διαβάζω', 'διαβάζω', 'to read (dhyavázo)'),
    V('πιστεύω', 'πιστεύω', 'to believe (pistévo)'),
    V('βλέπω', 'βλέπω', 'to see (vlépo)'),
    V('θέλω', 'θέλω', 'to want (thélo)'),
    V('ξέρω', 'ξέρω', 'to know (kséro)'),
    V('μένω', 'μένω', 'to live, to stay (méno)'),
    V('κάνω', 'κάνω', 'to do, to make (káno)'),
    V('τώρα', 'τώρα', 'now (tóra)'),
    V('σήμερα', 'σήμερα', 'today (símera)'),
  ],
  rules: [
    { n: '1', text: T('Present endings: {-ω}, {-εις}, {-ει}, {-ουμε}, {-ετε}, {-ουν}.') },
    { n: '2', text: T('The same present serves for "I write" and "I am writing".') },
    { n: '3', text: T('Neuter plural subject, plural verb: {τα παιδιά γράφουν}.') },
  ],
  notes: [
    { label: T('Different from ancient Greek'), text: T('In Mark 4:37 "the waves", a neuter plural, has a singular verb: {τὰ κύματα ἐπέβαλλεν}. That was an ancient habit. In today\'s Greek the verb is plural.') },
  ],
  examples: [
    { text: 'Τώρα βλέπω.', translit: 'tóra vlépo', gloss: T('Now I see.') },
    { text: 'τυφλὸς ὢν ἄρτι βλέπω', translit: 'tiflós on árti vlépo', gloss: T('Ancient Greek, with the same verb βλέπω: I was blind and now I see.') },
    { text: 'Δεν ξέρω, αλλά πιστεύω.', translit: 'dhen kséro, alá pistévo', gloss: T('I do not know, but I believe.') },
  ],
  tables: [
    { caption: T('Present in -ω'), head: [T('Person'), 'γράφω', 'πιστεύω', 'θέλω'], rows: [['εγώ', 'γράφω', 'πιστεύω', 'θέλω'], ['εσύ', 'γράφεις', 'πιστεύεις', 'θέλεις'], [T('he, she'), 'γράφει', 'πιστεύει', 'θέλει'], ['εμείς', 'γράφουμε', 'πιστεύουμε', 'θέλουμε'], ['εσείς', 'γράφετε', 'πιστεύετε', 'θέλετε'], [T('they'), 'γράφουν', 'πιστεύουν', 'θέλουν']] },
  ],
  exercise: { kind: 'choose', prompt: T('"We believe" is:'), options: [T('πιστεύετε'), T('πιστεύουν'), T('πιστεύουμε')], answer: 2, explanation: T('{-ουμε} is the "we" ending.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {διαβάζω}: "Τα παιδιά ___ το βιβλίο" ("the children read the book", present).'), answer: ['διαβάζουν', 'διαβάζουνε'], hint: T('The subject is plural.'), explanation: T('A neuter plural subject takes the "they" form: {-ουν}.') },
    { kind: 'choose', prompt: T('{Η Μαρία γράφει} can mean:'), options: [T('Mary wrote'), T('Mary does not write'), T('Mary is writing')], answer: 2, explanation: T('The Greek present covers both a habit and what is happening now.') },
    { kind: 'match', prompt: T('Match the verb with its meaning.'), pairs: [{ a: 'βλέπω', b: T('I see') }, { a: 'ξέρω', b: T('I know') }, { a: 'μένω', b: T('I live') }, { a: 'κάνω', b: T('I do') }], answer: [0, 1, 2, 3], explanation: T('These are "I" forms, the same ones found in the dictionary.') },
  ],
};
