import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Nombres con ke-…-an, pe- y -an'),
  subtitle: T('kebenaran, pekerja, makanan'),
  section: T('Prefijos y sufijos'),
  bibleRef: ['JHN.8.32', 'JHN.11.25'],
  body: C(`Cuatro moldes hacen nombres a partir de verbos y adjetivos. Quien los reconoce adivina la mitad del vocabulario de la Biblia.

## ke-…-an: la idea

{benar} «verdadero» da {kebenaran} «verdad». {bangkit} «levantarse» da {kebangkitan} «resurrección». {raja} «rey» da {kerajaan} «reino». {baik} da {kebaikan} «bondad».

## pe-: quien hace

{kerja} da {pekerja} «trabajador». Cuando el verbo usa {meN-}, la nasal aparece también aquí: {menulis}, {penulis} «escritor»; {membaca}, {pembaca} «lector».

## peN-…-an y per-…-an: la acción

{mengampuni} «perdonar» da {pengampunan} «perdón». {berjanji} «prometer» da {perjanjian} «promesa, pacto», como en {Perjanjian Baru} «Nuevo Testamento».

## -an: la cosa

{makan} da {makanan} «comida», {minum} da {minuman} «bebida», {tulis} da {tulisan} «texto escrito».`),
  vocab: [
    V('kebenaran', 'benar', 'verdad, justicia'),
    V('kebangkitan', 'bangkit', 'resurrección'),
    V('kebaikan', 'baik', 'bondad, bien'),
    V('pekerja', 'kerja', 'trabajador'),
    V('penulis', 'tulis', 'escritor'),
    V('pengampunan', 'ampun', 'perdón'),
    V('perjanjian', 'janji', 'pacto, testamento'),
    V('minuman', 'minum', 'bebida'),
    V('tulisan', 'tulis', 'escrito'),
    V('raja', 'raja', 'rey'),
  ],
  rules: [
    { n: '1', text: T('{ke-…-an}: idea o cualidad.') },
    { n: '2', text: T('{pe-} o {peN-}: quien hace.') },
    { n: '3', text: T('{-an}: la cosa que resulta.') },
  ],
  notes: [
    { label: T('No todo lo que empieza con ke-'), text: T('El {ke-} de {kedua} «segundo» hace ordinales, y {ke} separado es «a». Son tres cosas distintas.') },
  ],
  examples: [
    { text: 'dan kebenaran itu akan memerdekakan kamu', gloss: T('Y la verdad os hará libres.') },
    { text: 'Akulah kebangkitan dan hidup', gloss: T('Yo soy la resurrección y la vida.') },
    { text: 'Lukas adalah penulis.', gloss: T('Lucas es escritor.') },
  ],
  tables: [
    { caption: T('De la raíz al nombre'), head: [T('Molde'), T('Raíz'), T('Nombre')], rows: [['ke-…-an', 'benar', T('kebenaran (verdad)')], ['peN-', 'tulis', T('penulis (escritor)')], ['per-…-an', 'janji', T('perjanjian (pacto)')], ['-an', 'makan', T('makanan (comida)')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{baca} es «leer». «Lector» es:'), options: [T('bacaan'), T('pembaca'), T('kebacaan')], answer: 1, explanation: T('{peN-} forma a quien hace, con la misma nasal de {membaca}. {bacaan} es lo que se lee.') },
  exercises: [
    { kind: 'fill', prompt: T('Forma «verdad» a partir de {benar}: ___'), answer: 'kebenaran', hint: T('Usa ke-…-an.'), explanation: T('{ke-…-an} convierte el adjetivo en idea.') },
    { kind: 'choose', prompt: T('{minuman} es:'), options: [T('quien bebe'), T('bebida'), T('el acto de beber')], answer: 1, explanation: T('{-an} da la cosa. Quien bebe sería {peminum}.') },
    { kind: 'match', prompt: T('Une el nombre con su raíz.'), pairs: [{ a: 'kebangkitan', b: 'bangkit' }, { a: 'pengampunan', b: 'ampun' }, { a: 'pekerja', b: 'kerja' }, { a: 'tulisan', b: 'tulis' }], answer: [0, 1, 2, 3], explanation: T('Quita el comienzo y el final, y queda la palabra del diccionario.') },
  ],
};
