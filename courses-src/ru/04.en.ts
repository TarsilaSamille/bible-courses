import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('Word stress'),
  subtitle: T('мука́ и му́ка, слова́ и сло́ва'),
  section: T('Writing and sounds'),
  bibleRef: ['MAT.24.35', 'PSA.22.3'],
  body: C(`Russian stress is the syllable said with more force. It can fall on any syllable, and ordinary books do not mark it. Here the sign ´ appears only to show where it is.

## Stress tells words apart

{за́мок} (zámok) is "castle"; {замо́к} (zamók) is "lock". {му́ка} (múka) is "torment"; {мука́} (muká) is "flour". {уже́} (uzhé) is "already"; {у́же} (úzhe) is "narrower". When you read, the sentence settles it.

## Stress moves

When a word changes its form, the stress may change place: {рука́} (ruká) "hand", {ру́ки} (rúki) "hands"; {душа́} (dushá) "soul", {ду́шу} (dúshu) as the object of a sentence. With {слово} (slovo) this is the only difference: {сло́ва} (slóva) "of the word", {слова́} (slová) "words".

## The letter {ё}

{Ё} nearly always carries the stress. Many books, and also the Synodal Bible, the classic Russian translation, print {е} in place of {ё}: {ее} is {её} (yeyo) "her", {еще} is {ещё} (yeshchyo) "still", {моё} (moyo) appears as {мое} "my".

When you learn a new word, listen to it and keep the stress together with it.`),
  vocab: [
    V('замок', 'замок', 'castle; lock'),
    V('мука', 'мука', 'flour; torment'),
    V('уже', 'уже', 'already'),
    V('ещё', 'ещё', 'still, yet'),
    V('её', 'её', 'her'),
    V('небо', 'небо', 'heaven, sky'),
    V('нога', 'нога', 'foot, leg'),
    V('голова', 'голова', 'head'),
    V('сердце', 'сердце', 'heart'),
    V('и', 'и', 'and'),
  ],
  rules: [
    { n: '1', text: T('Stress can fall on any syllable, and ordinary books do not mark it.') },
    { n: '2', text: T('It can change place from one form to another: {рука́}, {ру́ки}.') },
    { n: '3', text: T('Where a book prints {е}, the word may have {ё}: {ее} is {её}.') },
  ],
  notes: [
    { label: T('Stress and weak vowels'), text: T('Stress decides which vowels sound clear. In {во́ды} "waters" the {о} is clear; in {вода́} "water" it sounds like a weak a.') },
  ],
  examples: [
    { text: 'слова Мои не прейдут', translit: 'slova Moi ne preydut', gloss: T('My words will not pass away.') },
    { text: 'подкрепляет душу мою', translit: 'podkreplyayet dushu moyu', gloss: T('He strengthens my soul.') },
    { text: 'Она уже там.', translit: 'Ona uzhe tam.', gloss: T('She is already there.') },
  ],
  tables: [
    { caption: T('Stress that moves'), head: ['Singular', 'Plural', T('Meaning')], rows: [['рука́', 'ру́ки', T('hand')], ['нога́', 'но́ги', T('foot')], ['голова́', 'го́ловы', T('head')], ['сло́во', 'слова́', T('word')], ['мо́ре', 'моря́', T('sea')]] },
  ],
  exercise: { kind: 'choose', prompt: T('What does {замо́к} mean, with the stress on {о}?'), options: [T('castle'), T('lock'), T('corner')], answer: 1, explanation: T('"Castle" is {за́мок}, with the stress on the first syllable.') },
  exercises: [
    { kind: 'fill', prompt: T('The Bible prints {еще} "still". Write the word with the letter ё: ___'), answer: 'ещё', hint: T('{Ё} carries the stress, and here the stress is at the end.'), explanation: T('The final {е} hides a {ё}, which carries the stress.') },
    { kind: 'choose', prompt: T('{слова́}, with the stress at the end, is:'), options: [T('"of the word"'), T('"words"'), T('"glory"')], answer: 1, explanation: T('"Of the word" is {сло́ва}, with the stress at the beginning.') },
    { kind: 'match', prompt: T('Match the word with its meaning, watching the stress.'), pairs: [{ a: 'му́ка', b: T('torment') }, { a: 'мука́', b: T('flour') }, { a: 'уже́', b: T('already') }, { a: 'у́же', b: T('narrower') }], answer: [0, 1, 2, 3], explanation: T('The letters are the same; only the strong syllable changes.') },
  ],
};
