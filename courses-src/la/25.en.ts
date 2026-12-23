import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Reading: 1 Corinthians 13'),
  subtitle: T('Caritas patiens est, benigna est'),
  section: T('Readings from the Vulgate'),
  bibleRef: ['1CO.13.1', '1CO.13.4-8', '1CO.13.11-13'],
  body: C(`The chapter has three parts: a series of "ifs", a list of short verbs and a comparison between now and later.

## Verse 1

{Si linguis hominum loquar}: {loquar} is the subjunctive of the deponent {loquor}. {linguis} is an ablative of instrument, "with the tongues". {habeam} is subjunctive too, and {caritatem} is its object. {factus sum velut æs sonans}: "I have become like sounding bronze". {æs} is neuter singular.

## Verses 4 to 8

{Caritas patiens est}: {patiens} is a participle used as an adjective, "patient". In verse 7, {omnia} is the direct object of four verbs: {suffert}, {credit}, {sperat}, {sustinet}. {numquam excidit} is "never fails".

## Verse 11

{Cum essem parvulus} opens the memory. The imperfects {loquebar}, {sapiebam}, {cogitabam} show habit. The perfect {evacuavi} tells how they ended.

## Verses 12 and 13

{nunc} "now" and {tunc} "then" organize the sentence: {cognosco} is present, {cognoscam} is future. {cognitus sum} is passive, "I was known". In {tria hæc}, the neuter plural sums up {fides, spes, caritas}.`),
  vocab: [
    V('lingua', 'lingua', 'tongue, language (f.)'),
    V('æs', 'æs', 'bronze (n., gen. æris)'),
    V('velut', 'velut', 'like'),
    V('patiens', 'patiens', 'patient'),
    V('benignus', 'benignus', 'kind'),
    V('suffero', 'suffero', 'to bear'),
    V('spero', 'spero', 'to hope (inf. sperare)'),
    V('sustineo', 'sustineo', 'to endure'),
    V('excido', 'excido', 'to fall away, to fail'),
    V('speculum', 'speculum', 'mirror (n.)'),
    V('facies', 'facies', 'face (f., gen. faciei)'),
    V('tunc', 'tunc', 'then'),
  ],
  rules: [
    { n: '1', text: T('An ablative with no preposition can be the instrument: {linguis}, "with the tongues".') },
    { n: '2', text: T('Imperfect for a habit, perfect for the act that ends it.') },
    { n: '3', text: T('The neuter plural sums up names of things: {tria hæc}.') },
  ],
  notes: [
    { label: T('Caritas'), text: T('{caritas} comes from {carus} "dear". In the Vulgate it often translates the Greek word for the love of God and neighbour. From it comes "charity", which today has a narrower meaning.') },
  ],
  examples: [
    { text: 'Caritas patiens est, benigna est.', gloss: T('Love is patient, is kind.') },
    { text: 'omnia suffert, omnia credit, omnia sperat, omnia sustinet', gloss: T('It bears all things, believes all things, hopes all things, endures all things.') },
    { text: 'Videmus nunc per speculum in ænigmate: tunc autem facie ad faciem.', gloss: T('Now we see through a mirror, in a riddle; but then, face to face.') },
    { text: 'tria hæc: major autem horum est caritas', gloss: T('These three; but the greatest of these is love.') },
  ],
  tables: [
    { caption: T('Now and then'), head: [T('Form'), T('Analysis'), T('Meaning')], rows: [['videmus', T('present'), T('we see')], ['cognosco', T('present'), T('I know')], ['cognoscam', T('future'), T('I will know')], ['cognitus sum', T('perfect passive'), T('I was known')], ['manent', T('present'), T('they remain')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In verse 7, what is the role of {omnia}?'), options: [T('subject of the verbs'), T('direct object of the verbs'), T('vocative')], answer: 1, explanation: T('The subject is {caritas}, which is why the verbs are singular. {omnia} is what love bears, believes, hopes.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Caritas numquam ___" ("love never fails"; use {excido}, present).'), answer: 'excidit', hint: T('Third person singular, third conjugation.'), explanation: T('The subject is {Caritas}, singular, and the present of this conjugation ends in {-it}.') },
    { kind: 'choose', prompt: T('Why does verse 11 use {loquebar}, not {locutus sum}?'), options: [T('it speaks of a single act'), T('it speaks of a past habit'), T('it speaks of the future')], answer: 1, explanation: T('{-ba-} is the imperfect, the past that lasted or was repeated.') },
    { kind: 'match', prompt: T('Match the verb with its meaning.'), pairs: [{ a: 'credit', b: T('believes') }, { a: 'sperat', b: T('hopes') }, { a: 'manent', b: T('remain') }, { a: 'videmus', b: T('we see') }], answer: [0, 1, 2, 3], explanation: T('{-t} is "he, she, it", {-nt} is "they" and {-mus} is "we".') },
  ],
};
