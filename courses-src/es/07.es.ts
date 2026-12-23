import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('Los adjetivos'),
  subtitle: T('el buen pastor, un mandamiento nuevo'),
  section: T('Adjetivos y adverbios'),
  bibleRef: ['JHN.10.11', 'JHN.13.34', 'JHN.15.1'],
  body: C(`El adjetivo dice cómo es el nombre y concuerda con él en género y número.

## La concordancia

Los terminados en {-o} tienen cuatro formas: {nuevo}, {nueva}, {nuevos}, {nuevas}. Los terminados en {-e} y muchos en consonante cambian solo en plural: {fuerte}, {fuertes}; {fácil}, {fáciles}. Los de lugar en consonante añaden {-a}: {español}, {española}; y también los en {-dor}: {trabajador}, {trabajadora}.

## El lugar

Lo normal es que vaya después del nombre: {la vid verdadera}. Delante, expresa una valoración o destaca una cualidad: {el buen pastor}.

## Los que se acortan

Ante un nombre masculino singular, {bueno}, {malo}, {primero} y {tercero} pierden la {-o}: {buen día}, {mal día}, {primer día}, {tercer día}. {grande} pasa a {gran} ante los dos géneros: {gran gozo}, {gran voz}. Este acortamiento se llama apócope.

## El lugar cambia el sentido

{un hombre pobre} no tiene dinero; {un pobre hombre} da lástima. {un hombre grande} es corpulento; {un gran hombre} es notable.`),
  vocab: [
    V('nuevo', 'nuevo', 'que acaba de hacerse o aparecer'),
    V('fuerte', 'fuerte', 'que tiene fuerza'),
    V('fácil', 'fácil', 'que cuesta poco trabajo'),
    V('verdadero', 'verdadero', 'que es cierto, auténtico'),
    V('grande', 'grande', 'de mucho tamaño o importancia'),
    V('malo', 'malo', 'contrario de bueno'),
    V('pobre', 'pobre', 'que tiene poco'),
    V('mandamiento', 'mandamiento', 'orden, precepto'),
    V('gozo', 'gozo', 'alegría'),
    V('vid', 'vid', 'planta que da uvas'),
  ],
  rules: [
    { n: '1', text: T('El adjetivo concuerda con el nombre: {vida nueva}, {cielos nuevos}.') },
    { n: '2', text: T('{buen}, {mal}, {primer}, {tercer} ante masculino singular.') },
    { n: '3', text: T('{gran} ante nombre singular, masculino o femenino.') },
  ],
  notes: [
    { label: T('santo y san'), text: T('Ante nombre propio masculino se usa {san}: {san Juan}, {san Pablo}. Ante {To-} y {Do-} queda entero: {santo Tomás}, {santo Domingo}.') },
  ],
  examples: [
    { text: 'Yo soy la vid verdadera', gloss: T('Soy la auténtica planta de uvas.') },
    { text: 'Un mandamiento nuevo os doy', gloss: T('Les dejo un precepto que no tenían.') },
    { text: 'el buen pastor su vida da por las ovejas', gloss: T('Quien cuida bien del rebaño muere por él.') },
  ],
  tables: [
    { caption: T('Formas del adjetivo'), head: [T('Masculino'), T('Femenino'), 'Plural'], rows: [['nuevo', 'nueva', 'nuevos, nuevas'], ['fuerte', 'fuerte', 'fuertes'], ['fácil', 'fácil', 'fáciles'], ['español', 'española', 'españoles, españolas']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué expresión es correcta?'), options: [T('un bueno pastor'), T('un buen pastor'), T('un buena pastor')], answer: 1, explanation: T('Ante nombre masculino singular, {bueno} se acorta en {buen}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {grande}: «una ___ voz».'), answer: 'gran', hint: T('Forma corta, delante del nombre.'), explanation: T('{grande} se acorta en {gran} ante nombre singular, también en femenino.') },
    { kind: 'choose', prompt: T('{un pobre hombre} es un hombre:'), options: [T('sin dinero'), T('que da lástima'), T('que pide limosna')], answer: 1, explanation: T('Delante del nombre, {pobre} muestra lo que siente quien habla. Detrás, trata del dinero.') },
    { kind: 'match', prompt: T('Une el masculino con el femenino.'), pairs: [{ a: 'nuevo', b: 'nueva' }, { a: 'español', b: 'española' }, { a: 'trabajador', b: 'trabajadora' }, { a: 'fuerte', b: 'fuerte' }], answer: [0, 1, 2, 3], explanation: T('{-e} sirve para los dos géneros; {-o} pasa a {-a}; {español} y {trabajador} añaden {-a}.') },
  ],
};
