import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Las conjunciones'),
  subtitle: T('because, so, although, while'),
  section: T('Conjunciones y números'),
  bibleRef: ['1JN.4.19', 'PSA.23.4', 'JHN.9.4'],
  body: C(`La conjunción une frases y muestra la relación entre ellas.

## Causa y consecuencia

{because} «porque» trae la causa: {he wept because he was sad}. {so} «por eso» trae la consecuencia: {he was sad, so he wept}. Ante un nombre se usa {because of}: {because of the rain} «a causa de la lluvia».

«Porque» en la respuesta es {because}; «por qué» en la pregunta es {why}.

## Contraste

{but} «pero», {although} y {though} «aunque»: {although he was tired, he went on}. Basta una conjunción, sin {but} en la segunda parte. Ante un nombre se usa {in spite of} «a pesar de».

## Tiempo

{when} «cuando», {while} «mientras», {before} «antes de que», {after} «después de que», {until} «hasta que». Para el futuro piden el presente: {when he comes, I will tell him} «cuando venga, se lo diré».

## yet

{yet} tiene dos usos. Como conjunción es «sin embargo»: {he was poor, yet he gave}. Como adverbio es «todavía» en negaciones y preguntas: {not yet}.

## En la KJV

{for} une muchas frases con el sentido de «pues, porque»: {for thou art with me}. Hoy, en la conversación, se dice {because}.`),
  vocab: [
    V('because', 'because', 'porque'),
    V('so', 'so', 'por eso'),
    V('but', 'but', 'pero'),
    V('although', 'although', 'aunque'),
    V('though', 'though', 'aunque'),
    V('while', 'while', 'mientras'),
    V('before', 'before', 'antes de (que)'),
    V('after', 'after', 'después de (que)'),
    V('tired', 'tired', 'cansado'),
    V('rain', 'rain', 'lluvia'),
  ],
  rules: [
    { n: '1', text: T('{because} + frase; {because of} + nombre.') },
    { n: '2', text: T('{although} o {but}: uno solo por frase.') },
    { n: '3', text: T('Tras {when}, {until}, {before} y {after}, el futuro se dice con el presente.') },
  ],
  notes: [
    { label: T('though y thought'), text: T('No confundas {though} «aunque» con {thought} «pensó, pensamiento» ni con {through} «a través de». La escritura se parece; el sonido, no.') },
  ],
  examples: [
    { text: 'We love him, because he first loved us', gloss: T('Nosotros lo amamos porque él nos amó primero.') },
    { text: 'Yea, though I walk through the valley of the shadow of death, I will fear no evil', gloss: T('Aunque ande por el valle de la sombra de muerte, no temeré mal alguno.') },
    { text: 'I must work the works of him that sent me, while it is day', gloss: T('Me es necesario hacer las obras del que me envió, mientras es de día.') },
    { text: 'Wait here until she comes.', gloss: T('Espera aquí hasta que ella venga.') },
  ],
  tables: [
    { caption: T('Pares que se confunden'), head: [T('Ante frase'), T('Ante nombre'), T('Sentido')], rows: [['because it rained', 'because of the rain', T('causa')], ['although it rained', 'in spite of the rain', T('contraste')], ['while it rained', 'during the rain', T('tiempo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('Although he was tired, but he went on.'), T('Although he was tired, he went on.'), T('Because of he was tired, he slept.')], answer: 1, explanation: T('Con {although} no se usa {but}, y {because of} pide un nombre.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «He was ill, ___ he stayed at home» («Estaba enfermo, por eso se quedó en casa»).'), answer: 'so', hint: T('Trae la consecuencia; dos letras.'), explanation: T('{so} presenta la consecuencia; {because} presentaría la causa.') },
    { kind: 'choose', prompt: T('«Cuando ella venga, se lo diré» es:'), options: [T('When she will come, I will tell her.'), T('When she comes, I will tell her.'), T('When she will come, I tell her.')], answer: 1, explanation: T('Tras {when}, el futuro se dice con el presente; {will} queda en la otra parte.') },
    { kind: 'match', prompt: T('Une la conjunción con la idea.'), pairs: [{ a: 'because', b: T('causa') }, { a: 'so', b: T('consecuencia') }, { a: 'although', b: T('contraste') }, { a: 'while', b: T('tiempo') }], answer: [0, 1, 2, 3], explanation: T('Cada conjunción muestra una relación distinta entre las dos partes.') },
  ],
};
