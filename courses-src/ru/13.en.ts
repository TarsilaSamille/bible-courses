import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('Counting: one, two, five'),
  subtitle: T('один хлеб, две рыбы, пять хлебов'),
  section: T('Pronouns and numerals'),
  bibleRef: ['MAT.14.17-20', 'LUK.15.11'],
  body: C(`In Russian the number rules the noun that follows. There are three groups.

## One

{один} works like an adjective and agrees with the noun: {один брат} "one brother", {одна сестра} "one sister", {одно слово} "one word".

## Two, three, four

After {два}, {три}, {четыре} the noun goes into the genitive singular: {два брата}, {три слова}, {четыре дня}. {два} has a feminine form, {две}: {две сестры} "two sisters".

## From five on

From {пять} to {двадцать} the noun goes into the genitive plural: {пять братьев}, {шесть слов}, {десять дней}. The same after {много} "many": {много книг}.

In compound numbers the last word decides: {двадцать один год}, {двадцать два года}, {двадцать пять лет}. The genitive plural of {год} "year", after a number, is {лет}.

## When it applies

The rule applies when the whole group is in the nominative or is a direct object. Only {два}, {три} and {четыре} change when the object is people, as the next lesson shows.`),
  vocab: [
    V('один', 'один', 'one'),
    V('два', 'два', 'two'),
    V('три', 'три', 'three'),
    V('четыре', 'четыре', 'four'),
    V('пять', 'пять', 'five'),
    V('десять', 'десять', 'ten'),
    V('двенадцать', 'двенадцать', 'twelve'),
    V('рыба', 'рыба', 'fish'),
    V('только', 'только', 'only'),
    V('полный', 'полный', 'full'),
  ],
  rules: [
    { n: '1', text: T('1: agrees with the noun. 2, 3, 4: genitive singular. From 5 to 20: genitive plural.') },
    { n: '2', text: T('{две} is only for the feminine; {два} for masculine and neuter.') },
    { n: '3', text: T('After {много}, what is counted goes in the genitive plural.') },
  ],
  notes: [
    { label: T('The case of {человек}'), text: T('After {пять} and the numbers that follow, {человек} has a genitive plural that looks like the nominative singular: {пять человек} "five people". Without a number, {людей} is used.') },
  ],
  examples: [
    { text: 'у нас здесь только пять хлебов и две рыбы', translit: 'u nas zdes’ tol’ko pyat’ khlebov i dve rɨbɨ', gloss: T('We have here only five loaves and two fish.') },
    { text: 'у некоторого человека было два сына', translit: 'u nekotorogo cheloveka bɨlo dva sɨna', gloss: T('A certain man had two sons.') },
    { text: 'двенадцать коробов полных', translit: 'dvenadtsat’ korobov polnɨkh', gloss: T('Twelve full baskets.') },
  ],
  tables: [
    { caption: T('Numbers from 1 to 10'), head: [T('Number'), T('Russian'), T('With a noun')], rows: [['1', 'один', 'один день'], ['2', 'два', 'два дня'], ['3', 'три', 'три дня'], ['4', 'четыре', 'четыре дня'], ['5', 'пять', 'пять дней'], ['6', 'шесть', 'шесть дней'], ['7', 'семь', 'семь дней'], ['8', 'восемь', 'восемь дней'], ['9', 'девять', 'девять дней'], ['10', 'десять', 'десять дней']] },
  ],
  exercise: { kind: 'choose', prompt: T('"Five books" is:'), options: [T('пять книги'), T('пять книг'), T('пять книга')], answer: 1, explanation: T('From five on, genitive plural: {книг}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {закон}: "два ___" ("two laws").'), answer: 'закона', hint: T('After 2, genitive singular.'), explanation: T('The masculine genitive singular ends in {-а}.') },
    { kind: 'choose', prompt: T('Which number goes with {сестры} in "___ сестры"?'), options: [T('два'), T('две'), T('пять')], answer: 1, explanation: T('{сестра} is feminine, so {две}. {пять} would need {сестёр}.') },
    { kind: 'match', prompt: T('Match the number with the word.'), pairs: [{ a: '4', b: 'четыре' }, { a: '7', b: 'семь' }, { a: '9', b: 'девять' }, { a: '12', b: 'двенадцать' }], answer: [0, 1, 2, 3], explanation: T('{двенадцать} contains {две} and an old form of {десять}.') },
  ],
};
