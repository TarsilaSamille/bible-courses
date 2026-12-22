import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('The prefix ber-'),
  subtitle: T('berdoa, berjalan, berkata'),
  section: T('Prefixes and suffixes'),
  bibleRef: ['PSA.23.4', 'MAT.6.9'],
  body: C(`{ber-} forms verbs that do not pass the action on to an object. The meaning is often "have" or "do" what the root says.

## With nouns

{doa} "prayer" gives {berdoa} "pray". {kata} "word" gives {berkata} "say". {buah} "fruit" gives {berbuah} "bear fruit". {dosa} "sin" gives {berdosa} "to sin" or "to be sinful".

## With actions

{jalan} gives {berjalan} "walk", {diri} gives {berdiri} "stand", {henti} gives {berhenti} "stop".

## Special roots

The r disappears when the root begins with r or has "er" in its first syllable: {kerja} gives {bekerja} "work". And {ajar} gives {belajar} "study, learn".

## ber- and meN-

Compare {belajar} "learn" with {mengajar} "teach", from the same root. {ber-} stays with the subject; {meN-} reaches another person or thing.`),
  vocab: [
    V('berkata', 'kata', 'to say'),
    V('berjalan', 'jalan', 'to walk'),
    V('berdiri', 'diri', 'to stand'),
    V('berhenti', 'henti', 'to stop'),
    V('berbuah', 'buah', 'to bear fruit'),
    V('berdosa', 'dosa', 'to sin'),
    V('bekerja', 'kerja', 'to work'),
    V('belajar', 'ajar', 'to study, to learn'),
    V('mengajar', 'ajar', 'to teach'),
    V('lembah', 'lembah', 'valley'),
  ],
  rules: [
    { n: '1', text: T('{ber-} + root: verb with no direct object.') },
    { n: '2', text: T('{ber-} becomes {be-} before r and in {bekerja}; with {ajar} it is {bel-}.') },
    { n: '3', text: T('The person reached takes a preposition: {berkata kepada dia} "say to him".') },
  ],
  notes: [
    { label: T('ber- with clothes and age'), text: T('{ber-} also tells what someone wears or has: {berbaju putih} "dressed in white", {berumur dua belas tahun} "to be twelve years old".') },
  ],
  examples: [
    { text: 'Sekalipun aku berjalan dalam lembah kekelaman', gloss: T('Even though I walk through the dark valley') },
    { text: 'Karena itu berdoalah demikian', gloss: T('Pray, then, like this.') },
    { text: 'Kami belajar bahasa Indonesia.', gloss: T('We study Indonesian.') },
  ],
  tables: [
    { caption: T('Same root, two verbs'), head: [T('Root'), 'ber-', 'meN-'], rows: [['ajar', T('belajar (learn)'), T('mengajar (teach)')], ['henti', T('berhenti (stop)'), T('menghentikan (make stop)')], ['buah', T('berbuah (bear fruit)'), T('membuahkan (produce)')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Which verb does "the teacher teaches" need?'), options: [T('mengajar'), T('belajar'), T('berajar')], answer: 0, explanation: T('{mengajar} carries the action to someone else. {belajar} is what the student does.') },
  exercises: [
    { kind: 'fill', prompt: T('Form "work" from {kerja}: ___'), answer: 'bekerja', hint: T('The prefix loses its r.'), explanation: T('The first syllable of {kerja} already has "er", so {ber-} loses its r.') },
    { kind: 'choose', prompt: T('{berbuah} means:'), options: [T('to bear fruit'), T('to pick fruit'), T('to eat fruit')], answer: 0, explanation: T('{ber-} + noun usually means "have" or "produce" it.') },
    { kind: 'match', prompt: T('Match the verb with its meaning.'), pairs: [{ a: 'berdiri', b: T('to stand') }, { a: 'berhenti', b: T('to stop') }, { a: 'berkata', b: T('to say') }, { a: 'berdosa', b: T('to sin') }], answer: [0, 1, 2, 3], explanation: T('None of them takes a direct object.') },
  ],
};
