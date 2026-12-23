import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('Counting things and people'),
  subtitle: T('책 세 권, 떡 다섯 개'),
  section: T('The noun'),
  bibleRef: ['MRK.6.38', 'LUK.15.11'],
  body: C(`To say "three books", Korean usually says "book three volumes". The word that follows the number is called a counter.

## The order

First the noun, then the number, then the counter: {책 세 권} (chaek se gwon) "three books", {떡 다섯 개} (tteok daseot gae) "five rice cakes", {친구 두 명} (chingu du myeong) "two friends".

## The most common counters

{개} (gae) works for many things. {명} (myeong) counts people, {권} (gwon) counts books and {마리} (mari) counts animals.

## Numbers that get shorter

The first four numbers change before a counter: {하나} (hana) becomes {한} (han), {둘} (dul) becomes {두} (du), {셋} (set) becomes {세} (se), {넷} (net) becomes {네} (ne). From five to ten nothing changes: {다섯} (daseot).

## The plural

The noun alone can already be plural. The syllable {-들} (-deul) shows that there are several and is used mostly with people: {사람들} (saramdeul) "the people". With a number and a counter it is usually left out, because the amount has already been said.`),
  vocab: [
    V('하나', '하나', 'one'),
    V('둘', '둘', 'two'),
    V('셋', '셋', 'three'),
    V('넷', '넷', 'four'),
    V('다섯', '다섯', 'five'),
    V('개', '개', 'counter for things'),
    V('명', '명', 'counter for people'),
    V('권', '권', 'counter for books'),
    V('마리', '마리', 'counter for animals'),
    V('물고기', '물고기', 'fish'),
    V('아들', '아들', 'son'),
  ],
  rules: [
    { n: '1', text: T('Noun + number + counter.') },
    { n: '2', text: T('Before the counter: {한}, {두}, {세}, {네}.') },
    { n: '3', text: T('{-들} (-deul) shows the plural, but it is often not needed.') },
  ],
  notes: [
    { label: T('Counting with respect'), text: T('For people who are owed respect, the counter is {분} (bun) instead of {명} (myeong): {선생님 두 분} (seonsaengnim du bun) "two teachers".') },
  ],
  examples: [
    { text: '책 한 권이 있어요.', translit: 'chaek han gwoni isseoyo.', gloss: T('There is one book.') },
    { text: '떡 다섯 개와 물고기 두 마리', translit: 'tteok daseot gaewa mulgogi du mari', gloss: T('Five loaves and two fish.') },
    { text: '어떤 사람이 두 아들이 있는데', translit: 'eotteon sarami du adeuri inneunde', gloss: T('A certain man had two sons.') },
  ],
  tables: [
    { caption: T('From one to ten'), head: [T('Number'), T('On its own'), T('Before a counter')], rows: [['1', '하나 (hana)', '한 (han)'], ['2', '둘 (dul)', '두 (du)'], ['3', '셋 (set)', '세 (se)'], ['4', '넷 (net)', '네 (ne)'], ['5', '다섯 (daseot)', '다섯 (daseot)'], ['6', '여섯 (yeoseot)', '여섯 (yeoseot)'], ['7', '일곱 (ilgop)', '일곱 (ilgop)'], ['8', '여덟 (yeodeol)', '여덟 (yeodeol)'], ['9', '아홉 (ahop)', '아홉 (ahop)'], ['10', '열 (yeol)', '열 (yeol)']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "three books"?'), options: [T('책 셋 권'), T('책 세 권'), T('세 권 책')], answer: 1, explanation: T('The order is noun, number, counter, and {셋} (set) becomes {세} (se) before the counter.') },
  exercises: [
    { kind: 'fill', prompt: T('Write the missing number in Hangul: 물고기 ___ 마리 ("two fish").'), answer: '두', hint: T('It is the short form of {둘} (dul).'), explanation: T('Before a counter, {둘} (dul) loses its final consonant: {두} (du).') },
    { kind: 'choose', prompt: T('Which counter is used for {친구} (chingu) "friend"?'), options: [T('권'), T('명'), T('마리')], answer: 1, explanation: T('{명} (myeong) counts people; {권} (gwon) is for books and {마리} (mari) is for animals.') },
    { kind: 'match', prompt: T('Match the number with the form used before a counter.'), pairs: [{ a: '하나', b: '한' }, { a: '둘', b: '두' }, { a: '셋', b: '세' }, { a: '넷', b: '네' }], answer: [0, 1, 2, 3], explanation: T('Only the first four get shorter; from five to ten the form is the same.') },
  ],
};
