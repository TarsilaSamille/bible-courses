import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('The modal verbs'),
  subtitle: T('können, müssen, sollen, wollen, dürfen, mögen'),
  section: T('Verbs'),
  bibleRef: ['JHN.15.5', 'MAT.22.39', 'LUK.10.25'],
  body: C(`Six verbs say whether something is possible, required or wanted. The main verb goes to the end, in the infinitive, without {zu}: {Ich kann das Buch lesen} "I can read the book".

## What each one means

{können} "can, to be able"; {müssen} "must, to have to"; {sollen} "shall, to be supposed to", by someone's order or request; {wollen} "to want"; {dürfen} "may, to be allowed"; {mögen} "to like".

## The forms

In the singular the vowel usually changes, and {ich} and {er} are the same, with no ending: {ich kann}, {er kann}; {ich muss}, {er muss}; {ich darf}, {er darf}; {ich will}, {er will}; {ich mag}, {er mag}. {sollen} keeps its vowel: {ich soll}. In the plural all is regular: {wir können}.

## möchte

{ich möchte} "I would like" is the polite way to ask: {Ich möchte Wasser}.

## Two different negatives

{Du darfst nicht gehen} "you must not go", you are not allowed. {Du musst nicht gehen} "you do not have to go". Take care: {muss nicht} is not English "must not".`),
  vocab: [
    V('können', 'können', 'can, to be able'),
    V('müssen', 'müssen', 'must, to have to'),
    V('sollen', 'sollen', 'shall, to be supposed to'),
    V('wollen', 'wollen', 'to want'),
    V('dürfen', 'dürfen', 'may, to be allowed'),
    V('mögen', 'mögen', 'to like'),
    V('das Buch', 'Buch', 'book'),
    V('der Nächste', 'Nächste', 'neighbor'),
    V('nichts', 'nichts', 'nothing'),
    V('selbst', 'selbst', 'self'),
  ],
  rules: [
    { n: '1', text: T('Modal in second place, infinitive at the end, without {zu}.') },
    { n: '2', text: T('{ich} and {er} have the same form: {ich kann}, {er kann}.') },
    { n: '3', text: T('{nicht dürfen} forbids; {nicht müssen} removes the duty.') },
  ],
  notes: [
    { label: T('Du sollst'), text: T('The commandments use {sollen}, because the order comes from someone else: {Du sollst} is the "thou shalt" of English Bibles. {müssen} speaks of a necessity.') },
  ],
  examples: [
    { text: 'denn ohne mich könnt ihr nichts tun', gloss: T('For without me you can do nothing.') },
    { text: 'Du sollst deinen Nächsten lieben wie dich selbst.', gloss: T('You shall love your neighbor as yourself.') },
    { text: 'Meister, was muß ich tun', gloss: T('Teacher, what must I do?') },
    { text: 'Ich will dich verstehen.', gloss: T('I want to understand you.') },
  ],
  tables: [
    { caption: T('The modals in the present'), head: [T('Person'), 'können', 'müssen', 'sollen', 'wollen', 'dürfen', 'mögen'], rows: [['ich', 'kann', 'muss', 'soll', 'will', 'darf', 'mag'], ['du', 'kannst', 'musst', 'sollst', 'willst', 'darfst', 'magst'], ['er, sie, es', 'kann', 'muss', 'soll', 'will', 'darf', 'mag'], ['wir', 'können', 'müssen', 'sollen', 'wollen', 'dürfen', 'mögen'], ['ihr', 'könnt', 'müsst', 'sollt', 'wollt', 'dürft', 'mögt'], ['sie, Sie', 'können', 'müssen', 'sollen', 'wollen', 'dürfen', 'mögen']] },
  ],
  exercise: { kind: 'choose', prompt: T('"He can read" is:'), options: [T('Er kannt lesen.'), T('Er kann lesen.'), T('Er kann zu lesen.')], answer: 1, explanation: T('{er kann} takes no {-t}, and the infinitive comes without {zu}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {wollen}: "Ich ___ dich verstehen" ("I want to understand you").'), answer: 'will', hint: T('Present; the vowel changes in the singular.'), explanation: T('{wollen} has {will} with {ich} and {er}, with no ending.') },
    { kind: 'choose', prompt: T('"Du musst nicht gehen" means:'), options: [T('You are not allowed to go'), T('You do not have to go'), T('You do not want to go')], answer: 1, explanation: T('{nicht müssen} removes the duty; to forbid is {nicht dürfen}.') },
    { kind: 'match', prompt: T('Match the verb with its meaning.'), pairs: [{ a: 'müssen', b: T('to have to') }, { a: 'wollen', b: T('to want') }, { a: 'dürfen', b: T('to be allowed') }, { a: 'mögen', b: T('to like') }], answer: [0, 1, 2, 3], explanation: T('{dürfen} is for one who has permission; {können} for one who is able.') },
  ],
};
