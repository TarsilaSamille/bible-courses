import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Prepositions'),
  subtitle: T('di, ke, dari, pada, kepada, untuk, dengan'),
  section: T('The sentence'),
  bibleRef: ['PSA.23.2', 'MAT.28.19', 'JHN.14.6'],
  body: C(`Three prepositions take care of place: {di} "in, at", {ke} "to", {dari} "from". {di rumah} "at home", {ke rumah} "to the house", {dari rumah} "from home".

## With people and with time

For people, {ke} becomes {kepada}: {kepada Allah} "to God". For time and ideas use {pada}: {pada hari ini} "on this day".

## For, with, by

{untuk} "for (purpose)", {bagi} "for, on behalf of", {dengan} "with", {tanpa} "without", {oleh} "by", {tentang} "about".

## Inside, on top, between

Join {di}, {ke} or {dari} to a position word: {di dalam} "inside", {di atas} "on top of", {di bawah} "under", {di antara} "between, among", {di depan} "in front of". {ke dalam} is "into", {dari atas} is "from above".

All of them are written separately from the noun.`),
  vocab: [
    V('ke', 'ke', 'to (place)'),
    V('dari', 'dari', 'from'),
    V('kepada', 'kepada', 'to (a person)'),
    V('untuk', 'untuk', 'for (purpose)'),
    V('bagi', 'bagi', 'for'),
    V('tanpa', 'tanpa', 'without'),
    V('tentang', 'tentang', 'about'),
    V('dalam', 'dalam', 'in, inside'),
    V('atas', 'atas', 'top, above'),
    V('antara', 'antara', 'between, among'),
    V('bawah', 'bawah', 'below, under'),
  ],
  rules: [
    { n: '1', text: T('Place: {di} staying, {ke} going, {dari} coming.') },
    { n: '2', text: T('Person: {kepada}, not {ke}.') },
    { n: '3', text: T('Prepositions are written apart; the prefix {di-} is attached.') },
  ],
  notes: [
    { label: T('Daripada'), text: T('{daripada} joins {dari} and {pada} and today is used to compare: "than". For origin, use {dari}.') },
  ],
  examples: [
    { text: 'Ia membimbing aku ke air yang tenang', gloss: T('He leads me to quiet waters.') },
    { text: 'baptislah mereka dalam nama Bapa dan Anak dan Roh Kudus', gloss: T('Baptize them in the name of the Father, the Son and the Holy Spirit.') },
    { text: 'Buku itu di atas meja.', gloss: T('The book is on the table.') },
  ],
  tables: [
    { caption: T('Place in three directions'), head: [T('Position'), T('Where'), T('Where to'), T('Where from')], rows: [[T('house'), 'di rumah', 'ke rumah', 'dari rumah'], [T('inside'), 'di dalam', 'ke dalam', 'dari dalam'], [T('top'), 'di atas', 'ke atas', 'dari atas']] },
  ],
  exercise: { kind: 'choose', prompt: T('"To pray to God" is:'), options: [T('berdoa ke Allah'), T('berdoa kepada Allah'), T('berdoa di Allah')], answer: 1, explanation: T('God is a person, and with people {ke} becomes {kepada}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Yesus pergi ___ Yerusalem" ("Jesus went to Jerusalem").'), answer: 'ke', hint: T('A place, with movement.'), explanation: T('{ke} marks the destination when it is a place.') },
    { kind: 'choose', prompt: T('Which one is spelled correctly?'), options: [T('dirumah'), T('di rumah'), T('di-rumah')], answer: 1, explanation: T('Place {di} stays separate. Only the passive prefix is attached.') },
    { kind: 'match', prompt: T('Match the preposition with its meaning.'), pairs: [{ a: 'tanpa', b: T('without') }, { a: 'tentang', b: T('about') }, { a: 'di antara', b: T('among') }, { a: 'di bawah', b: T('under') }], answer: [0, 1, 2, 3], explanation: T('The last two are {di} plus a position word.') },
  ],
};
