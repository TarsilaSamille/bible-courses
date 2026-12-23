import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('Los verbos esenciales: be, have, do'),
  subtitle: T('I am, he has, she does'),
  section: T('El verbo'),
  bibleRef: ['JHN.14.6', 'JHN.3.36', '1JN.4.8'],
  body: C(`Tres verbos sostienen el inglés: {be}, {have} y {do}. Tienen sentido propio y además ayudan a los otros verbos.

## be

{I am}, {you are}, {he is}, {we are}, {they are}. {be} cubre «ser» y «estar»: {God is love} «Dios es amor», {he is here} «él está aquí». Para negar basta {not}: {he is not here}.

Hambre, sed, miedo y edad usan {be}, donde el español usa «tener»: {I am hungry} «tengo hambre», {I am twenty} «tengo veinte años».

## have

{I have}, {you have}, {he has}, {we have}, {they have}. Es el «tener» de posesión: {she has a son} «ella tiene un hijo».

## do

{I do}, {you do}, {he does}, {we do}, {they do}. Es «hacer» en el sentido de actuar: {do good} «hacer el bien». Para «hacer» en el sentido de crear se usa {make}: {make bread} «hacer pan».

## El sujeto aparece

En español decimos «es bueno» sin sujeto. En inglés es necesario: {it is good}. {you} sirve para «tú», «usted», «vosotros» y «ustedes».

## Las formas cortas

En el habla y en textos informales: {I'm}, {he's}, {they're}, {isn't}, {aren't}.`),
  vocab: [
    V('be', 'be', 'ser, estar'),
    V('have', 'have', 'tener'),
    V('do', 'do', 'hacer, actuar'),
    V('make', 'make', 'hacer, crear'),
    V('go', 'go', 'ir'),
    V('come', 'come', 'venir'),
    V('say', 'say', 'decir'),
    V('give', 'give', 'dar'),
    V('life', 'life', 'vida'),
    V('truth', 'truth', 'verdad'),
  ],
  rules: [
    { n: '1', text: T('{be}: {am} con {I}, {is} con {he, she, it}, {are} con los demás.') },
    { n: '2', text: T('{have} pasa a {has}, y {do} pasa a {does}, con {he, she, it}.') },
    { n: '3', text: T('La afirmación necesita sujeto: {it is good}.') },
  ],
  notes: [
    { label: T('Las formas antiguas'), text: T('En la KJV, {thou} es «tú» y tiene verbo propio: {thou art} es {you are}, {thou hast} es {you have}. {he hath} es la forma antigua de {he has}.') },
  ],
  examples: [
    { text: 'I am the way, the truth, and the life', gloss: T('Yo soy el camino, la verdad y la vida.') },
    { text: 'for God is love', gloss: T('Porque Dios es amor.') },
    { text: 'He that believeth on the Son hath everlasting life', gloss: T('El que cree en el Hijo tiene vida eterna.') },
    { text: 'She is hungry, but she has bread.', gloss: T('Ella tiene hambre, pero tiene pan.') },
  ],
  tables: [
    { caption: T('be, have y do en presente'), head: [T('Sujeto'), 'be', 'have', 'do'], rows: [['I', 'am', 'have', 'do'], ['you', 'are', 'have', 'do'], ['he, she, it', 'is', 'has', 'does'], ['we', 'are', 'have', 'do'], ['they', 'are', 'have', 'do']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «tengo hambre»?'), options: [T('I have hungry.'), T('I do hungry.'), T('I am hungry.')], answer: 2, explanation: T('Hambre, sed y miedo usan {be} con adjetivo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {have}: «He ___ two sons» («Él tiene dos hijos», presente).'), answer: 'has', hint: T('El sujeto es «él».'), explanation: T('Con {he}, {she} e {it}, {have} pasa a {has}.') },
    { kind: 'choose', prompt: T('¿Qué frase está completa?'), options: [T('Is good.'), T('It good.'), T('It is good.')], answer: 2, explanation: T('La afirmación necesita el sujeto {it} y el verbo {is}.') },
    { kind: 'match', prompt: T('Une la forma antigua con la de hoy.'), pairs: [{ a: 'thou art', b: 'you are' }, { a: 'thou hast', b: 'you have' }, { a: 'he hath', b: 'he has' }], answer: [0, 1, 2], explanation: T('{art} viene de {be}; {hast} y {hath} vienen de {have}.') },
  ],
};
