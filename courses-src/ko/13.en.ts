import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('Two number systems'),
  subtitle: T('하나, 일, 세 시 십 분'),
  section: T('Numbers'),
  bibleRef: ['PSA.90.10', 'ACT.2.15', 'JHN.6.10'],
  body: C(`Korean has two sets of numbers. One is native: {하나} (hana), {둘} (dul), {셋} (set). The other came from Chinese: {일} (il), {이} (i), {삼} (sam). What you are counting decides which one to use.

## The native set

It is used to count things, people, animals and books with a counter, and for age in speech: {세 명} (se myeong) "three people". It goes up to 99; from one hundred on, the other set is used.

## The Chinese set

It is used for dates, money, minutes, phone numbers and large numbers. The tens are built like blocks: {십} (sip) is ten, {이십} (isip) is twenty (two-ten), {이십오} (isibo) is twenty-five. One hundred is {백} (baek), one thousand is {천} (cheon), ten thousand is {만} (man).

## Clock time mixes the two

The hour uses the native set and the minute uses the Chinese one: {세 시 십 분} (se si sip bun) "ten past three".

## The date

Year, month and day go from largest to smallest, in the Chinese set: {십이월 이십오일} (sibiwol isiboil) "December 25".`),
  vocab: [
    V('일', '일', 'one'),
    V('이', '이', 'two'),
    V('삼', '삼', 'three'),
    V('십', '십', 'ten'),
    V('백', '백', 'hundred'),
    V('천', '천', 'thousand'),
    V('시', '시', 'o\'clock'),
    V('분', '분', 'minute'),
    V('월', '월', 'month (in dates)'),
    V('년', '년', 'year (in dates)'),
    V('살', '살', 'years of age'),
  ],
  rules: [
    { n: '1', text: T('Counting with {개}, {명}, {권}, {마리}, {살}: native set. Before them {스물} "twenty" becomes {스무}: {스무 살} "twenty years old".') },
    { n: '2', text: T('Dates, money and minutes: Chinese set.') },
    { n: '3', text: T('Native hour + {시}, Chinese minute + {분}.') },
  ],
  notes: [
    { label: T('Two irregular months'), text: T('June is {유월} (yuwol), not {육} (yuk) + {월} (wol); October is {시월} (siwol), not {십} (sip) + {월} (wol). The other months are regular: {일월} (irwol) "January", {삼월} (samwol) "March".') },
  ],
  examples: [
    { text: '지금 두 시 오 분이에요.', translit: 'jigeum du si o bunieyo.', gloss: T('It is five past two now.') },
    { text: '우리의 년수가 칠십이요', translit: 'uriui nyeonsuga chilsibiyo', gloss: T('Our years are seventy.') },
    { text: '수효가 오천쯤 되더라', translit: 'suhyoga ocheonjjeum doedeora', gloss: T('Their number was about five thousand.') },
  ],
  tables: [
    { caption: T('The two sets'), head: [T('Number'), T('Native'), T('Chinese')], rows: [['1', '하나 (hana)', '일 (il)'], ['2', '둘 (dul)', '이 (i)'], ['3', '셋 (set)', '삼 (sam)'], ['4', '넷 (net)', '사 (sa)'], ['5', '다섯 (daseot)', '오 (o)'], ['6', '여섯 (yeoseot)', '육 (yuk)'], ['7', '일곱 (ilgop)', '칠 (chil)'], ['8', '여덟 (yeodeol)', '팔 (pal)'], ['9', '아홉 (ahop)', '구 (gu)'], ['10', '열 (yeol)', '십 (sip)'], ['20', '스물 (seumul)', '이십 (isip)'], ['30', '서른 (seoreun)', '삼십 (samsip)']] },
  ],
  exercise: { kind: 'choose', prompt: T('What time is {네 시 이십 분} (ne si isip bun)?'), options: [T('3:20'), T('4:20'), T('4:12')], answer: 1, explanation: T('{네} (ne) is four in the native set, and {이십} (isip) is twenty in the Chinese set.') },
  exercises: [
    { kind: 'fill', prompt: T('Write in Hangul, with no space, the number 35 in the Chinese set: ___'), answer: '삼십오', hint: T('Build it as three-ten-five.'), explanation: T('{삼} (sam) + {십} (sip) + {오} (o) gives {삼십오} (samsibo).') },
    { kind: 'choose', prompt: T('How do you say "three books"?'), options: [T('책 삼 권'), T('책 세 권'), T('책 셋 권')], answer: 1, explanation: T('Books are counted with the native set, with the short form {세} (se).') },
    { kind: 'match', prompt: T('Match the numbers of the two sets.'), pairs: [{ a: '셋', b: '삼' }, { a: '다섯', b: '오' }, { a: '일곱', b: '칠' }, { a: '열', b: '십' }], answer: [0, 1, 2, 3], explanation: T('The value is the same; what changes is the use.') },
  ],
};
