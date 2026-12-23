import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('y, en and the order of pronouns'),
  subtitle: T('j’y suis allé, il m’en donne'),
  section: T('Pronouns'),
  bibleRef: ['JHN.14.4', '1JN.4.16', 'LUK.15.16', 'JHN.10.29'],
  body: C(`French has two small words that English lacks: {y} and {en}. They stand before the verb, like the other pronouns.

## y

It replaces a place or {à} + thing. {je vais à Jérusalem}, {j’y vais} "I am going there". {je pense à ce livre}, {j’y pense} "I am thinking about it". For people, as a rule, use {lui} or {leur}: {je lui parle}. But {penser à} takes the strong form: {je pense à lui}, {je pense à elle}.

## en

It replaces {de} + thing: {je parle de ce livre}, {j’en parle} "I am speaking about it". Also an amount: {j’ai du pain}, {j’en ai} "I have some". With a number, {en} stays: {j’en ai deux} "I have two".

## Several pronouns together

The order before the verb is fixed:

first {me}, {te}, {se}, {nous}, {vous}; then {le}, {la}, {les}; then {lui}, {leur}; then {y}; last {en}.

{il me le donne} "he gives it to me", {je le lui donne}, {il m’en donne}.

## In a positive command

The direct object comes first, and everything after the verb: {donne-le-moi!} "give it to me!", {donne-m’en!} "give me some!".`),
  vocab: [
    V('y', 'y', 'there; to it'),
    V('en', 'en', 'of it, some'),
    V('deux', 'deux', 'two'),
    V('ravir', 'ravir', 'to snatch'),
    V('pourceau', 'pourceau', 'pig'),
    V('quitter', 'quitter', 'to leave'),
    V('lieu', 'lieu', 'place'),
    V('chercher', 'chercher', 'to look for'),
    V('donner', 'donner', 'to give'),
    V('trois', 'trois', 'three'),
  ],
  rules: [
    { n: '1', text: T('{y}: place or {à} + thing. {en}: {de} + thing or amount.') },
    { n: '2', text: T('{me}, {te}, {se}, {nous}, {vous} + {le}, {la}, {les} + {lui}, {leur} + {y} + {en} + verb.') },
    { n: '3', text: T('Positive command: verb-{le}-{moi}.') },
  ],
  notes: [
    { label: T('Two kinds of en'), text: T('{en} is also a preposition: {en France}, {en deux jours}. Before a noun it is a preposition; before a conjugated verb it is a pronoun.') },
  ],
  examples: [
    { text: 'vous en savez le chemin', gloss: T('You know the way there.') },
    { text: 'nous y avons cru', gloss: T('We have believed in it.') },
    { text: 'personne ne lui en donnait', gloss: T('No one gave him any.') },
    { text: 'Mon Père, qui me les a données', gloss: T('My Father, who gave them to me.') },
  ],
  tables: [
    { caption: T('Order before the verb'), head: ['1', '2', '3', '4', '5'], rows: [['me, te, se', 'le', 'lui', 'y', 'en'], ['nous, vous', 'la, les', 'leur', 'y', 'en']] },
  ],
  exercise: { kind: 'choose', prompt: T('"I am going there" is:'), options: [T('J’en vais'), T('J’y vais'), T('Je le vais')], answer: 1, explanation: T('A place you go to is {y}. {en} would be a place you come from.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Des frères? J’___ ai deux." ("Brothers? I have two.")'), answer: 'en', hint: T('It replaces the noun after an amount.'), explanation: T('With a number, the noun you take out leaves {en} before the verb.') },
    { kind: 'choose', prompt: T('"He gives me the book", with two pronouns, is:'), options: [T('Il le me donne'), T('Il me le donne'), T('Il donne me le')], answer: 1, explanation: T('{me} comes before {le}, and both before the verb.') },
    { kind: 'match', prompt: T('Match the sentence with its form with a pronoun.'), pairs: [{ a: 'Je pense à ce livre', b: 'J’y pense' }, { a: 'Je parle de ce livre', b: 'J’en parle' }, { a: 'Je lis ce livre', b: 'Je le lis' }, { a: 'Je parle à Marie', b: 'Je lui parle' }], answer: [0, 1, 2, 3], explanation: T('{à} + thing gives {y}; {de} + thing, {en}; direct object, {le}; {à} + person, {lui}.') },
  ],
};
