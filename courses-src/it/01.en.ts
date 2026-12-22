import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Articles and nouns'),
  subtitle: T('il libro, la casa, l’amore'),
  section: T('Noun and verb'),
  bibleRef: ['JHN.1.1', 'JHN.14.6'],
  body: C(`Every Italian noun is masculine or feminine, and the article shows which. {il libro} "the book" is masculine; {la casa} "the house" is feminine.

## The endings

As a rule, a noun in {-o} is masculine and one in {-a} is feminine. In {-e} it can be either: {il pane} "the bread" is masculine, {la luce} "the light" is feminine. Learn those with their article.

## The plural

{-o} becomes {-i}: {i libri}. {-a} becomes {-e}: {le case}. {-e} becomes {-i}: {le luci}. Italian does not add {-s} for the plural.

## Before a vowel

{il}, {lo} and {la} change with the sound that follows. Before a vowel use {l’}: {l’amore} "love", masculine, and {l’acqua} "the water", feminine. Before s + consonant and before z, the masculine uses {lo}: {lo spirito} "the spirit".`),
  vocab: [
    V('libro', 'libro', 'book'),
    V('casa', 'casa', 'house'),
    V('pane', 'pane', 'bread'),
    V('luce', 'luce', 'light'),
    V('amore', 'amore', 'love'),
    V('acqua', 'acqua', 'water'),
    V('spirito', 'spirito', 'spirit'),
    V('parola', 'parola', 'word'),
    V('vita', 'vita', 'life'),
    V('via', 'via', 'way'),
  ],
  rules: [
    { n: '1', text: T('Noun in {-o}: masculine. In {-a}: feminine. In {-e}: check the article.') },
    { n: '2', text: T('Plural: {-o} → {-i}, {-a} → {-e}, {-e} → {-i}.') },
    { n: '3', text: T('Before a vowel, {l’} serves both genders in the singular.') },
  ],
  notes: [
    { label: T('Useful exceptions'), text: T('{la mano} "the hand" is feminine and ends in {-o}. {il problema} "the problem" is masculine and ends in {-a}.') },
  ],
  examples: [
    { text: 'Io sono la via, la verità e la vita', gloss: T('I am the way, the truth and the life.') },
    { text: 'La luce splende nelle tenebre', gloss: T('The light shines in the darkness.') },
    { text: 'Il libro è nella casa.', gloss: T('The book is in the house.') },
  ],
  tables: [
    { caption: T('The definite article'), head: [T('Use'), 'Singular', 'Plural'], rows: [[T('masculine'), 'il libro', 'i libri'], [T('masculine, s + consonant or z'), 'lo spirito', 'gli spiriti'], [T('masculine, vowel'), 'l’uomo', 'gli uomini'], [T('feminine'), 'la casa', 'le case'], [T('feminine, vowel'), 'l’acqua', 'le acque']] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the plural of {la casa}?'), options: [T('la case'), T('le case'), T('i casi')], answer: 1, explanation: T('Article and noun change together: {la} becomes {le}, and {-a} becomes {-e}.') },
  exercises: [
    { kind: 'fill', prompt: T('Add the article: "___ spirito" ("the spirit").'), answer: 'lo', hint: T('It starts with s + consonant.'), explanation: T('Before s + consonant, the masculine article is {lo}.') },
    { kind: 'choose', prompt: T('{l’amore} is:'), options: [T('feminine'), T('masculine'), T('plural')], answer: 1, explanation: T('{l’} does not show gender. {amore} is masculine: {un amore}.') },
    { kind: 'match', prompt: T('Match the singular with the plural.'), pairs: [{ a: 'il libro', b: 'i libri' }, { a: 'la luce', b: 'le luci' }, { a: 'lo spirito', b: 'gli spiriti' }, { a: 'la parola', b: 'le parole' }], answer: [0, 1, 2, 3], explanation: T('The plural is made by changing the last vowel, and the article follows.') },
  ],
};
