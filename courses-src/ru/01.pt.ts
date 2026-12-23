import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Letras conhecidas e letras que enganam'),
  subtitle: T('А К М О Т, В Н Р С У Х'),
  section: T('A escrita e os sons'),
  bibleRef: ['ACT.8.36', 'MRK.16.6'],
  body: C(`O russo se escreve com o alfabeto cirílico, de 33 letras. Muitas vieram do grego. Aqui estão as primeiras 17.

## Iguais às nossas

{А}, {К}, {М}, {О}, {Т} soam quase como em português: {там} (tam) «lá», {как} (kak) «como».

## As que enganam

Estas têm cara de letra latina e outro som. {В} é v, {Н} é n, {Р} é r vibrado, {С} é s, {У} é u. {Х} é um h forte, parecido com o rr de «carro» em boa parte do Brasil. {Е} soa «ie» no começo da palavra ou depois de vogal.

Com elas já se lê {вера} (vera) «fé», {рука} (ruka) «mão», {он} (on) «ele», {она} (ona) «ela», {море} (more) «mar».

## As que vieram do grego

{Г} é g de «gato», {Д} é d, {Л} é l, {П} é p, {Ф} é f. Assim se lê {вода} (voda) «água», {дух} (dukh) «espírito», {слово} (slovo) «palavra», {град} (grad) «granizo».

## A transcrição

Entre parênteses vem a palavra em letras latinas, letra por letra: {х} vira kh, {у} vira u, {в} vira v, {е} vira e, ou ye onde soa «ie». É só um apoio. Leia primeiro o cirílico.`),
  vocab: [
    V('вера', 'вера', 'fé'),
    V('рука', 'рука', 'mão'),
    V('он', 'он', 'ele'),
    V('она', 'она', 'ela'),
    V('море', 'море', 'mar'),
    V('вода', 'вода', 'água'),
    V('дух', 'дух', 'espírito'),
    V('слово', 'слово', 'palavra'),
    V('там', 'там', 'lá'),
    V('ум', 'ум', 'mente'),
    V('вот', 'вот', 'eis, aqui está'),
  ],
  rules: [
    { n: '1', text: T('{В} é v, {Н} é n, {Р} é r, {С} é s, {У} é u, {Х} é kh.') },
    { n: '2', text: T('{Г}, {Д}, {Л}, {П}, {Ф} são g, d, l, p, f.') },
    { n: '3', text: T('Nestas letras, maiúscula e minúscula têm quase o mesmo desenho; {А} e {а}, {Е} e {е} são exceções.') },
  ],
  notes: [
    { label: T('Sem artigo'), text: T('O russo não tem «o» nem «um». {слово} pode ser «palavra», «a palavra» ou «uma palavra»; a frase decide.') },
  ],
  examples: [
    { text: 'вот вода', translit: 'vot voda', gloss: T('Eis a água.') },
    { text: 'Он воскрес', translit: 'On voskres', gloss: T('Ele ressuscitou.') },
    { text: 'Вот она.', translit: 'Vot ona.', gloss: T('Aqui está ela.') },
  ],
  tables: [
    { caption: T('Letras que enganam'), head: [T('Letra'), T('Parece'), T('Soa'), T('Exemplo')], rows: [['В в', 'B', 'v', 'вода'], ['Н н', 'H', 'n', 'он'], ['Р р', 'P', 'r', 'рука'], ['С с', 'C', 's', 'слово'], ['У у', 'Y', 'u', 'ум'], ['Х х', 'X', 'kh', 'дух']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como soa a letra {Р}?'), options: [T('p'), T('r'), T('b')], answer: 1, explanation: T('{Р} é o r russo, como em {рука}. O som p se escreve {П}.') },
  exercises: [
    { kind: 'fill', prompt: T('Passe para letras latinas: {слава} «glória» → ___'), answer: 'slava', hint: T('{С} e {в} são letras que enganam.'), explanation: T('{С} é s, {л} é l, {в} é v.') },
    { kind: 'choose', prompt: T('Qual destas palavras começa com o som v?'), options: [T('рука'), T('вера'), T('ум')], answer: 1, explanation: T('A letra {в} soa v. {рука} começa com r, e {ум} com u.') },
    { kind: 'match', prompt: T('Ligue a letra ao som.'), pairs: [{ a: 'Н', b: 'n' }, { a: 'С', b: 's' }, { a: 'У', b: 'u' }, { a: 'Х', b: 'kh' }], answer: [0, 1, 2, 3], explanation: T('São as letras que enganam: o desenho é latino, o som é outro.') },
  ],
};
