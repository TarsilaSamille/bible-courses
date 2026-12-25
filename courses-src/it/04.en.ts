import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('Eight essential verbs'),
  subtitle: T('andare, venire, fare, dire, dovere, potere, volere, sapere'),
  section: T('Noun and verb'),
  bibleRef: ['JHN.14.4-5', 'JHN.14.6', 'JHN.21.15'],
  body: C(`These verbs are irregular and appear on every page. It pays to memorize the present.

## Go, come, do, say

{vado} "I go", {vengo} "I come", {faccio} "I do", {dico} "I say". The third person is {va}, {viene}, {fa}, {dice}.

## Must, can, want

{devo} "I must", {posso} "I can", {voglio} "I want". The infinitive follows directly: {voglio leggere} "I want to read", {devi venire} "you must come".

## sapere and conoscere

{so} "I know" comes from {sapere}: knowing a fact or knowing how. {conosco} comes from {conoscere}: knowing a person or place. {so la via} is knowing which way to go; {conosco Maria} is knowing Maria.

## andare a, venire a

With another verb, add {a}: {vado a pregare} "I am going off to pray", {vengo a vedere} "I come to see". The movement is real; it is not a future like English "going to".`),
  vocab: [
    V('andare', 'andare', 'to go'),
    V('venire', 'venire', 'to come'),
    V('fare', 'fare', 'to do, to make'),
    V('dire', 'dire', 'to say'),
    V('dovere', 'dovere', 'must, to have to'),
    V('potere', 'potere', 'can, to be able'),
    V('volere', 'volere', 'to want'),
    V('sapere', 'sapere', 'to know (a fact)'),
    V('conoscere', 'conoscere', 'to know (a person)'),
    V('pregare', 'pregare', 'to pray'),
  ],
  rules: [
    { n: '1', text: T('{devo}, {posso}, {voglio} + infinitive, with no preposition.') },
    { n: '2', text: T('{andare} and {venire} + {a} + infinitive.') },
    { n: '3', text: T('{sapere} for facts; {conoscere} for people and places.') },
  ],
  notes: [
    { label: T('Voler bene'), text: T('{voler bene a} is "to love, be fond of" family and friends. Peter answers Jesus {ti voglio bene}.') },
  ],
  examples: [
    { text: 'non sappiamo dove vai', gloss: T('We do not know where you are going.') },
    { text: 'nessuno viene al Padre se non per mezzo di me', gloss: T('No one comes to the Father except through me.') },
    { text: 'tu sai che ti voglio bene', gloss: T('You know that I love you.') },
  ],
  tables: [
    { caption: T('Present of the irregular verbs'), head: [T('Verb'), 'io', 'tu', 'lui, lei', 'noi', 'voi', 'loro'], rows: [['andare', 'vado', 'vai', 'va', 'andiamo', 'andate', 'vanno'], ['venire', 'vengo', 'vieni', 'viene', 'veniamo', 'venite', 'vengono'], ['fare', 'faccio', 'fai', 'fa', 'facciamo', 'fate', 'fanno'], ['dire', 'dico', 'dici', 'dice', 'diciamo', 'dite', 'dicono'], ['dovere', 'devo', 'devi', 'deve', 'dobbiamo', 'dovete', 'devono'], ['potere', 'posso', 'puoi', 'può', 'possiamo', 'potete', 'possono'], ['volere', 'voglio', 'vuoi', 'vuole', 'vogliamo', 'volete', 'vogliono'], ['sapere', 'so', 'sai', 'sa', 'sappiamo', 'sapete', 'sanno']] },
  ],
  exercise: { kind: 'choose', prompt: T('"I know Peter" is:'), options: [T('So Pietro'), T('Conosco Pietro'), T('Dico Pietro')], answer: 1, explanation: T('For people use {conoscere}. {so} is for facts.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Voi ___ venire" (potere, present).'), answer: 'potete', hint: T('The plural "you" form is regular.'), explanation: T('In {potere}, "we" and plural "you" are {possiamo} and {potete}.') },
    { kind: 'choose', prompt: T('Which verb does {so} come from?'), options: [T('dire'), T('sapere'), T('essere')], answer: 1, explanation: T('{so} is "I know". From {dire} it is {dico}, from {essere} it is {sono}.') },
    { kind: 'match', prompt: T('Match the form with the infinitive.'), pairs: [{ a: 'faccio', b: 'fare' }, { a: 'vado', b: 'andare' }, { a: 'vengo', b: 'venire' }, { a: 'voglio', b: 'volere' }], answer: [0, 1, 2, 3], explanation: T('They are "I" forms, and "I" is where irregular verbs drift most.') },
  ],
};
