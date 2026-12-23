import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('Relative clauses'),
  subtitle: T('the man who came, the book that I read'),
  section: T('The sentence'),
  bibleRef: ['JHN.11.25', 'JHN.4.29', 'JHN.1.38'],
  body: C(`A relative clause describes a noun without starting a new sentence: {the man who came}.

## who, which, that

{who} is for people: {the woman who believed}. {which} is for things: {the letter which came}. {that} serves for both.

## When it can be left out

If {that} is the object of the verb, it can go: {the book that I read} or {the book I read}. If it is the subject, it stays: {the man that came}.

## whose, where, what

{whose} shows possession: {a man whose name was John} "his name was John". {where} is for places: {the house where he lived}. {what} already contains "the thing that": {I know what he said}. For this reason {what} is not used after a noun.

## The commas

Without commas, the clause tells us which ones we mean: {the men who prayed were glad}, that is, just those who prayed. With commas, it adds a detail: {John, who was a prophet, spoke}. With commas we do not use {that}.

## The preposition

In ordinary use it stays at the end: {the man that I spoke to}. In very formal writing it can go first, with {whom}.`),
  vocab: [
    V('who', 'who', 'which person'),
    V('which', 'which', 'what thing'),
    V('that', 'that', 'joins a description to a noun'),
    V('whose', 'whose', 'belonging to whom'),
    V('where', 'where', 'in what place'),
    V('what', 'what', 'the thing that'),
    V('woman', 'woman', 'adult female person'),
    V('letter', 'letter', 'written message'),
    V('prophet', 'prophet', 'one who speaks for God'),
    V('dwell', 'dwell', 'to live in a place'),
  ],
  rules: [
    { n: '1', text: T('Person: {who} or {that}. Thing: {which} or {that}.') },
    { n: '2', text: T('The relative word can go when it is the object, not when it is the subject.') },
    { n: '3', text: T('Between commas, {who} or {which}, not {that}.') },
  ],
  notes: [
    { label: T('which for people'), text: T('In the KJV, {which} is also used for people: {a man, which told me all things} (John 4:29). Today we say {a man who told me everything}.') },
  ],
  examples: [
    { text: 'he that believeth in me, though he were dead, yet shall he live', gloss: T('The person who believes in me will live, even after dying.') },
    { text: 'Come, see a man, which told me all things that ever I did', gloss: T('Come and see a man who told me everything I have ever done.') },
    { text: 'where dwellest thou?', gloss: T('Where do you live?') },
    { text: 'The bread she made was good.', gloss: T('She made bread, and it was good.') },
  ],
  tables: [
    { caption: T('The relative words'), head: [T('Word'), T('For'), T('Example')], rows: [['who', T('people'), 'the man who came'], ['which', T('things'), 'the letter which came'], ['that', T('people and things'), 'the book that I read'], ['whose', T('possession'), 'a man whose son was ill'], ['where', T('places'), 'the house where he lived']] },
  ],
  exercise: { kind: 'choose', prompt: T('In which sentence can {that} be left out?'), options: [T('This is the man that came.'), T('This is the light that shines.'), T('This is the book that I read.')], answer: 2, explanation: T('There {that} is the object of {read}, and the subject is {I}. In the others, {that} is the subject.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "a man ___ name was John" (his name was John).'), answer: 'whose', hint: T('It shows possession.'), explanation: T('{whose} links the owner, {a man}, with what is his, {name}.') },
    { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('John, that was a prophet, spoke.'), T('John, what was a prophet, spoke.'), T('John, who was a prophet, spoke.')], answer: 2, explanation: T('Between commas, for a person, use {who}.') },
    { kind: 'match', prompt: T('Match the beginning with the end.'), pairs: [{ a: 'the letter', b: 'which Paul wrote' }, { a: 'the town', b: 'where he was born' }, { a: 'the boy', b: 'whose father was ill' }], answer: [0, 1, 2], explanation: T('{which} speaks of a thing, {where} points to a place, and {whose} shows possession.') },
  ],
};
