import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Alguien, nadie, nada'),
  subtitle: T('nada me faltará, no hay nadie'),
  section: T('Los pronombres'),
  bibleRef: ['PSA.23.1', 'PSA.23.4', 'REV.3.20', 'LUK.15.16'],
  body: C(`Los indefinidos hablan de personas y cosas sin decir cuáles.

## Parejas

{alguien} y {nadie} son para personas. {algo} y {nada}, para cosas. {alguno} y {ninguno} escogen dentro de un grupo.

## Las formas cortas

Ante nombre masculino singular: {algún día}, {ningún hombre}. Llevan tilde, porque la fuerza está en la última y terminan en {n}.

## La doble negación

Si la palabra negativa va detrás del verbo, hace falta {no} delante: {no veo a nadie}. Las dos negaciones no se anulan. Si va delante del verbo, no se pone {no}: {nadie viene}. Lo mismo vale para {nada}, {nunca}, {ninguno} y {tampoco}.

## todo y cada

{todo} concuerda y lleva artículo: {todo el pueblo}, {todos los días}. Solo, {todo} es el conjunto de las cosas. {cada} no cambia: {cada día}.

## alguno detrás del nombre

En frase negativa, {alguno} detrás del nombre equivale a «ninguno», con más fuerza: {No temeré mal alguno}.`),
  vocab: [
    V('alguien', 'alguien', 'una persona, no se dice cuál'),
    V('nadie', 'nadie', 'ninguna persona'),
    V('algo', 'algo', 'una cosa, no se dice cuál'),
    V('nada', 'nada', 'ninguna cosa'),
    V('alguno', 'alguno', 'uno entre varios'),
    V('ninguno', 'ninguno', 'ni uno solo'),
    V('todo', 'todo', 'entero; el total'),
    V('cada', 'cada', 'uno por uno'),
    V('tampoco', 'tampoco', 'también no'),
    V('mal', 'mal', 'lo contrario del bien'),
  ],
  rules: [
    { n: '1', text: T('Negativa detrás del verbo: con {no}. Delante del verbo: sin {no}.') },
    { n: '2', text: T('{algún}, {ningún} ante masculino singular.') },
    { n: '3', text: T('{todo} + artículo + nombre: {todos los días}.') },
  ],
  notes: [
    { label: T('nadie con a'), text: T('{alguien} y {nadie} son personas, por eso llevan la {a} cuando reciben la acción: {no veo a nadie}, {llama a alguien}.') },
  ],
  examples: [
    { text: 'si alguno oye mi voz y abre la puerta, entraré a él', gloss: T('Estaré con quien me escuche y me deje pasar.') },
    { text: 'No temeré mal alguno', gloss: T('Ningún peligro me asustará.') },
    { text: 'pero nadie le daba', gloss: T('Pero no recibía cosa alguna de la gente.') },
  ],
  tables: [
    { caption: T('Afirmar y negar'), head: [T('Habla de'), T('Afirmativo'), T('Negativo')], rows: [[T('personas'), 'alguien', 'nadie'], [T('cosas'), 'algo', 'nada'], [T('uno de un grupo'), 'alguno', 'ninguno'], [T('tiempo'), 'siempre', 'nunca'], [T('adición'), 'también', 'tampoco']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('Veo a nadie'), T('Nadie no veo'), T('No veo a nadie')], answer: 2, explanation: T('{nadie} va detrás del verbo, así que hace falta {no} delante.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con la forma corta de {ninguno}: «___ hombre».'), answer: 'ningún', hint: T('Cae la última vocal.'), explanation: T('Ante nombre masculino singular, {ninguno} pasa a {ningún}, con tilde.') },
    { kind: 'choose', prompt: T('{No temeré mal alguno} quiere decir:'), options: [T('Temeré algún mal'), T('No temeré cierto mal, pero otros sí'), T('No temeré ningún mal')], answer: 2, explanation: T('Detrás del nombre, en frase negativa, {alguno} vale {ninguno}.') },
    { kind: 'match', prompt: T('Une los contrarios.'), pairs: [{ a: 'alguien', b: 'nadie' }, { a: 'todo', b: 'nada' }, { a: 'alguno', b: 'ninguno' }, { a: 'también', b: 'tampoco' }], answer: [0, 1, 2, 3], explanation: T('{nadie} niega personas, {nada} niega cosas, {ninguno} niega dentro de un grupo.') },
  ],
};
