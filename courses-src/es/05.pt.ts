import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('O gênero dos nomes'),
  subtitle: T('la verdad, el problema, la mano'),
  section: T('O nome'),
  bibleRef: ['MAT.6.13', 'EPH.2.8'],
  body: C(`Todo nome espanhol é masculino ou feminino. Quase sempre o gênero coincide com o do português, e as exceções se aprendem com o artigo.

## O final ajuda

Em geral, {-o} é masculino e {-a} é feminino: {el libro}, {la casa}. São femininos os nomes em {-ción}, {-dad} e {-tud}: {la oración} «a oração», {la verdad}, {la multitud}. São masculinos os nomes em {-aje}: {el viaje} «a viagem».

## Fora da regra

{la mano} «a mão» é feminino. {el día} é masculino, e também vários nomes em {-ma} que vêm do grego: {el problema}, {el tema}, {el idioma} «o idioma».

## Pessoas

{-o} vira {-a}: {el hijo}, {la hija}. Outros têm palavra própria: {el hombre}, {la mujer}; {el rey}, {la reina}. Alguns só trocam o artigo: {el testigo} «a testemunha», homem, e {la testigo}, mulher.

## Mesmo nome, dois sentidos

{el orden} é a arrumação, {la orden} é o mandado. {el capital} é o dinheiro, {la capital} é a cidade.`),
  vocab: [
    V('mano', 'mano', 'mão'),
    V('oración', 'oración', 'oração'),
    V('viaje', 'viaje', 'viagem'),
    V('problema', 'problema', 'problema'),
    V('hija', 'hija', 'filha'),
    V('reina', 'reina', 'rainha'),
    V('testigo', 'testigo', 'testemunha'),
    V('poder', 'poder', 'poder'),
    V('gracia', 'gracia', 'graça'),
    V('multitud', 'multitud', 'multidão'),
  ],
  rules: [
    { n: '1', text: T('{-ción}, {-dad}, {-tud}: femininos. {-aje}: masculino.') },
    { n: '2', text: T('{la mano} é feminino; {el día} e {el problema} são masculinos.') },
    { n: '3', text: T('O artigo pode mudar o sentido: {el orden}, {la orden}.') },
  ],
  notes: [
    { label: T('Atenção a estes'), text: T('Trocam de gênero em relação ao português: {la leche} «o leite», {la sangre} «o sangue», {la sal} «o sal», {la nariz} «o nariz», {el árbol} «a árvore», {el dolor} «a dor», {el color} «a cor», {el puente} «a ponte».') },
  ],
  examples: [
    { text: 'porque tuyo es el reino, y el poder, y la gloria', gloss: T('Porque teu é o reino, e o poder, e a glória.') },
    { text: 'Porque por gracia sois salvos por medio de la fe', gloss: T('Porque pela graça sois salvos, por meio da fé.') },
    { text: 'La mano del rey es fuerte.', gloss: T('A mão do rei é forte.') },
  ],
  tables: [
    { caption: T('O final e o gênero'), head: [T('Final'), T('Gênero'), T('Exemplo')], rows: [['-ción', T('feminino'), 'la oración'], ['-dad', T('feminino'), 'la verdad'], ['-tud', T('feminino'), 'la multitud'], ['-aje', T('masculino'), 'el viaje'], [T('-ma (do grego)'), T('masculino'), 'el problema']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual destes nomes é masculino?'), options: [T('oración'), T('mano'), T('idioma')], answer: 2, explanation: T('{idioma} vem do grego e é masculino, apesar do {-a}. {mano} é feminino, apesar do {-o}.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha o artigo definido: «___ verdad».'), answer: 'la', hint: T('Olhe o final em -dad.'), explanation: T('Os nomes em {-dad} são femininos: {la verdad}.') },
    { kind: 'choose', prompt: T('{la orden del rey} é:'), options: [T('a arrumação do palácio'), T('o dinheiro do rei'), T('o que o rei manda')], answer: 2, explanation: T('Com {la}, {orden} é um mandado. Com {el}, é a boa disposição das coisas.') },
    { kind: 'match', prompt: T('Ligue o masculino ao feminino.'), pairs: [{ a: 'el hijo', b: 'la hija' }, { a: 'el hombre', b: 'la mujer' }, { a: 'el rey', b: 'la reina' }, { a: 'el testigo', b: 'la testigo' }], answer: [0, 1, 2, 3], explanation: T('Uns trocam o final, outros têm palavra própria, e {testigo} só troca o artigo.') },
  ],
};
