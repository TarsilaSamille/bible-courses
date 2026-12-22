import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('The word yang'),
  subtitle: T('orang yang percaya, yang baru, yang kedua'),
  section: T('The sentence'),
  bibleRef: ['JHN.3.16', 'MAT.5.3'],
  body: C(`{yang} links a noun to the clause that describes it, like "who", "which" or "that": {orang yang percaya} "the person who believes".

## One form for everything

{yang} does not change for people, things, singular or plural.

## With an adjective

A single adjective does without {yang}: {rumah besar}. With {yang}, the quality stands out and sets one thing apart from others: {rumah yang besar} "the house that is big". With two qualities it is almost compulsory: {suara yang besar dan nyaring}.

## With no noun before it

On its own, {yang} is "the one that": {yang baru} "the new one", {yang kedua} "the second one", {yang percaya} "whoever believes".

## What is not possible

The clause after {yang} treats the noun as its subject. So "the book that I read" uses the passive: {buku yang saya baca}, not the form with {meN-}.`),
  vocab: [
    V('yang', 'yang', 'who, which, that'),
    V('percaya', 'percaya', 'to believe'),
    V('setiap', 'setiap', 'every, each'),
    V('baru', 'baru', 'new'),
    V('nyaring', 'nyaring', 'loud'),
    V('miskin', 'miskin', 'poor'),
    V('berbahagialah', 'bahagia', 'blessed, happy'),
    V('kekal', 'kekal', 'eternal'),
  ],
  rules: [
    { n: '1', text: T('Noun + {yang} + describing clause.') },
    { n: '2', text: T('{yang} with no noun before it = "the one that".') },
    { n: '3', text: T('If the noun is the object of the clause, use the passive after {yang}.') },
  ],
  notes: [
    { label: T('The ordinal'), text: T('"The second" is {yang kedua}, with {ke-}. {dua} without {ke-} is just "two".') },
  ],
  examples: [
    { text: 'supaya setiap orang yang percaya kepada-Nya tidak binasa', gloss: T('so that everyone who believes in him may not perish') },
    { text: 'Berbahagialah orang yang membawa damai', gloss: T('Blessed are the peacemakers.') },
    { text: 'Buku yang saya baca itu baik.', gloss: T('The book that I read is good.') },
  ],
  tables: [
    { caption: T('yang in use'), head: [T('Indonesian'), T('Meaning')], rows: [['orang yang miskin', T('the person who is poor')], ['yang percaya', T('whoever believes')], ['hidup yang kekal', T('eternal life')], ['buku yang saya baca', T('the book that I read')]] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "the book that I read"?'), options: [T('buku yang saya membaca'), T('yang buku saya baca'), T('buku yang saya baca')], answer: 2, explanation: T('The book is what gets read, so the root goes without {meN-}: {saya baca}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "hidup ___ kekal" ("eternal life").'), answer: 'yang', hint: T('It links the noun to the quality.'), explanation: T('{yang} highlights the quality: the life that is eternal.') },
    { kind: 'choose', prompt: T('"The second one" is:'), options: [T('yang dua'), T('dua yang'), T('yang kedua')], answer: 2, explanation: T('The ordinal needs {ke-}: {kedua}, {ketiga}.') },
    { kind: 'match', prompt: T('Match the phrase with its meaning.'), pairs: [{ a: 'yang baru', b: T('the new one') }, { a: 'yang percaya', b: T('whoever believes') }, { a: 'setiap orang', b: T('every person') }], answer: [0, 1, 2], explanation: T('In the first two, {yang} stands in for the missing noun.') },
  ],
};
