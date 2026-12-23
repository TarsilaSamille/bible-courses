import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Large numbers: {百} (bǎi), {千} (qiān), {万} (wàn)'),
  subtitle: T('五千 · 十四万四千 · 十分之一'),
  section: T('Numbers and time'),
  bibleRef: ['GEN.5.5', 'MRK.6.44', 'REV.7.4', 'LUK.18.12'],
  body: C(`Up to a thousand Chinese counts as we do. The difference begins at ten thousand.

## The places

{百} (bǎi) is a hundred, {千} (qiān) is a thousand, {万} (wàn) is ten thousand. Put the number before each place: {三百} (sānbǎi) "300", {五千} (wǔqiān) "5,000", {九百三十} (jiǔbǎi sānshí) "930".

## The group of ten thousand

English groups by thousands; Chinese groups by ten thousands. {一万} (yīwàn) is 10,000, {十万} (shíwàn) is 100,000 ("ten ten-thousands"), {一百万} (yībǎi wàn) is one million. In Revelation 7:4, {十四万四千} (shísì wàn sìqiān) is 14 × 10,000 + 4,000, that is, 144,000.

After {万} (wàn) comes {亿} (yì), a hundred million.

## Zero in the middle

When a place in the middle is missing, {零} (líng) is said once: {一百零五} (yībǎi líng wǔ) "105", {五千零一十} (wǔqiān líng yīshí) "5,010". Compare {一百一十} (yībǎi yīshí) "110", where none is missing.

## Fractions

Say the whole first and then the part: {十分之一} (shí fēn zhī yī) is literally "of ten parts, one": one tenth.`),
  vocab: [
    V('百', '百', 'hundred (bǎi)'),
    V('千', '千', 'thousand (qiān)'),
    V('万', '万', 'ten thousand (wàn)'),
    V('亿', '亿', 'hundred million (yì)'),
    V('零', '零', 'zero (líng)'),
    V('分之', '分之', 'divides the fraction (fēn zhī)'),
    V('约', '约', 'about (yuē)'),
    V('共', '共', 'in all (gòng)'),
    V('男人', '男人', 'man (nánrén)'),
    V('岁', '岁', 'years of age (suì)'),
  ],
  rules: [
    { n: '1', text: T('Number + place: {五千} (wǔqiān) is 5 × 1,000.') },
    { n: '2', text: T('Empty place in the middle: one {零} (líng).') },
    { n: '3', text: T('Fraction: whole + {分之} (fēn zhī) + part.') },
  ],
  notes: [
    { label: T('Beyond counting'), text: T('{万} (wàn) also means "all kinds of": in John 1:3, {万物} (wànwù) is "all things", and {万民} (wànmín) is "all peoples".') },
  ],
  examples: [
    { text: '亚当共活了九百三十岁就死了。', translit: 'Yàdāng gòng huó le jiǔbǎi sānshí suì jiù sǐ le.', gloss: T('Adam lived nine hundred and thirty years in all, and he died.') },
    { text: '吃饼的男人共有五千。', translit: 'Chī bǐng de nánrén gòng yǒu wǔqiān.', gloss: T('The men who ate the loaves were five thousand.') },
    { text: '受印的数目有十四万四千。', translit: 'Shòu yìn de shùmù yǒu shísì wàn sìqiān.', gloss: T('The number of those who were sealed was one hundred and forty-four thousand.') },
    { text: '凡我所得的都捐上十分之一。', translit: 'Fán wǒ suǒ dé de dōu juān shàng shí fēn zhī yī.', gloss: T('Of all that I get I give a tenth.') },
  ],
  tables: [
    { caption: T('The places'), head: [T('Chinese'), 'Pinyin', T('Digits')], rows: [['一百', 'yībǎi', '100'], ['一千', 'yīqiān', '1000'], ['一万', 'yīwàn', '10 000'], ['十万', 'shíwàn', '100 000'], ['一百万', 'yībǎi wàn', '1 000 000'], ['一亿', 'yīyì', '100 000 000']] },
  ],
  exercise: { kind: 'choose', prompt: T('What number is {三万} (sānwàn)?'), options: [T('3000'), T('300 000'), T('30 000')], answer: 2, explanation: T('{万} (wàn) is ten thousand, and three times ten thousand is thirty thousand.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete 105: "一百___五".'), answer: ['零', '〇'], hint: T('The tens place is missing.'), explanation: T('{零} (líng) warns that the place in the middle is empty. Without it, {一百五} (yībǎi wǔ) would be understood as 150.') },
    { kind: 'choose', prompt: T('{三分之一} (sān fēn zhī yī) is:'), options: [T('three tenths'), T('three and one'), T('one third')], answer: 2, explanation: T('First the whole, three parts; then the part, one.') },
    { kind: 'match', prompt: T('Match the Chinese number with the digits.'), pairs: [{ a: '九百三十 (jiǔbǎi sānshí)', b: '930' }, { a: '五千 (wǔqiān)', b: '5000' }, { a: '一万 (yīwàn)', b: '10 000' }, { a: '五千零一十 (wǔqiān líng yīshí)', b: '5010' }], answer: [0, 1, 2, 3], explanation: T('In the last one, {零} (líng) fills the empty hundreds place.') },
  ],
};
