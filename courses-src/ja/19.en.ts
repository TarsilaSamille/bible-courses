import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Asking questions'),
  subtitle: T('だれですか (dare desu ka)'),
  section: T('The verb'),
  bibleRef: ['JHN.21.17', 'JHN.20.15', 'MAT.2.2'],
  body: C(`To ask a question, Japanese does not change the word order. You just put {か} (ka) at the end.

## Yes or no

{これは水です} (kore wa mizu desu) is "this is water". {これは水ですか} (kore wa mizu desu ka) is "is this water?". Formal writing ends with a full stop and does not need a question mark.

## With a question word

The question word stands where the answer would be. {だれ} (dare) "who", {何} (nani) "what", {どこ} (doko) "where", {いつ} (itsu) "when", {なぜ} (naze) "why". So {だれを見ましたか} (dare o mimashita ka) is "whom did you see?".

## In the Bible

You find {か} right after the plain verb, or {のか} (no ka), which asks for an explanation: {なぜ泣いているのか} (naze naite iru no ka) "why are you crying?".

## Answering

{はい} (hai) is "yes" and {いいえ} (iie) is "no". Often the verb is repeated: {行きますか} (ikimasu ka) "are you going?" gets {はい、行きます} (hai, ikimasu) "yes, I am".`),
  vocab: [
    V('か', 'か', 'ka, marks a question'),
    V('何', '何', 'nani, what'),
    V('いつ', 'いつ', 'itsu, when'),
    V('なぜ', 'なぜ', 'naze, why'),
    V('はい', 'はい', 'hai, yes'),
    V('いいえ', 'いいえ', 'iie, no'),
    V('女', '女', 'onna, woman'),
    V('泣く', '泣く', 'naku, to cry, to weep'),
    V('王', '王', 'ō, king'),
  ],
  rules: [
    { n: '1', text: T('Question: sentence + {か} (ka).') },
    { n: '2', text: T('The question word stands where the answer would be.') },
    { n: '3', text: T('{のか} (no ka) asks for an explanation.') },
  ],
  notes: [
    { label: T('{はい} (hai) to a negative question'), text: T('{はい} (hai) means "it is as you said". To {知りませんか} (shirimasen ka) "don\'t you know?", the answer {はい、知りません} (hai, shirimasen) is "that\'s right, I don\'t".') },
  ],
  examples: [
    { text: 'わたしを愛するか', translit: 'Watashi o aisuru ka.', gloss: T('Do you love me?') },
    { text: '女よ、なぜ泣いているのか。だれを捜しているのか', translit: 'Onna yo, naze naite iru no ka. Dare o sagashite iru no ka.', gloss: T('Woman, why are you crying? Whom are you looking for?') },
    { text: 'どこにおられますか', translit: 'Doko ni oraremasu ka.', gloss: T('Where is he?') },
  ],
  tables: [
    { caption: T('Question words'), head: [T('Japanese'), T('Reading'), T('Meaning')], rows: [['だれ', 'dare', T('who')], ['何', 'nani', T('what')], ['どこ', 'doko', T('where')], ['いつ', 'itsu', T('when')], ['なぜ', 'naze', T('why')], ['どう', 'dō', T('how')]] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you ask "is this water?"?'), options: [T('ですかこれは水 (desu ka kore wa mizu)'), T('これは水ですか (kore wa mizu desu ka)'), T('これは水です (kore wa mizu desu)')], answer: 1, explanation: T('The order does not change; {か} (ka) goes at the end.') },
  exercises: [
    { kind: 'fill', prompt: T('"Are you going?": {行きます} (ikimasu) ___. One hiragana letter.'), answer: 'か', hint: T('It closes the sentence and marks the question.'), explanation: T('{か} (ka) at the end turns the statement into a question.') },
    { kind: 'choose', prompt: T('Someone is asked {知りませんか} (shirimasen ka) and says {はい、知りません} (hai, shirimasen). What does this person mean?'), options: [T('that they know'), T('that they do not know'), T('that they are not going')], answer: 1, explanation: T('{はい} (hai) confirms the negative sentence: that\'s right, I don\'t know.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'だれ (dare)', b: T('who') }, { a: 'どこ (doko)', b: T('where') }, { a: 'いつ (itsu)', b: T('when') }, { a: 'なぜ (naze)', b: T('why') }], answer: [0, 1, 2, 3], explanation: T('They all stand where the answer would be.') },
  ],
};
