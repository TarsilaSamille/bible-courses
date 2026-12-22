import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('Números y clasificadores'),
  subtitle: T('satu, dua, tiga; seorang, seekor, sebuah'),
  section: T('El nombre'),
  bibleRef: ['LUK.15.11', 'JHN.3.16'],
  body: C(`Del uno al diez: {satu}, {dua}, {tiga}, {empat}, {lima}, {enam}, {tujuh}, {delapan}, {sembilan}, {sepuluh}.

## El prefijo se-

{se-} quiere decir «uno»: {sepuluh} «diez», {sebelas} «once», {seratus} «cien», {seribu} «mil». Los demás se arman: {dua belas} «doce», {dua puluh} «veinte», {dua puluh tiga} «veintitrés», {tiga ratus} «trescientos».

## Contar cosas

Entre el número y el nombre suele entrar una palabra que dice el tipo de cosa. {orang} es para personas, {ekor} «cola» para animales, {buah} «fruta» para objetos en general: {tiga orang murid} «tres discípulos», {dua ekor domba} «dos ovejas», {lima buah buku} «cinco libros».

Con «uno», {se-} se une: {seorang}, {seekor}, {sebuah}. Muchas veces equivale al artículo «un, una»: {seorang nabi} «un profeta».

## Ordinales

{ke-} hace el ordinal: {kedua} «segundo», {ketiga} «tercero». «Primero» es {pertama}.`),
  vocab: [
    V('satu', 'satu', 'uno'),
    V('dua', 'dua', 'dos'),
    V('sepuluh', 'puluh', 'diez'),
    V('seratus', 'ratus', 'cien'),
    V('seribu', 'ribu', 'mil'),
    V('seorang', 'orang', 'un, una (persona)'),
    V('seekor', 'ekor', 'un, una (animal)'),
    V('sebuah', 'buah', 'un, una (objeto)'),
    V('domba', 'domba', 'oveja'),
    V('kedua', 'dua', 'segundo'),
    V('pertama', 'pertama', 'primero'),
  ],
  rules: [
    { n: '1', text: T('Orden: número + clasificador + nombre.') },
    { n: '2', text: T('Personas: {orang}. Animales: {ekor}. Objetos: {buah}.') },
    { n: '3', text: T('Ordinal: {ke-} + número, salvo {pertama} «primero».') },
  ],
  notes: [
    { label: T('Un clasificador de hojas cortantes'), text: T('Hay clasificadores más específicos. {bilah} es para hojas cortantes: {sebilah pedang} «una espada».') },
  ],
  examples: [
    { text: 'Ada seorang mempunyai dua anak laki-laki.', gloss: T('Un hombre tenía dos hijos.') },
    { text: 'Ia telah mengaruniakan Anak-Nya yang tunggal', gloss: T('Él dio a su Hijo único.') },
    { text: 'Dia punya dua ekor domba.', gloss: T('Él tiene dos ovejas.') },
  ],
  tables: [
    { caption: T('Clasificadores'), head: [T('Forma'), T('Para'), T('Ejemplo')], rows: [['orang', T('personas'), 'tiga orang nabi'], ['ekor', T('animales'), 'seekor domba'], ['buah', T('objetos'), 'dua buah rumah']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «una oveja»?'), options: [T('seorang domba'), T('seekor domba'), T('sebuah domba')], answer: 1, explanation: T('La oveja es un animal, y los animales se cuentan con {ekor}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe «cien» en una palabra: ___'), answer: 'seratus', hint: T('«Uno» + «centena».'), explanation: T('{se-} vale «uno», y {ratus} es «centena».') },
    { kind: 'choose', prompt: T('«Segundo» se dice:'), options: [T('dua'), T('kedua'), T('sedua')], answer: 1, explanation: T('El ordinal se forma con {ke-}: {kedua}, {ketiga}, {keempat}.') },
    { kind: 'match', prompt: T('Une el número con su valor.'), pairs: [{ a: 'sebelas', b: '11' }, { a: 'dua puluh', b: '20' }, { a: 'tiga ratus', b: '300' }, { a: 'seribu', b: '1000' }], answer: [0, 1, 2, 3], explanation: T('{belas} hace del 11 al 19, {puluh} las decenas, {ratus} las centenas.') },
  ],
};
