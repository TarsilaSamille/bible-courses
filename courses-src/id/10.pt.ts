import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('Números e classificadores'),
  subtitle: T('satu, dua, tiga; seorang, seekor, sebuah'),
  section: T('O nome'),
  bibleRef: ['LUK.15.11', 'JHN.3.16'],
  body: C(`De um a dez: {satu}, {dua}, {tiga}, {empat}, {lima}, {enam}, {tujuh}, {delapan}, {sembilan}, {sepuluh}.

## O prefixo se-

{se-} quer dizer «um»: {sepuluh} «dez», {sebelas} «onze», {seratus} «cem», {seribu} «mil». Os outros se montam: {dua belas} «doze», {dua puluh} «vinte», {dua puluh tiga} «vinte e três», {tiga ratus} «trezentos».

## Contar coisas

Entre o número e o nome costuma entrar uma palavra que diz o tipo de coisa. {orang} é para pessoas, {ekor} «cauda» para animais, {buah} «fruta» para objetos em geral: {tiga orang murid} «três discípulos», {dua ekor domba} «duas ovelhas», {lima buah buku} «cinco livros».

Com «um», {se-} se cola: {seorang}, {seekor}, {sebuah}. Muitas vezes isso equivale ao artigo «um, uma»: {seorang nabi} «um profeta».

## Ordinais

{ke-} faz o ordinal: {kedua} «segundo», {ketiga} «terceiro». «Primeiro» é {pertama}.`),
  vocab: [
    V('satu', 'satu', 'um'),
    V('dua', 'dua', 'dois'),
    V('sepuluh', 'puluh', 'dez'),
    V('seratus', 'ratus', 'cem'),
    V('seribu', 'ribu', 'mil'),
    V('seorang', 'orang', 'um, uma (pessoa)'),
    V('seekor', 'ekor', 'um, uma (animal)'),
    V('sebuah', 'buah', 'um, uma (objeto)'),
    V('domba', 'domba', 'ovelha'),
    V('kedua', 'dua', 'segundo'),
    V('pertama', 'pertama', 'primeiro'),
  ],
  rules: [
    { n: '1', text: T('Ordem: número + classificador + nome.') },
    { n: '2', text: T('Pessoas: {orang}. Animais: {ekor}. Objetos: {buah}.') },
    { n: '3', text: T('Ordinal: {ke-} + número, menos {pertama} «primeiro».') },
  ],
  notes: [
    { label: T('Um classificador de lâminas'), text: T('Há classificadores mais específicos. {bilah} é para lâminas: {sebilah pedang} «uma espada».') },
  ],
  examples: [
    { text: 'Ada seorang mempunyai dua anak laki-laki.', gloss: T('Um homem tinha dois filhos.') },
    { text: 'Ia telah mengaruniakan Anak-Nya yang tunggal', gloss: T('Ele deu o seu Filho único.') },
    { text: 'Dia punya dua ekor domba.', gloss: T('Ele tem duas ovelhas.') },
  ],
  tables: [
    { caption: T('Classificadores'), head: [T('Forma'), T('Para'), T('Exemplo')], rows: [['orang', T('pessoas'), 'tiga orang nabi'], ['ekor', T('animais'), 'seekor domba'], ['buah', T('objetos'), 'dua buah rumah']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «uma ovelha»?'), options: [T('seorang domba'), T('seekor domba'), T('sebuah domba')], answer: 1, explanation: T('Ovelha é animal, e animais se contam com {ekor}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva «cem» em uma palavra: ___'), answer: 'seratus', hint: T('«Um» + «centena».'), explanation: T('{se-} vale «um», e {ratus} é «centena».') },
    { kind: 'choose', prompt: T('«Segundo» se diz:'), options: [T('dua'), T('kedua'), T('sedua')], answer: 1, explanation: T('O ordinal se forma com {ke-}: {kedua}, {ketiga}, {keempat}.') },
    { kind: 'match', prompt: T('Ligue o número ao valor.'), pairs: [{ a: 'sebelas', b: '11' }, { a: 'dua puluh', b: '20' }, { a: 'tiga ratus', b: '300' }, { a: 'seribu', b: '1000' }], answer: [0, 1, 2, 3], explanation: T('{belas} faz de 11 a 19, {puluh} as dezenas, {ratus} as centenas.') },
  ],
};
