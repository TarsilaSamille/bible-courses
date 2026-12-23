import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('Word order: the verb at the end'),
  subtitle: T('저는 집에서 책을 읽어요'),
  section: T('The sentence'),
  bibleRef: ['JHN.1.2', 'JHN.11.35'],
  body: C(`The usual order in Korean is subject, object, verb. The verb closes the sentence: {친구가 빵을 먹어요} (chinguga ppangeul meogeoyo), literally "friend bread eats".

## Where the other pieces go

Time usually comes early; place comes before the object: {저는 오늘 집에서 책을 읽어요} (jeoneun oneul jibeseo chaegeul ilgeoyo) "today I read a book at home". The particle {에서} (eseo) marks the place where the action happens.

## The adverb

Words such as {많이} (mani) "much" and {잘} (jal) "well" usually stand right before the verb: {물을 많이 마셔요} (mureul mani masyeoyo) "I drink a lot of water".

## Why the order is flexible

The particle already tells the role of each noun. So the nouns can change places for emphasis: {빵을 친구가 먹어요} (ppangeul chinguga meogeoyo) is still "the friend eats the bread". What hardly ever moves is the verb.

## Questions

A question keeps the same order. Only the voice rises at the end: {친구가 빵을 먹어요?} (chinguga ppangeul meogeoyo?).`),
  vocab: [
    V('많이', '많이', 'much, a lot'),
    V('잘', '잘', 'well'),
    V('마시다', '마시다', 'to drink'),
    V('교회', '교회', 'church'),
    V('학교', '학교', 'school'),
    V('아침', '아침', 'morning'),
    V('눈물', '눈물', 'tears'),
    V('함께', '함께', 'together'),
    V('매일', '매일', 'every day'),
    V('공부하다', '공부하다', 'to study'),
  ],
  rules: [
    { n: '1', text: T('Usual order: subject, object, verb.') },
    { n: '2', text: T('Time early, place before the object, adverb next to the verb.') },
    { n: '3', text: T('A question does not change the word order.') },
  ],
  notes: [
    { label: T('What is known can be left out'), text: T('If the context is clear, Korean drops the subject and even the object: {읽었어요} (ilgeosseoyo) alone can be "I read it". A complete sentence can be just the verb.') },
  ],
  examples: [
    { text: '저는 매일 성경을 읽어요.', translit: 'jeoneun maeil seonggyeongeul ilgeoyo.', gloss: T('I read the Bible every day.') },
    { text: '친구가 학교에서 한국어를 공부해요.', translit: 'chinguga hakgyoeseo hangugeoreul gongbuhaeyo.', gloss: T('The friend studies Korean at school.') },
    { text: '예수께서 눈물을 흘리시더라', translit: 'yesukkeseo nunmureul heullisideora', gloss: T('Jesus shed tears.') },
    { text: '그가 태초에 하나님과 함께 계셨고', translit: 'geuga taechoe hananimgwa hamkke gyesyeotgo', gloss: T('He was with God in the beginning.') },
  ],
  tables: [
    { caption: T('One sentence, piece by piece'), head: [T('Piece'), T('Korean'), T('Meaning')], rows: [[T('topic'), '저는 (jeoneun)', T('I')], [T('time'), '아침에 (achime)', T('in the morning')], [T('place'), '집에서 (jibeseo)', T('at home')], [T('object'), '물을 (mureul)', T('water')], [T('adverb'), '많이 (mani)', T('a lot')], [T('verb'), '마셔요 (masyeoyo)', T('drink')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence follows the usual Korean order?'), options: [T('저는 물을 마셔요'), T('저는 마셔요 물을'), T('마셔요 물을 저는')], answer: 0, explanation: T('The verb closes the sentence, after the subject and the object.') },
  exercises: [
    { kind: 'fill', prompt: T('Write "house" with the particle for the place of the action: 저는 ___ 공부해요. ("I study at home.")'), answer: '집에서', hint: T('"House" is {집} (jip).'), explanation: T('The place where something is done takes {에서} (eseo), attached to the noun.') },
    { kind: 'choose', prompt: T('In {빵을 친구가 먹어요} (ppangeul chinguga meogeoyo), who eats?'), options: [T('the friend'), T('the bread'), T('it is unclear')], answer: 0, explanation: T('{가} marks the subject, even when it does not come first.') },
    { kind: 'match', prompt: T('Match the word with its role in the sentence {저는 집에서 책을 읽어요} (jeoneun jibeseo chaegeul ilgeoyo).'), pairs: [{ a: '저는', b: T('topic') }, { a: '집에서', b: T('place') }, { a: '책을', b: T('object') }, { a: '읽어요', b: T('verb') }], answer: [0, 1, 2, 3], explanation: T('The particles {는}, {에서} and {을} give the role of each noun.') },
  ],
};
