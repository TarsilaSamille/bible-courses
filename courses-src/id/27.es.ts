import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Lectura: Salmo 23'),
  subtitle: T('Tuhan adalah gembalaku'),
  section: T('Lecturas'),
  bibleRef: ['PSA.23.1-6'],
  body: C(`El salmo es corto y está lleno de {-ku}: {gembalaku} «mi pastor», {jiwaku} «mi alma», {kepalaku} «mi cabeza».

## Lo que hace Dios

Los verbos llevan {meN-} u otra forma activa, con {Ia} como sujeto: {Ia membaringkan aku} «él me hace recostar», {Ia membimbing aku} «él me guía», {Ia menyegarkan jiwaku} «él renueva mi alma». Dos de ellos tienen {-kan}, que aquí causa un estado: {baring} «acostarse», {segar} «fresco».

## De «él» a «tú»

En el versículo 4 el salmista deja de hablar sobre Dios y pasa a hablar con él: {Engkau besertaku} «tú estás conmigo». {gada-Mu} y {tongkat-Mu} son «tu vara» y «tu cayado».

## takkan

{takkan} es la forma corta de {tidak akan}: {takkan kekurangan aku} «nada me faltará». {kekurangan} viene de {kurang} «faltar, menos».`),
  vocab: [
    V('gembalaku', 'gembala', 'mi pastor'),
    V('jiwaku', 'jiwa', 'mi alma'),
    V('membaringkan', 'baring', 'hacer recostar'),
    V('membimbing', 'bimbing', 'guiar'),
    V('menyegarkan', 'segar', 'renovar, refrescar'),
    V('menuntun', 'tuntun', 'conducir'),
    V('bahaya', 'bahaya', 'peligro'),
    V('tongkat', 'tongkat', 'cayado'),
    V('takkan', 'takkan', 'no va a'),
    V('minyak', 'minyak', 'aceite'),
  ],
  rules: [
    { n: '1', text: T('{-ku} se une a lo que es mío.') },
    { n: '2', text: T('{-kan} con estado: hacer que quede así.') },
    { n: '3', text: T('{takkan} = {tidak akan}, en estilo literario.') },
  ],
  notes: [
    { label: T('Beserta'), text: T('{beserta} es «junto con», y {besertaku} es «conmigo». En el habla de hoy se dice {bersama saya}.') },
  ],
  examples: [
    { text: 'Ia menyegarkan jiwaku.', gloss: T('Él renueva mi alma.') },
    { text: 'aku tidak takut bahaya, sebab Engkau besertaku', gloss: T('No temo peligro, porque tú estás conmigo.') },
    { text: 'aku akan diam dalam rumah Tuhan sepanjang masa', gloss: T('Habitaré en la casa del Señor para siempre.') },
  ],
  tables: [
    { caption: T('Verbos del salmo'), head: [T('Forma'), T('Raíz'), T('Sentido')], rows: [['membaringkan', 'baring', T('hacer recostar')], ['membimbing', 'bimbing', T('guiar')], ['menyegarkan', 'segar', T('renovar')], ['menuntun', 'tuntun', T('conducir')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es la raíz de {menuntun}?'), options: [T('tuntun'), T('nuntun'), T('untun')], answer: 0, explanation: T('La t cae tras {meN-}, así que la raíz empieza con t.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «mi alma», a partir de {jiwa}: «Ia menyegarkan ___» («él renueva mi alma»).'), answer: 'jiwaku', hint: T('El dueño se une al final de la palabra.'), explanation: T('{-ku} se une a la palabra: {jiwaku}.') },
    { kind: 'choose', prompt: T('¿Qué cambia en el versículo 4?'), options: [T('el salmista pasa a hablar con Dios'), T('Dios empieza a hablar'), T('el salmista habla con el enemigo')], answer: 0, explanation: T('{Ia} «él» deja paso a {Engkau} «tú».') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'jiwaku', b: T('mi alma') }, { a: 'kepalaku', b: T('mi cabeza') }, { a: 'tongkat-Mu', b: T('tu cayado') }, { a: 'nama-Nya', b: T('su nombre') }], answer: [0, 1, 2, 3], explanation: T('El final de la palabra dice de quién es.') },
  ],
};
