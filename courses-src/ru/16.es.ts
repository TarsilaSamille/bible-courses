import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Verbos esenciales'),
  subtitle: T('был, иду, хочу, могу, ем'),
  section: T('El verbo: presente y aspecto'),
  bibleRef: ['ACT.3.6', 'JHN.15.5', 'MAT.16.24'],
  body: C(`Estos verbos aparecen a cada paso y tienen formas propias. Vale la pena memorizarlos enteros.

## {быть}, «ser, estar»

En presente casi no se usa, salvo la forma única {есть}. En pasado es {был}, {была}, {было}, {были}, según el género: {Слово было} «la Palabra era».

## Tener

El ruso dice «junto a mí hay»: {у меня есть брат} «tengo un hermano». Para «no tener» usa {нет} con genitivo: {у меня нет брата} «no tengo hermano».

## Ir, querer, poder

{идти} «ir a pie» tiene {иду}, {идёшь}. {хотеть} «querer» mezcla las conjugaciones: {хочу}, {хочешь}, {хочет}, pero {хотим}, {хотите}, {хотят}. {мочь} «poder» alterna {г} y {ж}: {могу}, {можешь}, {могут}.

Tras {хотеть} y {мочь} viene el infinitivo: {я хочу читать} «quiero leer».

## Comer

{есть} «comer» se escribe igual que «hay», pero tiene otra conjugación: {ем}, {ешь}, {ест}, {едим}, {едите}, {едят}. El contexto los distingue.`),
  vocab: [
    V('быть', 'быть', 'ser, estar'),
    V('идти', 'идти', 'ir (a pie)'),
    V('хотеть', 'хотеть', 'querer'),
    V('мочь', 'мочь', 'poder'),
    V('есть', 'есть', 'comer; hay'),
    V('нет', 'нет', 'no; no hay'),
    V('у', 'у', 'junto a'),
    V('ничего', 'ничто', 'nada'),
    V('если', 'если', 'si'),
    V('золото', 'золото', 'oro'),
  ],
  rules: [
    { n: '1', text: T('Tener: {у} + genitivo + {есть}.') },
    { n: '2', text: T('No tener: {у} + genitivo + {нет} + genitivo de la cosa.') },
    { n: '3', text: T('Tras {хотеть} y {мочь}, el segundo verbo queda en infinitivo.') },
  ],
  notes: [
    { label: T('¿Y {иметь}?'), text: T('Existe también {иметь} «tener», con acusativo. En el ruso de hoy aparece sobre todo con ideas, pero la Biblia Sinodal lo usa mucho: {имел жизнь вечную} «tuviera vida eterna».') },
  ],
  examples: [
    { text: 'серебра и золота нет у меня', translit: 'serebra i zolota net u menya', gloss: T('Plata y oro no tengo.') },
    { text: 'без Меня не можете делать ничего', translit: 'bez Menya ne mozhete delat’ nichego', gloss: T('Sin mí no podéis hacer nada.') },
    { text: 'если кто хочет идти за Мною', translit: 'yesli kto khochet idti za Mnoyu', gloss: T('Si alguien quiere venir en pos de mí.') },
  ],
  tables: [
    { caption: T('El presente de los esenciales'), head: [T('Persona'), 'идти', 'хотеть', 'мочь', T('есть «comer»')], rows: [['я', 'иду', 'хочу', 'могу', 'ем'], ['ты', 'идёшь', 'хочешь', 'можешь', 'ешь'], ['он, она', 'идёт', 'хочет', 'может', 'ест'], ['мы', 'идём', 'хотим', 'можем', 'едим'], ['вы', 'идёте', 'хотите', 'можете', 'едите'], ['они', 'идут', 'хотят', 'могут', 'едят']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Tengo una hermana» es:'), options: [T('Я есть сестра.'), T('У меня есть сестра.'), T('У меня нет сестры.')], answer: 1, explanation: T('El que tiene va en genitivo tras {у}; lo que se tiene queda en nominativo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {мочь}: «я ___ читать» («puedo leer»).'), answer: 'могу', hint: T('«Yo» termina en {-у}.'), explanation: T('En «yo» y «ellos» aparece la {г}: {могу}, {могут}.') },
    { kind: 'choose', prompt: T('«Queremos» es:'), options: [T('мы хочем'), T('мы хотим'), T('мы хотят')], answer: 1, explanation: T('En plural, {хотеть} sigue la segunda conjugación: {хотим}.') },
    { kind: 'match', prompt: T('Une el infinitivo con la forma de «yo».'), pairs: [{ a: 'идти', b: 'иду' }, { a: 'хотеть', b: 'хочу' }, { a: 'мочь', b: 'могу' }, { a: 'есть', b: 'ем' }], answer: [0, 1, 2, 3], explanation: T('Son formas irregulares: memorízalas con el infinitivo.') },
  ],
};
