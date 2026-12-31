import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Nouns with ke-…-an, pe- and -an'),
  subtitle: T('kebenaran, pekerja, makanan'),
  section: T('Prefixes and suffixes'),
  bibleRef: ['JHN.8.32', 'JHN.11.25'],
  body: C(`Four patterns make nouns from other words. If you recognize them you can guess a good part of the vocabulary of the Bible.

## ke-…-an: the idea

{benar} "true" gives {kebenaran} "truth". {bangkit} "rise" gives {kebangkitan} "resurrection". {raja} "king" gives {kerajaan} "kingdom". {baik} gives {kebaikan} "goodness".

## pe-: the doer

{kerja} gives {pekerja} "worker". When the verb uses {meN-}, the nasal shows up here too: {menulis}, {penulis} "writer"; {membaca}, {pembaca} "reader".

## peN-…-an and per-…-an: the action

{mengampuni} "forgive" gives {pengampunan} "forgiveness". {berjanji} "promise" gives {perjanjian} "promise, covenant", as in {Perjanjian Baru} "New Testament".

## -an: the thing

{makan} gives {makanan} "food", {minum} gives {minuman} "drink", {tulis} gives {tulisan} "written text".`),
  vocab: [
    V('kebenaran', 'benar', 'truth, righteousness'),
    V('kebangkitan', 'bangkit', 'resurrection'),
    V('kebaikan', 'baik', 'goodness'),
    V('pekerja', 'kerja', 'worker'),
    V('penulis', 'tulis', 'writer'),
    V('pengampunan', 'ampun', 'forgiveness'),
    V('perjanjian', 'janji', 'covenant, testament'),
    V('minuman', 'minum', 'drink'),
    V('tulisan', 'tulis', 'writing'),
    V('raja', 'raja', 'king'),
  ],
  rules: [
    { n: '1', text: T('{ke-…-an}: idea or quality.') },
    { n: '2', text: T('{pe-} or {peN-}: the doer.') },
    { n: '3', text: T('{-an}: the thing that results.') },
  ],
  notes: [
    { label: T('Not everything with ke-'), text: T('The {ke-} of {kedua} "second" makes ordinals, and separate {ke} is "to". They are three different things.') },
  ],
  examples: [
    { text: 'dan kebenaran itu akan memerdekakan kamu', gloss: T('And the truth will set you free.') },
    { text: 'Akulah kebangkitan dan hidup', gloss: T('I am the resurrection and the life.') },
    { text: 'Lukas adalah penulis.', gloss: T('Luke is a writer.') },
  ],
  tables: [
    { caption: T('From root to noun'), head: [T('Pattern'), T('Root'), T('Noun')], rows: [['ke-…-an', 'benar', T('kebenaran (truth)')], ['peN-', 'tulis', T('penulis (writer)')], ['per-…-an', 'janji', T('perjanjian (covenant)')], ['-an', 'makan', T('makanan (food)')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{baca} is "read". "Reader" is:'), options: [T('bacaan'), T('pembaca'), T('kebacaan')], answer: 1, explanation: T('{peN-} forms the doer, with the same nasal as {membaca}. {bacaan} is what you read.') },
  exercises: [
    { kind: 'fill', prompt: T('Form "truth" from {benar}: ___'), answer: 'kebenaran', hint: T('Use ke-…-an.'), explanation: T('{ke-…-an} turns the adjective into an idea.') },
    { kind: 'choose', prompt: T('{minuman} is:'), options: [T('the drinker'), T('a drink'), T('the act of drinking')], answer: 1, explanation: T('{-an} gives the thing. The drinker would be {peminum}.') },
    { kind: 'match', prompt: T('Match the noun with its root.'), pairs: [{ a: 'kebangkitan', b: 'bangkit' }, { a: 'pengampunan', b: 'ampun' }, { a: 'pekerja', b: 'kerja' }, { a: 'tulisan', b: 'tulis' }], answer: [0, 1, 2, 3], explanation: T('Take off the beginning and the end, and the dictionary word is left.') },
  ],
};
