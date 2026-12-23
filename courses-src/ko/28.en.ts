import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Way, means and limits: {로}, {부터}, {까지}'),
  subtitle: T('길로, 떡으로, 지금부터 영원까지'),
  section: T('Particles'),
  bibleRef: ['PSA.23.3', 'PSA.121.8', 'MAT.4.4'],
  body: C(`These particles show along which way, with what, from where and up to where.

## The form of ro

After a vowel and after {ㄹ} (l) use {로} (ro); after the other consonants, {으로} (euro): {학교로} (hakgyoro), {길로} (gillo), {집으로} (jibeuro).

## Direction and way

{집으로 가요} (jibeuro gayo) "I am heading home". It is close to {집에 가요} (jibe gayo), but stresses the direction. In Psalm 23:3, {의의 길로} (uiui gillo) is "along the path of righteousness".

## Means and material

{로} also shows what something is done with: {한국어로 말해요} (hangugeoro malhaeyo) "I speak in Korean", {버스로 가요} (beoseuro gayo) "I go by bus".

## From and until

{부터} (buteo) marks the start and {까지} (kkaji) marks the end: {아침부터 밤까지} (achimbuteo bamkkaji) "from morning until night". Each can also be used alone: {내일까지} (naeilkkaji) "until tomorrow". Between two places, the starting point usually takes {에서} (eseo): {집에서 학교까지} (jibeseo hakgyokkaji) "from home to school".`),
  vocab: [
    V('로', '로', 'along, by, toward'),
    V('부터', '부터', 'from, starting at'),
    V('까지', '까지', 'until, up to'),
    V('밤', '밤', 'night'),
    V('버스', '버스', 'bus'),
    V('처음', '처음', 'beginning'),
    V('끝', '끝', 'end'),
    V('영원', '영원', 'eternity'),
    V('지키다', '지키다', 'to keep, to guard'),
    V('살다', '살다', 'to live'),
  ],
  rules: [
    { n: '1', text: T('{로} after a vowel and after {ㄹ} (l); {으로} after the other consonants.') },
    { n: '2', text: T('{로}: direction, way, means.') },
    { n: '3', text: T('{부터}: start. {까지}: end. Each can be used alone.') },
  ],
  notes: [
    { label: T('Through Jesus'), text: T('In John 14:6, {나로 말미암지 않고는} (naro malmiamji ankoneun) means "except through me". {로 말미암다} (ro malmiamda) is an expression of the older Bible: "by means of, because of". Today people say {나를 통해} (nareul tonghae) "through me".') },
  ],
  examples: [
    { text: '의의 길로 인도하시는도다', translit: 'uiui gillo indohasineundoda', gloss: T('He guides me along the path of righteousness.') },
    { text: '지금부터 영원까지 지키시리로다', translit: 'jigeumbuteo yeongwonkkaji jikisiriroda', gloss: T('He will keep watch from now until forever.') },
    { text: '사람이 떡으로만 살것이 아니요', translit: 'sarami tteogeuroman salgeosi aniyo', gloss: T('Man shall not live by bread alone.') },
    { text: '우리는 한국어로 기도해요.', translit: 'urineun hangugeoro gidohaeyo.', gloss: T('We pray in Korean.') },
  ],
  tables: [
    { caption: T('Uses of the three particles'), head: [T('Idea'), T('Particle'), T('Example')], rows: [[T('direction'), '(으)로', '집으로 (jibeuro)'], [T('way'), '(으)로', '이 길로 (i gillo)'], [T('means'), '(으)로', '버스로 (beoseuro)'], [T('start'), '부터', '처음부터 (cheoeumbuteo)'], [T('end'), '까지', '끝까지 (kkeutkkaji)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which form is right with {길} (gil) "way"?'), options: [T('길으로'), T('길로'), T('길까로')], answer: 1, explanation: T('After {ㄹ} (l), {로} (ro) is used, as after a vowel.') },
  exercises: [
    { kind: 'fill', prompt: T('Write "morning" with the particle that marks the start: ___ 밤까지. ("From morning until night.")'), answer: '아침부터', hint: T('The noun is {아침} (achim); this is a stretch of time.'), explanation: T('{부터} (buteo) marks the start and {까지} (kkaji) marks the end.') },
    { kind: 'choose', prompt: T('In {버스로 가요} (beoseuro gayo), what does {로} show?'), options: [T('the end point'), T('the means of transport'), T('the owner')], answer: 1, explanation: T('{로} with a vehicle says how one goes.') },
    { kind: 'match', prompt: T('Match the phrase with its meaning.'), pairs: [{ a: '내일부터', b: T('from tomorrow on') }, { a: '내일까지', b: T('until tomorrow') }, { a: '한국어로', b: T('in Korean') }, { a: '집으로', b: T('toward home') }], answer: [0, 1, 2, 3], explanation: T('{부터} (buteo) opens, {까지} (kkaji) closes, and {로} (ro) shows means or direction.') },
  ],
};
