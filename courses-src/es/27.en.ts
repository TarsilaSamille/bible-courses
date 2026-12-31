import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Reflexive pronouns'),
  subtitle: T('me levanto, se llama, amémonos'),
  section: T('Pronouns'),
  bibleRef: ['LUK.15.18', 'LUK.23.42', 'MRK.1.15', '1JN.4.7'],
  body: C(`A reflexive pronoun shows that the action comes back to the doer: {me lavo} "I wash myself".

## The forms

{me}, {te}, {se}, {nos}, {os}, {se}. In the dictionary these verbs carry {se} at the end: {levantarse} "to get up", {llamarse} "to be called". Many of them have no "-self" in English.

## The place

Before the conjugated verb: {me levanto} "I get up". At the end of an infinitive, a gerund or an order: {quiero levantarme}, {levántate} "get up".

## One another

In the plural it can be mutual: {se aman} "they love each other". To make it clear, add {unos a otros} "one another".

## Verbs that require se

Some exist only this way: {arrepentirse} "to repent". {acordarse de} is "to remember": {me acuerdo de ti} "I remember you".

## With se, another meaning

{ir} is "to go", {irse} is "to go away". {dormir} is "to sleep", {dormirse} is "to fall asleep". {volver} is "to return", {volverse} can be "to turn around" or "to become".`),
  vocab: [
    V('levantarse', 'levantarse', 'to get up'),
    V('llamarse', 'llamarse', 'to be called'),
    V('lavarse', 'lavarse', 'to wash oneself'),
    V('arrepentirse', 'arrepentirse', 'to repent'),
    V('acordarse', 'acordarse', 'to remember'),
    V('irse', 'irse', 'to go away'),
    V('dormirse', 'dormirse', 'to fall asleep'),
    V('sentarse', 'sentarse', 'to sit down'),
    V('acercarse', 'acercarse', 'to come near'),
    V('evangelio', 'evangelio', 'gospel'),
  ],
  rules: [
    { n: '1', text: T('{me}, {te}, {se}, {nos}, {os}, {se} follow the person of the verb.') },
    { n: '2', text: T('Before a conjugated verb; at the end of an infinitive or an order.') },
    { n: '3', text: T('{unos a otros} makes the mutual sense clear.') },
  ],
  notes: [
    { label: T('The letter that drops'), text: T('In the {nosotros} order, the {-s} drops before {nos}: {amemos} + {nos} gives {amémonos}. In the {vosotros} one the {-d} drops: {arrepentíos}.') },
  ],
  examples: [
    { text: 'Me levantaré e iré a mi padre', gloss: T('I will get up and go to my father.') },
    { text: 'arrepentíos, y creed en el evangelio', gloss: T('Repent, and believe in the gospel.') },
    { text: 'Amados, amémonos unos a otros', gloss: T('Beloved, let us love one another.') },
  ],
  tables: [
    { caption: T('levantarse'), head: [T('Person'), T('Present'), T('Preterite')], rows: [['yo', 'me levanto', 'me levanté'], ['tú', 'te levantas', 'te levantaste'], ['él, ella, usted', 'se levanta', 'se levantó'], ['nosotros', 'nos levantamos', 'nos levantamos'], ['vosotros', 'os levantáis', 'os levantasteis'], ['ellos, ustedes', 'se levantan', 'se levantaron']] },
  ],
  exercise: { kind: 'choose', prompt: T('{El niño se durmió} means that he:'), options: [T('fell asleep'), T('woke up'), T('put someone to sleep')], answer: 0, explanation: T('{dormirse} marks the moment when sleep begins.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Yo ___ llamo Juan" ("My name is John").'), answer: 'me', hint: T('The pronoun is the same person as the verb.'), explanation: T('With {yo}, the reflexive is {me}: {me llamo Juan} is giving one\'s own name.') },
    { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('Quiero levantarme'), T('Quiero levantarse'), T('Quiero me levanto')], answer: 0, explanation: T('The one who wants and the one who gets up is "I", and the pronoun is attached to the infinitive.') },
    { kind: 'match', prompt: T('Match the verb with its meaning.'), pairs: [{ a: 'ir', b: T('to go somewhere') }, { a: 'irse', b: T('to leave the place') }, { a: 'dormir', b: T('to be asleep') }, { a: 'dormirse', b: T('to begin to sleep') }], answer: [0, 1, 2, 3], explanation: T('The {se} changes the point of view: it shows the leaving or the beginning.') },
  ],
};
