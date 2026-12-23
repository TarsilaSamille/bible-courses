import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Letters you know and letters that mislead'),
  subtitle: T('А К М О Т, В Н Р С У Х'),
  section: T('Writing and sounds'),
  bibleRef: ['ACT.8.36', 'MRK.16.6'],
  body: C(`Russian is written in the Cyrillic alphabet, which has 33 letters. Many of them came from Greek. Here are the first 17.

## The same as ours

{А}, {К}, {М}, {О}, {Т} look familiar and sound close to a in "father", k, m, o in "more" and t: {там} (tam) "there", {как} (kak) "how".

## The ones that mislead

These look Latin but have another sound. {В} is v, {Н} is n, {Р} is a rolled r, {С} is s, {У} is oo in "moon". {Х} is a strong h, like ch in Scottish "loch". {Е} sounds like ye in "yes" at the start of a word or after a vowel.

With them you can already read {вера} (vera) "faith", {рука} (ruka) "hand", {он} (on) "he", {она} (ona) "she", {море} (more) "sea".

## The ones that came from Greek

{Г} is g in "go", {Д} is d, {Л} is l, {П} is p, {Ф} is f. So you can read {вода} (voda) "water", {дух} (dukh) "spirit", {слово} (slovo) "word", {град} (grad) "hail".

## The romanization

In parentheses you see the word in Latin letters, letter by letter: {х} becomes kh, {у} becomes u, {в} becomes v, {е} becomes e, or ye where it sounds that way. It is only a support. Read the Cyrillic first.`),
  vocab: [
    V('вера', 'вера', 'faith'),
    V('рука', 'рука', 'hand'),
    V('он', 'он', 'he'),
    V('она', 'она', 'she'),
    V('море', 'море', 'sea'),
    V('вода', 'вода', 'water'),
    V('дух', 'дух', 'spirit'),
    V('слово', 'слово', 'word'),
    V('там', 'там', 'there'),
    V('ум', 'ум', 'mind'),
    V('вот', 'вот', 'here is, behold'),
  ],
  rules: [
    { n: '1', text: T('{В} is v, {Н} is n, {Р} is r, {С} is s, {У} is u, {Х} is kh.') },
    { n: '2', text: T('{Г}, {Д}, {Л}, {П}, {Ф} are g, d, l, p, f.') },
    { n: '3', text: T('In these letters, capital and small forms have almost the same shape; {А} and {а}, {Е} and {е} are exceptions.') },
  ],
  notes: [
    { label: T('No article'), text: T('Russian has no "the" or "a". {слово} can be "word", "the word" or "a word"; the sentence decides.') },
  ],
  examples: [
    { text: 'вот вода', translit: 'vot voda', gloss: T('Here is water.') },
    { text: 'Он воскрес', translit: 'On voskres', gloss: T('He has risen.') },
    { text: 'Вот она.', translit: 'Vot ona.', gloss: T('Here she is.') },
  ],
  tables: [
    { caption: T('Letters that mislead'), head: [T('Letter'), T('Looks like'), T('Sounds'), T('Example')], rows: [['В в', 'B', 'v', 'вода'], ['Н н', 'H', 'n', 'он'], ['Р р', 'P', 'r', 'рука'], ['С с', 'C', 's', 'слово'], ['У у', 'Y', 'u', 'ум'], ['Х х', 'X', 'kh', 'дух']] },
  ],
  exercise: { kind: 'choose', prompt: T('How does the letter {Р} sound?'), options: [T('p'), T('r'), T('b')], answer: 1, explanation: T('{Р} is the Russian r, as in {рука}. The sound p is written {П}.') },
  exercises: [
    { kind: 'fill', prompt: T('Put into Latin letters: {слава} "glory" → ___'), answer: 'slava', hint: T('{С} and {в} are misleading letters.'), explanation: T('{С} is s, {л} is l, {в} is v.') },
    { kind: 'choose', prompt: T('Which of these words begins with the sound v?'), options: [T('рука'), T('вера'), T('ум')], answer: 1, explanation: T('The letter {в} sounds v. {рука} begins with r, and {ум} with u.') },
    { kind: 'match', prompt: T('Match the letter with the sound.'), pairs: [{ a: 'Н', b: 'n' }, { a: 'С', b: 's' }, { a: 'У', b: 'u' }, { a: 'Х', b: 'kh' }], answer: [0, 1, 2, 3], explanation: T('These are the misleading letters: the shape is Latin, the sound is not.') },
  ],
};
