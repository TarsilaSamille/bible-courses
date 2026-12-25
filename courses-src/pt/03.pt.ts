import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('O presente dos verbos'),
  subtitle: T('amo, recebo, parto; creio, ouço, sei'),
  section: T('O verbo: forma e tempo'),
  bibleRef: ['JHN.21.15', 'MAT.7.8', 'PSA.22.2'],
  body: C(`Os verbos do português se dividem em três famílias, conforme o final do infinitivo, a forma sem pessoa: {-ar}, {-er}, {-ir}.

## As três famílias

Tira-se o final e põe-se a terminação da pessoa. {amar}: {amo}, {amas}, {ama}. {receber}: {recebo}, {recebes}, {recebe}. {partir} «ir embora; quebrar em partes»: {parto}, {partes}, {parte}.

## vós

O {vós} da Almeida termina em {-ais}, {-eis}, {-is}: {amais}, {recebeis}, {partis}. Quem lê a Bíblia precisa reconhecer essas formas, mesmo sem usá-las na fala.

## Os que mudam em «eu»

{ouvir} faz {ouço}, {pedir} faz {peço}, {seguir} faz {sigo}, {conhecer} faz {conheço}, {saber} faz {sei}, {poder} faz {posso}. Nas outras pessoas, {ouves}, {pedes}, {segues} e {conheces} são regulares na escrita.

## crer e ver

{creio}, {crês}, {crê}, {cremos}, {credes}, {creem}. {vejo}, {vês}, {vê}, {vemos}, {vedes}, {veem}.

## Para que serve

O presente diz o que vale em geral: {aquele que pede recebe}. Para algo em andamento agora, o Brasil prefere {estar} + {-ndo}: {estou lendo} «leio neste momento».`),
  vocab: [
    V('amar', 'amar', 'querer bem'),
    V('receber', 'receber', 'aceitar o que é dado'),
    V('partir', 'partir', 'ir embora; quebrar em partes'),
    V('ouvir', 'ouvir', 'escutar'),
    V('pedir', 'pedir', 'solicitar'),
    V('seguir', 'seguir', 'ir atrás de'),
    V('conhecer', 'conhecer', 'ter contato com alguém ou algo'),
    V('saber', 'saber', 'ter certeza de um fato'),
    V('crer', 'crer', 'acreditar'),
    V('ver', 'ver', 'enxergar'),
    V('clamar', 'clamar', 'chamar em voz alta'),
  ],
  rules: [
    { n: '1', text: T('«Eu» em {-o} nas três famílias: {amo}, {recebo}, {parto}.') },
    { n: '2', text: T('«Vós»: {-ais}, {-eis}, {-is}.') },
    { n: '3', text: T('{creem} e {veem} têm dois «e» e nenhum acento.') },
  ],
  notes: [
    { label: T('A grafia antiga'), text: T('Edições impressas antes do Acordo Ortográfico trazem {crêem} e {vêem}, com acento. É a mesma palavra.') },
  ],
  examples: [
    { text: 'tu sabes que te amo', gloss: T('Tens certeza de que te quero bem.') },
    { text: 'aquele que pede recebe', gloss: T('Quem solicita alcança.') },
    { text: 'eu clamo de dia, e tu não me ouves', gloss: T('Chamo de dia, e não me escutas.') },
  ],
  tables: [
    { caption: T('O presente regular'), head: [T('Pessoa'), 'amar', 'receber', 'partir'], rows: [['eu', 'amo', 'recebo', 'parto'], ['tu', 'amas', 'recebes', 'partes'], ['ele, você', 'ama', 'recebe', 'parte'], ['nós', 'amamos', 'recebemos', 'partimos'], ['vós', 'amais', 'recebeis', 'partis'], ['eles, vocês', 'amam', 'recebem', 'partem']] },
  ],
  exercise: { kind: 'choose', prompt: T('Quem age em {credes}?'), options: [T('vós'), T('tu'), T('eles')], answer: 0, explanation: T('{-des} marca {vós} em alguns verbos curtos: {credes}, {vedes}, {tendes}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Eu ___ a tua voz» (ouvir, presente).'), answer: ['ouço', 'oiço'], hint: T('Leva cedilha.'), explanation: T('{ouvir} muda em «eu»: {ouço}. As outras pessoas têm v: {ouves}, {ouve}.') },
    { kind: 'choose', prompt: T('Qual é a forma de {crer} para «eles», no presente?'), options: [T('eles creem'), T('eles crêm'), T('eles crem')], answer: 0, explanation: T('A forma tem dois «e» e, na grafia atual, nenhum acento.') },
    { kind: 'match', prompt: T('Ligue cada forma ao seu infinitivo.'), pairs: [{ a: 'sigo', b: 'seguir' }, { a: 'peço', b: 'pedir' }, { a: 'sei', b: 'saber' }, { a: 'vejo', b: 'ver' }], answer: [0, 1, 2, 3], explanation: T('São verbos que mudam em «eu», e por isso convém decorar essa forma.') },
  ],
};
