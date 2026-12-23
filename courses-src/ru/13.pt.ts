import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('Contar: um, dois, cinco'),
  subtitle: T('один хлеб, две рыбы, пять хлебов'),
  section: T('Pronomes e numerais'),
  bibleRef: ['MAT.14.17-20', 'LUK.15.11'],
  body: C(`Em russo o número manda no nome que vem depois. Há três grupos.

## Um

{один} funciona como adjetivo e concorda com o nome: {один брат} «um irmão», {одна сестра} «uma irmã», {одно слово} «uma palavra».

## Dois, três, quatro

Depois de {два}, {три}, {четыре} o nome vai para o genitivo singular: {два брата}, {три слова}, {четыре дня}. {два} tem uma forma feminina, {две}: {две сестры} «duas irmãs».

## De cinco em diante

De {пять} a {двадцать} o nome vai para o genitivo plural: {пять братьев}, {шесть слов}, {десять дней}. Também depois de {много} «muito»: {много книг}.

Nos números compostos vale a última palavra: {двадцать один год}, {двадцать два года}, {двадцать пять лет}. O genitivo plural de {год} «ano», depois de número, é {лет}.

## Quando vale

A regra vale quando o grupo todo está no nominativo ou é objeto direto. Só {два}, {три} e {четыре} mudam quando o objeto são pessoas, como se verá na próxima lição.`),
  vocab: [
    V('один', 'один', 'um'),
    V('два', 'два', 'dois'),
    V('три', 'три', 'três'),
    V('четыре', 'четыре', 'quatro'),
    V('пять', 'пять', 'cinco'),
    V('десять', 'десять', 'dez'),
    V('двенадцать', 'двенадцать', 'doze'),
    V('рыба', 'рыба', 'peixe'),
    V('только', 'только', 'só, somente'),
    V('полный', 'полный', 'cheio'),
  ],
  rules: [
    { n: '1', text: T('1: concorda com o nome. 2, 3, 4: genitivo singular. De 5 a 20: genitivo plural.') },
    { n: '2', text: T('{две} é só para o feminino; {два} para masculino e neutro.') },
    { n: '3', text: T('Depois de {много}, o que se conta vai no genitivo plural.') },
  ],
  notes: [
    { label: T('O caso de {человек}'), text: T('Depois de {пять} e dos números seguintes, {человек} tem um genitivo plural igual ao nominativo singular: {пять человек} «cinco pessoas». Sem número se usa {людей}.') },
  ],
  examples: [
    { text: 'у нас здесь только пять хлебов и две рыбы', translit: 'u nas zdes’ tol’ko pyat’ khlebov i dve rɨbɨ', gloss: T('Temos aqui só cinco pães e dois peixes.') },
    { text: 'у некоторого человека было два сына', translit: 'u nekotorogo cheloveka bɨlo dva sɨna', gloss: T('Certo homem tinha dois filhos.') },
    { text: 'двенадцать коробов полных', translit: 'dvenadtsat’ korobov polnɨkh', gloss: T('Doze cestos cheios.') },
  ],
  tables: [
    { caption: T('Números de 1 a 10'), head: [T('Número'), T('Russo'), T('Com o nome')], rows: [['1', 'один', 'один день'], ['2', 'два', 'два дня'], ['3', 'три', 'три дня'], ['4', 'четыре', 'четыре дня'], ['5', 'пять', 'пять дней'], ['6', 'шесть', 'шесть дней'], ['7', 'семь', 'семь дней'], ['8', 'восемь', 'восемь дней'], ['9', 'девять', 'девять дней'], ['10', 'десять', 'десять дней']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Cinco livros» é:'), options: [T('пять книги'), T('пять книг'), T('пять книга')], answer: 1, explanation: T('De cinco em diante, genitivo plural: {книг}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {закон}: «два ___» («duas leis»).'), answer: 'закона', hint: T('Depois de 2, genitivo singular.'), explanation: T('O genitivo singular masculino termina em {-а}.') },
    { kind: 'choose', prompt: T('Qual número combina com {сестры} em «___ сестры»?'), options: [T('два'), T('две'), T('пять')], answer: 1, explanation: T('{сестра} é feminino, por isso {две}. {пять} pediria {сестёр}.') },
    { kind: 'match', prompt: T('Ligue o número à palavra.'), pairs: [{ a: '4', b: 'четыре' }, { a: '7', b: 'семь' }, { a: '9', b: 'девять' }, { a: '12', b: 'двенадцать' }], answer: [0, 1, 2, 3], explanation: T('{двенадцать} contém {две} e uma forma antiga de {десять}.') },
  ],
};
