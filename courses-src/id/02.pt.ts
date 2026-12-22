import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('A frase simples e a ordem'),
  subtitle: T('sujeito, verbo, objeto; adalah'),
  section: T('A frase'),
  bibleRef: ['GEN.1.1', 'GEN.1.4', 'MAT.5.14'],
  body: C(`A ordem normal é a do português: sujeito, verbo, objeto. {Allah menciptakan langit} é «Deus criou o céu».

## O que não existe

Não há artigo, gênero nem conjugação. {buku} pode ser «livro», «um livro» ou «o livro»; o contexto decide. O verbo fica igual para todas as pessoas e todos os tempos.

## Frases sem verbo «ser»

Com adjetivo, nada entra no meio: {terang itu baik} é, palavra por palavra, «luz essa boa», ou seja, «a luz é boa». Entre dois nomes se pode pôr {adalah} «é»: {Yesus adalah Tuhan} «Jesus é o Senhor». Na conversa, {adalah} some com facilidade.

## Primeiro o nome, depois o que o descreve

Adjetivo, dono e demonstrativo vêm depois do nome: {rumah besar} «casa grande», {rumah saya} «minha casa», {rumah ini} «esta casa», {rumah itu} «aquela casa». {itu} também faz o papel do nosso artigo «o», quando a coisa já é conhecida.`),
  vocab: [
    V('Allah', 'allah', 'Deus'),
    V('menciptakan', 'cipta', 'criar'),
    V('langit', 'langit', 'céu'),
    V('bumi', 'bumi', 'terra'),
    V('terang', 'terang', 'luz'),
    V('baik', 'baik', 'bom'),
    V('adalah', 'adalah', 'é (entre nomes)'),
    V('rumah', 'rumah', 'casa'),
    V('besar', 'besar', 'grande'),
    V('ini', 'ini', 'este, isto'),
    V('itu', 'itu', 'esse, aquele; o'),
    V('buku', 'buku', 'livro'),
  ],
  rules: [
    { n: '1', text: T('Ordem: sujeito, verbo, objeto.') },
    { n: '2', text: T('O que descreve vem depois: nome + adjetivo + {ini} ou {itu}.') },
    { n: '3', text: T('{adalah} liga dois nomes; diante de adjetivo não se usa.') },
  ],
  notes: [
    { label: T('Allah e Tuhan'), text: T('As Bíblias indonésias usam {Allah} para «Deus» e {Tuhan} para «Senhor». As duas são palavras comuns entre os cristãos do país.') },
  ],
  examples: [
    { text: 'Pada mulanya Allah menciptakan langit dan bumi.', gloss: T('No princípio Deus criou os céus e a terra.') },
    { text: 'Allah melihat bahwa terang itu baik', gloss: T('Deus viu que a luz era boa.') },
    { text: 'Rumah saya besar.', gloss: T('Minha casa é grande.') },
  ],
  tables: [
    { caption: T('Depois do nome'), head: [T('Indonésio'), T('Sentido')], rows: [['rumah besar', T('casa grande')], ['rumah saya', T('minha casa')], ['rumah ini', T('esta casa')], ['rumah besar itu', T('aquela casa grande')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «este livro»?'), options: [T('ini buku'), T('buku adalah ini'), T('buku ini')], answer: 2, explanation: T('O demonstrativo vem depois do nome. {ini buku} é uma frase: «isto é um livro».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Allah ___ langit dan bumi» («Deus criou os céus e a terra»).'), answer: 'menciptakan', hint: T('É o verbo de Gênesis 1:1.'), explanation: T('O verbo fica entre o sujeito e o objeto, e não tem marca de passado.') },
    { kind: 'choose', prompt: T('Qual frase dispensa {adalah}?'), options: [T('«Jesus é o Senhor»'), T('«Davi é rei»'), T('«A casa é grande»')], answer: 2, explanation: T('«Grande» é adjetivo: {rumah itu besar}. {adalah} só liga nome com nome.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'langit', b: T('céu') }, { a: 'bumi', b: T('terra') }, { a: 'terang', b: T('luz') }, { a: 'rumah', b: T('casa') }], answer: [0, 1, 2, 3], explanation: T('As três primeiras aparecem em Gênesis 1.') },
  ],
};
