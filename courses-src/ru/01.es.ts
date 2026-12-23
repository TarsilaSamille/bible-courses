import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Letras conocidas y letras que engañan'),
  subtitle: T('А К М О Т, В Н Р С У Х'),
  section: T('La escritura y los sonidos'),
  bibleRef: ['ACT.8.36', 'MRK.16.6'],
  body: C(`El ruso se escribe con el alfabeto cirílico, de 33 letras. Muchas vinieron del griego. Aquí están las primeras 17.

## Iguales a las nuestras

{А}, {К}, {М}, {О}, {Т} suenan casi como en español: {там} (tam) «allí», {как} (kak) «cómo».

## Las que engañan

Estas parecen letras latinas, pero tienen otro sonido. {В} es una v con los dientes en el labio, como en francés; {Н} es n, {Р} es r vibrante, {С} es s, {У} es u. {Х} se parece a la j de «jota». {Е} suena «ie» al comienzo de la palabra o después de vocal.

Con ellas ya se lee {вера} (vera) «fe», {рука} (ruka) «mano», {он} (on) «él», {она} (ona) «ella», {море} (more) «mar».

## Las que vinieron del griego

{Г} es la g de «gato», {Д} es d, {Л} es l, {П} es p, {Ф} es f. Así se lee {вода} (voda) «agua», {дух} (dukh) «espíritu», {слово} (slovo) «palabra», {град} (grad) «granizo».

## La transcripción

Entre paréntesis va la palabra en letras latinas, letra por letra: {х} pasa a kh, {у} pasa a u, {в} pasa a v, {е} pasa a e, o ye donde suena «ie». Es solo un apoyo. Lee primero el cirílico.`),
  vocab: [
    V('вера', 'вера', 'fe'),
    V('рука', 'рука', 'mano'),
    V('он', 'он', 'él'),
    V('она', 'она', 'ella'),
    V('море', 'море', 'mar'),
    V('вода', 'вода', 'agua'),
    V('дух', 'дух', 'espíritu'),
    V('слово', 'слово', 'palabra'),
    V('там', 'там', 'allí'),
    V('ум', 'ум', 'mente'),
    V('вот', 'вот', 'he aquí, aquí está'),
  ],
  rules: [
    { n: '1', text: T('{В} es v, {Н} es n, {Р} es r, {С} es s, {У} es u, {Х} es kh.') },
    { n: '2', text: T('{Г}, {Д}, {Л}, {П}, {Ф} son g, d, l, p, f.') },
    { n: '3', text: T('En estas letras, la mayúscula y la minúscula tienen casi el mismo dibujo; {А} y {а}, {Е} y {е} son excepciones.') },
  ],
  notes: [
    { label: T('Sin artículo'), text: T('El ruso no tiene «el» ni «un». {слово} puede ser «palabra», «la palabra» o «una palabra»; la frase decide.') },
  ],
  examples: [
    { text: 'вот вода', translit: 'vot voda', gloss: T('Aquí hay agua.') },
    { text: 'Он воскрес', translit: 'On voskres', gloss: T('Él ha resucitado.') },
    { text: 'Вот она.', translit: 'Vot ona.', gloss: T('Aquí está ella.') },
  ],
  tables: [
    { caption: T('Letras que engañan'), head: [T('Letra'), T('Parece'), T('Suena'), T('Ejemplo')], rows: [['В в', 'B', 'v', 'вода'], ['Н н', 'H', 'n', 'он'], ['Р р', 'P', 'r', 'рука'], ['С с', 'C', 's', 'слово'], ['У у', 'Y', 'u', 'ум'], ['Х х', 'X', 'kh', 'дух']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo suena la letra {Р}?'), options: [T('p'), T('r'), T('b')], answer: 1, explanation: T('{Р} es la r rusa, como en {рука}. El sonido p se escribe {П}.') },
  exercises: [
    { kind: 'fill', prompt: T('Pasa a letras latinas: {слава} «gloria» → ___'), answer: 'slava', hint: T('{С} y {в} son letras que engañan.'), explanation: T('{С} es s, {л} es l, {в} es v.') },
    { kind: 'choose', prompt: T('¿Cuál de estas palabras empieza con el sonido v?'), options: [T('рука'), T('вера'), T('ум')], answer: 1, explanation: T('La letra {в} suena v. {рука} empieza con r, y {ум} con u.') },
    { kind: 'match', prompt: T('Une la letra con el sonido.'), pairs: [{ a: 'Н', b: 'n' }, { a: 'С', b: 's' }, { a: 'У', b: 'u' }, { a: 'Х', b: 'kh' }], answer: [0, 1, 2, 3], explanation: T('Son las letras que engañan: el dibujo es latino, el sonido es otro.') },
  ],
};
