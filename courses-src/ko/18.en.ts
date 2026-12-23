import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('Describing and comparing'),
  subtitle: T('커요, 아주 좋아요, 더, 가장'),
  section: T('Adjectives and adverbs'),
  bibleRef: ['GEN.1.31', 'JHN.21.15', '1CO.13.13'],
  body: C(`In Korean, the adjective behaves like a verb. {좋다} (jota) already means "to be good"; no separate "to be" is needed.

## The adjective at the end of the sentence

It takes the same endings: {책이 좋아요} (chaegi joayo) "the book is good", {책이 좋았어요} (chaegi joasseoyo) "the book was good". Two common changes: {크다} (keuda) "be big" gives {커요} (keoyo), and {아름답다} (areumdapda) "be beautiful" gives {아름다워요} (areumdawoyo).

## More strength

{아주} (aju) and {정말} (jeongmal) come before it: {아주 좋아요} (aju joayo) "it is very good".

## From adjective to adverb

{-게} (-ge) turns the adjective into a way of doing something: {크게} (keuge) "loudly, in a big way", {쉽게} (swipge) "easily". {크게 읽으세요} (keuge ilgeuseyo) is "please read aloud".

## Comparing

{더} (deo) is "more". The thing you compare with takes {보다} (boda) and comes first: {산이 집보다 더 커요} (sani jipboda deo keoyo) "the mountain is bigger than the house". With {보다}, {더} can be left out. "The most" is {가장} (gajang) or {제일} (jeil): {가장 좋아요} (gajang joayo) "it is the best".`),
  vocab: [
    V('크다', '크다', 'to be big'),
    V('아름답다', '아름답다', 'to be beautiful'),
    V('쉽다', '쉽다', 'to be easy'),
    V('어렵다', '어렵다', 'to be difficult'),
    V('아주', '아주', 'very'),
    V('더', '더', 'more'),
    V('보다', '보다', 'than (particle)'),
    V('가장', '가장', 'most'),
    V('제일', '제일', 'first, most'),
    V('심히', '심히', 'very (literary)'),
  ],
  rules: [
    { n: '1', text: T('The adjective already contains "to be" and takes verb endings.') },
    { n: '2', text: T('Adjective + {-게} = adverb of manner.') },
    { n: '3', text: T('A {보다} {더} + adjective: "more… than A".') },
  ],
  notes: [
    { label: T('Two words {보다} (boda)'), text: T('The verb {보다} (boda) "see" and the particle {보다} (boda) "than" are spelled alike. The particle is attached to a noun; the verb stands apart and has an ending, as in {봐요} (bwayo).') },
  ],
  examples: [
    { text: '보시기에 심히 좋았더라', translit: 'bosigie simhi joatdeora', gloss: T('In his sight it was very good.') },
    { text: '네가 이 사람들보다 나를 더 사랑하느냐', translit: 'nega i saramdeulboda nareul deo saranghaneunya', gloss: T('Do you love me more than these?') },
    { text: '그 중에 제일은 사랑이라', translit: 'geu junge jeireun sarangira', gloss: T('The greatest of them is love.') },
    { text: '한국어가 아주 아름다워요.', translit: 'hangugeoga aju areumdawoyo.', gloss: T('Korean is very beautiful.') },
  ],
  tables: [
    { caption: T('An adjective in use'), head: [T('Form'), T('With {크다}'), T('With {쉽다}')], rows: [[T('present'), '커요 (keoyo)', '쉬워요 (swiwoyo)'], [T('past'), '컸어요 (keosseoyo)', '쉬웠어요 (swiwosseoyo)'], [T('formal'), '큽니다 (keumnida)', '쉽습니다 (swipseumnida)'], [T('adverb'), '크게 (keuge)', '쉽게 (swipge)'], [T('more'), '더 커요 (deo keoyo)', '더 쉬워요 (deo swiwoyo)'], [T('the most'), '가장 커요 (gajang keoyo)', '가장 쉬워요 (gajang swiwoyo)']] },
  ],
  exercise: { kind: 'choose', prompt: T('What is bigger in {바다가 강보다 더 커요} (badaga gangboda deo keoyo)?'), options: [T('the sea'), T('the river'), T('they are equal')], answer: 0, explanation: T('{보다} marks the thing compared with, {강} (gang) "river". The bigger one is {바다} (bada) "sea".') },
  exercises: [
    { kind: 'fill', prompt: T('Write {아름답다} (areumdapda) in the everyday present: 하늘이 ___. ("The sky is beautiful.")'), answer: '아름다워요', hint: T('The final {ㅂ} (p) of the stem turns into a "w" sound.'), explanation: T('Many adjectives in {ㅂ} make {-워요} (-woyo): {아름다워요} (areumdawoyo), {쉬워요} (swiwoyo).') },
    { kind: 'choose', prompt: T('How do you say "the book is good"?'), options: [T('책이 좋아요'), T('책이 좋게예요'), T('좋아요 책이에요')], answer: 0, explanation: T('{좋다} (jota) already includes "to be"; just add the ending.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: '아주', b: T('very') }, { a: '더', b: T('more') }, { a: '가장', b: T('the most') }, { a: '크게', b: T('aloud') }], answer: [0, 1, 2, 3], explanation: T('The first three come before the adjective; {크게} (keuge) shows how one speaks or reads.') },
  ],
};
