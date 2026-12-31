import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Days, months and hours'),
  subtitle: T('年 · 月 · 日 · 今天'),
  section: T('Numbers and time'),
  bibleRef: ['GEN.1.5', 'GEN.1.31', 'JHN.4.40', 'HEB.13.8'],
  body: C(`Chinese counts time from the largest to the smallest: year, month, day, hour.

## The date

{二〇二六年十二月二十二日} (èr líng èr liù nián shí'èryuè èrshí'èr rì) is 22 December 2026. The year is read digit by digit. The months are numbers: {一月} (yīyuè) "January", {二月} (èryuè) "February", up to {十二月} (shí'èryuè).

## The week

{星期} (xīngqī) is "week". From Monday to Saturday add one to six: {星期一} (xīngqīyī) "Monday". Sunday is {星期日} (xīngqīrì) or {星期天} (xīngqītiān).

## Day: {日} (rì) and {天} (tiān)

{日} (rì) appears in dates and in the Bible: {第三日} (dì-sān rì) "the third day". In speech, days are counted with {天} (tiān): {两天} (liǎng tiān) "two days". {年} (nián) and {天} (tiān) need no classifier; {月} (yuè), when counted, takes {个} (gè): {三个月} (sān gè yuè) "three months".

## Hour

{三点} (sān diǎn) is "three o'clock". {三个小时} (sān gè xiǎoshí) is a length of three hours.

## When and for how long

"When" comes before the verb: {他今天来} (tā jīntiān lái). "How long" comes after it: {他住了两天} (tā zhù le liǎng tiān) "he stayed two days".`),
  vocab: [
    V('年', '年', 'year (nián)'),
    V('月', '月', 'month (yuè)'),
    V('日', '日', 'day (written) (rì)'),
    V('天', '天', 'day (spoken) (tiān)'),
    V('星期', '星期', 'week (xīngqī)'),
    V('点', '点', 'o\'clock (diǎn)'),
    V('小时', '小时', 'hour (length) (xiǎoshí)'),
    V('昨日', '昨日', 'yesterday (literary; in speech, 昨天 zuótiān) (zuórì)'),
    V('明天', '明天', 'tomorrow (míngtiān)'),
    V('早晨', '早晨', 'morning (zǎochen)'),
    V('晚上', '晚上', 'evening, night (wǎnshang)'),
    V('岁', '岁', 'years of age (suì)'),
  ],
  rules: [
    { n: '1', text: T('From largest to smallest: year, month, day, hour.') },
    { n: '2', text: T('When: before the verb. How long: after the verb.') },
    { n: '3', text: T('{三月} (sānyuè) is "March"; {三个月} (sān gè yuè) is "three months".') },
  ],
  notes: [
    { label: T('Age'), text: T('Age is given with {岁} (suì), without {是} (shì) or "to have": {他三十岁} (tā sānshí suì) "he is thirty years old".') },
  ],
  examples: [
    { text: '有晚上，有早晨，这是头一日。', translit: 'Yǒu wǎnshang, yǒu zǎochen, zhè shì tóu yī rì.', gloss: T('There was evening, there was morning: this was the first day.') },
    { text: '他便在那里住了两天。', translit: 'Tā biàn zài nàlǐ zhù le liǎng tiān.', gloss: T('And he stayed there two days.') },
    { text: '耶稣基督昨日、今日、一直到永远，是一样的。', translit: 'Yēsū Jīdū zuórì, jīnrì, yīzhí dào yǒngyuǎn, shì yīyàng de.', gloss: T('Jesus Christ is the same yesterday, today and forever.') },
  ],
  tables: [
    { caption: T('Point in time and length'), head: [T('When'), T('Meaning'), T('How long'), T('Meaning')], rows: [['三月 (sānyuè)', T('March'), '三个月 (sān gè yuè)', T('three months')], ['三日 (sān rì)', T('the third (date)'), '三天 (sān tiān)', T('three days')], ['三点 (sān diǎn)', T('three o\'clock'), '三个小时 (sān gè xiǎoshí)', T('three hours')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"Three months" (a length of time) is:'), options: [T('三月 (sānyuè)'), T('月三个 (yuè sān gè)'), T('三个月 (sān gè yuè)')], answer: 2, explanation: T('To count months use {个} (gè); without it, {三月} (sānyuè) is the month of March.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete John 4:40 with the word "day" used for counting: "他便在那里住了两___" ("he stayed there two days").'), answer: '天', hint: T('The same character means "heaven".'), explanation: T('{两天} (liǎng tiān) is the length of time, so it comes after the verb {住} (zhù).') },
    { kind: 'choose', prompt: T('In what order is the date written?'), options: [T('day, month, year'), T('month, day, year'), T('year, month, day')], answer: 2, explanation: T('It goes from the largest to the smallest: {年} (nián), {月} (yuè), {日} (rì).') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: '今天 (jīntiān)', b: T('today') }, { a: '明天 (míngtiān)', b: T('tomorrow') }, { a: '昨日 (zuórì)', b: T('yesterday') }, { a: '早晨 (zǎochen)', b: T('early morning') }], answer: [0, 1, 2, 3], explanation: T('{天} (tiān) and {日} (rì) mean "day" in the first three.') },
  ],
};
