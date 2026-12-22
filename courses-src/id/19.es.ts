import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Decir cómo: el adverbio'),
  subtitle: T('dengan cepat, perlahan-lahan, sering'),
  section: T('La frase'),
  bibleRef: ['PRO.3.5', 'MAT.28.20'],
  body: C(`El adjetivo ya sirve de adverbio, sin terminación: {dia berjalan cepat} «él camina rápido».

## Tres maneras de dejarlo claro

La más común es {dengan} + adjetivo o nombre: {dengan cepat} «rápidamente», {dengan segenap hati} «de todo corazón». La segunda es {secara}, en textos formales: {secara rohani} «espiritualmente». La tercera es repetir: {perlahan-lahan} «despacito», {baik-baik} «como es debido».

## Con qué frecuencia

{selalu} «siempre», {sering} «a menudo», {kadang-kadang} «a veces», {jarang} «rara vez», {tidak pernah} «nunca». Estos van antes del verbo: {dia selalu berdoa} «él siempre ora».

## Dónde va

El adverbio de modo va después del verbo y del objeto. El de frecuencia, antes. Y {hanya} «solo» va justo antes de lo que limita: {hanya Allah} «solo Dios».`),
  vocab: [
    V('cepat', 'cepat', 'rápido'),
    V('dengan cepat', 'cepat', 'rápidamente'),
    V('perlahan-lahan', 'perlahan', 'despacio'),
    V('selalu', 'selalu', 'siempre'),
    V('sering', 'sering', 'a menudo'),
    V('kadang-kadang', 'kadang', 'a veces'),
    V('jarang', 'jarang', 'rara vez'),
    V('pernah', 'pernah', 'alguna vez'),
    V('hanya', 'hanya', 'solo'),
    V('segenap', 'segenap', 'todo, entero'),
  ],
  rules: [
    { n: '1', text: T('Modo: {dengan} + adjetivo, después del verbo.') },
    { n: '2', text: T('Frecuencia: antes del verbo. En la Biblia, {senantiasa} «siempre» también puede ir después.') },
    { n: '3', text: T('«Nunca» es {tidak pernah}.') },
  ],
  notes: [
    { label: T('Cepatnya no es «rápidamente»'), text: T('{cepatnya} es «su rapidez» o «¡qué rápido!». Y {secepatnya} es «lo más rápido posible».') },
  ],
  examples: [
    { text: 'Percayalah kepada Tuhan dengan segenap hatimu', gloss: T('Confía en el Señor con todo tu corazón.') },
    { text: 'Aku menyertai kamu senantiasa', gloss: T('Yo estoy con vosotros siempre.') },
    { text: 'Dia tidak pernah datang.', gloss: T('Él nunca vino.') },
  ],
  tables: [
    { caption: T('Con qué frecuencia'), head: [T('Palabra'), T('Sentido')], rows: [['selalu', T('siempre')], ['sering', T('a menudo')], ['kadang-kadang', T('a veces')], ['jarang', T('rara vez')], ['tidak pernah', T('nunca')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Rápidamente» se dice:'), options: [T('cepatnya'), T('dengan cepat'), T('tercepat')], answer: 1, explanation: T('{dengan} + adjetivo hace el adverbio. {tercepat} es «el más rápido».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Dia ___ berdoa» («él siempre ora»).'), answer: 'selalu', hint: T('Frecuencia máxima.'), explanation: T('El adverbio de frecuencia va antes del verbo.') },
    { kind: 'choose', prompt: T('¿Qué frase dice «él nunca bebe»?'), options: [T('Dia pernah minum'), T('Dia tidak pernah minum'), T('Dia belum minum')], answer: 1, explanation: T('{pernah} es «alguna vez»; con {tidak} pasa a «nunca». {belum} sería «todavía no».') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'hanya', b: T('solo') }, { a: 'jarang', b: T('rara vez') }, { a: 'perlahan-lahan', b: T('despacio') }, { a: 'cepat', b: T('rápido') }], answer: [0, 1, 2, 3], explanation: T('{jarang} es lo contrario de {sering}; {cepat}, de {perlahan-lahan}.') },
  ],
};
