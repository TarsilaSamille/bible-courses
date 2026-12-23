import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Speaking of someone you respect'),
  subtitle: T('-시-, 께서, 계시다, 말씀'),
  section: T('The sentence'),
  bibleRef: ['JHN.1.1', 'JHN.11.25', 'PSA.23.1'],
  body: C(`The tone of the ending shows respect to the listener. Another marker, {-시-} (-si-), shows respect to the person you are talking about.

## The syllable -si-

{-시-} comes after a vowel and {-으시-} (-eusi-) after a consonant, right after the stem. With {-어요} (-eoyo) it gives {-세요} (-seyo): {아버지가 가세요} (abeojiga gaseyo) "my father goes". In the formal tone: {가십니다} (gasimnida). It is not used to speak about yourself.

## The respectful particle

{께서} (kkeseo) replaces {이/가} for highly respected people: {하나님께서 사랑하십니다} (hananimkkeseo saranghasimnida) "God loves".

## Verbs that change to another word

{있다} (itda) "be, stay" becomes {계시다} (gyesida). {먹다} (meokda) becomes {드시다} (deusida). {자다} (jada) becomes {주무시다} (jumusida). Here it is not enough to add a syllable.

## Respectful nouns

{님} (nim) is added to titles: {목사님} (moksanim) "pastor", {선생님} (seonsaengnim) "teacher". Some nouns have a form of their own: {말} (mal) "word" becomes {말씀} (malsseum), and {이름} (ireum) "name" becomes {성함} (seongham).`),
  vocab: [
    V('계시다', '계시다', 'to be, to stay (respectful)'),
    V('드시다', '드시다', 'to eat (respectful)'),
    V('주무시다', '주무시다', 'to sleep (respectful)'),
    V('말씀', '말씀', 'word (respectful)'),
    V('목사님', '목사님', 'pastor'),
    V('예수님', '예수님', 'Jesus (respectful)'),
    V('주님', '주님', 'the Lord'),
    V('할머니', '할머니', 'grandmother'),
    V('할아버지', '할아버지', 'grandfather'),
    V('성함', '성함', 'name (respectful)'),
  ],
  rules: [
    { n: '1', text: T('{-시-} after a vowel, {-으시-} after a consonant; with {-어요} it becomes {-세요}.') },
    { n: '2', text: T('{께서} is the respectful subject particle.') },
    { n: '3', text: T('Do not use {-시-} or {님} for yourself.') },
  ],
  notes: [
    { label: T('Christ and God in the KRV'), text: T('The older Bible uses {예수께서} (yesukkeseo), with {께서} (kkeseo) but without {님} (nim). In church today people say {예수님} (yesunim). In {계시니라} (gyesinira) "was there" and {하나님이시니라} (hananimisinira) "was God", from John 1:1, you can already recognize {계시다} (gyesida) and {-시-} (-si-).') },
  ],
  examples: [
    { text: '할머니께서 집에 계세요.', translit: 'halmeonikkeseo jibe gyeseyo.', gloss: T('Grandmother is at home.') },
    { text: '목사님께서 말씀하십니다.', translit: 'moksanimkkeseo malsseumhasimnida.', gloss: T('The pastor is speaking.') },
    { text: '태초에 말씀이 계시니라', translit: 'taechoe malsseumi gyesinira', gloss: T('In the beginning was the Word.') },
    { text: '예수께서 가라사대 나는 부활이요 생명이니', translit: 'yesukkeseo garasadae naneun buhwariyo saengmyeongini', gloss: T('Jesus said: I am the resurrection and the life.') },
  ],
  tables: [
    { caption: T('Plain and respectful forms'), head: [T('Meaning'), T('Plain'), T('Respectful')], rows: [[T('goes'), '가요 (gayo)', '가세요 (gaseyo)'], [T('reads'), '읽어요 (ilgeoyo)', '읽으세요 (ilgeuseyo)'], [T('is, stays'), '있어요 (isseoyo)', '계세요 (gyeseyo)'], [T('eats'), '먹어요 (meogeoyo)', '드세요 (deuseyo)'], [T('sleeps'), '자요 (jayo)', '주무세요 (jumuseyo)']] },
  ],
  exercise: { kind: 'choose', prompt: T('"My father reads", respectfully, is:'), options: [T('아버지께서 읽으세요'), T('아버지께서 읽어요'), T('아버지께서 읽세요')], answer: 0, explanation: T('Respect shows in the verb with {-으세요} (-euseyo) after a consonant.') },
  exercises: [
    { kind: 'fill', prompt: T('Write the respectful form of {자요} (jayo): 할아버지께서 ___. ("Grandfather is sleeping.")'), answer: '주무세요', hint: T('The dictionary verb is {주무시다} (jumusida).'), explanation: T('{자다} (jada) changes to another word: {주무시다} (jumusida) with {-어요} (-eoyo) gives {주무세요} (jumuseyo).') },
    { kind: 'choose', prompt: T('Of whom should you not speak with {-시-} (-si-)?'), options: [T('of yourself'), T('of your grandfather'), T('of the pastor')], answer: 0, explanation: T('{-시-} (-si-) honors the other person; using it for yourself sounds wrong.') },
    { kind: 'match', prompt: T('Match the plain word with the respectful one.'), pairs: [{ a: '있다', b: '계시다' }, { a: '먹다', b: '드시다' }, { a: '말', b: '말씀' }, { a: '이름', b: '성함' }], answer: [0, 1, 2, 3], explanation: T('Some words change completely in respectful speech.') },
  ],
};
