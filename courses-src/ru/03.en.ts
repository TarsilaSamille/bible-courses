import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('Soft consonants and weak vowels'),
  subtitle: T('мел, мель, вода, хлеб'),
  section: T('Writing and sounds'),
  bibleRef: ['JHN.6.48', 'PSA.22.4'],
  body: C(`Russian spelling tells you almost everything about the sound, once you know three habits.

## Hard and soft

Most consonants have two versions. The soft one is said with the middle of the tongue raised to the roof of the mouth, as if a very short y came with it. A consonant is soft before {е}, {ё}, {и}, {ю}, {я} or {ь}. This changes the meaning: {мел} (mel) "chalk", {мель} (mel’) "sandbank"; {угол} (ugol) "corner", {уголь} (ugol’) "coal".

{Ж}, {ш} and {ц} are hard in any position. {Ч}, {щ} and {й} are soft.

## Weak vowels

Each word has one strong syllable. Outside it, {о} sounds like a weak a: {вода} (voda) is said "vada". And {е} and {я} come close to a short i: {земля} (zemlya) "earth" sounds "zimlya".

## Final consonants

At the end of a word, voiced consonants like {б}, {д}, {ж} lose their voice ({м}, {н}, {л}, {р} do not): {хлеб} (khleb) "bread" sounds "khlep", {год} (god) "year" sounds "got", {муж} (muzh) "husband" sounds "mush". The spelling does not change, and the romanization follows the spelling.`),
  vocab: [
    V('земля', 'земля', 'earth, land'),
    V('хлеб', 'хлеб', 'bread'),
    V('год', 'год', 'year'),
    V('муж', 'муж', 'husband'),
    V('угол', 'угол', 'corner'),
    V('уголь', 'уголь', 'coal'),
    V('путь', 'путь', 'way, path'),
    V('зло', 'зло', 'evil'),
    V('что', 'что', 'what; that'),
    V('народ', 'народ', 'people, nation'),
  ],
  rules: [
    { n: '1', text: T('Before {е}, {ё}, {и}, {ю}, {я}, {ь} a consonant is soft, except {ж}, {ш}, {ц}.') },
    { n: '2', text: T('{О} without stress sounds like a weak a.') },
    { n: '3', text: T('At the end of a word, {б}, {в}, {д}, {ж}, {з} sound {п}, {ф}, {т}, {ш}, {с}.') },
  ],
  notes: [
    { label: T('Three readings to memorize'), text: T('{что} is said "shto". In {его} "his", the {г} sounds v: "yevo". {Бог} ends, by tradition, with the sound of {х}.') },
  ],
  examples: [
    { text: 'Я есмь хлеб жизни', translit: 'Ya yesm’ khleb zhizni', gloss: T('I am the bread of life.') },
    { text: 'не убоюсь зла', translit: 'ne uboyus’ zla', gloss: T('I will not fear evil.') },
    { text: 'Вот хлеб и вода.', translit: 'Vot khleb i voda.', gloss: T('Here are bread and water.') },
  ],
  tables: [
    { caption: T('Vowels and consonants'), head: [T('After a hard consonant'), T('After a soft consonant')], rows: [['а', 'я'], ['э', 'е'], ['ы', 'и'], ['о', 'ё'], ['у', 'ю']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which word ends in a soft consonant?'), options: [T('путь'), T('народ'), T('хлеб')], answer: 0, explanation: T('The final {ь} shows that the {т} of {путь} is soft.') },
  exercises: [
    { kind: 'fill', prompt: T('With which Russian letter would you write the final sound of {год}? ___'), answer: 'т', hint: T('At the end of a word the consonant loses its voice.'), explanation: T('Final {д} sounds {т}: {год} is said "got".') },
    { kind: 'choose', prompt: T('The strong syllable of {вода} is the last. How does the {о} sound?'), options: [T('a weak a'), T('a long o'), T('u')], answer: 0, explanation: T('Outside the strong syllable {о} loses its quality and sounds like a.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'мел', b: T('chalk') }, { a: 'мель', b: T('sandbank') }, { a: 'угол', b: T('corner') }, { a: 'уголь', b: T('coal') }], answer: [0, 1, 2, 3], explanation: T('Only {ь} tells each pair apart in writing.') },
  ],
};
