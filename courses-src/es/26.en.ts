import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Demonstratives'),
  subtitle: T('este hombre, esa mujer, aquel día'),
  section: T('Pronouns'),
  bibleRef: ['MAT.3.17', 'JHN.1.9', 'LUK.10.28', 'MRK.4.35'],
  body: C(`A demonstrative points to something and says how far it is. English has two distances, "this" and "that"; Spanish has three.

## The three distances

{este} is near the speaker, {aquí} "here". {ese} is near the listener or a little way off, {ahí} "there". {aquel} is far from both, {allí} "over there".

## The forms

{este}, {esta}, {estos}, {estas}; {ese}, {esa}, {esos}, {esas}; {aquel}, {aquella}, {aquellos}, {aquellas}. {este} and {ese} end in {-e}, but the plural makes {-os}.

## The neuter

{esto} "this", {eso} "that", {aquello} "that" point to an idea or an unnamed thing. They do not go with a noun: "this book" is {este libro}.

## In time

{este día} is today or now; {aquel día} is distant, and so it is common in stories.

## Separate words

After a preposition nothing merges: {en este}, {de aquel}.`),
  vocab: [
    V('este', 'este', 'this'),
    V('ese', 'ese', 'that'),
    V('aquel', 'aquel', 'that (far)'),
    V('esto', 'esto', 'this (thing)'),
    V('eso', 'eso', 'that (thing)'),
    V('ahí', 'ahí', 'there'),
    V('allí', 'allí', 'over there'),
    V('amado', 'amado', 'beloved'),
    V('alumbrar', 'alumbrar', 'to give light'),
    V('lado', 'lado', 'side'),
  ],
  rules: [
    { n: '1', text: T('{este}: near me. {ese}: near you. {aquel}: far from both.') },
    { n: '2', text: T('Masculine plural: {estos}, {esos}, {aquellos}.') },
    { n: '3', text: T('{esto}, {eso}, {aquello} do not go with a noun.') },
  ],
  notes: [
    { label: T('The old accent'), text: T('In printed Bibles you will see {éste} and {ésta} when the word stands alone. Current spelling advises writing it without the accent.') },
  ],
  examples: [
    { text: 'Este es mi Hijo amado', gloss: T('This is my beloved Son.') },
    { text: 'Aquella luz verdadera, que alumbra a todo hombre', gloss: T('that true light, which gives light to every person') },
    { text: 'haz esto, y vivirás', gloss: T('Do this, and you will live.') },
  ],
  tables: [
    { caption: T('The demonstratives'), head: [T('Distance'), T('Masculine'), T('Feminine'), T('Neuter')], rows: [['aquí', 'este, estos', 'esta, estas', 'esto'], ['ahí', 'ese, esos', 'esa, esas', 'eso'], ['allí', 'aquel, aquellos', 'aquella, aquellas', 'aquello']] },
  ],
  exercise: { kind: 'choose', prompt: T('The book is in the speaker\'s hand. The speaker says:'), options: [T('aquel libro'), T('esto libro'), T('este libro')], answer: 2, explanation: T('Near the speaker, {este}. {esto} is neuter and does not go with a noun.') },
  exercises: [
    { kind: 'fill', prompt: T('Put in the plural: "este hombre, ___ hombres".'), answer: 'estos', hint: T('The {-e} of the singular does not stay.'), explanation: T('The plural of {este} is {estos}, with {o}.') },
    { kind: 'choose', prompt: T('In a story of long ago, "on that day" is:'), options: [T('este día'), T('aquello día'), T('aquel día')], answer: 2, explanation: T('{aquel} marks distance, in time as well. {aquello} is neuter.') },
    { kind: 'match', prompt: T('Match the demonstrative with the place.'), pairs: [{ a: 'esta casa', b: 'aquí' }, { a: 'esa casa', b: 'ahí' }, { a: 'aquella casa', b: 'allí' }], answer: [0, 1, 2], explanation: T('The three sets run in parallel: near, a little way off, far.') },
  ],
};
