import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('Imperfetto and passato prossimo'),
  subtitle: T('parlava, ha parlato'),
  section: T('Verb tenses'),
  bibleRef: ['1CO.13.11', 'MRK.4.38'],
  body: C(`The {imperfetto} covers "was speaking, used to speak, would speak".

## The form

It is the most regular tense. Take off {-re} and add {-vo}, {-vi}, {-va}, {-vamo}, {-vate}, {-vano}: {parlavo}, {leggevo}, {dormivo}. Few are irregular: {ero} "was", {facevo} "was doing", {dicevo} "was saying".

## Which one

{passato prossimo}: the action happened and ended. {imperfetto}: it was the setting, a habit or something in progress. {Quando ero bambino, parlavo da bambino}: not one day, but a stage of life.

## Both together

One is the background, the other interrupts: {dormivo quando è arrivato} "I was sleeping when he arrived". In the past, {mentre} "while" calls for the {imperfetto}.

## stare + gerund

To stress that it was going on: {stava dormendo} "he was sleeping".`),
  vocab: [
    V('bambino', 'bambino', 'child'),
    V('pensare', 'pensare', 'to think'),
    V('ragionare', 'ragionare', 'to reason'),
    V('mentre', 'mentre', 'while'),
    V('quando', 'quando', 'when'),
    V('arrivare', 'arrivare', 'to arrive'),
    V('piovere', 'piovere', 'to rain'),
    V('sempre', 'sempre', 'always'),
    V('stare', 'stare', 'to be, to stay'),
  ],
  rules: [
    { n: '1', text: T('Finished event: {passato prossimo}. Setting or habit: {imperfetto}.') },
    { n: '2', text: T('In the past: {mentre} + {imperfetto}.') },
    { n: '3', text: T('{stavo}, {stavi}, {stava} + gerund = action in progress in the past.') },
  ],
  notes: [
    { label: T('Rain has no "I"'), text: T('Weather verbs have only the third person: {piove} "it rains", {pioveva} "it was raining", {nevica} "it snows".') },
  ],
  examples: [
    { text: 'Quando ero bambino, parlavo da bambino', gloss: T('When I was a child, I spoke like a child.') },
    { text: 'Egli stava dormendo sul guanciale a poppa', gloss: T('He was sleeping on the cushion, in the stern.') },
    { text: 'Mentre pregavo, è arrivato mio fratello.', gloss: T('While I was praying, my brother arrived.') },
  ],
  tables: [
    { caption: T('The imperfetto'), head: [T('Person'), 'parlare', 'essere', 'fare'], rows: [['io', 'parlavo', 'ero', 'facevo'], ['tu', 'parlavi', 'eri', 'facevi'], ['lui, lei', 'parlava', 'era', 'faceva'], ['noi', 'parlavamo', 'eravamo', 'facevamo'], ['voi', 'parlavate', 'eravate', 'facevate'], ['loro', 'parlavano', 'erano', 'facevano']] },
  ],
  exercise: { kind: 'choose', prompt: T('"Every day he used to pray" is:'), options: [T('Ogni giorno pregava'), T('Ogni giorno prega'), T('Ogni giorno pregherà')], answer: 0, explanation: T('A past habit calls for the {imperfetto}. {prega} is present.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Mentre noi ___, pioveva" (leggere).'), answer: 'leggevamo', hint: T('"We", after "while".'), explanation: T('{mentre} calls for the {imperfetto}: {legge-} + {-vamo}.') },
    { kind: 'choose', prompt: T('In {dormivo quando è arrivato}, which action is the background?'), options: [T('dormivo'), T('è arrivato'), T('neither')], answer: 0, explanation: T('The {imperfetto} paints the scene; the {passato prossimo} brings the event.') },
    { kind: 'match', prompt: T('Match the present with the imperfetto.'), pairs: [{ a: 'sono (io)', b: 'ero' }, { a: 'faccio', b: 'facevo' }, { a: 'dico', b: 'dicevo' }, { a: 'penso', b: 'pensavo' }], answer: [0, 1, 2, 3], explanation: T('{facevo} and {dicevo} use the old stem of {fare} and {dire}.') },
  ],
};
