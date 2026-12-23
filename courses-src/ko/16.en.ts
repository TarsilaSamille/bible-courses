import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('This, that and question words'),
  subtitle: T('이것, 그것, 저것, 누구, 무엇'),
  section: T('Pronouns'),
  bibleRef: ['LUK.22.19', 'ROM.8.31', 'JHN.1.38'],
  body: C(`Korean separates three distances, where English has only "this" and "that".

## Three distances

{이} (i) is near the speaker, {그} (geu) is near the listener or already known in the conversation, {저} (jeo) is far from both. They come before the noun: {이 책} (i chaek) "this book", {그 사람} (geu saram) "that person", {저 산} (jeo san) "that mountain over there".

## Thing and place

With {것} (geot) "thing" we get {이것} (igeot) "this", {그것} (geugeot) "that", {저것} (jeogeot) "that over there". For places there are {여기} (yeogi) "here", {거기} (geogi) "there, near you", {저기} (jeogi) "over there".

## Question words

{누구} (nugu) "who", {무엇} (mueot) "what", {어디} (eodi) "where", {언제} (eonje) "when", {왜} (wae) "why". In speech, {무엇} usually becomes {뭐} (mwo). With the subject particle, "who" is {누가} (nuga).

## They stay in the place of the answer

The question word does not move to the start of the sentence. It stands where the answer would be: {지금 뭐를 읽어요?} (jigeum mworeul ilgeoyo?) "what are you reading now?".`),
  vocab: [
    V('이것', '이것', 'this'),
    V('그것', '그것', 'that'),
    V('저것', '저것', 'that over there'),
    V('여기', '여기', 'here'),
    V('거기', '거기', 'there'),
    V('누구', '누구', 'who'),
    V('무엇', '무엇', 'what'),
    V('언제', '언제', 'when'),
    V('왜', '왜', 'why'),
    V('몸', '몸', 'body'),
  ],
  rules: [
    { n: '1', text: T('{이} near me, {그} near you, {저} far from us.') },
    { n: '2', text: T('"Who" as subject is {누가}.') },
    { n: '3', text: T('The question word stays in the place of the answer.') },
  ],
  notes: [
    { label: T('Topic and subject in one sentence'), text: T('A sentence can have both: {저는 책이 있어요} (jeoneun chaegi isseoyo) "I have a book", literally "as for me, a book exists". The same happens with {좋다} (jota) and with {필요하다} (piryohada) "be needed": {저는 물이 필요해요} (jeoneun muri piryohaeyo) "I need water".') },
  ],
  examples: [
    { text: '이것은 너희를 위하여 주는 내 몸이라', translit: 'igeoseun neohuireul wihayeo juneun nae momira', gloss: T('This is my body, which I give for you.') },
    { text: '누가 우리를 대적하리요', translit: 'nuga urireul daejeokariyo', gloss: T('Who will oppose us?') },
    { text: '무엇을 구하느냐', translit: 'mueoseul guhaneunya', gloss: T('What are you seeking?') },
    { text: '교회가 어디에 있어요?', translit: 'gyohoega eodie isseoyo?', gloss: T('Where is the church?') },
  ],
  tables: [
    { caption: T('The three distances'), head: [T('Distance'), T('Before a noun'), T('Thing'), T('Place')], rows: [[T('near me'), '이 (i)', '이것 (igeot)', '여기 (yeogi)'], [T('near you'), '그 (geu)', '그것 (geugeot)', '거기 (geogi)'], [T('far from both'), '저 (jeo)', '저것 (jeogeot)', '저기 (jeogi)']] },
  ],
  exercise: { kind: 'choose', prompt: T('The book is in the hand of the person listening to you. You say:'), options: [T('이 책'), T('그 책'), T('저 책')], answer: 1, explanation: T('{그} (geu) points to what is near the listener.') },
  exercises: [
    { kind: 'fill', prompt: T('Write "who" together with the subject particle: ___ 왔어요? ("Who came?")'), answer: '누가', hint: T('{누구} (nugu) loses a syllable before {가} (ga).'), explanation: T('The subject form of {누구} (nugu) is {누가} (nuga).') },
    { kind: 'choose', prompt: T('Which question has the natural order?'), options: [T('뭐를 먹어요 친구가?'), T('친구가 뭐를 먹어요?'), T('먹어요 친구가 뭐를?')], answer: 1, explanation: T('The word {뭐} (mwo) stays in the object\'s place, before the verb, and the verb closes the sentence.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: '어디', b: T('where') }, { a: '언제', b: T('when') }, { a: '왜', b: T('why') }, { a: '무엇', b: T('what') }], answer: [0, 1, 2, 3], explanation: T('They are the most used question words, and none of them moves in the sentence.') },
  ],
};
