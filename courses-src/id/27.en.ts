import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Reading: Psalm 23'),
  subtitle: T('Tuhan adalah gembalaku'),
  section: T('Readings'),
  bibleRef: ['PSA.23.1-6'],
  body: C(`The psalm is short and full of {-ku}: {gembalaku} "my shepherd", {jiwaku} "my soul", {kepalaku} "my head".

## What God does

The verbs have {meN-} or another active form, with {Ia} as subject: {Ia membaringkan aku} "he makes me lie down", {Ia membimbing aku} "he guides me", {Ia menyegarkan jiwaku} "he refreshes my soul". Two of them have {-kan}, which here causes a state: {baring} "lie down", {segar} "fresh".

## From "he" to "you"

In verse 4 the psalmist stops speaking about God and starts speaking to him: {Engkau besertaku} "you are with me". {gada-Mu} and {tongkat-Mu} are "your rod" and "your staff".

## takkan

{takkan} is the short form of {tidak akan}: {takkan kekurangan aku} "I shall not want". {kekurangan} comes from {kurang} "lack, less".`),
  vocab: [
    V('gembalaku', 'gembala', 'my shepherd'),
    V('jiwaku', 'jiwa', 'my soul'),
    V('membaringkan', 'baring', 'to make lie down'),
    V('membimbing', 'bimbing', 'to guide'),
    V('menyegarkan', 'segar', 'to refresh'),
    V('menuntun', 'tuntun', 'to lead'),
    V('bahaya', 'bahaya', 'danger'),
    V('tongkat', 'tongkat', 'staff'),
    V('takkan', 'takkan', 'will not'),
    V('minyak', 'minyak', 'oil'),
  ],
  rules: [
    { n: '1', text: T('{-ku} attaches to what is mine.') },
    { n: '2', text: T('{-kan} with a state: make it so.') },
    { n: '3', text: T('{takkan} = {tidak akan}, in literary style.') },
  ],
  notes: [
    { label: T('Beserta'), text: T('{beserta} is "together with", and {besertaku} is "with me". In today\'s speech people say {bersama saya}.') },
  ],
  examples: [
    { text: 'Ia menyegarkan jiwaku.', gloss: T('He refreshes my soul.') },
    { text: 'aku tidak takut bahaya, sebab Engkau besertaku', gloss: T('I fear no danger, for you are with me.') },
    { text: 'aku akan diam dalam rumah Tuhan sepanjang masa', gloss: T('I will dwell in the house of the Lord forever.') },
  ],
  tables: [
    { caption: T('Verbs in the psalm'), head: [T('Form'), T('Root'), T('Meaning')], rows: [['membaringkan', 'baring', T('make lie down')], ['membimbing', 'bimbing', T('guide')], ['menyegarkan', 'segar', T('refresh')], ['menuntun', 'tuntun', T('lead')]] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the root of {menuntun}?'), options: [T('tuntun'), T('nuntun'), T('untun')], answer: 0, explanation: T('The t drops after {meN-}, so the root begins with t.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in "my soul", from {jiwa}: "Ia menyegarkan ___" ("he refreshes my soul").'), answer: 'jiwaku', hint: T('The owner attaches to the end of the word.'), explanation: T('{-ku} joins the word: {jiwaku}.') },
    { kind: 'choose', prompt: T('What changes in verse 4?'), options: [T('the psalmist starts speaking to God'), T('God starts speaking'), T('the psalmist speaks to the enemy')], answer: 0, explanation: T('{Ia} "he" gives way to {Engkau} "you".') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'jiwaku', b: T('my soul') }, { a: 'kepalaku', b: T('my head') }, { a: 'tongkat-Mu', b: T('your staff') }, { a: 'nama-Nya', b: T('his name') }], answer: [0, 1, 2, 3], explanation: T('The end of the word tells whose it is.') },
  ],
};
