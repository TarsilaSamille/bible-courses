import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Contar com classificadores'),
  subtitle: T('一个人 · 一本书 · 五个饼'),
  section: T('Números e tempo'),
  bibleRef: ['MAT.14.17', 'PSA.1.3', 'LUK.15.11'],
  body: C(`Entre o número e o nome, o chinês põe uma palavra pequena, o classificador. Parece o nosso «folha» em «duas folhas de papel», mas em chinês quase todo nome contado pede um.

## Os números de 1 a 10

{一} (yī), {二} (èr), {三} (sān), {四} (sì), {五} (wǔ), {六} (liù), {七} (qī), {八} (bā), {九} (jiǔ), {十} (shí). Depois de dez, soma-se: {十二} (shí'èr) é doze. Antes de dez, multiplica-se: {二十} (èrshí) é vinte, {二十三} (èrshísān) é vinte e três.

## A ordem

Número + classificador + nome: {一个人} (yī gè rén) «uma pessoa», {五个饼} (wǔ gè bǐng) «cinco pães». O nome não muda no plural.

## Os mais úteis

{个} (gè) é o geral e serve para pessoas e muitas coisas. {位} (wèi) é para pessoas, com respeito: {一位先生} (yī wèi xiānsheng) «um senhor». {本} (běn) é para livros: {一本书} (yī běn shū). {条} (tiáo) é para coisas compridas: {一条鱼} (yī tiáo yú) «um peixe», {一条路} (yī tiáo lù) «um caminho». {只} (zhī) é para muitos animais: {一只羊} (yī zhī yáng) «uma ovelha». {棵} (kē) é para plantas: {一棵树} (yī kē shù) «uma árvore».

## Dois

Diante de classificador, «dois» é {两} (liǎng), não {二} (èr): {两个人} (liǎng gè rén) «duas pessoas».`),
  vocab: [
    V('个', '个', 'classificador geral (gè)'),
    V('位', '位', 'classificador de pessoas (respeito) (wèi)'),
    V('本', '本', 'classificador de livros (běn)'),
    V('条', '条', 'classificador de coisas compridas (tiáo)'),
    V('只', '只', 'classificador de animais (zhī)'),
    V('棵', '棵', 'classificador de plantas (kē)'),
    V('两', '两', 'dois (ao contar) (liǎng)'),
    V('书', '书', 'livro (shū)'),
    V('饼', '饼', 'pão achatado (bǐng)'),
    V('鱼', '鱼', 'peixe (yú)'),
    V('羊', '羊', 'ovelha (yáng)'),
    V('树', '树', 'árvore (shù)'),
  ],
  rules: [
    { n: '1', text: T('Número + classificador + nome.') },
    { n: '2', text: T('O nome fica igual no singular e no plural.') },
    { n: '3', text: T('«Dois» antes de classificador é {两} (liǎng).') },
  ],
  notes: [
    { label: T('Na dúvida, {个} (gè)'), text: T('Quando não souber o classificador de um nome, use {个} (gè). Pode não ser o melhor, mas costuma ser entendido. Atenção também a {只} (zhī): lido zhǐ, em outro tom, é «só, apenas».') },
  ],
  examples: [
    { text: '我们这里只有五个饼，两条鱼。', translit: 'Wǒmen zhèlǐ zhǐ yǒu wǔ gè bǐng, liǎng tiáo yú.', gloss: T('Aqui só temos cinco pães e dois peixes.') },
    { text: '他要像一棵树栽在溪水旁', translit: 'Tā yào xiàng yī kē shù zāi zài xīshuǐ páng', gloss: T('Ele será como uma árvore plantada junto ao ribeiro.') },
    { text: '一个人有两个儿子。', translit: 'Yī gè rén yǒu liǎng gè érzi.', gloss: T('Um homem tinha dois filhos.') },
  ],
  tables: [
    { caption: T('Classificadores'), head: [T('Classificador'), T('Para'), T('Exemplo'), T('Sentido')], rows: [['个 (gè)', T('geral'), '一个人 (yī gè rén)', T('uma pessoa')], ['本 (běn)', T('livros'), '一本书 (yī běn shū)', T('um livro')], ['条 (tiáo)', T('coisas compridas'), '一条鱼 (yī tiáo yú)', T('um peixe')], ['只 (zhī)', T('animais'), '一只羊 (yī zhī yáng)', T('uma ovelha')], ['棵 (kē)', T('plantas'), '一棵树 (yī kē shù)', T('uma árvore')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Duas pessoas» é:'), options: [T('二个人 (èr gè rén)'), T('两人个 (liǎng rén gè)'), T('两个人 (liǎng gè rén)')], answer: 2, explanation: T('Antes de classificador usa-se {两} (liǎng), e o classificador fica entre o número e o nome.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha o classificador próprio de livros: «一___书» («um livro»).'), answer: '本', hint: T('Parece «árvore» com um tracinho embaixo.'), explanation: T('Livros se contam com {本} (běn).') },
    { kind: 'choose', prompt: T('Que número é {二十三} (èrshísān)?'), options: [T('203'), T('32'), T('23')], answer: 2, explanation: T('Dois dezes e mais três: {二十} (èrshí) e {三} (sān).') },
    { kind: 'match', prompt: T('Ligue o classificador ao nome que combina.'), pairs: [{ a: '一位 (yī wèi)', b: '先生 (xiānsheng)' }, { a: '一条 (yī tiáo)', b: '鱼 (yú)' }, { a: '一只 (yī zhī)', b: '羊 (yáng)' }, { a: '一棵 (yī kē)', b: '树 (shù)' }], answer: [0, 1, 2, 3], explanation: T('{位} (wèi) mostra respeito por pessoas; {条} (tiáo), {只} (zhī) e {棵} (kē) vão com peixes, ovelhas e árvores.') },
  ],
};
