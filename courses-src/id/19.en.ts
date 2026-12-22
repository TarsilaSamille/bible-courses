import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Saying how: the adverb'),
  subtitle: T('dengan cepat, perlahan-lahan, sering'),
  section: T('The sentence'),
  bibleRef: ['PRO.3.5', 'MAT.28.20'],
  body: C(`The adjective already works as an adverb, with no ending: {dia berjalan cepat} "he walks fast".

## Three ways to make it clear

The most common is {dengan} + adjective or noun: {dengan cepat} "quickly", {dengan segenap hati} "with all one's heart". The second is {secara}, in formal texts: {secara rohani} "spiritually". The third is repetition: {perlahan-lahan} "slowly", {baik-baik} "properly".

## How often

{selalu} "always", {sering} "often", {kadang-kadang} "sometimes", {jarang} "rarely", {tidak pernah} "never". These come before the verb: {dia selalu berdoa} "he always prays".

## Where it goes

The adverb of manner goes after the verb and the object. The adverb of frequency goes before. And {hanya} "only" stands right before what it limits: {hanya Allah} "only God".`),
  vocab: [
    V('cepat', 'cepat', 'fast'),
    V('dengan cepat', 'cepat', 'quickly'),
    V('perlahan-lahan', 'perlahan', 'slowly'),
    V('selalu', 'selalu', 'always'),
    V('sering', 'sering', 'often'),
    V('kadang-kadang', 'kadang', 'sometimes'),
    V('jarang', 'jarang', 'rarely'),
    V('pernah', 'pernah', 'ever'),
    V('hanya', 'hanya', 'only'),
    V('segenap', 'segenap', 'whole, all'),
  ],
  rules: [
    { n: '1', text: T('Manner: {dengan} + adjective, after the verb.') },
    { n: '2', text: T('Frequency: before the verb. In the Bible, {senantiasa} "always" may also come after.') },
    { n: '3', text: T('"Never" is {tidak pernah}.') },
  ],
  notes: [
    { label: T('Cepatnya is not "quickly"'), text: T('{cepatnya} is "its speed" or "how fast!". And {secepatnya} is "as fast as possible".') },
  ],
  examples: [
    { text: 'Percayalah kepada Tuhan dengan segenap hatimu', gloss: T('Trust in the Lord with all your heart.') },
    { text: 'Aku menyertai kamu senantiasa', gloss: T('I am with you always.') },
    { text: 'Dia tidak pernah datang.', gloss: T('He never came.') },
  ],
  tables: [
    { caption: T('How often'), head: [T('Word'), T('Meaning')], rows: [['selalu', T('always')], ['sering', T('often')], ['kadang-kadang', T('sometimes')], ['jarang', T('rarely')], ['tidak pernah', T('never')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"Quickly" is:'), options: [T('cepatnya'), T('dengan cepat'), T('tercepat')], answer: 1, explanation: T('{dengan} + adjective makes the adverb. {tercepat} is "the fastest".') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Dia ___ berdoa" ("he always prays").'), answer: 'selalu', hint: T('The highest frequency.'), explanation: T('An adverb of frequency goes before the verb.') },
    { kind: 'choose', prompt: T('Which sentence says "he never drinks"?'), options: [T('Dia pernah minum'), T('Dia tidak pernah minum'), T('Dia belum minum')], answer: 1, explanation: T('{pernah} is "ever"; with {tidak} it becomes "never". {belum} would be "not yet".') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'hanya', b: T('only') }, { a: 'jarang', b: T('rarely') }, { a: 'perlahan-lahan', b: T('slowly') }, { a: 'cepat', b: T('fast') }], answer: [0, 1, 2, 3], explanation: T('{jarang} is the opposite of {sering}; {cepat}, of {perlahan-lahan}.') },
  ],
};
