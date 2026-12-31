import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('There is, much and comparing'),
  subtitle: T('ada, banyak, lebih … daripada, paling'),
  section: T('The sentence'),
  bibleRef: ['JHN.1.4', 'JHN.21.15', 'REV.21.4'],
  body: C(`{ada} is "there is, exist, be somewhere": {ada masalah} "there is a problem", {dia ada di rumah} "he is at home". The opposite is {tidak ada} "there is not".

## ada and adalah

They look like sisters but do different jobs. {ada} says that something exists or is in a place. {adalah} links two nouns: "A is B". {adalah} is negated with {bukan}.

## Quantity

{banyak} "many, much", {sedikit} "few, little", {beberapa} "some", {semua} and {segala} "all". They all come before the noun: {banyak orang}, {beberapa hari}.

## More, less, equal

{lebih besar daripada} "bigger than", {kurang besar} "less big, not big enough", {paling besar} "the biggest". For equality, {se-} attaches to the adjective: {sebesar rumah} "as big as a house". For "very", use {sangat} before or {sekali} after: {sangat baik}, {baik sekali}.`),
  vocab: [
    V('ada', 'ada', 'there is, to exist, to be (somewhere)'),
    V('sedikit', 'sedikit', 'little, few'),
    V('beberapa', 'beberapa', 'some'),
    V('segala', 'segala', 'all'),
    V('lebih', 'lebih', 'more'),
    V('daripada', 'daripada', 'than'),
    V('kurang', 'kurang', 'less'),
    V('sangat', 'sangat', 'very (before)'),
    V('sekali', 'sekali', 'very (after)'),
    V('masalah', 'masalah', 'problem'),
  ],
  rules: [
    { n: '1', text: T('{ada} = exists or is somewhere; {adalah} = is, between nouns.') },
    { n: '2', text: T('"There is not" is {tidak ada}.') },
    { n: '3', text: T('Comparing: {lebih} + adjective + {daripada}.') },
  ],
  notes: [
    { label: T('Dari pada in the Bible'), text: T('The Terjemahan Baru writes {dari pada} as two words. Current spelling joins them: {daripada}.') },
  ],
  examples: [
    { text: 'Dalam Dia ada hidup', gloss: T('In him was life.') },
    { text: 'lebih dari pada mereka ini', gloss: T('more than these') },
    { text: 'maut tidak akan ada lagi', gloss: T('There will be no more death.') },
  ],
  tables: [
    { caption: T('Comparing'), head: [T('Degree'), T('Form'), T('Meaning')], rows: [[T('more'), 'lebih besar daripada', T('bigger than')], [T('equal'), 'sebesar', T('as big as')], [T('the most'), 'paling besar, terbesar', T('the biggest')], [T('very'), 'sangat besar, besar sekali', T('very big')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"There is no bread" begins with:'), options: [T('tidak ada'), T('bukan ada'), T('tidak adalah')], answer: 0, explanation: T('{ada} is a verb, and verbs are negated with {tidak}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Langit ___ besar daripada bumi" ("the sky is bigger than the earth").'), answer: 'lebih', hint: T('"More".'), explanation: T('{lebih} comes before the adjective and {daripada} before the second term.') },
    { kind: 'choose', prompt: T('What gives the intensity in {baik sekali}?'), options: [T('{sekali}, after the adjective'), T('{baik}, before'), T('there is none')], answer: 0, explanation: T('{sekali} comes after; {sangat} does the same job but comes before.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'banyak', b: T('many') }, { a: 'sedikit', b: T('little, few') }, { a: 'beberapa', b: T('some') }, { a: 'semua', b: T('all') }], answer: [0, 1, 2, 3], explanation: T('They all go before the noun.') },
  ],
};
