import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Where the space goes'),
  subtitle: T('아버지가 방에 들어가세요'),
  section: T('Writing'),
  bibleRef: ['MAT.5.14', 'JHN.13.34'],
  body: C(`Korean separates words with spaces, but the particle stays attached to the noun. Knowing this helps you find where each word begins.

## What stays together

Particle and noun: {집에서} (jibeseo). Ending and stem: {읽었어요} (ilgeosseoyo). The verb "to be" and the noun: {책입니다} (chaegimnida). Two particles can join: {집에서도} (jibeseodo) "at home too".

## What stays apart

One word from another: {좋은 책} (joeun chaek). The number from the counter: {세 권} (se gwon). The negation from the verb: {안 가요} (an gayo). Short words that depend on the one before, such as {것} (geot) "thing": {읽는 것} (ingneun geot) "reading, the act of reading".

## A space changes the meaning

{아버지가 방에 들어가세요} (abeojiga bange deureogaseyo) is "my father goes into the room". Move the space, and {아버지 가방에 들어가세요} (abeoji gabange deureogaseyo) becomes "goes into my father's bag". {방} (bang) is "room" and {가방} (gabang) is "bag".

## Numbers

Numbers written out in words are separated at every ten thousand. Below that they stay together: {이십오} (isibo) "twenty-five".`),
  vocab: [
    V('방', '방', 'room'),
    V('가방', '가방', 'bag'),
    V('들어가다', '들어가다', 'to go in'),
    V('것', '것', 'thing'),
    V('위', '위', 'top, above'),
    V('동네', '동네', 'village, neighborhood'),
    V('계명', '계명', 'commandment'),
    V('띄어쓰기', '띄어쓰기', 'word spacing'),
    V('단어', '단어', 'word (vocabulary item)'),
    V('문장', '문장', 'sentence'),
  ],
  rules: [
    { n: '1', text: T('Particles, endings and {이다} are attached.') },
    { n: '2', text: T('Counters, {안}, {못} and {것} stand apart.') },
    { n: '3', text: T('Look for the particle: it marks the end of the word.') },
  ],
  notes: [
    { label: T('Spacing in the KRV'), text: T('The 1961 text does not always follow today\'s rules. Matthew 5:14 has {산위에} (sanwie), today written {산 위에} (san wie) "on a mountain". John 13:34 has {사랑한것 같이} (saranghangeot gachi), today {사랑한 것 같이} (saranghan geot gachi) or {사랑한 것같이} (saranghan geotgachi).') },
  ],
  examples: [
    { text: '산위에 있는 동네가', translit: 'sanwie inneun dongnega', gloss: T('The town that is on a mountain.') },
    { text: '새 계명을 너희에게 주노니', translit: 'sae gyemyeongeul neohuiege junoni', gloss: T('I give you a new commandment.') },
    { text: '가방이 방에 있어요.', translit: 'gabangi bange isseoyo.', gloss: T('The bag is in the room.') },
  ],
  tables: [
    { caption: T('Together or apart'), head: [T('Parts'), T('Spelling'), T('Rule')], rows: [['책 + 을', '책을 (chaegeul)', T('particle: together')], ['책 + 입니다', '책입니다 (chaegimnida)', T('"to be": together')], ['책 + 두 + 권', '책 두 권 (chaek du gwon)', T('counter: apart')], ['안 + 가요', '안 가요 (an gayo)', T('negation: apart')], ['읽는 + 것', '읽는 것 (ingneun geot)', T('{것}: apart')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Which spelling is right for "two books"?'), options: [T('책두 권'), T('책 두 권'), T('책두권')], answer: 1, explanation: T('Noun, number and counter are three separate words.') },
  exercises: [
    { kind: 'fill', prompt: T('Join "God" and the topic particle in one word: ___ 사랑이에요. ("God is love.")'), answer: ['하나님은', '하느님은'], hint: T('The noun ends in {ㅁ} (m), and there is no space.'), explanation: T('After a consonant, the topic particle is {은} (eun), attached to the noun: {하나님은} (hananimeun).') },
    { kind: 'choose', prompt: T('In {아버지가 방에 들어가세요} (abeojiga bange deureogaseyo), who goes in?'), options: [T('the bag'), T('the father'), T('the room')], answer: 1, explanation: T('{가} is attached to {아버지} (abeoji) and marks it as subject.') },
    { kind: 'match', prompt: T('Match the phrase with its meaning.'), pairs: [{ a: '방에', b: T('in the room') }, { a: '가방에', b: T('in the bag') }, { a: '산 위에', b: T('on the mountain') }, { a: '집에', b: T('at home') }], answer: [0, 1, 2, 3], explanation: T('{에} (e) is attached to the noun and shows the place.') },
  ],
};
