import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Contar e medir'),
  subtitle: T('muito pão, muitos pães, um copo de água'),
  section: T('O artigo e o número'),
  bibleRef: ['LUK.15.17', 'MRK.6.43', 'JHN.14.2', 'JHN.1.14'],
  body: C(`Há coisas que se contam, como {peixe}, e coisas que se medem, como {água} e {graça}.

## Uma palavra, dois usos

{pão} pode ser a substância ou a peça. Em {abundância de pão}, é o alimento em geral. Em {cinco pães}, são unidades. O português não põe artigo no primeiro caso: {comer pão}, {beber água}.

## Medida + de

Para medir usa-se um nome de quantidade com {de}: {um copo de água}, {um pedaço de pão}, {doze cestos cheios de pedaços}. O mesmo {de} vem depois de {cheio}: {cheio de graça}.

## muito, pouco, quanto

Antes de nome, eles combinam: {muita água}, {muitos peixes}, {pouca fé}, {Quantos pães tendes?}. {um pouco de} não muda: {um pouco de água}.

## todo

No Brasil, {todo homem} é «cada homem, qualquer homem», e {toda a terra}, com artigo, é «a terra inteira». {todos os dias} é «cada dia».

## há

Para dizer que algo existe, usa-se {haver} no singular, mesmo com plural: {há muitas moradas}, {havia dois barcos}. Na fala do Brasil, {ter} faz esse papel: {tem muita gente aqui}.`),
  vocab: [
    V('muito', 'muito', 'em grande quantidade'),
    V('pouco', 'pouco', 'em pequena quantidade'),
    V('quanto', 'quanto', 'que quantidade'),
    V('cheio', 'cheio', 'sem espaço vazio'),
    V('copo', 'copo', 'vaso para beber'),
    V('pedaço', 'pedaço', 'parte de um todo'),
    V('cesto', 'cesto', 'recipiente trançado'),
    V('abundância', 'abundância', 'grande quantidade'),
    V('morada', 'morada', 'lugar onde se mora'),
    V('haver', 'haver', 'existir'),
    V('graça', 'graça', 'favor dado sem merecimento'),
  ],
  rules: [
    { n: '1', text: T('{muito}, {pouco} e {quanto} combinam com o nome que vem depois.') },
    { n: '2', text: T('Quantidade + {de} + nome sem artigo: {um copo de água}.') },
    { n: '3', text: T('{haver} «existir» fica no singular: {há}, {havia}, {houve}.') },
  ],
  notes: [
    { label: T('Todo homem na Almeida'), text: T('João 1.9 diz que a luz {alumia a todo homem}: cada pessoa, sem exceção, e não «o homem inteiro». Mas a Almeida também usa o artigo com o sentido de «cada», como se faz em Portugal: {toda a palavra}, em Mateus 4.4, é «cada palavra».') },
  ],
  examples: [
    { text: 'Quantos trabalhadores de meu pai têm abundância de pão', gloss: T('Muitos empregados de meu pai têm comida de sobra.') },
    { text: 'doze cestos cheios de pedaços de pão', gloss: T('Doze cestos com sobras de pão até a borda.') },
    { text: 'Na casa de meu Pai há muitas moradas', gloss: T('Existem muitos lugares na casa de meu Pai.') },
    { text: 'cheio de graça e de verdade', gloss: T('Repleto de favor e de verdade.') },
  ],
  tables: [
    { caption: T('Contar ou medir'), head: [T('Medir'), T('Contar')], rows: [['muito pão', 'muitos pães'], ['pouca água', 'poucas ovelhas'], ['quanta graça!', 'quantos cestos?'], ['um pouco de sal', 'um grão de sal'], ['um copo de água', 'dois copos']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('Havia muitas ovelhas no campo.'), T('Haviam muitas ovelhas no campo.'), T('Havia muito ovelhas no campo.')], answer: 0, explanation: T('{haver} «existir» fica no singular, e {muitas} combina com {ovelhas}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Ele tinha ___ fé» (pouco).'), answer: 'pouca', hint: T('{fé} é feminino.'), explanation: T('Antes de nome, {pouco} combina: {pouca fé}.') },
    { kind: 'choose', prompt: T('No Brasil, {toda a cidade} quer dizer:'), options: [T('a cidade inteira'), T('cada cidade'), T('muitas cidades')], answer: 0, explanation: T('Com artigo, {todo} no singular é «inteiro». Sem artigo, {toda cidade} é «cada cidade».') },
    { kind: 'match', prompt: T('Ligue a medida ao que se mede.'), pairs: [{ a: 'um copo', b: T('de água') }, { a: 'um pedaço', b: T('de pão') }, { a: 'um rebanho', b: T('de ovelhas') }, { a: 'uma hora', b: T('de espera') }], answer: [0, 1, 2, 3], explanation: T('Depois da medida vem {de} e o nome sem artigo.') },
  ],
};
