import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('Un, unos y la porción'),
  subtitle: T('un, une, des; du pain, de l’eau'),
  section: T('Los artículos'),
  bibleRef: ['MAT.7.9', 'JHN.4.7', 'LUK.15.11', 'PSA.23.2'],
  body: C(`Además de «el», el francés tiene un artículo para «un» y otro para una cantidad que no se cuenta.

## El indefinido

{un} es «un», {une} es «una»: {un homme}, {une femme} «una mujer». El plural de los dos es {des}: {des enfants} «niños, unos niños». En español se puede decir «tengo amigos», sin artículo; en francés es {j’ai des amis}.

## La porción

Para una parte de algo que no se cuenta se usa el partitivo: {du} en masculino, {de la} en femenino, {de l’} ante vocal. {du pain} «pan», {de la patience} «paciencia», {de l’eau} «agua».

## Después de no

En la frase negativa, {un}, {une}, {des}, {du}, {de la} y {de l’} pasan a {de}, o {d’} ante vocal: {j’ai du pain}, pero {je n’ai pas de pain} «no tengo pan».

Con el verbo «ser» no hay cambio: {ce n’est pas du pain} «esto no es pan».

## Después de cantidad

También se usa solo {de}: {beaucoup de fruit} «mucho fruto», {un verre d’eau} «un vaso de agua».`),
  vocab: [
    V('femme', 'femme', 'mujer, esposa'),
    V('pain', 'pain', 'pan'),
    V('ami', 'ami', 'amigo'),
    V('patience', 'patience', 'paciencia'),
    V('fruit', 'fruit', 'fruto, fruta'),
    V('verre', 'verre', 'vaso, vidrio'),
    V('beaucoup', 'beaucoup', 'mucho'),
    V('sœur', 'sœur', 'hermana'),
    V('frère', 'frère', 'hermano'),
    V('puiser', 'puiser', 'sacar agua'),
  ],
  rules: [
    { n: '1', text: T('{un}, {une} en singular; {des} en plural. El plural no se omite en general.') },
    { n: '2', text: T('Porción: {du}, {de la}, {de l’}.') },
    { n: '3', text: T('Tras negación y tras cantidad: {de} o {d’}.') },
  ],
  notes: [
    { label: T('Adjetivo ante el nombre plural'), text: T('En la escritura cuidada, {des} pasa a {de} cuando un adjetivo plural va antes del nombre. Por eso el Salmo 23 dice {dans de verts pâturages} «en verdes pastos».') },
  ],
  examples: [
    { text: 's’il lui demande du pain', gloss: T('Si él le pide pan.') },
    { text: 'Une femme de Samarie vint puiser de l’eau', gloss: T('Una mujer de Samaria vino a sacar agua.') },
    { text: 'Un homme avait deux fils', gloss: T('Un hombre tenía dos hijos.') },
  ],
  tables: [
    { caption: T('Indefinido y partitivo'), head: [T('Tipo'), T('Afirmación'), T('Negación')], rows: [[T('masculino'), 'un ami', 'pas d’ami'], [T('femenino'), 'une sœur', 'pas de sœur'], [T('plural'), 'des amis', 'pas d’amis'], [T('porción, masculino'), 'du pain', 'pas de pain'], [T('porción, femenino'), 'de la patience', 'pas de patience'], [T('porción, vocal'), 'de l’eau', 'pas d’eau']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Tengo pan» es:'), options: [T('J’ai pain'), T('J’ai du pain'), T('J’ai de pain')], answer: 1, explanation: T('{pain} es masculino y aquí es una porción: {du}. Aquí el francés no deja el nombre sin artículo.') },
  exercises: [
    { kind: 'fill', prompt: T('Pasa a la negativa «J’ai une sœur»: «Je n’ai pas ___ sœur».'), answer: 'de', hint: T('El artículo {une} no se queda tras la negación.'), explanation: T('Tras {pas}, el indefinido pasa a {de}.') },
    { kind: 'choose', prompt: T('El plural de {un enfant} es:'), options: [T('les enfants'), T('des enfants'), T('uns enfants')], answer: 1, explanation: T('{des} es el plural de {un} y {une}. {les} es el plural de {l’enfant}.') },
    { kind: 'match', prompt: T('Une el francés con su sentido.'), pairs: [{ a: 'du pain', b: T('pan, una porción') }, { a: 'le pain', b: T('el pan') }, { a: 'beaucoup de pain', b: T('mucho pan') }, { a: 'pas de pain', b: T('nada de pan') }], answer: [0, 1, 2, 3], explanation: T('El artículo o la palabra antes de {pain} dice de qué cantidad se habla.') },
  ],
};
