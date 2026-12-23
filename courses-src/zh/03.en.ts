import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('The four tones'),
  subtitle: T('mā · má · mǎ · mà'),
  section: T('Writing and sounds'),
  bibleRef: ['JHN.10.30', '1JN.4.19'],
  body: C(`In Mandarin the melody of the syllable is part of the word. Change the tone and you change the word.

## The four

The first tone is high and level: {妈} (mā) "mother". The second rises, like someone asking "huh?": {麻} (má) "hemp". The third is low and, at the end of a sentence, rises a little: {马} (mǎ) "horse". The fourth falls sharply, like a command: {骂} (mà) "to scold".

There is also the neutral tone, short and weak, with no mark: {吗} (ma), the little word that closes questions.

## Pairs to practise

{买} (mǎi) is "to buy" and {卖} (mài) is "to sell". {主} (zhǔ) is "Lord" and {住} (zhù) is "to live, to dwell". The letters are the same; only the tone separates them.

## Tones that change in speech

Two third tones in a row: the first is said in the second tone. {你好} (nǐ hǎo) "hello" sounds like ní hǎo.

{不} (bù) "not" moves to the second tone before a fourth: {不是} (bù shì) "is not" sounds like bú shì.

{一} (yī) "one" moves to the second tone before a fourth, and to the fourth tone before the others: {一天} (yī tiān) "one day" sounds like yì tiān. In ordinals and dates it stays in the first tone. Pinyin is still written with the original tone.`),
  vocab: [
    V('妈', '妈', 'mum, mother (mā)'),
    V('马', '马', 'horse (mǎ)'),
    V('买', '买', 'to buy (mǎi)'),
    V('卖', '卖', 'to sell (mài)'),
    V('主', '主', 'Lord (zhǔ)'),
    V('住', '住', 'to live, to dwell (zhù)'),
    V('你', '你', 'you (one person) (nǐ)'),
    V('我', '我', 'I (wǒ)'),
    V('不', '不', 'not (bù)'),
    V('一', '一', 'one (yī)'),
    V('天', '天', 'day, heaven (tiān)'),
  ],
  rules: [
    { n: '1', text: T('1st high (ā), 2nd rises (á), 3rd low (ǎ), 4th falls (à).') },
    { n: '2', text: T('3rd + 3rd is spoken 2nd + 3rd.') },
    { n: '3', text: T('{不} (bù) sounds like bú before a fourth tone.') },
  ],
  notes: [
    { label: T('Where the mark goes'), text: T('The mark goes on {a} or {e}, if there is one: {好} (hǎo). In {ou} it goes on the {o}: {口} (kǒu). Otherwise it goes on the last vowel: {水} (shuǐ).') },
  ],
  examples: [
    { text: '我与父原为一。', translit: 'Wǒ yǔ Fù yuán wéi yī.', gloss: T('I and the Father are one.') },
    { text: '我们爱，因为神先爱我们。', translit: 'Wǒmen ài, yīnwèi Shén xiān ài wǒmen.', gloss: T('We love because God loved us first.') },
    { text: '妈妈买马吗？', translit: 'Māma mǎi mǎ ma?', gloss: T('Is mum buying a horse?') },
  ],
  tables: [
    { caption: T('The same syllable, five words'), head: [T('Tone'), 'Pinyin', T('Character'), T('Meaning')], rows: [[T('1st, high'), 'mā', '妈', T('mother')], [T('2nd, rising'), 'má', '麻', T('hemp')], [T('3rd, low'), 'mǎ', '马', T('horse')], [T('4th, falling'), 'mà', '骂', T('to scold')], [T('neutral'), 'ma', '吗', T('question particle')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Which of these words is in the fourth tone?'), options: [T('卖 (mài)'), T('买 (mǎi)'), T('妈 (mā)')], answer: 0, explanation: T('The mark à shows the fall: {卖} (mài) "to sell". {买} (mǎi) has the third tone.') },
  exercises: [
    { kind: 'fill', prompt: T('Type the number (1 to 4) of the tone of {天} (tiān): ___'), answer: '1', hint: T('The mark is a level line.'), explanation: T('The level line over the vowel is the high, level tone.') },
    { kind: 'choose', prompt: T('How is {你好} (nǐ hǎo) pronounced in speech?'), options: [T('ní hǎo'), T('nì hǎo'), T('nǐ háo')], answer: 0, explanation: T('Before another third tone, the first one rises like a second tone.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: '买 (mǎi)', b: T('to buy') }, { a: '卖 (mài)', b: T('to sell') }, { a: '主 (zhǔ)', b: T('Lord') }, { a: '住 (zhù)', b: T('to dwell') }], answer: [0, 1, 2, 3], explanation: T('In each pair the letters are the same, and the tone decides the meaning.') },
  ],
};
