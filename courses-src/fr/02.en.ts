import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('Accents and linking'),
  subtitle: T('é, è, ê, ç, œ, l’'),
  section: T('Sounds and spelling'),
  bibleRef: ['JHN.14.6', 'PSA.23.3'],
  body: C(`A French accent does not mark the stressed syllable. It shows the sound of the vowel or separates two similar words.

## On the e

{é} is close to the "ay" of "day", but short: {vérité} "truth". {è} and {ê} are open, like the "e" of "bet": {père} "father", {tête} "head".

## To tell words apart

{à} is the preposition "to, at"; {a} is "has". {où} is "where"; {ou} is "or". They sound the same, and only the spelling tells them apart.

## Other signs

{ç} sounds like "s" before {a}, {o}, {u}: {leçon} "lesson". The two dots keep vowels apart: {Noël} "Christmas". {œ} is {o} and {e} joined: {cœur} "heart", {œuvre} "work".

## The apostrophe

{le}, {la}, {je}, {ne}, {de}, {que} and other small words lose their vowel before another vowel or a silent {h}: {l’homme} "the man", {j’ai} "I have". This is obligatory.

## Linking

A silent consonant may be heard again before a vowel: in {les enfants} "the children", the {s} of {les} sounds like "z". This is called {liaison}.`),
  vocab: [
    V('vérité', 'vérité', 'truth'),
    V('père', 'père', 'father'),
    V('tête', 'tête', 'head'),
    V('leçon', 'leçon', 'lesson'),
    V('Noël', 'Noël', 'Christmas'),
    V('cœur', 'cœur', 'heart'),
    V('œuvre', 'œuvre', 'work'),
    V('homme', 'homme', 'man'),
    V('où', 'où', 'where'),
    V('ou', 'ou', 'or'),
    V('âme', 'âme', 'soul'),
  ],
  rules: [
    { n: '1', text: T('{é} closed; {è} and {ê} open. None of them shows the stressed syllable.') },
    { n: '2', text: T('{ç} appears before {a}, {o}, {u} and sounds like "s".') },
    { n: '3', text: T('{le}, {la}, {je}, {ne}, {de}, {que} become {l’}, {j’}, {n’}, {d’}, {qu’} before a vowel.') },
  ],
  notes: [
    { label: T('Capitals without accents'), text: T('The Segond text writes {A cause de}, with no accent on the capital. Today {À cause de} is recommended. Both are read the same way.') },
  ],
  examples: [
    { text: 'Je suis le chemin, la vérité, et la vie', gloss: T('I am the way, the truth and the life.') },
    { text: 'A cause de son nom', gloss: T('Because of his name.') },
    { text: 'Où est l’homme?', gloss: T('Where is the man?') },
  ],
  tables: [
    { caption: T('The signs'), head: [T('Sign'), T('Effect'), T('Example')], rows: [['é', T('closed e'), 'vérité'], ['è, ê', T('open e'), 'père, tête'], ['à, ù', T('separates words'), 'à, où'], ['ç', T('sound of "s"'), 'leçon'], ['ë, ï', T('vowels kept apart'), 'Noël']] },
  ],
  exercise: { kind: 'choose', prompt: T('"Where" is written:'), options: [T('ou'), T('à'), T('où')], answer: 2, explanation: T('The grave accent separates {où} "where" from {ou} "or".') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Je suis le chemin, la ___, et la vie" ("the truth").'), answer: 'vérité', hint: T('Both e\'s are closed.'), explanation: T('The closed {e} takes an acute accent: {é}.') },
    { kind: 'choose', prompt: T('What does the cedilla do in {leçon}?'), options: [T('gives the c the sound of "k"'), T('marks the stressed syllable'), T('gives the c the sound of "s"')], answer: 2, explanation: T('Without the cedilla, {c} before {o} would sound like "k".') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'à', b: T('to, at') }, { a: 'a', b: T('has') }, { a: 'où', b: T('where') }, { a: 'ou', b: T('or') }], answer: [0, 1, 2, 3], explanation: T('The accent does not change the sound of {à} or {où}: it only separates the words in writing.') },
  ],
};
