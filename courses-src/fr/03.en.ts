import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('The definite article'),
  subtitle: T('le, la, l’, les; au, du'),
  section: T('Articles'),
  bibleRef: ['JHN.1.1', 'JHN.1.4', 'PSA.23.3'],
  body: C(`Every French noun is masculine or feminine, and the article helps you know which.

## The forms

{le} is "the" for masculine nouns: {le monde} "the world". {la} is "the" for feminine ones: {la terre} "the earth". Before a vowel or silent {h}, both become {l’}: {l’homme} "the man", {l’eau} "the water". The plural has one form, {les}: {les hommes}, {les terres}.

## Joined forms

{à} "to, at" and {de} "of, from" join with {le} and {les}:

{à} + {le} gives {au}; {à} + {les} gives {aux}; {de} + {le} gives {du}; {de} + {les} gives {des}.

With {la} and {l’} nothing changes: {à la terre}, {de la vie}, {de l’homme}.

## The h

The {h} is not pronounced. But some words have an {h} called "aspirated", which blocks the apostrophe: {le héros} "the hero". The dictionary tells you which they are.

## When to use it

Unlike English, French also uses the article with general ideas: {la foi} "faith", {la justice} "justice". People's names take no article: {Marie}, {Pierre}.`),
  vocab: [
    V('commencement', 'commencement', 'beginning'),
    V('parole', 'parole', 'word'),
    V('lumière', 'lumière', 'light'),
    V('monde', 'monde', 'world'),
    V('terre', 'terre', 'earth, land'),
    V('vie', 'vie', 'life'),
    V('foi', 'foi', 'faith'),
    V('justice', 'justice', 'justice, righteousness'),
    V('sentier', 'sentier', 'path'),
    V('héros', 'héros', 'hero'),
  ],
  rules: [
    { n: '1', text: T('{le} masculine, {la} feminine, {l’} before a vowel or silent {h}, {les} plural.') },
    { n: '2', text: T('{au}, {aux}, {du}, {des} are obligatory: you do not say {à le} or {de les}.') },
    { n: '3', text: T('{à la}, {à l’}, {de la}, {de l’} stay separate.') },
  ],
  notes: [
    { label: T('The plural is heard in the article'), text: T('In speech {la terre} and {les terres} differ only in the article. The {-s} of the noun is silent.') },
  ],
  examples: [
    { text: 'Au commencement était la Parole', gloss: T('In the beginning was the Word.') },
    { text: 'la vie était la lumière des hommes', gloss: T('The life was the light of men.') },
    { text: 'Il me conduit dans les sentiers de la justice', gloss: T('He leads me in the paths of righteousness.') },
  ],
  tables: [
    { caption: T('Article and preposition'), head: [T('Article'), T('with à'), T('with de')], rows: [['le', 'au', 'du'], ['la', 'à la', 'de la'], ['l’', 'à l’', 'de l’'], ['les', 'aux', 'des']] },
  ],
  exercise: { kind: 'choose', prompt: T('{de} + {le monde} gives:'), options: [T('du monde'), T('de le monde'), T('des monde')], answer: 0, explanation: T('{de} and {le} join into {du}. {des} is for the plural.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "la lumière ___ hommes" ("the light of the men").'), answer: 'des', hint: T('{de} + {les}'), explanation: T('{hommes} is plural, and {de} + {les} becomes a single word.') },
    { kind: 'choose', prompt: T('"The man" is:'), options: [T('l’homme'), T('le homme'), T('la homme')], answer: 0, explanation: T('The {h} of {homme} is silent, so the article loses its vowel.') },
    { kind: 'match', prompt: T('Match the form with the sum.'), pairs: [{ a: 'au', b: 'à + le' }, { a: 'aux', b: 'à + les' }, { a: 'du', b: 'de + le' }, { a: 'des', b: 'de + les' }], answer: [0, 1, 2, 3], explanation: T('The forms ending in {x} and {s} are plural.') },
  ],
};
