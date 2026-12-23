import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Advérbio, preposição, conjunção e interjeição'),
  subtitle: T('mansamente, com, porque, ah!'),
  section: T('As palavras e suas classes'),
  bibleRef: ['PSA.23.2', 'JHN.1.1', 'MAT.26.41'],
  body: C(`Estas quatro classes são invariáveis: não têm masculino, feminino nem plural.

## O advérbio

Modifica um verbo, um adjetivo ou outro advérbio. Indica tempo, {hoje}; lugar, {ali}; modo, {mansamente}; negação, {não}; intensidade, {muito}. Por ser invariável, diz-se {elas estão muito cansadas}.

## A preposição

Liga duas palavras e faz a segunda depender da primeira: {luz do mundo}, {creio em Deus}. As mais usadas são {a}, {com}, {de}, {em}, {para}, {por}, {sem} e {sobre}. Várias se juntam ao artigo: {de} + {o} dá {do}, {em} + {a} dá {na}, {por} + {o} dá {pelo}.

## A conjunção

Liga orações ou palavras de mesma função: {vigiai e orai}. Pode somar, {e}; opor, {mas}; explicar, {porque}; pôr condição, {se}.

## A interjeição

Expressa emoção numa só palavra: {ah!}, {ai!}, {oh!}.

## As locuções

Duas ou mais palavras podem valer por uma: {de manhã} vale por advérbio, {diante de} por preposição, {para que} por conjunção.`),
  vocab: [
    V('advérbio', 'advérbio', 'palavra que modifica verbo, adjetivo ou advérbio'),
    V('preposição', 'preposição', 'palavra que liga e subordina'),
    V('conjunção', 'conjunção', 'palavra que liga orações'),
    V('interjeição', 'interjeição', 'palavra que expressa emoção'),
    V('mansamente', 'mansamente', 'com brandura, devagar'),
    V('vigiai', 'vigiar', 'ficai atentos'),
    V('tentação', 'tentação', 'impulso para o mal'),
    V('princípio', 'princípio', 'começo'),
    V('hoje', 'hoje', 'neste dia'),
  ],
  rules: [
    { n: '1', text: T('O advérbio não concorda: {muito cansadas}, {muito cansado}.') },
    { n: '2', text: T('A preposição faz uma palavra depender de outra.') },
    { n: '3', text: T('A conjunção liga orações ou termos de mesma função.') },
  ],
  notes: [
    { label: T('Quando {muito} varia'), text: T('Antes de substantivo, {muito} não é advérbio, e sim pronome indefinido, e concorda: {muita paz}, {muitas moradas}. Junto de adjetivo ou verbo fica {muito}.') },
  ],
  examples: [
    { text: 'guia-me mansamente a águas tranquilas', gloss: T('O advérbio «mansamente» diz de que modo ele guia; «a» é preposição.') },
    { text: 'No princípio, era o Verbo', gloss: T('«No» é a preposição «em» unida ao artigo «o».') },
    { text: 'Vigiai e orai, para que não entreis em tentação', gloss: T('«E» soma duas ordens; «para que» indica a finalidade.') },
  ],
  tables: [
    { caption: T('Preposição com artigo'), head: [T('Preposição'), '+ o', '+ a', '+ os', '+ as'], rows: [['de', 'do', 'da', 'dos', 'das'], ['em', 'no', 'na', 'nos', 'nas'], ['por', 'pelo', 'pela', 'pelos', 'pelas'], ['a', 'ao', 'à', 'aos', 'às']] },
  ],
  exercise: { kind: 'choose', prompt: T('Complete: «Elas estão ___ cansadas.»'), options: [T('muitas'), T('muita'), T('muito')], answer: 2, explanation: T('Junto do adjetivo {cansadas}, a palavra é advérbio e não varia.') },
  exercises: [
    { kind: 'fill', prompt: T('Junte {por} + {o}: «andou ___ vale».'), answer: 'pelo', hint: T('Começa como {pela}.'), explanation: T('{por} se une ao artigo definido: {pelo}, {pela}, {pelos}, {pelas}.') },
    { kind: 'choose', prompt: T('Em {vigiai e orai}, {e} é:'), options: [T('preposição'), T('advérbio'), T('conjunção')], answer: 2, explanation: T('Liga duas orações sem que uma dependa da outra.') },
    { kind: 'match', prompt: T('Ligue a palavra à sua classe.'), pairs: [{ a: 'ali', b: T('advérbio') }, { a: 'sem', b: T('preposição') }, { a: 'mas', b: T('conjunção') }, { a: 'ah!', b: T('interjeição') }], answer: [0, 1, 2, 3], explanation: T('{ali} indica lugar, {sem} liga dois nomes, {mas} opõe e {ah!} expressa emoção.') },
  ],
};
