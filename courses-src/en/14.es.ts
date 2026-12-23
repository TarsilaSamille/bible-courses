import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('Nombres contables e incontables'),
  subtitle: T('a loaf, much bread, some advice'),
  section: T('El nombre y el artículo'),
  bibleRef: ['MRK.8.5', 'JHN.15.5', 'JAS.1.5'],
  body: C(`Algunos nombres se cuentan: {one loaf} «un pan», {two loaves} «dos panes». Otros se ven como masa: {bread} «pan», {water} «agua». Estos no tienen plural ni llevan {a}.

## Los que sorprenden

En inglés no se cuentan {advice} «consejo», {information} «información», {news} «noticia» y {furniture} «muebles». El verbo va en singular: {the news is good} «las noticias son buenas».

Para contar se usa {a piece of}: {a piece of advice} «un consejo», {two pieces of advice}.

## Mucho y poco

{many} va con lo que se cuenta: {many people} «muchas personas». {much} va con lo que no se cuenta: {much water}. En la conversación, {much} aparece más en preguntas y negaciones; en la afirmación se prefiere {a lot of}, que sirve para los dos.

«Poco» es {few} con contables y {little} con incontables. Con {a}, el sentido es positivo: {a few friends} «algunos amigos», {a little time} «un poco de tiempo».

## some y any

{some} «algún, un poco de» es común en la afirmación y al ofrecer: {I have some bread}. {any} es común en la pregunta y la negación: {Do you have any bread?}, {I do not have any books} «no tengo ningún libro».`),
  vocab: [
    V('bread', 'bread', 'pan'),
    V('loaf', 'loaf', 'pan entero, hogaza'),
    V('water', 'water', 'agua'),
    V('advice', 'advice', 'consejo'),
    V('information', 'information', 'información'),
    V('news', 'news', 'noticia'),
    V('furniture', 'furniture', 'muebles'),
    V('fruit', 'fruit', 'fruto, fruta'),
    V('wisdom', 'wisdom', 'sabiduría'),
    V('people', 'people', 'personas, pueblo'),
  ],
  rules: [
    { n: '1', text: T('Incontable: sin {a}, sin plural, verbo en singular.') },
    { n: '2', text: T('{many} y {few} con contables; {much} y {little} con incontables.') },
    { n: '3', text: T('Pregunta y negación: en general {any}. Afirmación y oferta: en general {some}.') },
  ],
  notes: [
    { label: T('people es plural'), text: T('{people} «personas» pide verbo en plural: {the people are here}. Para una sola se dice {one person} «una persona».') },
  ],
  examples: [
    { text: 'How many loaves have ye?', gloss: T('¿Cuántos panes tenéis?') },
    { text: 'the same bringeth forth much fruit', gloss: T('Ese da mucho fruto.') },
    { text: 'If any of you lack wisdom, let him ask of God', gloss: T('Si a alguno de vosotros le falta sabiduría, pídala a Dios.') },
    { text: 'She gave me some good advice.', gloss: T('Ella me dio buenos consejos.') },
  ],
  tables: [
    { caption: T('Cantidades'), head: [T('Sentido'), T('Contable'), T('Incontable')], rows: [[T('mucho'), 'many books', 'much water'], [T('mucho (común)'), 'a lot of books', 'a lot of water'], [T('algunos, un poco'), 'a few books', 'a little water'], [T('casi ninguno'), 'few books', 'little water']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('I need an information.'), T('I need some informations.'), T('I need some information.')], answer: 2, explanation: T('{information} no se cuenta: sin {an} y sin plural.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «How ___ people came?» («¿Cuántas personas vinieron?»).'), answer: 'many', hint: T('{people} se cuenta.'), explanation: T('Con nombre contable en plural, la pregunta es {how many}.') },
    { kind: 'choose', prompt: T('{I have a few friends} dice que la persona:'), options: [T('no tiene amigos'), T('tiene muchísimos amigos'), T('tiene algunos amigos')], answer: 2, explanation: T('{a few} es positivo: «algunos». Sin {a}, {few} sería «casi ninguno».') },
    { kind: 'match', prompt: T('Une el comienzo con el nombre que encaja.'), pairs: [{ a: 'a', b: 'letter' }, { a: 'many', b: 'letters' }, { a: 'much', b: 'water' }, { a: 'an', b: 'angel' }], answer: [0, 1, 2, 3], explanation: T('{a} y {an} piden singular contable, {many} pide plural, y {much} pide nombre incontable.') },
  ],
};
