import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Reading: the shepherd psalm'),
  subtitle: T('Господь — Пастырь мой'),
  section: T('Readings'),
  bibleRef: ['PSA.22.1-6'],
  body: C(`"The Lord is my shepherd" is Psalm 23 in many Bibles. In the Synodal, which follows the Greek numbering, it is Psalm 22.

## Verse 1

{Господь — Пастырь мой} has no verb: the dash takes the place of "is". {не буду нуждаться} is imperfective future, and {ни в чем} is "in nothing", with the preposition in the middle.

## Verses 2 and 3

{покоит}, {водит}, {подкрепляет}, {направляет} are in the imperfective present: what the shepherd does as a habit. {водит} is the verb of many trips, not {ведёт}. {к водам тихим} is dative plural.

## Verse 4

{Если я пойду} is perfective future, "if I go". {долиною} is an old instrumental and shows the way one passes through. {не убоюсь зла}: the verb of fearing takes the genitive. The reason comes with {потому что Ты со мной}.

## Verses 5 and 6

The text moves to the perfective past: {Ты приготовил} "you have prepared", {умастил} "you have anointed". {елеем} "with oil" is instrumental. {да сопровождают} is a wish: "may they accompany me". {я пребуду} "I will remain" is perfective future, and {в доме Господнем} is prepositional.`),
  vocab: [
    V('тихий', 'тихий', 'quiet'),
    V('долина', 'долина', 'valley'),
    V('тень', 'тень', 'shadow'),
    V('убояться', 'убояться', 'to fear (perfective)'),
    V('посох', 'посох', 'staff'),
    V('трапеза', 'трапеза', 'table, meal'),
    V('чаша', 'чаша', 'cup'),
    V('елей', 'елей', 'oil (for anointing)'),
    V('благость', 'благость', 'goodness'),
    V('милость', 'милость', 'mercy'),
    V('сопровождать', 'сопровождать', 'to accompany'),
  ],
  rules: [
    { n: '1', text: T('Imperfective present for a habit: {водит}, {направляет}.') },
    { n: '2', text: T('Instrumental with no preposition for the way or the means: {долиною}, {елеем}.') },
    { n: '3', text: T('{убояться}, like {бояться}, takes the genitive: {зла}.') },
  ],
  notes: [
    { label: T('"Of the Lord" as an adjective'), text: T('{Господнем} comes from the adjective {Господень} "of the Lord", and {Божий} is "of God". The Synodal often uses these adjectives where the translation has "of".') },
  ],
  examples: [
    { text: 'Господь — Пастырь мой; я ни в чем не буду нуждаться', translit: 'Gospod’ — Pastɨr’ moy; ya ni v chem ne budu nuzhdat’sya', gloss: T('The Lord is my shepherd; I will be in need of nothing.') },
    { text: 'не убоюсь зла, потому что Ты со мной', translit: 'ne uboyus’ zla, potomu chto Tɨ so mnoy', gloss: T('I will fear no evil, because you are with me.') },
    { text: 'Ты приготовил предо мною трапезу', translit: 'Tɨ prigotovil predo mnoyu trapezu', gloss: T('You have prepared a table before me.') },
    { text: 'я пребуду в доме Господнем многие дни', translit: 'ya prebudu v dome Gospodnem mnogiye dni', gloss: T('I will remain in the house of the Lord many days.') },
  ],
  tables: [
    { caption: T('The verbs of the psalm'), head: [T('Text'), T('Tense'), T('Aspect')], rows: [['не буду нуждаться', T('future'), T('imperfective')], ['водит', T('present'), T('imperfective')], ['пойду', T('future'), T('perfective')], ['не убоюсь', T('future'), T('perfective')], ['приготовил', T('past'), T('perfective')], ['пребуду', T('future'), T('perfective')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Why does verse 2 say {водит} and not {ведёт}?'), options: [T('it speaks of a finished action'), T('it speaks of what he does habitually'), T('the subject is feminine')], answer: 1, explanation: T('{водить} is the habitual partner of {вести}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {зло}: "не убоюсь ___".'), answer: 'зла', hint: T('Verbs of fearing take the genitive.'), explanation: T('The neuter genitive ends in {-а}: {зло}, {зла}.') },
    { kind: 'choose', prompt: T('In {я пойду долиною}, the instrumental shows:'), options: [T('whose the valley is'), T('the way one passes through'), T('to whom one goes')], answer: 1, explanation: T('The instrumental with no preposition can tell the way: "through the valley".') },
    { kind: 'match', prompt: T('Match the phrase with the case of its noun.'), pairs: [{ a: 'к водам', b: T('dative plural') }, { a: 'душу мою', b: T('accusative singular') }, { a: 'елеем', b: 'instrumental singular' }, { a: 'в доме', b: T('prepositional singular') }], answer: [0, 1, 2, 3], explanation: T('Preposition and ending together show the case.') },
  ],
};
