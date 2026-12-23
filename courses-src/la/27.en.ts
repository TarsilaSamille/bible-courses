import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Particles and counting'),
  subtitle: T('enim, autem, -que, nonne; semel, bis, ter'),
  section: T('Adverbs and particles'),
  bibleRef: ['PSA.21.20', 'MAT.26.22', 'MAT.26.34', 'GEN.1.3'],
  body: C(`Particles are short words that link sentences or set the tone of a question. Many do not open the sentence.

## In second place

{enim} "for", {autem} "but, now", {vero} "however" and {quoque} "also" come after the first word or group: {Tu autem} "but you". In English they usually move to the front.

## At the start

{sed} "but", {nam} "for" and {et} "and" usually open the sentence. {ergo} and {igitur} "therefore" vary their place.

## Attached at the end

{-que} is "and", fixed to the second word: {cælum terraque} "heaven and earth". So {dixitque} is "and he said".

## In pairs

{et … et} "both … and", {neque … neque} "neither … nor".

## Questions

{-ne} asks without suggesting the answer: {Venitne?} "did he come?". {nonne} expects "yes", and {num} or {numquid} generally expects "no".

## How many times

{semel} "once", {bis} "twice", {ter} "three times", {quater} "four times". They are adverbs and are not declined.`),
  vocab: [
    V('enim', 'enim', 'for'),
    V('autem', 'autem', 'but, now'),
    V('vero', 'vero', 'however; in truth'),
    V('quoque', 'quoque', 'also, too'),
    V('sed', 'sed', 'but'),
    V('nam', 'nam', 'for'),
    V('ergo', 'ergo', 'therefore, so'),
    V('neque', 'neque', 'nor, and not'),
    V('nonne', 'nonne', 'is it not so that…?'),
    V('numquid', 'numquid', 'surely not…?'),
    V('ter', 'ter', 'three times'),
    V('nego', 'nego', 'to deny (inf. negare)'),
  ],
  rules: [
    { n: '1', text: T('{enim}, {autem}, {vero} and {quoque} do not open the sentence.') },
    { n: '2', text: T('{-que} links the word it is fixed to with the one before.') },
    { n: '3', text: T('{nonne} expects "yes"; {num} and {numquid} generally expect "no".') },
  ],
  notes: [
    { label: T('Seventy times seven'), text: T('In Matthew 18:21-22 Peter asks {usque septies?} "up to seven times?". Jesus answers {usque septuagies septies}. {septies} follows the {-ies} pattern of higher numbers, like {decies} "ten times".') },
  ],
  examples: [
    { text: 'Tu autem, Domine, ne elongaveris auxilium tuum a me', gloss: T('But you, Lord, do not take your help far from me.') },
    { text: 'Numquid ego sum Domine?', gloss: T('Surely it is not I, Lord?') },
    { text: 'antequam gallus cantet, ter me negabis', gloss: T('Before the cock crows, you will deny me three times.') },
    { text: 'Dixitque Deus: Fiat lux.', gloss: T('And God said: let there be light.') },
  ],
  tables: [
    { caption: T('The place of the particles'), head: [T('Particle'), T('Meaning'), T('Place')], rows: [['sed', T('but'), T('start')], ['autem', T('but, now'), T('second')], ['nam', T('for'), T('start')], ['enim', T('for'), T('second')], ['quoque', T('also'), T('after the word stressed')], ['-que', T('and'), T('attached at the end')]] },
  ],
  exercise: { kind: 'choose', prompt: T('The question {Nonne Petrus venit?} expects the answer:'), options: [T('yes'), T('no'), T('neither')], answer: 0, explanation: T('{nonne} contains {non}, like "did not Peter come?", and expects a "yes".') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Petrus ___ negavit" ("Peter denied three times").'), answer: 'ter', hint: T('Number adverb, not {tres}.'), explanation: T('{tres} counts things; {ter} counts how many times.') },
    { kind: 'choose', prompt: T('Which sentence has the particle in the right place?'), options: [T('Deus enim bonus est.'), T('Enim Deus bonus est.'), T('Deus bonus est enim.')], answer: 0, explanation: T('{enim} comes in second place, after the first word.') },
    { kind: 'match', prompt: T('Match the particle with its meaning.'), pairs: [{ a: 'enim', b: T('for') }, { a: 'ergo', b: T('therefore') }, { a: 'quoque', b: T('also') }, { a: 'neque', b: T('nor') }], answer: [0, 1, 2, 3], explanation: T('{enim} explains, {ergo} concludes, {quoque} adds and {neque} denies again.') },
  ],
};
