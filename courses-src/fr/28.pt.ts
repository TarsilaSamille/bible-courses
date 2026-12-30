import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Os demonstrativos'),
  subtitle: T('ce, cet, cette, ces; celui qui; c’est'),
  section: T('Os pronomes'),
  bibleRef: ['JHN.11.25', 'MAT.5.6', 'JHN.4.15', 'JHN.9.9'],
  body: C(`Estas palavras apontam para algo: «este», «esse», «aquele».

## Antes do nome

{ce livre} «este livro», {cette maison} «esta casa», {ces livres}. Antes de vogal ou {h} mudo, o masculino é {cet}: {cet homme}, {cet arbre}.

A mesma palavra serve para «este» e «aquele». Para distinguir, põe-se {-ci} «aqui» ou {-là} «lá» depois do nome: {ce livre-ci}, {ce livre-là}.

## Sem o nome

{celui} «o, aquele», {celle}, {ceux}, {celles}. Não ficam sozinhos: vêm com {qui} ou outro relativo, com {de}, {-ci} ou {-là}. {celui qui croit} «aquele que crê», {celui de Pierre} «o de Pedro».

## Isto e aquilo

{ceci} «isto», {cela} «isso, aquilo», e {ça} na conversa.

## c’est ou il est

Com artigo e nome, usa-se {c’est}: {c’est un berger} «é um pastor». Com adjetivo que fala de uma pessoa ou coisa já conhecida, ou profissão sem artigo, usa-se {il est}: {il est bon}, {il est berger}. De um fato ou situação se diz {c’est}: {c’est vrai}. No plural, a forma cuidada é {ce sont}: {ce sont mes frères}.`),
  vocab: [
    V('ce', 'ce', 'este, esse, aquele'),
    V('cet', 'ce', 'este (antes de vogal)'),
    V('cette', 'ce', 'esta'),
    V('ces', 'ce', 'estes, estas'),
    V('celui', 'celui', 'o, aquele'),
    V('ceux', 'celui', 'os, aqueles'),
    V('cela', 'cela', 'isso, aquilo'),
    V('résurrection', 'résurrection', 'ressurreição'),
    V('soif', 'soif', 'sede'),
    V('ange', 'ange', 'anjo'),
  ],
  rules: [
    { n: '1', text: T('{ce} + consoante, {cet} + vogal, {cette} feminino, {ces} plural.') },
    { n: '2', text: T('{celui}, {celle}, {ceux}, {celles} + {qui}, {que}, {dont}, {de}, {-ci} ou {-là}.') },
    { n: '3', text: T('{c’est} + artigo + nome; {il est} + adjetivo, para pessoa ou coisa conhecida.') },
  ],
  notes: [
    { label: T('ces e ses'), text: T('{ces} «estes» e {ses} «seus» soam igual. A letra distingue: {c} aponta, {s} é de {son}.') },
  ],
  examples: [
    { text: 'Celui qui croit en moi vivra', gloss: T('Aquele que crê em mim viverá.') },
    { text: 'Heureux ceux qui ont faim et soif de la justice', gloss: T('Felizes os que têm fome e sede da justiça.') },
    { text: 'donne-moi cette eau', gloss: T('Dá-me esta água.') },
    { text: 'Les uns disaient: C’est lui.', gloss: T('Uns diziam: É ele.') },
  ],
  tables: [
    { caption: T('Demonstrativos'), head: [T('Gênero e número'), T('Antes do nome'), T('Sem o nome')], rows: [[T('masculino'), 'ce, cet', 'celui'], [T('feminino'), 'cette', 'celle'], [T('masculino plural'), 'ces', 'ceux'], [T('feminino plural'), 'ces', 'celles']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Este homem» é:'), options: [T('ce homme'), T('cet homme'), T('cette homme')], answer: 1, explanation: T('{homme} é masculino e começa com {h} mudo, por isso {cet}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Dieu aime ___ qui le cherchent» («Deus ama os que o buscam»).'), answer: 'ceux', hint: T('Masculino plural de {celui}.'), explanation: T('O verbo {cherchent} está no plural, e «os que» é {ceux qui}.') },
    { kind: 'choose', prompt: T('Complete: «___ un berger» («é um pastor»).'), options: [T('Cet'), T('C’est'), T('Celui')], answer: 1, explanation: T('Antes de artigo + nome se usa {c’est}. {cet} e {celui} não contêm verbo.') },
    { kind: 'match', prompt: T('Ligue o demonstrativo ao nome.'), pairs: [{ a: 'ce', b: 'berger' }, { a: 'cet', b: 'ange' }, { a: 'cette', b: 'eau' }, { a: 'ces', b: 'hommes' }], answer: [0, 1, 2, 3], explanation: T('{berger} é masculino com consoante, {ange} masculino com vogal, {eau} feminino e {hommes} plural.') },
  ],
};
