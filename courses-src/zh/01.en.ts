import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Characters'),
  subtitle: T('人 · 口 · 日 · 木 · 明'),
  section: T('Writing and sounds'),
  bibleRef: ['JHN.1.4', 'MAT.5.14'],
  body: C(`Chinese is written with characters. As a rule, each character stands for one syllable and has a meaning: {人} (rén) "person", {口} (kǒu) "mouth", {日} (rì) "sun, day", {木} (mù) "tree, wood". The drawing does not say exactly how it is read, so each character is learned together with its sound.

## The strokes

A stroke is a line made without lifting the pen. {人} (rén) has two strokes and {木} (mù) has four. {口} (kǒu) has three: the top side and the right side are one single bent stroke.

Write from top to bottom and from left to right. When two lines cross, the horizontal one usually comes first, as in {十} (shí) "ten".

## The parts

Many characters are made of others. {明} (míng) "bright" joins {日} (rì) and {月} (yuè) "moon". {休} (xiū) "to rest" joins {木} (mù) and {亻}, the narrow form of {人} (rén).

## Meaning and sound

In a large share of characters, one side hints at the meaning and the other hints at the sound. In {妈} (mā) "mother", {女} (nǚ) "woman" gives the meaning and {马} (mǎ) "horse" lends only its sound. The part by which the dictionary files a character is called the radical: in {妈} (mā) it is {女} (nǚ).`),
  vocab: [
    V('人', '人', 'person (rén)'),
    V('口', '口', 'mouth (kǒu)'),
    V('日', '日', 'sun, day (rì)'),
    V('月', '月', 'moon, month (yuè)'),
    V('木', '木', 'tree, wood (mù)'),
    V('水', '水', 'water (shuǐ)'),
    V('火', '火', 'fire (huǒ)'),
    V('山', '山', 'mountain (shān)'),
    V('女', '女', 'woman, female (nǚ)'),
    V('明', '明', 'bright (míng)'),
  ],
  rules: [
    { n: '1', text: T('As a rule, one character stands for one syllable.') },
    { n: '2', text: T('Stroke order: top to bottom, left to right.') },
    { n: '3', text: T('The radical is the part that files the character in the dictionary.') },
  ],
  notes: [
    { label: T('Simplified and traditional'), text: T('Some characters have two forms. "Door" is {门} (mén) in the simplified script, used in mainland China, and {門} (mén) in the traditional one, used in Taiwan and Hong Kong. Sound and meaning are the same.') },
  ],
  examples: [
    { text: '这生命就是人的光', translit: 'Zhè shēngmìng jiù shì rén de guāng', gloss: T('This life is the light of people.') },
    { text: '你们是世上的光。', translit: 'Nǐmen shì shìshàng de guāng.', gloss: T('You are the light of the world.') },
    { text: '山 · 水 · 火', translit: 'shān · shuǐ · huǒ', gloss: T('mountain, water, fire') },
  ],
  tables: [
    { caption: T('Characters made of parts'), head: [T('Character'), T('Parts'), 'Pinyin', T('Meaning')], rows: [['明', '日 + 月', 'míng', T('bright')], ['休', '亻 + 木', 'xiū', T('to rest')], ['林', '木 + 木', 'lín', T('woods')], ['好', '女 + 子', 'hǎo', T('good')], ['妈', '女 + 马', 'mā', T('mother')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In {妈} (mā), which part hints at the sound?'), options: [T('女 (nǚ)'), T('马 (mǎ)'), T('口 (kǒu)')], answer: 1, explanation: T('{马} (mǎ) is read almost like {妈} (mā); {女} (nǚ) gives the meaning, since a mother is a woman.') },
  exercises: [
    { kind: 'fill', prompt: T('Write in Chinese the character that means "good": ___'), answer: '好', hint: T('It has two parts; the one on the left is "woman".'), explanation: T('{好} (hǎo) is made of {女} (nǚ) and {子} (zǐ).') },
    { kind: 'choose', prompt: T('{日} (rì) is {口} (kǒu) with one more horizontal line in the middle. How many strokes does it have?'), options: [T('3'), T('4'), T('5')], answer: 1, explanation: T('{口} (kǒu) has three strokes, because the top right corner is made without lifting the pen. One more makes four.') },
    { kind: 'match', prompt: T('Match the character with its meaning.'), pairs: [{ a: '山', b: T('mountain') }, { a: '水', b: T('water') }, { a: '火', b: T('fire') }, { a: '口', b: T('mouth') }], answer: [0, 1, 2, 3], explanation: T('These four also appear as parts of many other characters.') },
  ],
};
