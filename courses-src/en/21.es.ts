import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Comparar'),
  subtitle: T('greater than, the greatest, as good as'),
  section: T('El adverbio'),
  bibleRef: ['1CO 13:13', 'JHN 14:28', 'PSA 19:10', 'ACT 26:5'],
  body: C(`Para comparar dos se usa el comparativo. Para destacar uno entre muchos, el superlativo.

## Adjetivos cortos: -er, -est

{old}, {older}, {the oldest} «viejo, más viejo, el más viejo». «Que» es {than}: {he is older than I am}. Si termina en una vocal + una consonante, la consonante se dobla: {big}, {bigger}. Consonante + {y} pasa a {i}: {happy}, {happier}, {the happiest}.

## Adjetivos largos: more, most

{beautiful}, {more beautiful}, {the most beautiful}. Los adverbios en {-ly} también: {more quickly}. No se juntan las dos marcas: {more older} está mal.

## Irregulares

{good}, {better}, {the best}; {bad}, {worse}, {the worst}; {far}, {farther} «más lejos»; {much} y {many}, {more}, {the most}; {little}, {less}, {the least}.

## Igual o menos

{as} + adjetivo + {as} dice que son iguales: {as white as snow} «blanco como la nieve». {not as} … {as} y {less} … {than} dicen que es menos: {less important than}.

## El superlativo y the

El adjetivo en superlativo suele llevar {the}, pero no después de posesivo: {my best friend} «mi mejor amigo». El lugar va con {in}, el grupo con {of}: {the oldest city in the world}, {the greatest of these}.`),
  vocab: [
    V('than', 'than', 'que (al comparar)'),
    V('greater', 'great', 'mayor, más grande'),
    V('better', 'good', 'mejor'),
    V('best', 'good', 'el mejor'),
    V('worse', 'bad', 'peor'),
    V('old', 'old', 'viejo, antiguo'),
    V('big', 'big', 'grande'),
    V('beautiful', 'beautiful', 'hermoso'),
    V('less', 'less', 'menos'),
    V('sweet', 'sweet', 'dulce'),
    V('snow', 'snow', 'nieve'),
  ],
  rules: [
    { n: '1', text: T('Corto: {-er than}, {the} + {-est}. Largo: {more} … {than}, {the most}.') },
    { n: '2', text: T('Una sola marca: {older} o {more}, no las dos juntas.') },
    { n: '3', text: T('Igualdad: {as} + adjetivo + {as}.') },
  ],
  notes: [
    { label: T('Dos o más de dos'), text: T('En 1 Corintios 13:13 hay tres cosas, por eso {the greatest of these}. En Juan 14:28 hay dos, por eso {greater than}. En el inglés antiguo aparecían marcas dobles, como {most straitest} en Hechos 26:5; hoy es un error.') },
  ],
  examples: [
    { text: 'but the greatest of these is charity', gloss: T('Pero el mayor de ellos es el amor.') },
    { text: 'for my Father is greater than I', gloss: T('Porque mi Padre es mayor que yo.') },
    { text: 'sweeter also than honey and the honeycomb', gloss: T('Más dulces también que la miel y el panal.') },
    { text: 'This road is not as long as that one.', gloss: T('Este camino no es tan largo como aquel.') },
  ],
  tables: [
    { caption: T('Comparativo y superlativo'), head: [T('Adjetivo'), T('Comparativo'), T('Superlativo')], rows: [['old', 'older', 'the oldest'], ['big', 'bigger', 'the biggest'], ['happy', 'happier', 'the happiest'], ['beautiful', 'more beautiful', 'the most beautiful'], ['good', 'better', 'the best'], ['bad', 'worse', 'the worst']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('This house is older than that one.'), T('This house is more older than that one.'), T('This house is older that that one.')], answer: 0, explanation: T('Basta {-er}, y la comparación sigue con {than}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {good}: «Your idea is ___ than mine» («Tu idea es mejor que la mía»).'), answer: 'better', hint: T('Es irregular y no usa {more}.'), explanation: T('El comparativo de {good} es {better}.') },
    { kind: 'choose', prompt: T('{He is as old as John} quiere decir que él y John:'), options: [T('tienen la misma edad'), T('tienen edades distintas'), T('son los más viejos de todos')], answer: 0, explanation: T('{as} … {as} marca igualdad.') },
    { kind: 'match', prompt: T('Une el adjetivo con su superlativo.'), pairs: [{ a: 'good', b: 'the best' }, { a: 'bad', b: 'the worst' }, { a: 'little', b: 'the least' }, { a: 'much', b: 'the most' }], answer: [0, 1, 2, 3], explanation: T('Los cuatro son irregulares y cambian de raíz o de forma.') },
  ],
};
