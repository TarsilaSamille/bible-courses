import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('Everyday verbs'),
  subtitle: T('makan, minum, pergi, datang, tidur'),
  section: T('The verb'),
  bibleRef: ['JHN.11.35', 'MRK.4.39'],
  body: C(`Some verbs are used in their plain form, with no prefix: {makan} "eat", {minum} "drink", {pergi} "go", {datang} "come", {tidur} "sleep", {duduk} "sit", {tahu} "know", {mau} "want".

## Only one form

{saya makan} is "I eat", "I ate" or "I am eating". {dia makan} is "he eats" or "she ate". To make the time clear, add a word: {kemarin} "yesterday", {sekarang} "now", {besok} "tomorrow".

## Two verbs in a row

{mau}, {bisa} "can" and {harus} "must" go before the other verb with nothing in between: {saya mau minum} "I want to drink", {dia harus pergi} "he has to go".

## Giving orders

The plain verb already works as a command. The suffix {-lah} softens it and makes it more solemn: {datanglah} "come". It is the form the Bible prefers.`),
  vocab: [
    V('makan', 'makan', 'to eat'),
    V('minum', 'minum', 'to drink'),
    V('pergi', 'pergi', 'to go'),
    V('datang', 'datang', 'to come'),
    V('tidur', 'tidur', 'to sleep'),
    V('duduk', 'duduk', 'to sit'),
    V('tahu', 'tahu', 'to know'),
    V('mau', 'mau', 'to want'),
    V('bisa', 'bisa', 'can, to be able'),
    V('harus', 'harus', 'must'),
    V('kemarin', 'kemarin', 'yesterday'),
    V('sekarang', 'sekarang', 'now'),
    V('besok', 'besok', 'tomorrow'),
  ],
  rules: [
    { n: '1', text: T('The verb has one form for all persons and tenses.') },
    { n: '2', text: T('{mau}, {bisa} and {harus} come right before the main verb.') },
    { n: '3', text: T('Verb + {-lah} is a solemn command or invitation.') },
  ],
  notes: [
    { label: T('-lah also highlights'), text: T('Outside commands, {-lah} puts focus on the word: {menangislah Yesus} is "Jesus wept", with weight on the verb. It does not mark the past.') },
  ],
  examples: [
    { text: 'Maka menangislah Yesus.', gloss: T('And Jesus wept.') },
    { text: 'Diam! Tenanglah!', gloss: T('Be quiet! Be still!') },
    { text: 'Saya mau makan sekarang.', gloss: T('I want to eat now.') },
    { text: 'Dia tidur kemarin.', gloss: T('He slept yesterday.') },
  ],
  tables: [
    { caption: T('Before the verb'), head: [T('Word'), T('Example'), T('Meaning')], rows: [['mau', 'saya mau tidur', T('I want to sleep')], ['bisa', 'saya bisa datang', T('I can come')], ['harus', 'saya harus pergi', T('I must go')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"Dia makan kemarin" means:'), options: [T('he ate yesterday'), T('he is eating now'), T('he will eat tomorrow')], answer: 0, explanation: T('The past comes from {kemarin}; the verb {makan} does not change.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in "must": "Kamu ___ pergi" ("you must go").'), answer: 'harus', hint: T('It goes before the main verb.'), explanation: T('{harus} goes right before {pergi}, with no other word.') },
    { kind: 'choose', prompt: T('What does {-lah} do in {Tenanglah!}?'), options: [T('makes the command more solemn'), T('marks the past'), T('negates the verb')], answer: 0, explanation: T('{-lah} softens the command and makes it more solemn. It does not indicate the past.') },
    { kind: 'match', prompt: T('Match the verb with its meaning.'), pairs: [{ a: 'datang', b: T('to come') }, { a: 'pergi', b: T('to go') }, { a: 'duduk', b: T('to sit') }, { a: 'tahu', b: T('to know') }], answer: [0, 1, 2, 3], explanation: T('{datang} and {pergi} are opposites: one arrives, the other leaves.') },
  ],
};
