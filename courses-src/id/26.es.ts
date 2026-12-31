import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Lectura: Génesis 1:1-5'),
  subtitle: T('Jadilah terang'),
  section: T('Lecturas'),
  bibleRef: ['GEN.1.1-5'],
  body: C(`El comienzo de la Biblia usa casi todo lo que el curso ya mostró.

## Versículo 1

{menciptakan} «crear» viene de {cipta}, con {meN-} y {-kan}. {langit dan bumi} es «cielo y tierra».

## Versículo 2

{belum berbentuk} es «todavía sin forma»: {belum}, porque la forma iba a llegar. {kosong} es «vacía». {Roh Allah} es «el Espíritu de Dios», con el dueño después.

## Versículo 3

{Berfirmanlah Allah}: verbo delante con {-lah}, estilo de narración. {Jadilah terang} es «sea la luz». Y el resultado: {lalu terang itu jadi} «entonces surgió la luz», con {itu} porque la luz ya se había mencionado.

## Versículos 4 y 5

{dipisahkan-Nyalah} «él separó»: pasiva con {di-}, {-Nya} como autor y {-lah} de énfasis. {menamai} «dar nombre a» viene de {nama}, con {-i}. Al final, {hari pertama} «el primer día».`),
  vocab: [
    V('berbentuk', 'bentuk', 'tener forma'),
    V('kosong', 'kosong', 'vacío'),
    V('gelap', 'gelap', 'oscuro, tinieblas'),
    V('Roh', 'roh', 'Espíritu'),
    V('air', 'air', 'agua'),
    V('jadi', 'jadi', 'surgir, llegar a ser'),
    V('dipisahkan', 'pisah', 'ser separado'),
    V('menamai', 'nama', 'dar nombre a'),
    V('menutupi', 'tutup', 'cubrir'),
  ],
  rules: [
    { n: '1', text: T('{-Nya} después de {di-} es el autor: «por él».') },
    { n: '2', text: T('La narración bíblica pone muchas veces el verbo delante con {-lah}.') },
    { n: '3', text: T('{lalu} y {maka} encadenan los hechos: «entonces».') },
  ],
  notes: [
    { label: T('Jadilah'), text: T('La misma palabra {jadilah} es «sea, haya» en Génesis y «hágase» en el Padrenuestro.') },
  ],
  examples: [
    { text: 'Bumi belum berbentuk dan kosong', gloss: T('La tierra todavía estaba sin forma y vacía.') },
    { text: 'Lalu terang itu jadi.', gloss: T('Y hubo luz.') },
    { text: 'Dan Allah menamai terang itu siang', gloss: T('Llamó Dios a la luz día.') },
  ],
  tables: [
    { caption: T('Verbos de Génesis 1'), head: [T('Forma'), T('Raíz'), T('Partes')], rows: [['menciptakan', 'cipta', 'meN- + -kan'], ['menutupi', 'tutup', 'meN- + -i'], ['dipisahkan', 'pisah', 'di- + -kan'], ['menamai', 'nama', 'meN- + -i']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Por qué {belum} en {belum berbentuk}?'), options: [T('porque es prohibición'), T('porque niega un nombre'), T('porque la forma aún iba a llegar')], answer: 2, explanation: T('{belum} es «todavía no», y espera que ocurra después.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «___ terang» («sea la luz»).'), answer: 'Jadilah', hint: T('«Surgir», en forma de orden solemne.'), explanation: T('Es la orden de {jadi} «surgir», con {-lah}.') },
    { kind: 'choose', prompt: T('¿Quién es el autor en {dipisahkan-Nya}?'), options: [T('la luz'), T('la oscuridad'), T('Dios')], answer: 2, explanation: T('{-Nya} con mayúscula señala a Dios como quien separó.') },
    { kind: 'match', prompt: T('Une los opuestos del capítulo.'), pairs: [{ a: 'terang', b: 'gelap' }, { a: 'siang', b: 'malam' }, { a: 'langit', b: 'bumi' }, { a: 'petang', b: 'pagi' }], answer: [0, 1, 2, 3], explanation: T('Todo el capítulo se construye sobre pares.') },
  ],
};
