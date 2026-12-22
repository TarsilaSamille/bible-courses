import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('La voz pasiva: di-'),
  subtitle: T('dibaca, ditulis oleh, kubaca'),
  section: T('El verbo'),
  bibleRef: ['JHN.1.3', 'MAT.7.7', 'MAT.5.4'],
  body: C(`El indonesio usa la pasiva mucho más que el español. Se cambia {meN-} por {di-} y la raíz aparece entera: {membaca} «leer», {dibaca} «ser leído»; {menulis} «escribir», {ditulis} «ser escrito».

## Quién lo hizo

El autor va después, con {oleh} «por», que puede faltar: {surat itu ditulis oleh Paulus} «la carta fue escrita por Pablo».

## Cuando el autor es «yo» o «tú»

Entonces no se usa {di-}. El pronombre va unido a la raíz o justo antes: {kubaca} «leído por mí», {kaubaca} «leído por ti», {buku itu saya baca} «ese libro lo leí yo». En español se traduce casi siempre en activa.

## Por qué es tan común

La pasiva pone delante aquello de lo que se habla. En la Biblia también evita decir quién actúa cuando es Dios: {mereka akan dihibur} «serán consolados».

No la confundas con {di} «en», que se escribe separado: {di rumah} «en casa».`),
  vocab: [
    V('dibaca', 'baca', 'ser leído'),
    V('ditulis', 'tulis', 'ser escrito'),
    V('oleh', 'oleh', 'por (quien lo hizo)'),
    V('kubaca', 'baca', 'leído por mí'),
    V('dihibur', 'hibur', 'ser consolado'),
    V('dijadikan', 'jadi', 'ser hecho'),
    V('diberikan', 'beri', 'ser dado'),
    V('di', 'di', 'en (lugar)'),
    V('surat', 'surat', 'carta'),
  ],
  rules: [
    { n: '1', text: T('Pasiva: {di-} + raíz entera.') },
    { n: '2', text: T('Con «yo» y «tú»: {ku-} y {kau-} en lugar de {di-}.') },
    { n: '3', text: T('{di-} unido es pasiva; {di} separado es «en».') },
  ],
  notes: [
    { label: T('La raíz reaparece'), text: T('En la pasiva vuelve la letra que cayó: {menulis}, pero {ditulis}. Es una buena manera de hallar la raíz.') },
  ],
  examples: [
    { text: 'Segala sesuatu dijadikan oleh Dia', gloss: T('Todas las cosas fueron hechas por él.') },
    { text: 'maka akan diberikan kepadamu', gloss: T('Y se os dará.') },
    { text: 'karena mereka akan dihibur', gloss: T('Porque serán consolados.') },
    { text: 'Buku itu sudah kubaca.', gloss: T('Ese libro ya lo leí.') },
  ],
  tables: [
    { caption: T('Activa y pasiva'), head: [T('Raíz'), T('Activa'), T('Pasiva')], rows: [['tulis', 'menulis', 'ditulis'], ['kirim', 'mengirim', 'dikirim'], ['ambil', 'mengambil', 'diambil'], ['lihat', 'melihat', 'dilihat']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es la pasiva de {mengirim}?'), options: [T('dingirim'), T('dikirim'), T('dimengirim')], answer: 1, explanation: T('Se quita {meN-} y vuelve la k de la raíz: {kirim}, {dikirim}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Surat itu ditulis ___ Paulus» («la carta fue escrita por Pablo»).'), answer: 'oleh', hint: T('Es nuestro «por».'), explanation: T('{oleh} presenta a quien hizo la acción en la pasiva.') },
    { kind: 'choose', prompt: T('¿En qué frase «di» quiere decir «en»?'), options: [T('Surat itu dibaca'), T('Dia di rumah'), T('Pintu itu dibuka')], answer: 1, explanation: T('Separado de lo que sigue, {di} es lugar. Unido al verbo, es pasiva.') },
    { kind: 'match', prompt: T('Une la activa con la pasiva.'), pairs: [{ a: 'memukul', b: 'dipukul' }, { a: 'mencari', b: 'dicari' }, { a: 'menulis', b: 'ditulis' }, { a: 'mendengar', b: 'didengar' }], answer: [0, 1, 2, 3], explanation: T('En la pasiva la raíz siempre aparece completa.') },
  ],
};
