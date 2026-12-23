import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Two verbs together: to or -ing'),
  subtitle: T('want to go, stop teaching, in order to save'),
  section: T('The verb'),
  bibleRef: ['LUK.19.10', 'ACT.5.42', 'PHP.1.21'],
  body: C(`When one verb follows another, the second takes {to} or {-ing}. The first verb decides.

## With to

{want}, {hope}, {decide} "make up one's mind", {promise}, {learn}, {need}: {I want to pray}, {he promised to come}.

## With -ing

{enjoy} "take pleasure in", {finish}, {avoid} "keep away from", {keep} in the sense of "continue": {they finished eating}. The same happens after a preposition: {without speaking}.

## Both

{begin}, {start} and {like} accept both, with little difference. With {stop} the meaning changes: {he stopped talking} "he became silent"; {he stopped to talk} "he stood still in order to talk".

## For what purpose

{to} + base form also tells the purpose: {he came to save} "saving was his aim". We do not use {for to} today.

## Wanting someone to act

{want} + person + {to}: {I want you to stay} "my wish is that you stay". English does not use {that} here.

## The verb as a subject

The form in {-ing} can work as a noun: {Praying is good}.`),
  vocab: [
    V('want', 'want', 'to wish for'),
    V('hope', 'hope', 'to wish and trust that'),
    V('decide', 'decide', 'to make up one\'s mind'),
    V('promise', 'promise', 'to give one\'s word'),
    V('enjoy', 'enjoy', 'to take pleasure in'),
    V('finish', 'finish', 'to bring to an end'),
    V('avoid', 'avoid', 'to keep away from'),
    V('stop', 'stop', 'to come to an end; to stand still'),
    V('save', 'save', 'to rescue'),
    V('lost', 'lose', 'that cannot be found'),
    V('cease', 'cease', 'to stop (formal)'),
  ],
  rules: [
    { n: '1', text: T('{want}, {hope}, {decide}, {promise} + {to}.') },
    { n: '2', text: T('{enjoy}, {finish}, {avoid} and prepositions + {-ing}.') },
    { n: '3', text: T('A wish about someone else: {I want you to} + base form.') },
  ],
  notes: [
    { label: T('cease in the KJV'), text: T('In Acts 5:42, {they ceased not to teach} means that they went on teaching. In today\'s English: {they did not stop teaching}.') },
  ],
  examples: [
    { text: 'For the Son of man is come to seek and to save that which was lost', gloss: T('The Son of man came in order to look for the lost and rescue them.') },
    { text: 'they ceased not to teach and preach Jesus Christ', gloss: T('They went on teaching and preaching Jesus Christ.') },
    { text: 'For to me to live is Christ, and to die is gain', gloss: T('For me, life means Christ, and death is profit.') },
    { text: 'I want them to hear this.', gloss: T('My wish is that they hear this.') },
  ],
  tables: [
    { caption: T('The second verb'), head: [T('First verb'), T('Second'), T('Example')], rows: [['want, hope, decide', 'to', 'I hope to see you.'], ['enjoy, finish, avoid', '-ing', 'I enjoy reading.'], ['begin, start, like', 'to, -ing', 'It began to rain. It began raining.'], ['can, must, will', 'base', 'I must go.']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('I want you to stay.'), T('I want that you stay.'), T('I want you staying to.')], answer: 0, explanation: T('{want} takes the person and then {to} + base form.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with the right form of {read}: "She enjoys ___".'), answer: 'reading', hint: T('One word, without {to}.'), explanation: T('{enjoy} takes the next verb in {-ing}.') },
    { kind: 'choose', prompt: T('{He stopped to talk} means that he:'), options: [T('stood still in order to speak'), T('became silent'), T('talked without a pause')], answer: 0, explanation: T('{to talk} tells why he stopped. To become silent would be {stopped talking}.') },
    { kind: 'match', prompt: T('Match the beginning with the end.'), pairs: [{ a: 'She decided', b: 'to leave' }, { a: 'She finished', b: 'eating' }, { a: 'She must', b: 'go now' }], answer: [0, 1, 2], explanation: T('{decide} takes {to}, {finish} takes {-ing}, and a modal takes the base form.') },
  ],
};
