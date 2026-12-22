import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('The passive: di-'),
  subtitle: T('dibaca, ditulis oleh, kubaca'),
  section: T('The verb'),
  bibleRef: ['JHN.1.3', 'MAT.7.7', 'MAT.5.4'],
  body: C(`Indonesian uses the passive far more than English. Replace {meN-} with {di-} and the root shows up whole: {membaca} "read", {dibaca} "be read"; {menulis} "write", {ditulis} "be written".

## Who did it

The doer comes later, with {oleh} "by", which may be left out: {surat itu ditulis oleh Paulus} "the letter was written by Paul".

## When the doer is "I" or "you"

Then {di-} is not used. The pronoun is attached to the root or placed right before it: {kubaca} "read by me", {kaubaca} "read by you", {buku itu saya baca} "that book, I read it". English almost always uses the active here.

## Why it is so common

The passive puts first the thing being talked about. In the Bible it also avoids saying who acts when it is God: {mereka akan dihibur} "they will be comforted".

Do not confuse it with {di} "in, at", which is written separately: {di rumah} "at home".`),
  vocab: [
    V('dibaca', 'baca', 'to be read'),
    V('ditulis', 'tulis', 'to be written'),
    V('oleh', 'oleh', 'by (the doer)'),
    V('kubaca', 'baca', 'read by me'),
    V('dihibur', 'hibur', 'to be comforted'),
    V('dijadikan', 'jadi', 'to be made'),
    V('diberikan', 'beri', 'to be given'),
    V('di', 'di', 'in, at (place)'),
    V('surat', 'surat', 'letter'),
  ],
  rules: [
    { n: '1', text: T('Passive: {di-} + whole root.') },
    { n: '2', text: T('With "I" and "you": {ku-} and {kau-} instead of {di-}.') },
    { n: '3', text: T('Attached {di-} is passive; separate {di} is "in".') },
  ],
  notes: [
    { label: T('The root comes back'), text: T('In the passive the dropped letter returns: {menulis}, but {ditulis}. It is a good way to find the root.') },
  ],
  examples: [
    { text: 'Segala sesuatu dijadikan oleh Dia', gloss: T('All things were made by him.') },
    { text: 'maka akan diberikan kepadamu', gloss: T('And it will be given to you.') },
    { text: 'karena mereka akan dihibur', gloss: T('For they will be comforted.') },
    { text: 'Buku itu sudah kubaca.', gloss: T('That book, I have already read.') },
  ],
  tables: [
    { caption: T('Active and passive'), head: [T('Root'), T('Active'), T('Passive')], rows: [['tulis', 'menulis', 'ditulis'], ['kirim', 'mengirim', 'dikirim'], ['ambil', 'mengambil', 'diambil'], ['lihat', 'melihat', 'dilihat']] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the passive of {mengirim}?'), options: [T('dingirim'), T('dikirim'), T('dimengirim')], answer: 1, explanation: T('Remove {meN-} and the k of the root returns: {kirim}, {dikirim}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Surat itu ditulis ___ Paulus" ("the letter was written by Paul").'), answer: 'oleh', hint: T('It is "by".'), explanation: T('{oleh} introduces the doer in the passive.') },
    { kind: 'choose', prompt: T('In which sentence does "di" mean "in, at"?'), options: [T('Surat itu dibaca'), T('Dia di rumah'), T('Pintu itu dibuka')], answer: 1, explanation: T('Separate from what follows, {di} is a place word. Joined to a verb, it is passive.') },
    { kind: 'match', prompt: T('Match the active with the passive.'), pairs: [{ a: 'memukul', b: 'dipukul' }, { a: 'mencari', b: 'dicari' }, { a: 'menulis', b: 'ditulis' }, { a: 'mendengar', b: 'didengar' }], answer: [0, 1, 2, 3], explanation: T('In the passive the root always appears in full.') },
  ],
};
