import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Este, aquel, quien, que'),
  subtitle: T('этот, тот, кто, который'),
  section: T('Pronombres y numerales'),
  bibleRef: ['1JN.4.8', '1JN.4.16', 'JHN.1.15'],
  body: C(`Después de «yo» y «mi» vienen las palabras que señalan y las que unen una frase con otra.

## Este y aquel

{этот} «este» y {тот} «aquel» cambian con el nombre: {этот дом}, {эта книга}, {это слово}, {эти люди}; {тот}, {та}, {то}, {те}.

{это} solo al comienzo quiere decir «esto es» y no cambia: {Это мой дом} «Esta es mi casa», {Это мои братья} «Estos son mis hermanos».

## Quién y qué

{кто} es para personas y {что} para cosas. {что} también une frases: {я знаю, что Он там} «sé que Él está allí».

## El par {кто… тот}

{Кто не любит, тот не знает Бога}: «quien no ama, ese no conoce a Dios». {тот} retoma a {кто}.

## {который}, «que, el cual»

{который} toma el género y el número del nombre anterior, pero el caso viene de su papel en su propia oración. En {книга, которую я читаю} «el libro que leo», es femenino por {книга} y acusativo porque es el objeto de {читаю}. Antes de él va una coma, a veces con una preposición en medio: {дом, в котором я живу} «la casa en la que vivo».`),
  vocab: [
    V('этот', 'этот', 'este'),
    V('тот', 'тот', 'aquel, ese'),
    V('который', 'который', 'que, el cual'),
    V('какой', 'какой', 'qué, cuál'),
    V('где', 'где', 'dónde'),
    V('когда', 'когда', 'cuándo'),
    V('познать', 'познать', 'conocer (llegar a)'),
    V('сказать', 'сказать', 'decir'),
    V('читать', 'читать', 'leer'),
    V('иметь', 'иметь', 'tener'),
  ],
  rules: [
    { n: '1', text: T('{этот} y {тот} concuerdan con el nombre; {это} «esto es» no cambia.') },
    { n: '2', text: T('{который}: género y número del nombre anterior, caso de su propia oración.') },
    { n: '3', text: T('Antes de la oración con {который} va coma.') },
  ],
  notes: [
    { label: T('El antiguo {сей}'), text: T('La Biblia Sinodal usa todavía {сей}, {сия}, {сие}, {сии}, «este, esta, esto, estos», en lugar de {этот}: {слова сии} «estas palabras».') },
  ],
  examples: [
    { text: 'Кто не любит, тот не познал Бога', translit: 'Kto ne lyubit, tot ne poznal Boga', gloss: T('El que no ama no ha conocido a Dios.') },
    { text: 'И мы познали любовь, которую имеет к нам Бог', translit: 'I mɨ poznali lyubov’, kotoruyu imeyet k nam Bog', gloss: T('Y nosotros hemos conocido el amor que Dios nos tiene.') },
    { text: 'Сей был Тот, о Котором я сказал', translit: 'Sey bɨl Tot, o Kotorom ya skazal', gloss: T('Este era aquel de quien dije.') },
  ],
  tables: [
    { caption: T('который en los casos'), head: [T('Caso'), T('Masculino'), T('Femenino'), T('Neutro'), 'Plural'], rows: [[T('nominativo'), 'который', 'которая', 'которое', 'которые'], [T('genitivo'), 'которого', 'которой', 'которого', 'которых'], [T('dativo'), 'которому', 'которой', 'которому', 'которым'], [T('acusativo (cosa)'), 'который', 'которую', 'которое', 'которые'], [T('acusativo (persona)'), 'которого', 'которую', 'которое', 'которых'], ['instrumental', 'которым', 'которой', 'которым', 'которыми'], [T('prepositivo'), 'котором', 'которой', 'котором', 'которых']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Estos son mis libros» empieza con:'), options: [T('Это'), T('Эти'), T('Этот')], answer: 0, explanation: T('Para presentar algo, {это} queda igual con cualquier género y número: {Это мои книги}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {который}: «сестра, ___ я люблю» («la hermana a la que amo»).'), answer: 'которую', hint: T('Femenino, objeto directo.'), explanation: T('El género viene de {сестра}, el acusativo de {люблю}.') },
    { kind: 'choose', prompt: T('En {дом, в котором я живу}, el caso de {котором} viene de:'), options: [T('{в} «en»'), T('{дом}'), T('{я}')], answer: 0, explanation: T('{дом} da el género; la preposición {в}, con lugar, da el prepositivo.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'этот', b: T('este') }, { a: 'тот', b: T('aquel') }, { a: 'кто', b: T('quién') }, { a: 'где', b: T('dónde') }], answer: [0, 1, 2, 3], explanation: T('{этот} y {тот} señalan; {кто} y {где} preguntan.') },
  ],
};
