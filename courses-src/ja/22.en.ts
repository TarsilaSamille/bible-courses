import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Telling what someone said'),
  subtitle: T('と言う (to iu), と思う (to omou)'),
  section: T('The sentence'),
  bibleRef: ['GEN.1.3', 'JHN.14.6', 'MAT.9.9'],
  body: C(`To quote, Japanese puts the particle {と} (to) right after the quoted words, and then comes the verb of saying.

## Exact words

Speech goes between {「」}, the Japanese quotation marks: {「光あれ」と言われた} ("Hikari are" to iwareta) "he said: let there be light". First the speech, then {と}, then the verb.

## The meaning, without quotation marks

{来ると言った} (kuru to itta) is "he said he is coming" or "he said he would come". The verb inside stays in the plain form and in the time in which the person spoke. English changes "is coming" to "would come"; in Japanese {来る} (kuru) does not change.

## Thinking and calling

{と} also serves for thoughts: {来ると思う} (kuru to omou) "I think he is coming". And for names: {ヨハネと呼ぶ} (Yohane to yobu) "to call him John".

## A habit of the Bible

Often the verb comes before the speech: {イエスは言われた} (Iesu wa iwareta) and then {「…」}. If the sentence does not go on after the quotation marks, {と} does not appear.

## Called

{という} (to iu) before a noun is "called": {マタイという人} (Matai to iu hito) "a man called Matthew".`),
  vocab: [
    V('と', 'と', 'to, marks what is quoted'),
    V('言う', '言う', 'iu, to say'),
    V('思う', '思う', 'omou, to think'),
    V('答える', '答える', 'kotaeru, to answer'),
    V('聞く', '聞く', 'kiku, to hear, to ask'),
    V('書く', '書く', 'kaku, to write'),
    V('従う', '従う', 'shitagau, to follow'),
    V('真理', '真理', 'shinri, truth'),
  ],
  rules: [
    { n: '1', text: T('Speech + {と} (to) + verb of saying.') },
    { n: '2', text: T('The verb inside stays in the time of the original words.') },
    { n: '3', text: T('Noun + {という} (to iu) + noun: "called".') },
  ],
  notes: [
    { label: T('{だ} (da) before {と} (to)'), text: T('If the quoted sentence ends in a noun, it keeps {だ} (da): {水だと思う} (mizu da to omou) "I think it is water".') },
  ],
  examples: [
    { text: '神は「光あれ」と言われた', translit: 'Kami wa "Hikari are" to iwareta.', gloss: T('God said, "Let there be light".') },
    { text: 'イエスは彼に言われた、「わたしは道であり、真理であり、命である…」', translit: 'Iesu wa kare ni iwareta, "Watashi wa michi de ari, shinri de ari, inochi de aru…"', gloss: T('Jesus said to him, "I am the way, the truth and the life".') },
    { text: 'マタイという人', translit: 'Matai to iu hito', gloss: T('A man called Matthew.') },
  ],
  tables: [
    { caption: T('Verbs with と (to)'), head: [T('Phrase'), T('Reading'), T('Meaning')], rows: [['と言う', 'to iu', T('to say that')], ['と思う', 'to omou', T('to think that')], ['と答える', 'to kotaeru', T('to answer that')], ['と呼ぶ', 'to yobu', T('to call')], ['と書く', 'to kaku', T('to write that')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Yesterday John said "I will come". How do you report it?'), options: [T('ヨハネは来たと言った (Yohane wa kita to itta)'), T('ヨハネは来ると言った (Yohane wa kuru to itta)'), T('ヨハネは来る言ったと (Yohane wa kuru itta to)')], answer: 1, explanation: T('The quoted verb stays in the time of the original words: {来る} (kuru). With {来た} (kita) it would be "he said he came".') },
  exercises: [
    { kind: 'fill', prompt: T('God said "let there be light": {「光あれ」} ("Hikari are") ___ {言われた} (iwareta). One hiragana letter.'), answer: 'と', hint: T('It is the particle that closes the quotation.'), explanation: T('{と} (to) comes right after the speech, before the verb of saying.') },
    { kind: 'choose', prompt: T('How do you say "I think it is water"?'), options: [T('水を思う (mizu o omou)'), T('水だと思う (mizu da to omou)'), T('水だ思うと (mizu da omou to)')], answer: 1, explanation: T('First the thought with {だ} (da), then {と} (to), then {思う} (omou).') },
    { kind: 'match', prompt: T('Match the phrase with its meaning.'), pairs: [{ a: 'と言う (to iu)', b: T('to say that') }, { a: 'と思う (to omou)', b: T('to think that') }, { a: 'と呼ぶ (to yobu)', b: T('to call') }, { a: 'と答える (to kotaeru)', b: T('to answer that') }], answer: [0, 1, 2, 3], explanation: T('In all of them, {と} (to) shows where the words or the thought end.') },
  ],
};
