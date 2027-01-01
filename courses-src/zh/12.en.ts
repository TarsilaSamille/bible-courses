import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Place: {在} (zài), {从} (cóng) and {里} (lǐ)'),
  subtitle: T('在世界 · 在山上 · 从天上'),
  section: T('The sentence'),
  bibleRef: ['JHN.1.5', 'JHN.1.10', 'JHN.1.14', 'MAT.6.9'],
  body: C(`{在} (zài) says where someone or something is. It can be the verb of the sentence or a preposition.

## As a verb

{他在世界} (tā zài shìjiè) "he was in the world" (John 1:10; today one says {在世界上} (zài shìjiè shàng)). It is "to be in", in a single word; you do not add {是} (shì).

## Before another verb

The place of the action comes before the verb: {他在家吃饭} (tā zài jiā chī fàn) "he eats at home".

## After some verbs

With verbs of position, such as "live" and "sit", {在} (zài) can come after, showing where one stays: {住在我们中间} (zhù zài wǒmen zhōngjiān) "lived among us", {坐在地上} (zuò zài dìshàng) "sitting on the ground".

## Inside, on top, in the middle

The noun takes at its end a word that names the part: {里} (lǐ) "inside", {上} (shàng) "on top", {下} (xià) "below", {中} (zhōng) "in the middle", {前} (qián) "in front", {外} (wài) "outside". {在黑暗里} (zài hēi'àn lǐ) "in the darkness"; {在山上} (zài shānshàng) "on the mountain". The preposition comes before and this word comes after: the noun stays in the middle.

## Where from

{从} (cóng) is "from": {他从山上来} (tā cóng shānshàng lái) "he comes from the mountain".`),
  vocab: [
    V('在', '在', 'to be at; in, at (zài)'),
    V('从', '从', 'from (cóng)'),
    V('里', '里', 'inside (lǐ)'),
    V('上', '上', 'on, above (shàng)'),
    V('下', '下', 'below, under (xià)'),
    V('中', '中', 'in the middle (zhōng)'),
    V('前', '前', 'in front; before (qián)'),
    V('外', '外', 'outside (wài)'),
    V('中间', '中间', 'among, between (zhōngjiān)'),
    V('坐', '坐', 'to sit (zuò)'),
    V('天上', '天上', 'in heaven (tiānshàng)'),
    V('父', '父', 'father (fù)'),
  ],
  rules: [
    { n: '1', text: T('Place of the action: {在} (zài) + place + verb.') },
    { n: '2', text: T('{在} (zài) + noun + {里} (lǐ), {上} (shàng), {中} (zhōng)…: the noun stays in the middle.') },
    { n: '3', text: T('{从} (cóng) + place + {来} (lái): to come from a place.') },
  ],
  notes: [
    { label: T('Names of cities'), text: T('With proper names of places {里} (lǐ) is not used: {在} (zài) and the name of the city or country is enough.') },
  ],
  examples: [
    { text: '光照在黑暗里', translit: 'Guāng zhào zài hēi\'àn lǐ', gloss: T('The light shines in the darkness.') },
    { text: '他在世界，世界也是借着他造的', translit: 'Tā zài shìjiè, shìjiè yě shì jièzhe tā zào de', gloss: T('He was in the world, and the world was made through him.') },
    { text: '道成了肉身，住在我们中间', translit: 'Dào chéng le ròushēn, zhù zài wǒmen zhōngjiān', gloss: T('The Word became flesh and lived among us.') },
    { text: '我们在天上的父', translit: 'Wǒmen zài tiānshàng de Fù', gloss: T('Our Father in heaven') },
  ],
  tables: [
    { caption: T('The noun in the middle'), head: [T('Preposition'), T('Noun'), T('Part'), T('Meaning')], rows: [['在 (zài)', '黑暗 (hēi\'àn)', '里 (lǐ)', T('in the darkness')], ['在 (zài)', '山 (shān)', '上 (shàng)', T('on the mountain')], ['在 (zài)', '树 (shù)', '下 (xià)', T('under the tree')], ['在 (zài)', '门 (mén)', '外 (wài)', T('outside the door')], ['从 (cóng)', '天 (tiān)', '上 (shàng)', T('from heaven')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"He eats at home" is:'), options: [T('他在家吃饭 (tā zài jiā chī fàn)'), T('他吃饭在家 (tā chī fàn zài jiā)'), T('在他家饭吃 (zài tā jiā fàn chī)')], answer: 0, explanation: T('The place of the action comes before the verb.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete John 1:5: "光照___黑暗里" ("the light shines in the darkness").'), answer: '在', hint: T('The word that shows where.'), explanation: T('{在} (zài) and {里} (lǐ) surround the noun: in… inside.') },
    { kind: 'choose', prompt: T('What does {上} (shàng) do in {在山上} (zài shānshàng)?'), options: [T('says which part of the place'), T('negates the sentence'), T('marks the plural of 山 (shān)')], answer: 0, explanation: T('{上} (shàng) means "on top" and comes after the noun of place.') },
    { kind: 'match', prompt: T('Match the phrase with its meaning.'), pairs: [{ a: '在黑暗里 (zài hēi\'àn lǐ)', b: T('in the darkness') }, { a: '在天上 (zài tiānshàng)', b: T('in heaven') }, { a: '从天上 (cóng tiānshàng)', b: T('from heaven') }, { a: '在我们中间 (zài wǒmen zhōngjiān)', b: T('among us') }], answer: [0, 1, 2, 3], explanation: T('{在} (zài) is staying in a place; {从} (cóng) is the starting point.') },
  ],
};
