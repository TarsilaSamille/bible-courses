import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('El progresivo y el futuro'),
  subtitle: T('he is teaching, he will come, we are going to pray'),
  section: T('El verbo'),
  bibleRef: ['LUK.13.10', 'JHN.14.3', 'JHN.1.38', 'JHN.11.23'],
  body: C(`El progresivo muestra la acción en curso. Se forma con {be} + verbo en {-ing}.

## Ahora

{he is teaching} «él está enseñando». Compara con el presente simple: {he teaches} «él enseña», en general. El español deja decir «¿qué buscas?» para ahora mismo; el inglés prefiere {What are you looking for?}.

## En el pasado

{was} o {were} + {-ing} da el escenario: {he was praying when they came} «él estaba orando cuando llegaron».

## Verbos que quedan en el simple

Los verbos de estado, como {know}, {believe}, {love} y {need} «necesitar», en general no van al progresivo: {I know him}, no {I am knowing him}.

## El futuro

{will} + forma base sirve para promesa, predicción y decisión tomada en el momento: {I will come again} «vendré otra vez». Forma corta: {I'll}. Negación: {will not}, {won't}.

{be going to} + forma base habla de un plan o de algo que ya da señales: {we are going to pray} «vamos a orar».

El progresivo también sirve para lo que ya está acordado: {they are coming tomorrow} «vienen mañana».`),
  vocab: [
    V('look for', 'look for', 'buscar'),
    V('seek', 'seek', 'buscar'),
    V('need', 'need', 'necesitar'),
    V('again', 'again', 'otra vez'),
    V('tomorrow', 'tomorrow', 'mañana'),
    V('now', 'now', 'ahora'),
    V('prepare', 'prepare', 'preparar'),
    V('place', 'place', 'lugar'),
    V('promise', 'promise', 'promesa'),
    V('rise', 'rise', 'levantarse, resucitar'),
  ],
  rules: [
    { n: '1', text: T('En curso: {be} + {-ing}.') },
    { n: '2', text: T('Promesa o decisión del momento: {will}. Plan: {be going to}.') },
    { n: '3', text: T('Los verbos de estado ({know}, {believe}) quedan en general en la forma simple.') },
  ],
  notes: [
    { label: T('El presente simple en la KJV'), text: T('En 1611 el progresivo se usaba menos. {What seek ye?} (Juan 1:38) sería hoy {What are you looking for?}. {ye} es «vosotros».') },
  ],
  examples: [
    { text: 'I will come again, and receive you unto myself', gloss: T('Vendré otra vez y os recibiré conmigo.') },
    { text: 'And he was teaching in one of the synagogues on the sabbath', gloss: T('Y él estaba enseñando en una de las sinagogas en sábado.') },
    { text: 'Thy brother shall rise again', gloss: T('Tu hermano resucitará.') },
    { text: 'We are going to read the Psalm tonight.', gloss: T('Vamos a leer el Salmo esta noche.') },
  ],
  tables: [
    { caption: T('Simple y progresivo'), head: [T('Tiempo'), T('Simple'), T('Progresivo')], rows: [[T('presente'), 'he prays', 'he is praying'], [T('pasado'), 'he prayed', 'he was praying'], [T('futuro'), 'he will pray', 'he will be praying']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué dices de quien ora en este momento?'), options: [T('He is praying.'), T('He prays every day.'), T('He praying now.')], answer: 0, explanation: T('La acción en curso pide {be} + {-ing}, y no puede faltar {be}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {teach}: «He was ___ when we came» («Él estaba enseñando cuando llegamos»).'), answer: 'teaching', hint: T('Acción en curso en el pasado.'), explanation: T('{was} + {-ing} muestra la acción que ya estaba en curso.') },
    { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('I know the truth.'), T('I am knowing the truth.'), T('I am know the truth.')], answer: 0, explanation: T('{know} es verbo de estado y queda en la forma simple.') },
    { kind: 'match', prompt: T('Une la frase con la idea.'), pairs: [{ a: 'I will help you, I promise.', b: T('promesa') }, { a: 'He is going to buy a house next year.', b: T('plan') }, { a: 'He was sleeping.', b: T('acción pasada en curso') }, { a: 'He sleeps here every night.', b: T('hábito') }], answer: [0, 1, 2, 3], explanation: T('{will} promete, {going to} planea, {was} + {-ing} describe, y el presente simple habla de lo que se repite.') },
  ],
};
