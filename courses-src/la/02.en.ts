import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('The first declension'),
  subtitle: T('terra, terræ, terram'),
  section: T('Declensions and the verb sum'),
  bibleRef: ['GEN.1.1', 'LUK.1.28', 'JHN.14.6'],
  body: C(`In Latin, the ending of a noun shows its role in the sentence. These endings are the cases, and the full set is the declension. Latin has no article: {terra} is "earth", "the earth" or "an earth".

## The cases

The nominative is the subject: {puella} "the girl". The accusative is the direct object: {puellam}. The genitive is "of": {puellæ} "of the girl". The dative is "to, for": {puellæ} "to the girl". The ablative says with what, from where or where, often with a preposition: {in terra} "on earth". The vocative calls someone: {Maria!}

## Word order is free

{Puella aquam portat} and {aquam puella portat} say the same thing: "the girl carries water". The one who carries is {puella}, because {aquam} is in the accusative.

## Gender

Nearly all nouns of this declension are feminine. A few are masculine because they refer to men: {propheta} "prophet", {nauta} "sailor".

## Identical forms

{terræ} can be "of the earth", "to the earth" or "the lands". The words around it decide.`),
  vocab: [
    V('puella', 'puella', 'girl (f.)'),
    V('aqua', 'aqua', 'water (f.)'),
    V('vita', 'vita', 'life (f.)'),
    V('via', 'via', 'way, road (f.)'),
    V('ecclesia', 'ecclesia', 'church, assembly (f.)'),
    V('gloria', 'gloria', 'glory (f.)'),
    V('propheta', 'propheta', 'prophet (m.)'),
    V('portat', 'porto', 'carries'),
    V('amat', 'amo', 'loves'),
    V('videt', 'video', 'sees'),
    V('in', 'in', 'in, on'),
  ],
  rules: [
    { n: '1', text: T('Subject in {-a}, direct object in {-am}.') },
    { n: '2', text: T('In the plural: subject in {-æ}, direct object in {-as}.') },
    { n: '3', text: T('The dictionary gives nominative and genitive: {terra, terræ}.') },
  ],
  notes: [
    { label: T('Nominative and ablative'), text: T('In the singular both are written {terra}. After a preposition, as in {in terra}, it is not the subject. Some books mark the ablative with a line over the {a}; the Vulgate does not.') },
  ],
  examples: [
    { text: 'In principio creavit Deus cælum et terram.', gloss: T('In the beginning God created heaven and earth.') },
    { text: 'Ego sum via, et veritas, et vita.', gloss: T('I am the way, and the truth, and the life.') },
    { text: 'Puella aquam portat.', gloss: T('The girl carries water.') },
  ],
  tables: [
    { caption: T('The first declension: terra'), head: [T('Case'), T('Role'), T('Singular'), T('Plural')], rows: [[T('Nominative'), T('subject'), 'terra', 'terræ'], [T('Genitive'), T('of'), 'terræ', 'terrarum'], [T('Dative'), T('to, for'), 'terræ', 'terris'], [T('Accusative'), T('direct object'), 'terram', 'terras'], [T('Ablative'), T('with, from, in'), 'terra', 'terris'], [T('Vocative'), T('calling'), 'terra', 'terræ']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {Aquam puella portat}, what is the role of {aquam}?'), options: [T('subject'), T('vocative'), T('direct object')], answer: 2, explanation: T('The ending {-am} is the accusative singular. Its place in the sentence does not change that.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Maria ___ amat" ("Mary loves life"; use {vita}).'), answer: 'vitam', hint: T('It is the direct object, singular.'), explanation: T('The direct object goes in the accusative, which in the first declension singular ends in {-am}.') },
    { kind: 'choose', prompt: T('{terrarum} is:'), options: [T('of the land'), T('to the lands'), T('of the lands')], answer: 2, explanation: T('{-arum} is the genitive plural of the first declension.') },
    { kind: 'match', prompt: T('Match the form of {via} with its meaning.'), pairs: [{ a: 'viam', b: T('the way (direct object)') }, { a: 'viarum', b: T('of the ways') }, { a: 'vias', b: T('the ways (direct object)') }, { a: 'viis', b: T('to the ways') }], answer: [0, 1, 2, 3], explanation: T('{-am} and {-as} are accusatives, {-arum} is genitive and {-is} serves the dative and ablative plural.') },
  ],
};
