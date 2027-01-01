import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('A partícula {的} (de)'),
  subtitle: T('我的羊 · 世界的光 · 信他的人'),
  section: T('A frase'),
  bibleRef: ['JHN.10.14', 'JHN.8.12', 'JHN.3.18', 'MAT.16.16', 'JHN.17.17'],
  body: C(`{的} (de) liga ao nome tudo o que o descreve. A regra é uma só: a descrição vem antes, {的} (de) no meio, o nome no fim.

## De quem

{我的羊} (wǒ de yáng) «minhas ovelhas», {世界的光} (shìjiè de guāng) «a luz do mundo». A ordem é contrária à do português: primeiro o dono, depois a coisa.

## Como é

Com adjetivo de duas sílabas ou com {很} (hěn): {很高的山} (hěn gāo de shān) «um monte muito alto». Adjetivo curto e comum dispensa {的} (de): {好牧人} (hǎo mùrén), {新书} (xīn shū) «livro novo».

## Uma frase inteira

O que em português vem depois com «que» vem aqui antes do nome: {信他的人} (xìn tā de rén) «a pessoa que crê nele», {我给他的书} (wǒ gěi tā de shū) «o livro que eu lhe dei».

## Sem o nome

Se o nome se entende, ele some e {的} (de) fica: {信他的} (xìn tā de) «os que creem nele», {是我的} (shì wǒ de) «é meu».

## Quando falta {的} (de)

Com parentes, é comum omitir: {我父} (wǒ fù) «meu Pai» (na Bíblia; hoje, {我父亲} (wǒ fùqīn)), {他母亲} (tā mǔqīn) «a mãe dele».`),
  vocab: [
    V('的', '的', 'liga a descrição ao nome (de)'),
    V('儿子', '儿子', 'filho (érzi)'),
    V('独生子', '独生子', 'filho único (dúshēngzǐ)'),
    V('父亲', '父亲', 'pai (fùqīn)'),
    V('母亲', '母亲', 'mãe (mǔqīn)'),
    V('名字', '名字', 'nome (míngzi)'),
    V('新', '新', 'novo (xīn)'),
    V('真', '真', 'verdadeiro (zhēn)'),
    V('葡萄树', '葡萄树', 'videira (pútaoshù)'),
    V('羊', '羊', 'ovelha (yáng)'),
  ],
  rules: [
    { n: '1', text: T('Descrição + {的} (de) + nome.') },
    { n: '2', text: T('Dono primeiro, coisa depois: {世界的光} (shìjiè de guāng).') },
    { n: '3', text: T('A frase que descreve fica antes do nome: {信他的人} (xìn tā de rén).') },
  ],
  notes: [
    { label: T('Achar o centro'), text: T('Diante de uma frase longa, procure o último {的} (de) e olhe a palavra seguinte: em geral ela é o nome principal, e o que vem antes o descreve.') },
  ],
  examples: [
    { text: '信他的人，不被定罪', translit: 'Xìn tā de rén, bù bèi dìng zuì', gloss: T('Quem crê nele não é condenado.') },
    { text: '你是基督，是永生神的儿子。', translit: 'Nǐ shì Jīdū, shì yǒngshēng Shén de érzi.', gloss: T('Tu és o Cristo, o Filho do Deus vivo.') },
    { text: '你的道就是真理。', translit: 'Nǐ de dào jiù shì zhēnlǐ.', gloss: T('A tua palavra é a verdade.') },
    { text: '这是我给他的书。', translit: 'Zhè shì wǒ gěi tā de shū.', gloss: T('Este é o livro que eu lhe dei.') },
  ],
  tables: [
    { caption: T('O que vem antes de {的} (de)'), head: [T('Descrição'), T('Nome'), T('Sentido')], rows: [['我的 (wǒ de)', '羊 (yáng)', T('minhas ovelhas')], ['世界的 (shìjiè de)', '光 (guāng)', T('a luz do mundo')], ['很高的 (hěn gāo de)', '山 (shān)', T('um monte muito alto')], ['信他的 (xìn tā de)', '人 (rén)', T('a pessoa que crê nele')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«A luz do mundo» é:'), options: [T('光的世界 (guāng de shìjiè)'), T('的世界光 (de shìjiè guāng)'), T('世界的光 (shìjiè de guāng)')], answer: 2, explanation: T('O que descreve vem antes: «mundo» + {的} (de) + «luz». {光的世界} (guāng de shìjiè) seria «o mundo da luz».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete João 10:14: «我认识我___羊» («conheço as minhas ovelhas»).'), answer: '的', hint: T('Fica entre o dono e a coisa.'), explanation: T('{我} (wǒ) + {的} (de) é «meu, minha».') },
    { kind: 'choose', prompt: T('Em {我给他的书} (wǒ gěi tā de shū), qual é o nome principal?'), options: [T('我 (wǒ)'), T('他 (tā)'), T('书 (shū)')], answer: 2, explanation: T('É «o livro que eu lhe dei»: {我给他} (wǒ gěi tā) descreve o livro.') },
    { kind: 'match', prompt: T('Ligue a expressão ao sentido.'), pairs: [{ a: '他的书 (tā de shū)', b: T('o livro dele') }, { a: '他给我的书 (tā gěi wǒ de shū)', b: T('o livro que ele me deu') }, { a: '信他的人 (xìn tā de rén)', b: T('quem crê nele') }, { a: '他信的人 (tā xìn de rén)', b: T('a pessoa em quem ele crê') }], answer: [0, 1, 2, 3], explanation: T('Nas duas últimas a ordem de {信} (xìn) e {他} (tā) muda quem crê.') },
  ],
};
