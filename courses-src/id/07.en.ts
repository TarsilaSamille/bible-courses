import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('Reading: the Lord\'s Prayer'),
  subtitle: T('Bapa kami yang di sorga'),
  section: T('Readings'),
  bibleRef: ['MAT.6.9-13'],
  body: C(`The prayer opens with {Bapa kami yang di sorga}: "our Father who is in heaven". {kami} is the "our" that does not include God, and {yang} is "who".

## Three requests with -lah

{dikuduskanlah nama-Mu} "hallowed be your name". {datanglah Kerajaan-Mu} "your kingdom come". {jadilah kehendak-Mu} "your will be done". In each, {-lah} turns the word into a solemn request, and that word comes first.

## Capital -Mu

{-mu} attached to a noun is "your". The capital in {-Mu} shows that the owner is God: {nama-Mu} "your name", {Kerajaan-Mu} "your kingdom".

## Bread and forgiveness

{Berikanlah kami} "give us" comes from {beri} "give". {pada hari ini} is "on this day", "today". {makanan} is "food", from {makan} "eat". Then {ampunilah kami akan kesalahan kami}: "forgive us our wrongs". Here {akan} is not the future: it is a preposition, "for", "regarding".`),
  vocab: [
    V('Bapa', 'bapa', 'Father'),
    V('sorga', 'sorga', 'heaven'),
    V('nama', 'nama', 'name'),
    V('kerajaan', 'raja', 'kingdom'),
    V('kehendak', 'kehendak', 'will'),
    V('beri', 'beri', 'to give'),
    V('makanan', 'makan', 'food'),
    V('ampunilah', 'ampun', 'forgive!'),
    V('kesalahan', 'salah', 'wrong, fault'),
    V('hari', 'hari', 'day'),
  ],
  rules: [
    { n: '1', text: T('Verb + {-lah} at the start of the sentence is a solemn request or command.') },
    { n: '2', text: T('{-mu} is "your"; {-Mu} with a capital refers to God.') },
    { n: '3', text: T('{akan} before a verb is future; before a noun it is "for", "regarding".') },
  ],
  notes: [
    { label: T('langit and sorga'), text: T('{langit} is the sky you see; {sorga} is God\'s dwelling. Today it is also spelled {surga}.') },
  ],
  examples: [
    { text: 'Bapa kami yang di sorga', gloss: T('Our Father in heaven') },
    { text: 'datanglah Kerajaan-Mu', gloss: T('Your kingdom come.') },
    { text: 'lepaskanlah kami dari pada yang jahat', gloss: T('Deliver us from evil.') },
  ],
  tables: [
    { caption: T('Requests in the Lord\'s Prayer'), head: [T('Indonesian'), T('Root'), T('Meaning')], rows: [['dikuduskanlah', T('kudus (holy)'), T('be hallowed')], ['berikanlah', T('beri (give)'), T('give')], ['ampunilah', T('ampun (pardon)'), T('forgive')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Why does the prayer use {kami} and not {kita}?'), options: [T('because it is more polite'), T('because God is the listener'), T('because it is singular')], answer: 1, explanation: T('{kami} leaves out the listener, and the listener of the prayer is God.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "datanglah ___-Mu" ("your kingdom come").'), answer: 'Kerajaan', hint: T('It comes from raja, "king".'), explanation: T('{kerajaan} is "kingdom", formed from {raja} "king".') },
    { kind: 'choose', prompt: T('In {akan kesalahan kami}, {akan} means:'), options: [T('will'), T('regarding'), T('not')], answer: 1, explanation: T('What follows is a noun, {kesalahan}, not a verb. So it is not the future.') },
    { kind: 'match', prompt: T('Match the word with its root.'), pairs: [{ a: 'makanan', b: 'makan' }, { a: 'kerajaan', b: 'raja' }, { a: 'kesalahan', b: 'salah' }, { a: 'berikanlah', b: 'beri' }], answer: [0, 1, 2, 3], explanation: T('Remove prefixes and suffixes and you find the root, which is what the dictionary lists.') },
  ],
};
