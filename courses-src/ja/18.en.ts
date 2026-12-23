import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('Numbers, hours and days'),
  subtitle: T('一 (ichi), 二 (ni), 三 (san), 九時 (kuji)'),
  section: T('Numbers and time'),
  bibleRef: ['JHN.1.39', 'MRK.15.25', 'JHN.6.10'],
  body: C(`Numbers are built like blocks. {二十} (nijū) is two tens, twenty; {二十三} (nijūsan) is twenty-three.

## Big numbers

{百} (hyaku) "hundred", {千} (sen) "thousand", {万} (man) "ten thousand". Above that, counting goes by ten thousands: {五万} (goman) is five times ten thousand, fifty thousand.

## Hours

Number + {時} (ji): {一時} (ichiji) "one o'clock". Three readings are unusual: {四時} (yoji) "four", {七時} (shichiji) "seven", {九時} (kuji) "nine". {午前} (gozen) is "in the morning" and {午後} (gogo) is "in the afternoon"; they come before the hour.

## Months and days

A month is number + {月} (gatsu): {一月} (ichigatsu) "January". Days of the month take {日}, and the first ones have their own reading: {一日} (tsuitachi), {二日} (futsuka), {三日} (mikka). Dates go from the largest to the smallest: year, month, day.

## More or less

{ごろ} (goro) after the hour is "around"; {ほど} (hodo) after a quantity is "about".`),
  vocab: [
    V('百', '百', 'hyaku, hundred'),
    V('千', '千', 'sen, thousand'),
    V('万', '万', 'man, ten thousand'),
    V('午後', '午後', 'gogo, afternoon, p.m.'),
    V('朝', '朝', 'asa, morning'),
    V('夜', '夜', 'yoru, night'),
    V('日曜日', '日曜日', 'nichiyōbi, Sunday'),
    V('安息日', '安息日', 'ansokunichi, Sabbath'),
    V('数', '数', 'kazu, number'),
  ],
  rules: [
    { n: '1', text: T('Tens: number before {十} (jū). {三十} (sanjū) is 30.') },
    { n: '2', text: T('Hour: number + {時} (ji).') },
    { n: '3', text: T('Date: year, month, day.') },
  ],
  notes: [
    { label: T('The hours of the Bible'), text: T('In Greek, John 1:39 says "the tenth hour", counted from sunrise. This translation already converts it: {午後四時} (gogo yoji) "four in the afternoon".') },
  ],
  examples: [
    { text: '時は午後四時ごろであった', translit: 'Toki wa gogo yoji goro de atta.', gloss: T('It was around four in the afternoon.') },
    { text: '朝の九時ごろであった', translit: 'Asa no kuji goro de atta.', gloss: T('It was around nine in the morning.') },
    { text: '男の数は五千人ほどであった', translit: 'Otoko no kazu wa gosennin hodo de atta.', gloss: T('The number of men was about five thousand.') },
  ],
  tables: [
    { caption: T('From one to ten'), head: [T('Number'), 'Kanji', T('Reading')], rows: [['1', '一', 'ichi'], ['2', '二', 'ni'], ['3', '三', 'san'], ['4', '四', 'yon, shi'], ['5', '五', 'go'], ['6', '六', 'roku'], ['7', '七', 'nana, shichi'], ['8', '八', 'hachi'], ['9', '九', 'kyū, ku'], ['10', '十', 'jū']] },
    { caption: T('The days of the week'), head: [T('Day'), T('Japanese'), T('First kanji')], rows: [[T('Sunday'), '日曜日 (nichiyōbi)', T('sun')], [T('Monday'), '月曜日 (getsuyōbi)', T('moon')], [T('Tuesday'), '火曜日 (kayōbi)', T('fire')], [T('Wednesday'), '水曜日 (suiyōbi)', T('water')], [T('Thursday'), '木曜日 (mokuyōbi)', T('tree, wood')], [T('Friday'), '金曜日 (kin\'yōbi)', T('metal, gold')], [T('Saturday'), '土曜日 (doyōbi)', T('earth')]] },
  ],
  exercise: { kind: 'choose', prompt: T('What time is {九時} (kuji)?'), options: [T('nine'), T('four'), T('seven')], answer: 0, explanation: T('{九} (ku) is nine. Four is {四時} (yoji) and seven is {七時} (shichiji).') },
  exercises: [
    { kind: 'fill', prompt: T('Write "twenty" in kanji, read nijū: ___'), answer: ['二十', 'にじゅう'], hint: T('Two kanji: first how many tens, then ten.'), explanation: T('{二十} (nijū) is "two tens".') },
    { kind: 'choose', prompt: T('How much is {五万} (goman)?'), options: [T('50000'), T('5000'), T('500')], answer: 0, explanation: T('{万} (man) is ten thousand; five times ten thousand is fifty thousand.') },
    { kind: 'match', prompt: T('Match the day with its name.'), pairs: [{ a: '日曜日 (nichiyōbi)', b: T('Sunday') }, { a: '月曜日 (getsuyōbi)', b: T('Monday') }, { a: '水曜日 (suiyōbi)', b: T('Wednesday') }, { a: '土曜日 (doyōbi)', b: T('Saturday') }], answer: [0, 1, 2, 3], explanation: T('The first kanji gives the picture: sun, moon, water, earth.') },
  ],
};
