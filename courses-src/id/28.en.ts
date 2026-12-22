import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Reading: the Beatitudes'),
  subtitle: T('Berbahagialah orang yang…'),
  section: T('Readings'),
  bibleRef: ['MAT.5.3-10'],
  body: C(`Eight verses that begin the same way: {Berbahagialah orang yang …}. In six of them (5:4-9) {karena mereka akan …} follows; the first and the last end with {karena merekalah yang empunya Kerajaan Sorga} "for theirs is the kingdom of heaven".

## The first half

{berbahagialah} comes from {bahagia} "happy", with {ber-} and {-lah}, and opens the sentence for emphasis: "blessed are". {orang yang} is "those who": no plural marking, because the context is enough.

## The second half

{karena} "because" and then {mereka akan} "they will". In three of them the verb is passive: {dihibur} "be comforted", {dipuaskan} "be satisfied", {disebut} "be called". The one who acts is God, and the text leaves that unsaid, as the Greek does.

## Expressions

{lemah lembut} "meek": two similar words that together make one idea. {murah hati} "merciful" is literally "generous of heart"; {suci hati} is "pure of heart".`),
  vocab: [
    V('bahagia', 'bahagia', 'happy'),
    V('berdukacita', 'dukacita', 'to mourn'),
    V('lemah lembut', 'lembut', 'meek, gentle'),
    V('haus', 'haus', 'thirsty'),
    V('murah hati', 'murah', 'merciful'),
    V('suci', 'suci', 'pure, holy'),
    V('damai', 'damai', 'peace'),
    V('disebut', 'sebut', 'to be called'),
    V('memiliki', 'milik', 'to possess'),
    V('beroleh', 'oleh', 'to obtain'),
  ],
  rules: [
    { n: '1', text: T('{orang yang} + verb or adjective = "those who".') },
    { n: '2', text: T('Passive without {oleh}: the doer is understood.') },
    { n: '3', text: T('{akan} before the verb keeps the promise in the future.') },
  ],
  notes: [
    { label: T('Hati in expressions'), text: T('{hati} "heart" appears in many: {rendah hati} "humble", {sakit hati} "hurt, offended", {hati-hati} "be careful!".') },
  ],
  examples: [
    { text: 'Berbahagialah orang yang berdukacita, karena mereka akan dihibur.', gloss: T('Blessed are those who mourn, for they will be comforted.') },
    { text: 'Berbahagialah orang yang lemah lembut', gloss: T('Blessed are the meek') },
    { text: 'karena mereka akan melihat Allah', gloss: T('For they will see God.') },
  ],
  tables: [
    { caption: T('The promises'), head: [T('Who'), T('Promise'), T('Voice')], rows: [['yang berdukacita', 'akan dihibur', T('passive')], ['yang lemah lembut', 'akan memiliki bumi', T('active')], ['yang lapar dan haus', 'akan dipuaskan', T('passive')], ['yang suci hatinya', 'akan melihat Allah', T('active')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In {mereka akan dihibur}, who comforts?'), options: [T('they themselves'), T('God, without being named'), T('the disciples')], answer: 1, explanation: T('A passive without {oleh} hides the doer, and in the Bible this usually points to God.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Berbahagialah ___ yang membawa damai".'), answer: 'orang', hint: T('"Person".'), explanation: T('{orang yang} is "those who", the pattern of all the Beatitudes.') },
    { kind: 'choose', prompt: T('{murah hati} is:'), options: [T('sad'), T('merciful'), T('cheap')], answer: 1, explanation: T('{murah} alone can be "cheap", but with {hati} it is "generous of heart".') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'lapar', b: T('hungry') }, { a: 'haus', b: T('thirsty') }, { a: 'damai', b: T('peace') }, { a: 'suci', b: T('pure') }], answer: [0, 1, 2, 3], explanation: T('All four are in Matthew 5:6-9.') },
  ],
};
