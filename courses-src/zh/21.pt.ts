import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Dois, quantos, primeiro'),
  subtitle: T('二 · 两 · 几 · 第一'),
  section: T('Números e tempo'),
  bibleRef: ['MAT.15.34', 'MAT.18.20', 'JHN.2.1'],
  body: C(`O chinês tem duas palavras para «dois» e duas para «quanto». A escolha depende do lugar na frase.

## {二} (èr) e {两} (liǎng)

{二} (èr) serve para contar em voz alta, para números maiores e para a ordem: {十二} (shí'èr), {二十} (èrshí), {第二} (dì-èr). {两} (liǎng) vem antes de classificador: {两个人} (liǎng gè rén), {两条鱼} (liǎng tiáo yú). Com cem, os dois se ouvem: {二百} (èrbǎi) e {两百} (liǎngbǎi).

## {几} (jǐ) e {多少} (duōshǎo)

{几} (jǐ) pergunta por um número pequeno e pede classificador: {几个人} (jǐ gè rén) «quantas pessoas?». {多少} (duōshǎo) serve para qualquer quantidade, e o classificador pode faltar: {多少人} (duōshǎo rén), {多少钱} (duōshǎo qián) «quanto dinheiro?».

Fora de pergunta, {几} (jǐ) é «alguns»: {几个人} (jǐ gè rén) «algumas pessoas». O contexto e a pontuação mostram qual é.

## A ordem: {第} (dì)

{第} (dì) antes do número faz o ordinal: {第一} (dì-yī) «primeiro», {第三} (dì-sān) «terceiro». O classificador continua: {第一个人} (dì-yī gè rén) «a primeira pessoa». Na Bíblia, «primeiro» também é {头一} (tóu yī): {头一日} (tóu yī rì) «o primeiro dia».

## Mais ou menos

Dois números seguidos dão uma ideia aproximada: {两三个人} (liǎng sān gè rén) «duas ou três pessoas».`),
  vocab: [
    V('二', '二', 'dois (número, ordem) (èr)'),
    V('两', '两', 'dois (com classificador) (liǎng)'),
    V('几', '几', 'quantos; alguns (jǐ)'),
    V('多少', '多少', 'quanto, quantos (duōshǎo)'),
    V('第', '第', 'forma o ordinal (dì)'),
    V('第一', '第一', 'primeiro (dì-yī)'),
    V('头', '头', 'cabeça; primeiro (tóu)'),
    V('次', '次', 'vez (cì)'),
    V('钱', '钱', 'dinheiro (qián)'),
    V('日子', '日子', 'dia, dias (rìzi)'),
  ],
  rules: [
    { n: '1', text: T('{两} (liǎng) + classificador; {二} (èr) nos números compostos e na ordem.') },
    { n: '2', text: T('{几} (jǐ) pede classificador; {多少} (duōshǎo) pode dispensá-lo.') },
    { n: '3', text: T('{第} (dì) + número + classificador + nome.') },
  ],
  notes: [
    { label: T('O dia seguinte'), text: T('{第二天} (dì-èr tiān) é, ao pé da letra, «o segundo dia». Nas narrativas quer dizer muitas vezes «no dia seguinte».') },
  ],
  examples: [
    { text: '耶稣说：“你们有多少饼？”他们说：“有七个，还有几条小鱼。”', translit: 'Yēsū shuō: "Nǐmen yǒu duōshǎo bǐng?" Tāmen shuō: "Yǒu qī gè, hái yǒu jǐ tiáo xiǎo yú."', gloss: T('Jesus disse: «Quantos pães tendes?» Eles disseram: «Sete, e ainda alguns peixinhos.»') },
    { text: '有两三个人奉我的名聚会', translit: 'yǒu liǎng sān gè rén fèng wǒ de míng jùhuì', gloss: T('há duas ou três pessoas que se reúnem em meu nome') },
    { text: '第三日，在加利利的迦拿有娶亲的筵席', translit: 'Dì-sān rì, zài Jiālìlì de Jiāná yǒu qǔqīn de yánxí', gloss: T('No terceiro dia houve uma festa de casamento em Caná da Galileia.') },
  ],
  tables: [
    { caption: T('{二} (èr) ou {两} (liǎng)'), head: [T('Uso'), T('Forma'), T('Sentido')], rows: [[T('com classificador'), '两个人 (liǎng gè rén)', T('duas pessoas')], [T('número composto'), '十二 (shí\'èr)', T('doze')], [T('ordem'), '第二 (dì-èr)', T('segundo')], [T('dezena'), '二十 (èrshí)', T('vinte')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Dois peixes» é:'), options: [T('两条鱼 (liǎng tiáo yú)'), T('二条鱼 (èr tiáo yú)'), T('第二条鱼 (dì-èr tiáo yú)')], answer: 0, explanation: T('Antes do classificador {条} (tiáo), «dois» é {两} (liǎng). {第二条鱼} (dì-èr tiáo yú) seria «o segundo peixe».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete João 2.1: «___三日» («o terceiro dia»).'), answer: '第', hint: T('Vem antes do número e indica a ordem.'), explanation: T('Sem {第} (dì), {三日} (sān rì) seria uma data ou «três dias».') },
    { kind: 'choose', prompt: T('Qual pergunta está errada?'), options: [T('几人个？ (jǐ rén gè)'), T('几个人？ (jǐ gè rén)'), T('多少人？ (duōshǎo rén)')], answer: 0, explanation: T('O classificador fica entre {几} (jǐ) e o nome.') },
    { kind: 'match', prompt: T('Ligue a expressão ao sentido.'), pairs: [{ a: '第一 (dì-yī)', b: T('primeiro') }, { a: '多少钱 (duōshǎo qián)', b: T('quanto dinheiro') }, { a: '两三个人 (liǎng sān gè rén)', b: T('duas ou três pessoas') }, { a: '第二 (dì-èr)', b: T('segundo') }], answer: [0, 1, 2, 3], explanation: T('{第} (dì) marca a ordem; dois números juntos dão uma quantidade aproximada.') },
  ],
};
