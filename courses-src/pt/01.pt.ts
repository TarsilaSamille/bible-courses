import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('O artigo, o gênero e o número'),
  subtitle: T('o livro, a casa, os livros, as casas'),
  section: T('O artigo e o número'),
  bibleRef: ['JHN.1.1', 'JHN.1.5', 'PSA.23.1'],
  body: C(`Em português todo substantivo, a palavra que dá nome às coisas, é masculino ou feminino. O artigo mostra qual: {o livro} é masculino, {a casa} é feminino.

## O artigo definido

{o}, {a}, {os}, {as} apontam algo já conhecido: {o Verbo}, {a luz}, {os céus}, {as trevas}. O artigo combina com o nome em gênero e em número.

## O artigo indefinido

{um}, {uma}, {uns}, {umas} apresentam algo novo: {um homem} «certo homem», {uma mesa} «certa mesa».

## O gênero e o número

Em geral, nome em {-o} é masculino e nome em {-a} é feminino. Com outros finais, aprende-se o nome junto do artigo: {a luz}, {o pastor}, {a carne}. Depois de vogal, o plural ganha {-s}: {casa}, {casas}.

## O artigo que se junta

O artigo se une às preposições {de}, {em}, {a} e {por}: {de} + {o} dá {do}, {em} + {o} dá {no}, {a} + {o} dá {ao}, {por} + {o} dá {pelo}. A Bíblia começa assim: {No princípio}, isto é, {em} + {o} {princípio}. Não se escreve separado.`),
  vocab: [
    V('livro', 'livro', 'obra escrita'),
    V('casa', 'casa', 'moradia'),
    V('princípio', 'princípio', 'começo'),
    V('verbo', 'verbo', 'palavra'),
    V('luz', 'luz', 'claridade'),
    V('trevas', 'trevas', 'escuridão'),
    V('pastor', 'pastor', 'quem cuida das ovelhas'),
    V('mesa', 'mesa', 'móvel para comer'),
    V('céus', 'céu', 'o alto, onde Deus habita'),
    V('homem', 'homem', 'pessoa; varão'),
  ],
  rules: [
    { n: '1', text: T('O artigo combina com o nome: {o livro}, {os livros}, {a casa}, {as casas}.') },
    { n: '2', text: T('Depois de vogal, em geral, o plural ganha {-s}.') },
    { n: '3', text: T('{de}, {em}, {a} e {por} se juntam ao artigo: {do}, {no}, {ao}, {pelo}.') },
  ],
  notes: [
    { label: T('Nomes em -a masculinos'), text: T('O final ajuda, mas não decide: {o dia} é masculino e termina em {-a}. O artigo é o guia seguro.') },
  ],
  examples: [
    { text: 'No princípio, era o Verbo', gloss: T('No começo, a Palavra já existia.') },
    { text: 'a luz resplandece nas trevas', gloss: T('A claridade brilha na escuridão.') },
    { text: 'O SENHOR é o meu pastor', gloss: T('É o SENHOR quem cuida de mim.') },
  ],
  tables: [
    { caption: T('As uniões com o artigo'), head: [T('Preposição'), '+ o', '+ a', '+ os', '+ as'], rows: [['de', 'do', 'da', 'dos', 'das'], ['em', 'no', 'na', 'nos', 'nas'], ['a', 'ao', 'à', 'aos', 'às'], ['por', 'pelo', 'pela', 'pelos', 'pelas']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o plural de {o livro}?'), options: [T('o livros'), T('os livros'), T('as livros')], answer: 1, explanation: T('O artigo e o nome vão juntos para o plural, e {livro} é masculino.') },
  exercises: [
    { kind: 'fill', prompt: T('Junte {em} ao artigo: «a luz ___ trevas».'), answer: 'nas', hint: T('{trevas} é feminino plural.'), explanation: T('{em} + {as} dá {nas}.') },
    { kind: 'choose', prompt: T('Como se sabe que {luz} é feminino?'), options: [T('pela letra z'), T('pelo artigo: a luz'), T('pelo plural em -s')], answer: 1, explanation: T('O final em consoante não mostra o gênero, mas {a} mostra.') },
    { kind: 'match', prompt: T('Ligue a união às duas partes.'), pairs: [{ a: 'do', b: 'de + o' }, { a: 'na', b: 'em + a' }, { a: 'ao', b: 'a + o' }, { a: 'pela', b: 'por + a' }], answer: [0, 1, 2, 3], explanation: T('A preposição e o artigo viram uma palavra só.') },
  ],
};
