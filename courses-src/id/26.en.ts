import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Reading: Genesis 1:1-5'),
  subtitle: T('Jadilah terang'),
  section: T('Readings'),
  bibleRef: ['GEN.1.1-5'],
  body: C(`The opening of the Bible uses almost everything the course has shown.

## Verse 1

{menciptakan} "create" comes from {cipta}, with {meN-} and {-kan}. {langit dan bumi} is "sky and earth".

## Verse 2

{belum berbentuk} is "not yet formed": {belum}, because the form was still to come. {kosong} is "empty". {Roh Allah} is "the Spirit of God", with the owner second.

## Verse 3

{Berfirmanlah Allah}: verb first with {-lah}, narrative style. {Jadilah terang} is "let there be light". And the result: {lalu terang itu jadi} "then the light came to be", with {itu} because light was already mentioned.

## Verses 4 and 5

{dipisahkan-Nyalah} "he separated": passive with {di-}, {-Nya} as the doer and {-lah} for emphasis. {menamai} "to name" comes from {nama}, with {-i}. At the end, {hari pertama} "the first day".`),
  vocab: [
    V('berbentuk', 'bentuk', 'to have form'),
    V('kosong', 'kosong', 'empty'),
    V('gelap', 'gelap', 'dark, darkness'),
    V('Roh', 'roh', 'Spirit'),
    V('air', 'air', 'water'),
    V('jadi', 'jadi', 'to come to be'),
    V('dipisahkan', 'pisah', 'to be separated'),
    V('menamai', 'nama', 'to name'),
    V('menutupi', 'tutup', 'to cover'),
  ],
  rules: [
    { n: '1', text: T('{-Nya} after {di-} is the doer: "by him".') },
    { n: '2', text: T('Bible narrative often puts the verb first with {-lah}.') },
    { n: '3', text: T('{lalu} and {maka} chain events: "then".') },
  ],
  notes: [
    { label: T('Jadilah'), text: T('The same word {jadilah} is "let there be" in Genesis and "be done" in the Lord\'s Prayer.') },
  ],
  examples: [
    { text: 'Bumi belum berbentuk dan kosong', gloss: T('The earth was still formless and empty.') },
    { text: 'Lalu terang itu jadi.', gloss: T('And there was light.') },
    { text: 'Dan Allah menamai terang itu siang', gloss: T('God called the light day.') },
  ],
  tables: [
    { caption: T('Verbs in Genesis 1'), head: [T('Form'), T('Root'), T('Parts')], rows: [['menciptakan', 'cipta', 'meN- + -kan'], ['menutupi', 'tutup', 'meN- + -i'], ['dipisahkan', 'pisah', 'di- + -kan'], ['menamai', 'nama', 'meN- + -i']] },
  ],
  exercise: { kind: 'choose', prompt: T('Why {belum} in {belum berbentuk}?'), options: [T('because it is a prohibition'), T('because it negates a noun'), T('because the form was still to come')], answer: 2, explanation: T('{belum} is "not yet", and it expects the thing to happen later.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "___ terang" ("let there be light").'), answer: 'Jadilah', hint: T('"Come to be", as a solemn command.'), explanation: T('It is the command of {jadi} "come to be", with {-lah}.') },
    { kind: 'choose', prompt: T('Who is the doer in {dipisahkan-Nya}?'), options: [T('the light'), T('the darkness'), T('God')], answer: 2, explanation: T('Capitalized {-Nya} points to God as the one who separated.') },
    { kind: 'match', prompt: T('Match the opposites in the chapter.'), pairs: [{ a: 'terang', b: 'gelap' }, { a: 'siang', b: 'malam' }, { a: 'langit', b: 'bumi' }, { a: 'petang', b: 'pagi' }], answer: [0, 1, 2, 3], explanation: T('The whole chapter is built on pairs.') },
  ],
};
