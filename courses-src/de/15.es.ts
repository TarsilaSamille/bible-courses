import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Comparar'),
  subtitle: T('größer als, am größten, so groß wie'),
  section: T('Adjetivos y adverbios'),
  bibleRef: ['1CO.13.13', 'MAT.6.25', 'JHN.15.13'],
  body: C(`El alemán compara con terminaciones, y no con una palabra como «más».

## Más

Se añade {-er} al adjetivo: {klein} da {kleiner} «más pequeño», {schön} da {schöner} «más bonito». «Que» es {als}: {Er ist kleiner als du} «él es más pequeño que tú».

## El más

Se añade {-st}. Tras el verbo se usa {am … -sten}: {Dieses Haus ist am schönsten} «esta casa es la más bonita». Antes del nombre va el artículo: {das schönste Haus} «la casa más bonita». El artículo sirve también cuando el nombre queda sobrentendido: {die größte} «la mayor».

## La diéresis

Varios adjetivos cortos ganan diéresis: {alt}, {älter}, {am ältesten}; {groß}, {größer}, {am größten}; {jung}, {jünger}, {am jüngsten}.

## Irregulares

{gut}, {besser}, {am besten} «bueno, mejor, el mejor»; {viel}, {mehr}, {am meisten} «mucho, más, lo que más»; {hoch}, {höher}, {am höchsten} «alto, más alto, el más alto».

## Igual

{so … wie} es «tan … como»: {Er ist so groß wie sein Vater} «él es tan alto como su padre».

Antes del nombre, el comparativo recibe también las terminaciones comunes: {ein größeres Haus} «una casa más grande».`),
  vocab: [
    V('als', 'als', 'que (comparación)'),
    V('wie', 'wie', 'como'),
    V('besser', 'gut', 'mejor'),
    V('viel', 'viel', 'mucho'),
    V('mehr', 'viel', 'más'),
    V('hoch', 'hoch', 'alto'),
    V('dieser', 'dieser', 'este'),
    V('die Speise', 'Speise', 'comida, alimento'),
    V('der Freund', 'Freund', 'amigo'),
    V('der Berg', 'Berg', 'monte, montaña'),
  ],
  rules: [
    { n: '1', text: T('«Más»: adjetivo + {-er}, y «que» es {als}.') },
    { n: '2', text: T('«El más»: {am … -sten} tras el verbo; {der}, {die}, {das} + {-ste} antes del nombre.') },
    { n: '3', text: T('{gut}, {besser}, {am besten}; {viel}, {mehr}, {am meisten}.') },
  ],
  notes: [
    { label: T('denn en lugar de als'), text: T('La Biblia de 1912 usa {denn} para «que» en comparaciones: {größere Liebe denn die} «amor mayor que este». Hoy sería {als}.') },
  ],
  examples: [
    { text: 'aber die Liebe ist die größte unter ihnen', gloss: T('Pero el amor es el mayor entre ellos.') },
    { text: 'Ist nicht das Leben mehr denn Speise?', gloss: T('¿No es la vida más que comida?') },
    { text: 'Niemand hat größere Liebe denn die', gloss: T('Nadie tiene amor mayor que este.') },
    { text: 'Der Berg ist höher als das Haus.', gloss: T('El monte es más alto que la casa.') },
  ],
  tables: [
    { caption: T('Tres grados'), head: [T('Base'), T('Más'), T('El más')], rows: [['klein', 'kleiner', 'am kleinsten'], ['alt', 'älter', 'am ältesten'], ['groß', 'größer', 'am größten'], ['gut', 'besser', 'am besten'], ['viel', 'mehr', 'am meisten'], ['hoch', 'höher', 'am höchsten']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Él es más viejo que yo» es:'), options: [T('Er ist älter als ich.'), T('Er ist mehr alt als ich.'), T('Er ist am ältesten als ich.')], answer: 0, explanation: T('El comparativo se hace con {-er}, y {alt} gana diéresis.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {gut}: «Dein Weg ist ___ als mein Weg» («Tu camino es mejor que el mío»).'), answer: 'besser', hint: T('Comparativo irregular.'), explanation: T('{gut} cambia de raíz: {besser}, {am besten}.') },
    { kind: 'choose', prompt: T('«Tan grande como» es:'), options: [T('so groß wie'), T('so größer wie'), T('so groß als')], answer: 0, explanation: T('En la igualdad el adjetivo queda en su base, y la segunda parte es {wie}.') },
    { kind: 'match', prompt: T('Une la base con el comparativo.'), pairs: [{ a: 'viel', b: 'mehr' }, { a: 'gut', b: 'besser' }, { a: 'hoch', b: 'höher' }, { a: 'jung', b: 'jünger' }], answer: [0, 1, 2, 3], explanation: T('{hoch} pierde la {c} en el comparativo: {höher}.') },
  ],
};
