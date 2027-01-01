import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('The particle {的} (de)'),
  subtitle: T('我的羊 · 世界的光 · 信他的人'),
  section: T('The sentence'),
  bibleRef: ['JHN.10.14', 'JHN.8.12', 'JHN.3.18', 'MAT.16.16', 'JHN.17.17'],
  body: C(`{的} (de) ties to the noun everything that describes it. There is one rule: the description comes first, {的} (de) in the middle, the noun last.

## Whose

{我的羊} (wǒ de yáng) "my sheep", {世界的光} (shìjiè de guāng) "the light of the world". It works like English 's: first the owner, then the thing.

## What it is like

With a two-syllable adjective or with {很} (hěn): {很高的山} (hěn gāo de shān) "a very high mountain". A short, common adjective does without {的} (de): {好牧人} (hǎo mùrén), {新书} (xīn shū) "new book".

## A whole clause

What English puts after the noun with "who" or "that" comes here before the noun: {信他的人} (xìn tā de rén) "the person who believes in him", {我给他的书} (wǒ gěi tā de shū) "the book that I gave him".

## Without the noun

If the noun is understood, it drops and {的} (de) stays: {信他的} (xìn tā de) "those who believe in him", {是我的} (shì wǒ de) "it is mine".

## When {的} (de) is missing

With relatives it is commonly left out: {我父} (wǒ fù) "my Father" (in the Bible; today, {我父亲} (wǒ fùqīn)), {他母亲} (tā mǔqīn) "his mother".`),
  vocab: [
    V('的', '的', 'links description to noun (de)'),
    V('儿子', '儿子', 'son (érzi)'),
    V('独生子', '独生子', 'only son (dúshēngzǐ)'),
    V('父亲', '父亲', 'father (fùqīn)'),
    V('母亲', '母亲', 'mother (mǔqīn)'),
    V('名字', '名字', 'name (míngzi)'),
    V('新', '新', 'new (xīn)'),
    V('真', '真', 'true (zhēn)'),
    V('葡萄树', '葡萄树', 'grapevine (pútaoshù)'),
    V('羊', '羊', 'sheep (yáng)'),
  ],
  rules: [
    { n: '1', text: T('Description + {的} (de) + noun.') },
    { n: '2', text: T('Owner first, thing after: {世界的光} (shìjiè de guāng).') },
    { n: '3', text: T('The describing clause stands before the noun: {信他的人} (xìn tā de rén).') },
  ],
  notes: [
    { label: T('Finding the centre'), text: T('In a long phrase, look for the last {的} (de) and see the word after it: usually it is the main noun, and what comes before describes it.') },
  ],
  examples: [
    { text: '信他的人，不被定罪', translit: 'Xìn tā de rén, bù bèi dìng zuì', gloss: T('The one who believes in him is not condemned.') },
    { text: '你是基督，是永生神的儿子。', translit: 'Nǐ shì Jīdū, shì yǒngshēng Shén de érzi.', gloss: T('You are the Christ, the Son of the living God.') },
    { text: '你的道就是真理。', translit: 'Nǐ de dào jiù shì zhēnlǐ.', gloss: T('Your word is truth.') },
    { text: '这是我给他的书。', translit: 'Zhè shì wǒ gěi tā de shū.', gloss: T('This is the book that I gave him.') },
  ],
  tables: [
    { caption: T('What comes before {的} (de)'), head: [T('Description'), T('Noun'), T('Meaning')], rows: [['我的 (wǒ de)', '羊 (yáng)', T('my sheep')], ['世界的 (shìjiè de)', '光 (guāng)', T('the light of the world')], ['很高的 (hěn gāo de)', '山 (shān)', T('a very high mountain')], ['信他的 (xìn tā de)', '人 (rén)', T('the person who believes in him')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"The light of the world" is:'), options: [T('光的世界 (guāng de shìjiè)'), T('的世界光 (de shìjiè guāng)'), T('世界的光 (shìjiè de guāng)')], answer: 2, explanation: T('What describes comes first: "world" + {的} (de) + "light". {光的世界} (guāng de shìjiè) would be "the world of light".') },
  exercises: [
    { kind: 'fill', prompt: T('Complete John 10:14: "我认识我___羊" ("I know my sheep").'), answer: '的', hint: T('It stands between the owner and the thing.'), explanation: T('{我} (wǒ) + {的} (de) is "my".') },
    { kind: 'choose', prompt: T('In {我给他的书} (wǒ gěi tā de shū), which is the main noun?'), options: [T('我 (wǒ)'), T('他 (tā)'), T('书 (shū)')], answer: 2, explanation: T('It is "the book that I gave him": {我给他} (wǒ gěi tā) describes the book.') },
    { kind: 'match', prompt: T('Match the phrase with its meaning.'), pairs: [{ a: '他的书 (tā de shū)', b: T('his book') }, { a: '他给我的书 (tā gěi wǒ de shū)', b: T('the book he gave me') }, { a: '信他的人 (xìn tā de rén)', b: T('the one who believes in him') }, { a: '他信的人 (tā xìn de rén)', b: T('the person he believes in') }], answer: [0, 1, 2, 3], explanation: T('In the last two, the order of {信} (xìn) and {他} (tā) changes who believes.') },
  ],
};
