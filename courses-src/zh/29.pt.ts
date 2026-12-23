import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Números grandes: {百} (bǎi), {千} (qiān), {万} (wàn)'),
  subtitle: T('五千 · 十四万四千 · 十分之一'),
  section: T('Números e tempo'),
  bibleRef: ['GEN.5.5', 'MRK.6.44', 'REV.7.4', 'LUK.18.12'],
  body: C(`Até mil, o chinês conta como nós. A diferença começa em dez mil.

## As casas

{百} (bǎi) é cem, {千} (qiān) é mil, {万} (wàn) é dez mil. Põe-se o número antes de cada casa: {三百} (sānbǎi) «300», {五千} (wǔqiān) «5.000», {九百三十} (jiǔbǎi sānshí) «930».

## O grupo de dez mil

O português agrupa de mil em mil; o chinês, de dez mil em dez mil. {一万} (yīwàn) é 10.000, {十万} (shíwàn) é 100.000 («dez dezenas de milhar»), {一百万} (yībǎi wàn) é um milhão. Em Apocalipse 7.4, {十四万四千} (shísì wàn sìqiān) é 14 × 10.000 + 4.000, ou seja, 144.000.

Depois de {万} (wàn) vem {亿} (yì), cem milhões.

## O zero no meio

Quando falta uma casa no meio, diz-se {零} (líng) uma vez: {一百零五} (yībǎi líng wǔ) «105», {五千零一十} (wǔqiān líng yīshí) «5.010». Compare {一百一十} (yībǎi yīshí) «110», em que não falta nenhuma.

## Frações

Diz-se primeiro o todo e depois a parte: {十分之一} (shí fēn zhī yī) é, ao pé da letra, «de dez partes, uma»: um décimo.`),
  vocab: [
    V('百', '百', 'cem (bǎi)'),
    V('千', '千', 'mil (qiān)'),
    V('万', '万', 'dez mil (wàn)'),
    V('亿', '亿', 'cem milhões (yì)'),
    V('零', '零', 'zero (líng)'),
    V('分之', '分之', 'divide a fração (fēn zhī)'),
    V('约', '约', 'cerca de (yuē)'),
    V('共', '共', 'ao todo (gòng)'),
    V('男人', '男人', 'homem (nánrén)'),
    V('岁', '岁', 'anos de idade (suì)'),
  ],
  rules: [
    { n: '1', text: T('Número + casa: {五千} (wǔqiān) é 5 × 1.000.') },
    { n: '2', text: T('Casa vazia no meio: um {零} (líng).') },
    { n: '3', text: T('Fração: todo + {分之} (fēn zhī) + parte.') },
  ],
  notes: [
    { label: T('Muitos sem conta'), text: T('{万} (wàn) também quer dizer «todo tipo de»: em João 1.3, {万物} (wànwù) é «todas as coisas», e {万民} (wànmín) é «todos os povos».') },
  ],
  examples: [
    { text: '亚当共活了九百三十岁就死了。', translit: 'Yàdāng gòng huó le jiǔbǎi sānshí suì jiù sǐ le.', gloss: T('Adão viveu ao todo novecentos e trinta anos e morreu.') },
    { text: '吃饼的男人共有五千。', translit: 'Chī bǐng de nánrén gòng yǒu wǔqiān.', gloss: T('Os homens que comeram os pães eram cinco mil.') },
    { text: '受印的数目有十四万四千。', translit: 'Shòu yìn de shùmù yǒu shísì wàn sìqiān.', gloss: T('O número dos que receberam o selo era cento e quarenta e quatro mil.') },
    { text: '凡我所得的都捐上十分之一。', translit: 'Fán wǒ suǒ dé de dōu juān shàng shí fēn zhī yī.', gloss: T('De tudo o que ganho dou um décimo.') },
  ],
  tables: [
    { caption: T('As casas'), head: [T('Chinês'), 'Pinyin', T('Algarismos')], rows: [['一百', 'yībǎi', '100'], ['一千', 'yīqiān', '1000'], ['一万', 'yīwàn', '10 000'], ['十万', 'shíwàn', '100 000'], ['一百万', 'yībǎi wàn', '1 000 000'], ['一亿', 'yīyì', '100 000 000']] },
  ],
  exercise: { kind: 'choose', prompt: T('Que número é {三万} (sānwàn)?'), options: [T('3000'), T('300 000'), T('30 000')], answer: 2, explanation: T('{万} (wàn) vale dez mil, e três vezes dez mil são trinta mil.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete 105: «一百___五».'), answer: ['零', '〇'], hint: T('Falta a casa das dezenas.'), explanation: T('{零} (líng) avisa que a casa do meio está vazia. Sem ele, {一百五} (yībǎi wǔ) se entenderia como 150.') },
    { kind: 'choose', prompt: T('{三分之一} (sān fēn zhī yī) é:'), options: [T('três décimos'), T('três e um'), T('um terço')], answer: 2, explanation: T('Primeiro o todo, três partes; depois a parte, uma.') },
    { kind: 'match', prompt: T('Ligue o número chinês aos algarismos.'), pairs: [{ a: '九百三十 (jiǔbǎi sānshí)', b: '930' }, { a: '五千 (wǔqiān)', b: '5000' }, { a: '一万 (yīwàn)', b: '10 000' }, { a: '五千零一十 (wǔqiān líng yīshí)', b: '5010' }], answer: [0, 1, 2, 3], explanation: T('No último, {零} (líng) ocupa a casa vazia das centenas.') },
  ],
};
