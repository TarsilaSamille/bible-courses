import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Also, and, only, every: {도}, {과/와}, {만}, {마다}'),
  subtitle: T('너희도, 하늘과 땅, 자마다'),
  section: T('Particles'),
  bibleRef: ['JHN.13.34', 'REV.22.13', 'JHN.3.16'],
  body: C(`Some particles do not say whether the noun is subject or object. They add, join or limit.

## Also

{도} (do) means "also" and takes the place of {은/는}, {이/가} and {을/를}: {저도 가요} (jeodo gayo) "I am going too". With the other particles it is added: {집에서도} (jibeseodo) "at home too".

## And, between two nouns

{과} (gwa) comes after a consonant and {와} (wa) after a vowel: {하늘과 땅} (haneulgwa ttang) "heaven and earth", {친구와 저} (chinguwa jeo) "my friend and I". Notice that here the form with a consonant follows a consonant. In speech {하고} (hago) is very common and is the same for all: {빵하고 물} (ppanghago mul) "bread and water". The same particle means "with": {친구와 가요} (chinguwa gayo) "I go with my friend".

## Only

{만} (man) limits: {물만 마셔요} (mulman masyeoyo) "I drink only water".

## Every

{마다} (mada) means "each, every": {날마다} (nalmada) "every day", {사람마다} (sarammada) "each person".

## Only with nouns

{과/와} joins nouns. To join verbs, keep using {-고} (-go): {먹고 마셔요} (meokgo masyeoyo) "eats and drinks".`),
  vocab: [
    V('도', '도', 'also, too'),
    V('과', '과', 'and, with (after a consonant)'),
    V('와', '와', 'and, with (after a vowel)'),
    V('하고', '하고', 'and, with (in speech)'),
    V('만', '만', 'only'),
    V('마다', '마다', 'each, every'),
    V('날', '날', 'day'),
    V('시작', '시작', 'beginning, start'),
    V('나중', '나중', 'later, the last'),
    V('은혜', '은혜', 'grace'),
  ],
  rules: [
    { n: '1', text: T('{도} replaces {은/는}, {이/가}, {을/를} and is added to the others.') },
    { n: '2', text: T('{과} after a consonant, {와} after a vowel, between nouns.') },
    { n: '3', text: T('{만} limits; {마다} distributes.') },
  ],
  notes: [
    { label: T('The order when there are two particles'), text: T('The particles of place and means come before {도} (do) and {만} (man): {땅에서도} (ttangeseodo) "on earth also" (Matthew 6:10), {떡으로만} (tteogeuroman) "by bread alone" (Matthew 4:4).') },
  ],
  examples: [
    { text: '너희도 서로 사랑하라', translit: 'neohuido seoro saranghara', gloss: T('You also, love one another.') },
    { text: '처음과 나중이요 시작과 끝이라', translit: 'cheoeumgwa najungiyo sijakgwa kkeuchira', gloss: T('I am the first and the last, the beginning and the end.') },
    { text: '저를 믿는 자마다', translit: 'jeoreul minneun jamada', gloss: T('Everyone who believes in him.') },
    { text: '저도 날마다 성경을 읽어요.', translit: 'jeodo nalmada seonggyeongeul ilgeoyo.', gloss: T('I too read the Bible every day.') },
  ],
  tables: [
    { caption: T('The particles that add and limit'), head: [T('Particle'), T('Meaning'), T('After a consonant'), T('After a vowel')], rows: [['도 (do)', T('also'), '물도 (muldo)', '저도 (jeodo)'], ['과/와', T('and, with'), '물과 (mulgwa)', '친구와 (chinguwa)'], ['하고 (hago)', T('and, with'), '물하고 (mulhago)', '친구하고 (chinguhago)'], ['만 (man)', T('only'), '물만 (mulman)', '저만 (jeoman)'], ['마다 (mada)', T('every'), '날마다 (nalmada)', '나라마다 (naramada)']] },
  ],
  exercise: { kind: 'choose', prompt: T('"My friend and I", in writing, is:'), options: [T('친구과 저'), T('친구고 저'), T('친구와 저')], answer: 2, explanation: T('{친구} (chingu) ends in a vowel and takes {와} (wa). {-고} (-go) joins verbs.') },
  exercises: [
    { kind: 'fill', prompt: T('Write the humble "I" with the particle that means "also": ___ 가요. ("I am going too.")'), answer: '저도', hint: T('The particle takes the place of {는} (neun).'), explanation: T('{도} (do) replaces the topic particle: {저는} (jeoneun) becomes {저도} (jeodo).') },
    { kind: 'choose', prompt: T('What does {물만 마셔요} (mulman masyeoyo) mean?'), options: [T('drinks water too'), T('drinks water every day'), T('drinks only water')], answer: 2, explanation: T('{만} (man) excludes other drinks.') },
    { kind: 'match', prompt: T('Match the phrase with its meaning.'), pairs: [{ a: '친구도', b: T('the friend too') }, { a: '친구만', b: T('only the friend') }, { a: '친구와', b: T('with the friend') }, { a: '친구마다', b: T('each friend') }], answer: [0, 1, 2, 3], explanation: T('The noun does not change; the particle adds, limits, joins or distributes.') },
  ],
};
