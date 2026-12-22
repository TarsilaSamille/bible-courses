import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Plurals and repetition'),
  subtitle: T('anak-anak, para murid, tiga anak'),
  section: T('The noun'),
  bibleRef: ['MAT.5.9', 'MAT.28.19'],
  body: C(`Nouns have no compulsory plural. {murid} can be "disciple" or "disciples".

## Repeating the noun

To make it clear there are several, repeat the whole word with a hyphen: {murid-murid} "disciples", {anak-anak} "children", {buku-buku} "books". This is called reduplication.

## With a number, no repetition

If a number already says how many, the noun stays simple: {tiga anak} "three children", {banyak orang} "many people". Repeating it there is a mistake, and repeating it after {semua} "all" sounds heavy.

## Groups of people

{para} before a noun makes a group of people: {para murid} "the disciples", {para nabi} "the prophets". It works only for people, and it replaces the repetition.

## Other repetitions

With verbs, repetition shows an unhurried or aimless action: {jalan-jalan} "go for a stroll", from {jalan}. And some words are double by nature, such as {kupu-kupu} "butterfly".`),
  vocab: [
    V('murid', 'murid', 'disciple, student'),
    V('anak', 'anak', 'child'),
    V('anak-anak', 'anak', 'children'),
    V('orang', 'orang', 'person'),
    V('para', 'para', 'the (group of people)'),
    V('semua', 'semua', 'all'),
    V('banyak', 'banyak', 'many, much'),
    V('tiga', 'tiga', 'three'),
    V('bangsa', 'bangsa', 'people, nation'),
    V('jalan-jalan', 'jalan', 'to go for a stroll'),
  ],
  rules: [
    { n: '1', text: T('Clear plural: repeat the whole noun with a hyphen.') },
    { n: '2', text: T('With a number or {banyak}, do not repeat.') },
    { n: '3', text: T('{para} is only for people and is not combined with repetition.') },
  ],
  notes: [
    { label: T('Pronouns'), text: T('{mereka} "they" is already plural, so it is not repeated.') },
  ],
  examples: [
    { text: 'mereka akan disebut anak-anak Allah', gloss: T('They will be called children of God.') },
    { text: 'jadikanlah semua bangsa murid-Ku', gloss: T('Make disciples of all nations.') },
    { text: 'Saya punya tiga anak.', gloss: T('I have three children.') },
  ],
  tables: [
    { caption: T('How to show the plural'), head: [T('Form'), T('Example'), T('Meaning')], rows: [[T('repetition'), 'buku-buku', T('books')], [T('number'), 'tiga buku', T('three books')], ['para', 'para nabi', T('the prophets')]] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "three children"?'), options: [T('tiga anak'), T('tiga anak-anak'), T('para tiga anak')], answer: 0, explanation: T('The number already shows the plural, so {anak} is not repeated.') },
  exercises: [
    { kind: 'fill', prompt: T('Write "disciples" by repeating {murid}: ___'), answer: 'murid-murid', hint: T('Use a hyphen.'), explanation: T('The whole word is repeated, with a hyphen in between.') },
    { kind: 'choose', prompt: T('Where is {para} correct?'), options: [T('para nabi'), T('para buku'), T('para rumah')], answer: 0, explanation: T('{para} only makes groups of people, and books and houses are not people.') },
    { kind: 'match', prompt: T('Match the phrase with its meaning.'), pairs: [{ a: 'banyak orang', b: T('many people') }, { a: 'semua bangsa', b: T('all nations') }, { a: 'para murid', b: T('the disciples') }], answer: [0, 1, 2], explanation: T('In all three the noun is not repeated.') },
  ],
};
