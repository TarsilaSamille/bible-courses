import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Two, how many, first'),
  subtitle: T('二 · 两 · 几 · 第一'),
  section: T('Numbers and time'),
  bibleRef: ['MAT.15.34', 'MAT.18.20', 'JHN.2.1'],
  body: C(`Chinese has two words for "two" and two for "how many". The choice depends on the place in the sentence.

## {二} (èr) and {两} (liǎng)

{二} (èr) is for counting aloud, for larger numbers and for order: {十二} (shí'èr), {二十} (èrshí), {第二} (dì-èr). {两} (liǎng) comes before a classifier: {两个人} (liǎng gè rén), {两条鱼} (liǎng tiáo yú). With a hundred both are heard: {二百} (èrbǎi) and {两百} (liǎngbǎi).

## {几} (jǐ) and {多少} (duōshǎo)

{几} (jǐ) asks for a small number and takes a classifier: {几个人} (jǐ gè rén) "how many people?". {多少} (duōshǎo) serves for any amount, and the classifier may be missing: {多少人} (duōshǎo rén), {多少钱} (duōshǎo qián) "how much money?".

Outside a question, {几} (jǐ) is "a few": {几个人} (jǐ gè rén) "a few people". Context and punctuation show which it is.

## Order: {第} (dì)

{第} (dì) before the number makes the ordinal: {第一} (dì-yī) "first", {第三} (dì-sān) "third". The classifier stays: {第一个人} (dì-yī gè rén) "the first person". In the Bible "first" is also {头一} (tóu yī): {头一日} (tóu yī rì) "the first day".

## More or less

Two numbers in a row give a rough idea: {两三个人} (liǎng sān gè rén) "two or three people".`),
  vocab: [
    V('二', '二', 'two (number, order) (èr)'),
    V('两', '两', 'two (with classifier) (liǎng)'),
    V('几', '几', 'how many; a few (jǐ)'),
    V('多少', '多少', 'how much, how many (duōshǎo)'),
    V('第', '第', 'makes ordinals (dì)'),
    V('第一', '第一', 'first (dì-yī)'),
    V('头', '头', 'head; first (tóu)'),
    V('次', '次', 'time (occasion) (cì)'),
    V('钱', '钱', 'money (qián)'),
    V('日子', '日子', 'day, days (rìzi)'),
  ],
  rules: [
    { n: '1', text: T('{两} (liǎng) + classifier; {二} (èr) in compound numbers and for order.') },
    { n: '2', text: T('{几} (jǐ) takes a classifier; {多少} (duōshǎo) can do without it.') },
    { n: '3', text: T('{第} (dì) + number + classifier + noun.') },
  ],
  notes: [
    { label: T('The next day'), text: T('{第二天} (dì-èr tiān) is literally "the second day". In stories it often means "the next day".') },
  ],
  examples: [
    { text: '耶稣说：“你们有多少饼？”他们说：“有七个，还有几条小鱼。”', translit: 'Yēsū shuō: "Nǐmen yǒu duōshǎo bǐng?" Tāmen shuō: "Yǒu qī gè, hái yǒu jǐ tiáo xiǎo yú."', gloss: T('Jesus said, "How many loaves do you have?" They said, "Seven, and a few small fish."') },
    { text: '有两三个人奉我的名聚会', translit: 'yǒu liǎng sān gè rén fèng wǒ de míng jùhuì', gloss: T('two or three people gather in my name') },
    { text: '第三日，在加利利的迦拿有娶亲的筵席', translit: 'Dì-sān rì, zài Jiālìlì de Jiāná yǒu qǔqīn de yánxí', gloss: T('On the third day there was a wedding feast at Cana in Galilee.') },
  ],
  tables: [
    { caption: T('{二} (èr) or {两} (liǎng)'), head: [T('Use'), T('Form'), T('Meaning')], rows: [[T('with classifier'), '两个人 (liǎng gè rén)', T('two people')], [T('compound number'), '十二 (shí\'èr)', T('twelve')], [T('order'), '第二 (dì-èr)', T('second')], [T('tens'), '二十 (èrshí)', T('twenty')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"Two fish" is:'), options: [T('两条鱼 (liǎng tiáo yú)'), T('二条鱼 (èr tiáo yú)'), T('第二条鱼 (dì-èr tiáo yú)')], answer: 0, explanation: T('Before the classifier {条} (tiáo), "two" is {两} (liǎng). {第二条鱼} (dì-èr tiáo yú) would be "the second fish".') },
  exercises: [
    { kind: 'fill', prompt: T('Complete John 2:1: "___三日" ("the third day").'), answer: '第', hint: T('It comes before the number and shows order.'), explanation: T('Without {第} (dì), {三日} (sān rì) would be a date or "three days".') },
    { kind: 'choose', prompt: T('Which question is wrong?'), options: [T('几人个？ (jǐ rén gè)'), T('几个人？ (jǐ gè rén)'), T('多少人？ (duōshǎo rén)')], answer: 0, explanation: T('The classifier stands between {几} (jǐ) and the noun.') },
    { kind: 'match', prompt: T('Match the phrase with its meaning.'), pairs: [{ a: '第一 (dì-yī)', b: T('first') }, { a: '多少钱 (duōshǎo qián)', b: T('how much money') }, { a: '两三个人 (liǎng sān gè rén)', b: T('two or three people') }, { a: '第二 (dì-èr)', b: T('second') }], answer: [0, 1, 2, 3], explanation: T('{第} (dì) marks order; two numbers together give a rough amount.') },
  ],
};
