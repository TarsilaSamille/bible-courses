import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Counting with classifiers'),
  subtitle: T('一个人 · 一本书 · 五个饼'),
  section: T('Numbers and time'),
  bibleRef: ['MAT.14.17', 'PSA.1.3', 'LUK.15.11'],
  body: C(`Between the number and the noun Chinese puts a small word, the classifier. It is like "sheets" in "two sheets of paper", but in Chinese almost every counted noun needs one.

## Numbers 1 to 10

{一} (yī), {二} (èr), {三} (sān), {四} (sì), {五} (wǔ), {六} (liù), {七} (qī), {八} (bā), {九} (jiǔ), {十} (shí). After ten you add: {十二} (shí'èr) is twelve. Before ten you multiply: {二十} (èrshí) is twenty, {二十三} (èrshísān) is twenty-three.

## The order

Number + classifier + noun: {一个人} (yī gè rén) "one person", {五个饼} (wǔ gè bǐng) "five loaves". The noun does not change in the plural.

## The most useful ones

{个} (gè) is the general one and serves for people and many things. {位} (wèi) is for people, with respect: {一位先生} (yī wèi xiānsheng) "a gentleman". {本} (běn) is for books: {一本书} (yī běn shū). {条} (tiáo) is for long things: {一条鱼} (yī tiáo yú) "a fish", {一条路} (yī tiáo lù) "a road". {只} (zhī) is for many animals: {一只羊} (yī zhī yáng) "a sheep". {棵} (kē) is for plants: {一棵树} (yī kē shù) "a tree".

## Two

Before a classifier "two" is {两} (liǎng), not {二} (èr): {两个人} (liǎng gè rén) "two people".`),
  vocab: [
    V('个', '个', 'general classifier (gè)'),
    V('位', '位', 'classifier for people (respect) (wèi)'),
    V('本', '本', 'classifier for books (běn)'),
    V('条', '条', 'classifier for long things (tiáo)'),
    V('只', '只', 'classifier for animals (zhī)'),
    V('棵', '棵', 'classifier for plants (kē)'),
    V('两', '两', 'two (when counting) (liǎng)'),
    V('书', '书', 'book (shū)'),
    V('饼', '饼', 'flat loaf (bǐng)'),
    V('鱼', '鱼', 'fish (yú)'),
    V('羊', '羊', 'sheep (yáng)'),
    V('树', '树', 'tree (shù)'),
  ],
  rules: [
    { n: '1', text: T('Number + classifier + noun.') },
    { n: '2', text: T('The noun is the same in singular and plural.') },
    { n: '3', text: T('"Two" before a classifier is {两} (liǎng).') },
  ],
  notes: [
    { label: T('When in doubt, {个} (gè)'), text: T('When you do not know the classifier of a noun, use {个} (gè). It may not be the best, but it is usually understood. Watch {只} (zhī) too: read zhǐ, in another tone, it is "only".') },
  ],
  examples: [
    { text: '我们这里只有五个饼，两条鱼。', translit: 'Wǒmen zhèlǐ zhǐ yǒu wǔ gè bǐng, liǎng tiáo yú.', gloss: T('We have only five loaves and two fish here.') },
    { text: '他要像一棵树栽在溪水旁', translit: 'Tā yào xiàng yī kē shù zāi zài xīshuǐ páng', gloss: T('He will be like a tree planted beside a stream.') },
    { text: '一个人有两个儿子。', translit: 'Yī gè rén yǒu liǎng gè érzi.', gloss: T('A man had two sons.') },
  ],
  tables: [
    { caption: T('Classifiers'), head: [T('Classifier'), T('For'), T('Example'), T('Meaning')], rows: [['个 (gè)', T('general'), '一个人 (yī gè rén)', T('one person')], ['本 (běn)', T('books'), '一本书 (yī běn shū)', T('one book')], ['条 (tiáo)', T('long things'), '一条鱼 (yī tiáo yú)', T('one fish')], ['只 (zhī)', T('animals'), '一只羊 (yī zhī yáng)', T('one sheep')], ['棵 (kē)', T('plants'), '一棵树 (yī kē shù)', T('one tree')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"Two people" is:'), options: [T('二个人 (èr gè rén)'), T('两人个 (liǎng rén gè)'), T('两个人 (liǎng gè rén)')], answer: 2, explanation: T('Before a classifier use {两} (liǎng), and the classifier stands between number and noun.') },
  exercises: [
    { kind: 'fill', prompt: T('Add the classifier used for books: "一___书" ("one book").'), answer: '本', hint: T('It looks like "tree" with a short line at the bottom.'), explanation: T('Books are counted with {本} (běn).') },
    { kind: 'choose', prompt: T('What number is {二十三} (èrshísān)?'), options: [T('203'), T('32'), T('23')], answer: 2, explanation: T('Two tens plus three: {二十} (èrshí) and {三} (sān).') },
    { kind: 'match', prompt: T('Match the classifier with the noun that fits.'), pairs: [{ a: '一位 (yī wèi)', b: '先生 (xiānsheng)' }, { a: '一条 (yī tiáo)', b: '鱼 (yú)' }, { a: '一只 (yī zhī)', b: '羊 (yáng)' }, { a: '一棵 (yī kē)', b: '树 (shù)' }], answer: [0, 1, 2, 3], explanation: T('{位} (wèi) shows respect for people; {条} (tiáo), {只} (zhī) and {棵} (kē) go with fish, sheep and trees.') },
  ],
};
