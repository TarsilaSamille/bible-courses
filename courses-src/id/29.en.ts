import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Reading: 1 Corinthians 13'),
  subtitle: T('Kasih itu sabar'),
  section: T('Readings'),
  bibleRef: ['1CO.13.4-7', '1CO.13.13'],
  body: C(`The love chapter practices the sentence without "to be" and negation.

## Kasih itu sabar

{kasih} is "love", the love that gives itself. {itu} presents it as the topic: "love is patient". Nothing goes between {kasih itu} and {sabar}.

## The list of what it is not

Verse 4 continues with {tidak}, because verbs and adjectives follow: {tidak cemburu} "is not jealous", {tidak sombong} "is not proud". {memegahkan diri} is "boast"; {diri} is "oneself".

## The three that remain

Verse 13 counts them: {iman, pengharapan dan kasih}. {iman} is "faith". {pengharapan} is "hope", from {harap} "hope" with {peN-…-an}. And the final comparison uses {paling besar} "the greatest", with {ialah} "is", a cousin of {adalah}.

## kasih and cinta

{cinta} is love in general, including romantic love. {kasih} is the Bible's usual word for God's love and love for one's neighbor.`),
  vocab: [
    V('kasih', 'kasih', 'love (self-giving)'),
    V('sabar', 'sabar', 'patient'),
    V('cemburu', 'cemburu', 'jealous'),
    V('sombong', 'sombong', 'proud'),
    V('diri', 'diri', 'oneself'),
    V('iman', 'iman', 'faith'),
    V('pengharapan', 'harap', 'hope'),
    V('ialah', 'ialah', 'is'),
    V('yaitu', 'yaitu', 'namely'),
  ],
  rules: [
    { n: '1', text: T('Noun + {itu} + adjective: a full sentence, with no "is".') },
    { n: '2', text: T('Adjectives are negated with {tidak}.') },
    { n: '3', text: T('{ialah} links two nouns, like {adalah}.') },
  ],
  notes: [
    { label: T('Diri'), text: T('{diri} makes the reflexive: {diri sendiri} "oneself", {dirimu} "yourself", as in "love your neighbor as yourself".') },
  ],
  examples: [
    { text: 'Kasih itu sabar; kasih itu murah hati', gloss: T('Love is patient, love is kind.') },
    { text: 'yaitu iman, pengharapan dan kasih', gloss: T('faith, hope and love') },
    { text: 'Allah adalah kasih.', gloss: T('God is love.') },
  ],
  tables: [
    { caption: T('Love is, love is not'), head: [T('Is'), T('Is not')], rows: [[T('sabar (patient)'), T('tidak cemburu (not jealous)')], [T('murah hati (kind)'), T('tidak sombong (not proud)')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"Love is patient": which is right?'), options: [T('Kasih adalah sabar'), T('Kasih bukan sabar'), T('Kasih itu sabar')], answer: 2, explanation: T('{adalah} is not used before an adjective.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Kasih itu ___ sombong" ("love is not proud").'), answer: 'tidak', hint: T('{sombong} is an adjective.'), explanation: T('Adjectives and verbs are negated with {tidak}.') },
    { kind: 'choose', prompt: T('{pengharapan} comes from:'), options: [T('harapan'), T('hara'), T('harap')], answer: 2, explanation: T('The pattern is {peN-…-an}, and the root is in the middle.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'iman', b: T('faith') }, { a: 'pengharapan', b: T('hope') }, { a: 'kasih', b: T('love') }, { a: 'sabar', b: T('patient') }], answer: [0, 1, 2, 3], explanation: T('The first three are the ones that remain, in verse 13.') },
  ],
};
