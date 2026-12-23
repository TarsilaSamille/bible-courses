import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('Adverbs'),
  subtitle: T('ciertamente, muy bien, todavía no, ya'),
  section: T('Adjectives and adverbs'),
  bibleRef: ['PSA.23.6', '1CO.13.12', 'LUK.23.43', 'JHN.20.17'],
  body: C(`An adverb tells how, how much or when. It does not change for gender or number.

## With -mente

Add {-mente}, like English "-ly", to the feminine of the adjective: {clara}, {claramente} "clearly"; {cierta}, {ciertamente} "certainly". If the adjective has an accent, it keeps it: {fácil}, {fácilmente} "easily".

## bien and mal

{bueno} "good" and {malo} "bad" are adjectives; {bien} "well" and {mal} "badly" are adverbs: {el pan es bueno}, {canta bien} "he sings well".

## muy and mucho

{muy} "very" goes before an adjective or adverb: {muy fuerte}, {muy bien}. {mucho} goes with a verb, and agrees when it goes with a noun: {ama mucho} "he loves much", {mucha fe} "much faith". Before {más}, {menos}, {mejor} and {peor} use {mucho}: {mucho mejor} "much better".

## When

{ayer} "yesterday", {hoy} "today", {mañana} "tomorrow"; {antes} "before", {ahora} "now", {después} "afterwards"; {siempre} "always", {nunca} "never".

## ya and todavía

{ya} is "already", and {ya no} is "no longer". {todavía} is "still, yet", the same as {aún}: {todavía no} "not yet". The word for "however" is a different one, {sin embargo}.`),
  vocab: [
    V('bien', 'bien', 'well'),
    V('mal', 'mal', 'badly'),
    V('muy', 'muy', 'very'),
    V('mucho', 'mucho', 'much, a lot'),
    V('hoy', 'hoy', 'today'),
    V('ahora', 'ahora', 'now'),
    V('siempre', 'siempre', 'always'),
    V('nunca', 'nunca', 'never'),
    V('ya', 'ya', 'already, now'),
    V('todavía', 'todavía', 'still, yet'),
  ],
  rules: [
    { n: '1', text: T('Feminine adjective + {-mente}: {claramente}.') },
    { n: '2', text: T('{muy} + adjective or adverb; {mucho} with verbs and nouns.') },
    { n: '3', text: T('{todavía no} means "not yet"; {ya no} means "no longer".') },
  ],
  notes: [
    { label: T('aún and aun'), text: T('With an accent, {aún} is "still". Without it, {aun} is "even": {aun el viento} "even the wind".') },
  ],
  examples: [
    { text: 'hoy estarás conmigo en el paraíso', gloss: T('Today you will be with me in paradise.') },
    { text: 'Ahora vemos por espejo, oscuramente', gloss: T('Now we see in a mirror, dimly.') },
    { text: 'aún no he subido a mi Padre', gloss: T('I have not yet gone up to my Father.') },
  ],
  tables: [
    { caption: T('muy or mucho'), head: [T('It goes with'), T('Form'), T('Example')], rows: [[T('adjective'), 'muy', 'muy fuerte'], [T('adverb'), 'muy', 'muy bien'], [T('verb'), 'mucho', 'ama mucho'], [T('noun'), 'mucho, mucha, muchos, muchas', 'muchas ovejas'], ['más, menos, mejor, peor', 'mucho', 'mucho mejor']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "she sings very well"?'), options: [T('Canta muy bien'), T('Canta mucho bien'), T('Canta muy bueno')], answer: 0, explanation: T('{bien} is an adverb and takes {muy}. {bueno} is an adjective and does not modify the verb.') },
  exercises: [
    { kind: 'fill', prompt: T('Make the {-mente} adverb from {fácil}. "Aprende ___".'), answer: 'fácilmente', hint: T('The adjective is the same in masculine and feminine.'), explanation: T('Add {-mente}, and the accent of {fácil} stays.') },
    { kind: 'choose', prompt: T('{Todavía no canta} means that he:'), options: [T('does not sing yet'), T('no longer sings'), T('already sings')], answer: 0, explanation: T('{todavía no} leaves the door open: it may happen. {ya no} says it is over.') },
    { kind: 'match', prompt: T('Match the adverb with its meaning.'), pairs: [{ a: 'ayer', b: T('the day before today') }, { a: 'mañana', b: T('the day after today') }, { a: 'siempre', b: T('at all times') }, { a: 'nunca', b: T('at no time') }], answer: [0, 1, 2, 3], explanation: T('They are four time words that do not change form.') },
  ],
};
