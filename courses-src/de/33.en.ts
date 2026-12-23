import { C, T, V } from '../shared.mts';

export default {
  id: 33,
  title: T('Possessives'),
  subtitle: T('mein Vater, deine Mutter, ihr Haus'),
  section: T('Pronouns'),
  bibleRef: ['JHN.14.1', 'MAT.6.10', 'JHN.10.27'],
  body: C(`The possessive answers two questions: whose it is and what it is.

## The word comes from the owner

{mein} "my", {dein} "your", {sein} "his, its", {ihr} "her", {unser} "our", {euer} "your" for several people, {ihr} "their", {Ihr} polite "your".

## The ending comes from the thing

The endings are those of {ein}: {mein Vater}, {meine Mutter}, {mein Kind}; in the plural, {meine Kinder}. In the masculine direct object, {meinen Vater}; in the dative, {meinem Vater}, {meiner Mutter}. English "my" does not change.

## sein or ihr

As in English, the owner decides. A man: {sein Haus} "his house". A woman: {ihr Haus} "her house". The gender of {Haus} does not matter. For a neuter owner it is {sein}: {das Kind und seine Mutter} "the child and its mother".

## euer loses an e

With an ending, {euer} becomes {eur-}: {euer Herz}, but {eure Kinder}.

## No article

The possessive takes the place of the article: {mein Vater}, not {der mein Vater}.`),
  vocab: [
    V('mein', 'mein', 'my'),
    V('dein', 'dein', 'your (one, familiar)'),
    V('sein', 'sein', 'his, its'),
    V('ihr', 'ihr', 'her; their'),
    V('unser', 'unser', 'our'),
    V('euer', 'euer', 'your (several, familiar)'),
    V('erschrecken', 'erschrecken', 'to be frightened'),
    V('die Schwester', 'Schwester', 'sister'),
    V('der Wille', 'Wille', 'will'),
  ],
  rules: [
    { n: '1', text: T('The owner chooses the word; the thing chooses the ending.') },
    { n: '2', text: T('Same endings as {ein}; in the plural, {-e}: {meine Kinder}.') },
    { n: '3', text: T('Male or neuter owner: {sein}. Female owner or several owners: {ihr}.') },
  ],
  notes: [
    { label: T('unser and euer'), text: T('The {-er} of {unser} and {euer} is part of the word, not an ending: {unser Vater}, {unser Kind}. The ending comes after it: {unsere Mutter}.') },
  ],
  examples: [
    { text: 'Euer Herz erschrecke nicht!', gloss: T('Let not your heart be frightened!') },
    { text: 'Dein Reich komme.', gloss: T('Your kingdom come.') },
    { text: 'Denn meine Schafe hören meine Stimme', gloss: T('For my sheep hear my voice.') },
    { text: 'Maria liebt ihren Bruder und seine Kinder.', gloss: T('Mary loves her brother and his children.') },
  ],
  tables: [
    { caption: T('From pronoun to possessive'), head: [T('Owner'), T('Masc., neuter'), 'Fem., plural'], rows: [['ich', 'mein', 'meine'], ['du', 'dein', 'deine'], ['er, es', 'sein', 'seine'], [T('sie (she)'), 'ihr', 'ihre'], ['wir', 'unser', 'unsere'], ['ihr', 'euer', 'eure'], [T('sie (they)'), 'ihr', 'ihre'], ['Sie', 'Ihr', 'Ihre']] },
  ],
  exercise: { kind: 'choose', prompt: T('"Her house" is:'), options: [T('ihr Haus'), T('sein Haus'), T('ihre Haus')], answer: 0, explanation: T('The owner is a woman: {ihr}. {Haus} is neuter, and the neuter has no ending.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {mein}: "Ich liebe ___ Vater" ("I love my father").'), answer: 'meinen', hint: T('Masculine direct object.'), explanation: T('As in {einen}, the masculine accusative takes {-en}.') },
    { kind: 'choose', prompt: T('"Your children", speaking to several friends, is:'), options: [T('eure Kinder'), T('euer Kinder'), T('ihre Kinder')], answer: 0, explanation: T('The owner is {ihr} "you": {euer} loses an {e} and gains {-e} in the plural.') },
    { kind: 'match', prompt: T('Match the owner with the possessive.'), pairs: [{ a: 'ich', b: 'mein' }, { a: 'er', b: 'sein' }, { a: 'wir', b: 'unser' }, { a: T('ihr (you)'), b: 'euer' }], answer: [0, 1, 2, 3], explanation: T('Watch {ihr}: as a subject it is "you", as a possessive it is "her" or "their".') },
  ],
};
