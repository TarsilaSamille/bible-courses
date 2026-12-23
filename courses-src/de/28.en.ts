import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('dass, weil, wenn and zu'),
  subtitle: T('Ich weiß, dass er kommt; um zu beten'),
  section: T('Verbs'),
  bibleRef: ['GEN.1.10', 'MAT.2.2', 'JHN.14.3'],
  body: C(`One clause can depend on another. In German it begins with a linking word, follows a comma and sends the conjugated verb to the end.

## The most common links

{dass} "that": {Ich weiß, dass er heute kommt}. {weil} "because": {Ich bleibe, weil es regnet}. {wenn} "if, when": {Wenn es regnet, bleibe ich}. {ob} "whether": {Ich weiß nicht, ob er kommt}. {damit} "so that". Compare {denn} "for", which does not change the order: {Ich bleibe, denn es regnet}.

## The dependent clause first

It counts as first place, and the main verb comes right after the comma: {Wenn es regnet, bleibe ich} "if it rains, I stay".

## zu with the infinitive

If the subject is the same, use {zu} with the infinitive at the end: {Ich hoffe, dich zu sehen} "I hope to see you". Purpose is {um … zu}: {Er kommt, um zu beten} "he comes in order to pray". "Without" is {ohne … zu}: {ohne zu fragen} "without asking". After the modals there is no {zu}.`),
  vocab: [
    V('dass', 'dass', 'that'),
    V('weil', 'weil', 'because'),
    V('wenn', 'wenn', 'if; when'),
    V('ob', 'ob', 'whether'),
    V('damit', 'damit', 'so that'),
    V('denn', 'denn', 'for, because'),
    V('fragen', 'fragen', 'to ask'),
    V('anbeten', 'anbeten', 'to worship'),
    V('versuchen', 'versuchen', 'to try; to tempt'),
    V('sondern', 'sondern', 'but rather'),
  ],
  rules: [
    { n: '1', text: T('After {dass}, {weil}, {wenn}, {ob}, {damit}: conjugated verb at the end.') },
    { n: '2', text: T('Same subject: {zu} + infinitive. Purpose: {um … zu}.') },
    { n: '3', text: T('{denn} keeps the ordinary order; {weil} sends the verb to the end.') },
  ],
  notes: [
    { label: T('auf daß'), text: T('The 1912 Bible uses {auf daß} for "in order that". Today people say {damit}. Sometimes {daß} alone also shows purpose.') },
  ],
  examples: [
    { text: 'Und Gott sah, daß es gut war.', gloss: T('And God saw that it was good.') },
    { text: 'auf daß ihr seid, wo ich bin', gloss: T('So that you may be where I am.') },
    { text: 'und sind gekommen, ihn anzubeten', gloss: T('And have come to worship him.') },
    { text: 'Ich lerne Deutsch, um die Bibel zu lesen.', gloss: T('I am learning German in order to read the Bible.') },
  ],
  tables: [
    { caption: T('Where the verb goes'), head: [T('Link'), T('Example'), T('Verb')], rows: [['dass', 'Ich weiß, dass er kommt.', T('at the end')], ['weil', 'Ich bleibe, weil es regnet.', T('at the end')], ['denn', 'Ich bleibe, denn es regnet.', T('second')], ['und', 'Ich bleibe, und er geht.', T('second')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"I know that he is coming today" is:'), options: [T('Ich weiß, dass kommt er heute.'), T('Ich weiß, dass er heute kommt.'), T('Ich weiß, dass heute kommt er.')], answer: 1, explanation: T('{dass} sends the conjugated verb to the end of the clause.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in "because": "Ich bleibe, ___ es heute regnet" ("I am staying because it is raining today").'), answer: 'weil', hint: T('Four letters; the verb is at the end, so it is not {denn}.'), explanation: T('With {denn} it would be {denn es regnet heute}; the verb at the end calls for {weil}.') },
    { kind: 'choose', prompt: T('"I hope to see you" is:'), options: [T('Ich hoffe, dich sehen.'), T('Ich hoffe, dich zu sehen.'), T('Ich hoffe, zu dich sehen.')], answer: 1, explanation: T('{zu} stands right before the infinitive, at the end.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'weil', b: T('because') }, { a: 'damit', b: T('so that') }, { a: 'dass', b: T('that') }, { a: 'ob', b: T('whether') }], answer: [0, 1, 2, 3], explanation: T('{ob} fits after "I do not know" and "I ask"; {wenn} is the "if" of a condition.') },
  ],
};
