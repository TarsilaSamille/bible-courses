import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('Contar: uno, dos, cinco'),
  subtitle: T('один хлеб, две рыбы, пять хлебов'),
  section: T('Pronombres y numerales'),
  bibleRef: ['MAT.14.17-20', 'LUK.15.11'],
  body: C(`En ruso el número manda sobre el nombre que sigue. Hay tres grupos.

## Uno

{один} funciona como adjetivo y concuerda con el nombre: {один брат} «un hermano», {одна сестра} «una hermana», {одно слово} «una palabra».

## Dos, tres, cuatro

Tras {два}, {три}, {четыре} el nombre va en genitivo singular: {два брата}, {три слова}, {четыре дня}. {два} tiene una forma femenina, {две}: {две сестры} «dos hermanas».

## De cinco en adelante

De {пять} a {двадцать} el nombre va en genitivo plural: {пять братьев}, {шесть слов}, {десять дней}. También tras {много} «mucho»: {много книг}.

En los números compuestos vale la última palabra: {двадцать один год}, {двадцать два года}, {двадцать пять лет}. El genitivo plural de {год} «año», tras número, es {лет}.

## Cuándo vale

La regla vale cuando todo el grupo está en nominativo o es objeto directo. Solo {два}, {три} y {четыре} cambian cuando el objeto son personas, como se verá en la próxima lección.`),
  vocab: [
    V('один', 'один', 'uno'),
    V('два', 'два', 'dos'),
    V('три', 'три', 'tres'),
    V('четыре', 'четыре', 'cuatro'),
    V('пять', 'пять', 'cinco'),
    V('десять', 'десять', 'diez'),
    V('двенадцать', 'двенадцать', 'doce'),
    V('рыба', 'рыба', 'pez'),
    V('только', 'только', 'solo, solamente'),
    V('полный', 'полный', 'lleno'),
  ],
  rules: [
    { n: '1', text: T('1: concuerda con el nombre. 2, 3, 4: genitivo singular. De 5 a 20: genitivo plural.') },
    { n: '2', text: T('{две} es solo para el femenino; {два} para masculino y neutro.') },
    { n: '3', text: T('Tras {много}, lo que se cuenta va en genitivo plural.') },
  ],
  notes: [
    { label: T('El caso de {человек}'), text: T('Tras {пять} y los números siguientes, {человек} tiene un genitivo plural igual al nominativo singular: {пять человек} «cinco personas». Sin número se usa {людей}.') },
  ],
  examples: [
    { text: 'у нас здесь только пять хлебов и две рыбы', translit: 'u nas zdes’ tol’ko pyat’ khlebov i dve rɨbɨ', gloss: T('Aquí tenemos solo cinco panes y dos peces.') },
    { text: 'у некоторого человека было два сына', translit: 'u nekotorogo cheloveka bɨlo dva sɨna', gloss: T('Cierto hombre tenía dos hijos.') },
    { text: 'двенадцать коробов полных', translit: 'dvenadtsat’ korobov polnɨkh', gloss: T('Doce cestos llenos.') },
  ],
  tables: [
    { caption: T('Números del 1 al 10'), head: [T('Número'), T('Ruso'), T('Con el nombre')], rows: [['1', 'один', 'один день'], ['2', 'два', 'два дня'], ['3', 'три', 'три дня'], ['4', 'четыре', 'четыре дня'], ['5', 'пять', 'пять дней'], ['6', 'шесть', 'шесть дней'], ['7', 'семь', 'семь дней'], ['8', 'восемь', 'восемь дней'], ['9', 'девять', 'девять дней'], ['10', 'десять', 'десять дней']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Cinco libros» es:'), options: [T('пять книги'), T('пять книг'), T('пять книга')], answer: 1, explanation: T('De cinco en adelante, genitivo plural: {книг}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {закон}: «два ___» («dos leyes»).'), answer: 'закона', hint: T('Tras 2, genitivo singular.'), explanation: T('El genitivo singular masculino termina en {-а}.') },
    { kind: 'choose', prompt: T('¿Qué número va con {сестры} en «___ сестры»?'), options: [T('два'), T('две'), T('пять')], answer: 1, explanation: T('{сестра} es femenino, por eso {две}. {пять} pediría {сестёр}.') },
    { kind: 'match', prompt: T('Une el número con la palabra.'), pairs: [{ a: '4', b: 'четыре' }, { a: '7', b: 'семь' }, { a: '9', b: 'девять' }, { a: '12', b: 'двенадцать' }], answer: [0, 1, 2, 3], explanation: T('{двенадцать} contiene {две} y una forma antigua de {десять}.') },
  ],
};
