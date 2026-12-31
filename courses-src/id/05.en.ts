import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Reading: John 1:1'),
  subtitle: T('Pada mulanya adalah Firman'),
  section: T('Readings'),
  bibleRef: ['JHN.1.1', 'JHN.1.4', 'JHN.1.14'],
  body: C(`The verse has three short clauses, and all three turn on {Firman}, the "Word".

## Word by word

{Pada mulanya}: {pada} is "in", {mula} is "beginning" and {-nya} makes it definite: "in the beginning". {adalah} stands for "was", since the verb shows no tense. The first clause says "in the beginning was the Word".

In the second, {itu} picks up what was just mentioned: {Firman itu}, "that Word", which English turns into "the Word". {bersama-sama dengan} is "together with".

In the third, {adalah} links two nouns: {Firman itu adalah Allah}, "the Word was God".

## Why Firman

{firman} is God's speech. Human speech is {kata} or {perkataan}. The same root gives the verb {berfirman}, used when the speaker is God. Capitalized, {Firman} is Christ, and John 1:14 confirms it: the Word "became man", {menjadi manusia}.`),
  vocab: [
    V('pada', 'pada', 'in, at (time)'),
    V('mula', 'mula', 'beginning'),
    V('Firman', 'firman', 'Word (of God)'),
    V('bersama-sama', 'sama', 'together'),
    V('kata', 'kata', 'word'),
    V('menjadi', 'jadi', 'to become'),
    V('manusia', 'manusia', 'human being'),
    V('hidup', 'hidup', 'life; to live'),
    V('berfirman', 'firman', 'to speak (God)'),
  ],
  rules: [
    { n: '1', text: T('Noun + {itu} picks up someone or something already mentioned.') },
    { n: '2', text: T('{firman} is God\'s speech; {kata} is human speech.') },
    { n: '3', text: T('{pada} is used for time: {pada mulanya}, {pada hari ini}.') },
  ],
  notes: [
    { label: T('The translation used'), text: T('The biblical examples in this course come from the Terjemahan Baru (TB), the version most read in Indonesian churches.') },
  ],
  examples: [
    { text: 'Pada mulanya adalah Firman', gloss: T('In the beginning was the Word.') },
    { text: 'Firman itu adalah Allah', gloss: T('The Word was God.') },
    { text: 'hidup itu adalah terang manusia', gloss: T('The life was the light of men.') },
  ],
  tables: [
    { caption: T('The three clauses of John 1:1'), head: [T('Indonesian'), T('Meaning')], rows: [['Pada mulanya adalah Firman', T('in the beginning was the Word')], ['Firman itu bersama-sama dengan Allah', T('the Word was with God')], ['Firman itu adalah Allah', T('the Word was God')]] },
  ],
  exercise: { kind: 'choose', prompt: T('What does {itu} do in {Firman itu}?'), options: [T('negates the clause'), T('marks the plural'), T('picks up the Word already mentioned')], answer: 2, explanation: T('{itu} after a noun points to what is already known, like the English "the".') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Pada mulanya adalah ___".'), answer: 'Firman', hint: T('"Word", when it is God\'s.'), explanation: T('It is the first clause of John 1:1.') },
    { kind: 'choose', prompt: T('Who is the subject of {berfirman}?'), options: [T('anyone'), T('only prophets'), T('God')], answer: 2, explanation: T('{berfirman} is reserved for God. People use {berkata}.') },
    { kind: 'match', prompt: T('Match the phrase with its meaning.'), pairs: [{ a: 'pada mulanya', b: T('in the beginning') }, { a: 'dengan Allah', b: T('with God') }, { a: 'menjadi manusia', b: T('to become man') }], answer: [0, 1, 2], explanation: T('All three are in John 1.') },
  ],
};
