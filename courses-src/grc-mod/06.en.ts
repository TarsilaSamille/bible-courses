import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Verbs in -άω and -ώ, and short verbs'),
  subtitle: T('αγαπάω, μπορώ, λέω'),
  section: T('The verb'),
  bibleRef: ['JHN.21.15'],
  body: C(`Not every verb follows {γράφω}. When the stress falls on the ending, the endings change a little.

## The αγαπάω type

{αγαπάω} (aghapáo) "I love", {αγαπάς} (aghapás), {αγαπάει} (aghapái), {αγαπάμε} (aghapáme), {αγαπάτε} (aghapáte), {αγαπούν} (aghapún). There are shorter forms, also common: {αγαπώ} (aghapó) for "I" and {αγαπά} (aghapá) for "he". {μιλάω} (miláo) "I speak" goes the same way.

## The μπορώ type

{μπορώ} (boró) "I can", {μπορείς} (borís), {μπορεί} (borí), {μπορούμε} (borúme), {μπορείτε} (boríte), {μπορούν} (borún). {ζω} (zo) "I live" goes the same way: {ζεις}, {ζει}, {ζούμε}, {ζείτε}, {ζουν}.

## Short verbs

Four very common verbs shorten several endings: {λέω} (léo) "I say", {πάω} (páo) "I go", {τρώω} (tróo) "I eat", {ακούω} (akúo) "I hear". "You say" is {λες} (les), "we say" is {λέμε} (léme), "they say" is {λένε} (léne). "We go" is {πάμε} (páme), which also serves as an invitation: "let's go".`),
  vocab: [
    V('αγαπάω', 'αγαπάω', 'to love (aghapáo)'),
    V('μιλάω', 'μιλάω', 'to speak (miláo)'),
    V('ρωτάω', 'ρωτάω', 'to ask (rotáo)'),
    V('μπορώ', 'μπορώ', 'to be able, can (boró)'),
    V('ζω', 'ζω', 'to live (zo)'),
    V('λέω', 'λέω', 'to say (léo)'),
    V('πάω', 'πάω', 'to go (páo)'),
    V('τρώω', 'τρώω', 'to eat (tróo)'),
    V('ακούω', 'ακούω', 'to hear (akúo)'),
    V('ναι', 'ναι', 'yes (ne)'),
  ],
  rules: [
    { n: '1', text: T('{αγαπάω} type: {-άω}, {-άς}, {-άει}, {-άμε}, {-άτε}, {-ούν}.') },
    { n: '2', text: T('{μπορώ} type: {-ώ}, {-είς}, {-εί}, {-ούμε}, {-είτε}, {-ούν}.') },
    { n: '3', text: T('Short verbs: {λέω}, {λες}, {λέει}, {λέμε}, {λέτε}, {λένε}.') },
  ],
  notes: [
    { label: T('A yes that sounds like no'), text: T('{ναι} (ne) is "yes", although the sound recalls a negative in other languages. "No", as an answer, is {όχι} (ókhi).') },
  ],
  examples: [
    { text: 'Ο Θεός αγαπάει τα παιδιά.', translit: 'o theós aghapái ta pedhyá', gloss: T('God loves the children.') },
    { text: 'Τι λέει το βιβλίο;', translit: 'ti léi to vivlío', gloss: T('What does the book say?') },
    { text: 'Σίμων Ἰωάννου, ἀγαπᾷς με', translit: 'símon ioánu, aghapás me', gloss: T('Ancient Greek: Simon, son of John, do you love me? Today "me" comes first: με αγαπάς;') },
  ],
  tables: [
    { caption: T('Four models'), head: [T('Person'), 'αγαπάω', 'μπορώ', 'πάω', 'τρώω'], rows: [['εγώ', 'αγαπάω', 'μπορώ', 'πάω', 'τρώω'], ['εσύ', 'αγαπάς', 'μπορείς', 'πας', 'τρως'], [T('he, she'), 'αγαπάει', 'μπορεί', 'πάει', 'τρώει'], ['εμείς', 'αγαπάμε', 'μπορούμε', 'πάμε', 'τρώμε'], ['εσείς', 'αγαπάτε', 'μπορείτε', 'πάτε', 'τρώτε'], [T('they'), 'αγαπούν', 'μπορούν', 'πάνε', 'τρώνε']] },
  ],
  exercise: { kind: 'choose', prompt: T('"You can", to one friend, is:'), options: [T('μπορείς'), T('μπορεί'), T('μπορείτε')], answer: 0, explanation: T('{-είς} is the ending for one "you" in verbs like {μπορώ}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {μιλάω}: "Εμείς ___ τώρα" ("we are speaking now").'), answer: ['μιλάμε', 'μιλούμε'], hint: T('It follows {αγαπάω}.'), explanation: T('In verbs in {-άω}, "we" ends in {-άμε}.') },
    { kind: 'choose', prompt: T('{Τι λένε;} means:'), options: [T('What do they say?'), T('What do you say?'), T('What do we say?')], answer: 0, explanation: T('{λένε} is "they say"; "you say" is {λες} and "we say" is {λέμε}.') },
    { kind: 'match', prompt: T('Match the form with the person.'), pairs: [{ a: 'τρώω', b: 'εγώ' }, { a: 'πας', b: 'εσύ' }, { a: 'ζούμε', b: 'εμείς' }, { a: 'μπορείτε', b: 'εσείς' }], answer: [0, 1, 2, 3], explanation: T('Even in short verbs the consonant of the ending helps: s for one "you", m for "we", t for plural "you".') },
  ],
};
