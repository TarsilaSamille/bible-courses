import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('What describes comes before the noun'),
  subtitle: T('큰 산, 읽는 사람, 친구의 책'),
  section: T('The sentence'),
  bibleRef: ['JHN.11.25', 'REV.21.1', 'PSA.1.1'],
  body: C(`Everything that describes a noun stands to its left: an adjective, an owner and even a whole clause.

## Adjective + noun

The adjective takes {-ㄴ} (-n) after a vowel and {-은} (-eun) after a consonant: {크다} (keuda) gives {큰 산} (keun san) "big mountain", {작다} (jakda) gives {작은 집} (jageun jip) "small house".

## The owner

{의} (ui) links the owner to the thing: {친구의 책} (chinguui chaek) "the friend's book". In this use many people read {의} as "e". In speech it can disappear: {친구 책} (chingu chaek).

## A clause before the noun

English says "the person who reads"; Korean says "reads-person", with no word for "who". The verb ending shows the time: {-는} (-neun) for what happens now, {읽는 사람} (ingneun saram) "the person who reads"; {-ㄴ} (-n) or {-은} (-eun) for what has already happened, {읽은 책} (ilgeun chaek) "the book I read"; {-ㄹ} (-l) or {-을} (-eul) for what will happen, {읽을 책} (ilgeul chaek) "the book I will read".

## Stacking

The pieces add up, and the noun comes last: {제가 읽는 이 작은 책} (jega ingneun i jageun chaek) "this small book that I am reading".`),
  vocab: [
    V('큰', '크다', 'big (before a noun)'),
    V('작은', '작다', 'small (before a noun)'),
    V('좋은', '좋다', 'good (before a noun)'),
    V('새', '새', 'new'),
    V('복', '복', 'blessing, happiness'),
    V('자', '자', 'one who, person (literary)'),
    V('목자', '목자', 'shepherd'),
    V('양', '양', 'sheep'),
    V('선하다', '선하다', 'to be good, kind'),
    V('죽다', '죽다', 'to die'),
  ],
  rules: [
    { n: '1', text: T('Adjective before a noun: {-ㄴ} after a vowel, {-은} after a consonant.') },
    { n: '2', text: T('Action verb before a noun: {-는} now, {-(으)ㄴ} already done, {-(으)ㄹ} still to come.') },
    { n: '3', text: T('The noun that is described comes last.') },
  ],
  notes: [
    { label: T('Two special cases'), text: T('{새} (sae) "new" is ready-made and does not change: {새 책} (sae chaek) "new book". {있다} (itda) and {없다} (eopda) take {-는} (-neun): {복 있는 사람} (bok inneun saram) "blessed person", literally "person in whom there is blessing".') },
  ],
  examples: [
    { text: '나를 믿는 자는 죽어도 살겠고', translit: 'nareul minneun janeun jugeodo salgetgo', gloss: T('The one who believes in me will live, even if he dies.') },
    { text: '새 하늘과 새 땅을 보니', translit: 'sae haneulgwa sae ttangeul boni', gloss: T('I saw a new heaven and a new earth.') },
    { text: '복 있는 사람은', translit: 'bok inneun sarameun', gloss: T('The blessed person.') },
    { text: '이것은 제가 어제 읽은 책이에요.', translit: 'igeoseun jega eoje ilgeun chaegieyo.', gloss: T('This is the book I read yesterday.') },
  ],
  tables: [
    { caption: T('Before the noun'), head: [T('Dictionary'), T('Ending'), T('Example'), T('Meaning')], rows: [['크다 (keuda)', '-ㄴ', '큰 산 (keun san)', T('big mountain')], ['좋다 (jota)', '-은', '좋은 책 (joeun chaek)', T('good book')], ['가다 (gada)', '-는', '가는 사람 (ganeun saram)', T('person who is going')], ['가다 (gada)', '-ㄴ', '간 사람 (gan saram)', T('person who went')], ['가다 (gada)', '-ㄹ', '갈 사람 (gal saram)', T('person who will go')]] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "good book"?'), options: [T('책 좋은'), T('좋은 책'), T('좋다 책')], answer: 1, explanation: T('The adjective comes before the noun and takes {-은} (-eun) after a consonant.') },
  exercises: [
    { kind: 'fill', prompt: T('Write {작다} (jakda) "be small" in the form used before a noun: ___ 집 ("small house").'), answer: '작은', hint: T('The stem ends in a consonant.'), explanation: T('After a consonant, the adjective takes {-은} (-eun): {작은} (jageun).') },
    { kind: 'choose', prompt: T('What is {읽을 책} (ilgeul chaek)?'), options: [T('the book I have read'), T('the book I will read'), T('the person who reads')], answer: 1, explanation: T('{-을} (-eul) before a noun points to something still to happen.') },
    { kind: 'match', prompt: T('Match the phrase with its meaning.'), pairs: [{ a: '오는 사람', b: T('person who is coming') }, { a: '온 사람', b: T('person who came') }, { a: '올 사람', b: T('person who will come') }], answer: [0, 1, 2], explanation: T('The verb is {오다} (oda) "come"; {-는} (-neun), {-ㄴ} and {-ㄹ} show the time.') },
  ],
};
