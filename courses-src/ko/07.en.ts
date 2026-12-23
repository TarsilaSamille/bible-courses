import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('The tone of the verb: three endings'),
  subtitle: T('가요, 갑니다, 간다'),
  section: T('The verb'),
  bibleRef: ['JHN.1.1', 'JHN.1.4', 'JHN.14.6'],
  body: C(`In Korean, the end of the verb shows the tone of the conversation. The same action, "go", can have three endings, depending on who is listening.

## The polite everyday tone

This is the ending you already know: {가요} (gayo), {먹어요} (meogeoyo). It works in a shop, in the street, with colleagues.

## The formal tone

Speeches, news, church services and presentations use {-습니다} (-seumnida) after a consonant and {-ㅂ니다} (-mnida) after a vowel: {먹습니다} (meokseumnida), {갑니다} (gamnida). The question changes {다} (da) into {까} (kka): {갑니까?} (gamnikka?).

## The tone of books

Newspapers, books and diaries use {-다} (-da). Action verbs have {-ㄴ다} (-nda) after a vowel and {-는다} (-neunda) after a consonant: {간다} (ganda), {먹는다} (meongneunda).

## The verb "to be"

"To be" is {이다} (ida) and it attaches to the noun. In the polite tone: {책이에요} (chaegieyo) "it is a book", after a consonant, and {친구예요} (chinguyeyo) "it is a friend", after a vowel. In the formal tone: {책입니다} (chaegimnida). In the tone of books: {책이다} (chaegida).`),
  vocab: [
    V('이다', '이다', 'to be'),
    V('갑니다', '가다', 'goes (formal)'),
    V('먹습니다', '먹다', 'eats (formal)'),
    V('말하다', '말하다', 'to speak, to say'),
    V('배우다', '배우다', 'to learn'),
    V('길', '길', 'way, road'),
    V('진리', '진리', 'truth'),
    V('생명', '생명', 'life'),
    V('한국어', '한국어', 'Korean language'),
    V('성경', '성경', 'Bible'),
  ],
  rules: [
    { n: '1', text: T('Everyday: {-아요/-어요}. Formal: {-ㅂ니다/-습니다}. Books: {-다}.') },
    { n: '2', text: T('{-습니다} after a consonant, {-ㅂ니다} after a vowel.') },
    { n: '3', text: T('Polite "to be": {-이에요} after a consonant, {-예요} after a vowel.') },
  ],
  notes: [
    { label: T('The tone of the older Bible'), text: T('The KRV version, from 1961, uses solemn endings that do not belong to today\'s conversation: {-라} (-ra) and {-니라} (-nira). {빛이라} (bichira) is the same as {빛이다} (bichida), "it is the light". Learn to recognize them, not to speak like that.') },
  ],
  examples: [
    { text: '저는 한국어를 배웁니다.', translit: 'jeoneun hangugeoreul baeumnida.', gloss: T('I am learning Korean.') },
    { text: '이 생명은 사람들의 빛이라', translit: 'i saengmyeongeun saramdeurui bichira', gloss: T('This life is the light of people.') },
    { text: '내가 곧 길이요 진리요 생명이니', translit: 'naega got giriyo jilliyo saengmyeongini', gloss: T('I am the way, the truth and the life.') },
  ],
  tables: [
    { caption: T('The three tones in the present'), head: [T('Verb'), T('Everyday'), 'Formal', T('Books')], rows: [['가다 (gada)', '가요 (gayo)', '갑니다 (gamnida)', '간다 (ganda)'], ['먹다 (meokda)', '먹어요 (meogeoyo)', '먹습니다 (meokseumnida)', '먹는다 (meongneunda)'], ['하다 (hada)', '해요 (haeyo)', '합니다 (hamnida)', '한다 (handa)'], ['책이다 (chaegida)', '책이에요 (chaegieyo)', '책입니다 (chaegimnida)', '책이다 (chaegida)']] },
  ],
  exercise: { kind: 'choose', prompt: T('In a formal speech, "(I) read" is:'), options: [T('읽는다'), T('읽습니다'), T('읽어요')], answer: 1, explanation: T('{-습니다} (-seumnida) is the formal ending after a consonant. {읽는다} (ingneunda) belongs to books and {읽어요} (ilgeoyo) to everyday talk.') },
  exercises: [
    { kind: 'fill', prompt: T('Write {오다} (oda) "come" in the formal tone: 친구가 ___. ("The friend comes.")'), answer: '옵니다', hint: T('The stem ends in a vowel.'), explanation: T('After a vowel, {ㅂ} (p) goes under the stem and {니다} (nida) follows: {옵니다} (omnida).') },
    { kind: 'choose', prompt: T('How do you say "it is a friend" in the everyday tone?'), options: [T('친구이에요'), T('친구예요'), T('친구입니다')], answer: 1, explanation: T('{친구} (chingu) ends in a vowel and takes {예요} (yeyo). {친구입니다} (chinguimnida) is correct, but formal.') },
    { kind: 'match', prompt: T('Match the form with its tone.'), pairs: [{ a: '가요', b: T('everyday talk') }, { a: '갑니다', b: T('formal speech') }, { a: '간다', b: T('book or diary') }], answer: [0, 1, 2], explanation: T('The action is the same; only the relation with the listener or reader changes.') },
  ],
};
