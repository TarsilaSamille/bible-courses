import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Negation'),
  subtitle: T('не, нет, ни… ни, никто не'),
  section: T('The verb: tense, mood and negation'),
  bibleRef: ['JHN.1.18', '1CO.13.2', 'ROM.8.38'],
  body: C(`Russian negates with {не}, {нет} and {ни}. Each has its place.

## {не}

{не} stands right before what it negates: {я не знаю} "I do not know", {не он сказал это} "it was not he who said this". When {не} moves, what is denied changes.

## {нет}

{нет} is the answer "no". It is also "there is no", with the genitive: {нет хлеба} "there is no bread".

## Nobody, nothing, never

{никто} "nobody", {ничто} "nothing", {никогда} "never" and {нигде} "nowhere" also need {не} by the verb: {никто не знает} "nobody knows", {я никогда не читаю} "I never read". Standard English uses one negative; Russian uses both.

{ни… ни} is "neither… nor": {ни отец, ни мать не знают} "neither father nor mother knows".

## The negated object

After a negated verb, the direct object often moves from the accusative to the genitive: {любви не имею} "I do not have love". The accusative is also possible in present-day Russian.`),
  vocab: [
    V('не', 'не', 'not'),
    V('ни', 'ни', 'nor, not even'),
    V('никогда', 'никогда', 'never'),
    V('нигде', 'нигде', 'nowhere'),
    V('смерть', 'смерть', 'death'),
    V('ангел', 'ангел', 'angel'),
    V('а', 'а', 'and, but (contrast)'),
    V('но', 'но', 'but'),
    V('уверен', 'уверен', 'sure, certain'),
  ],
  rules: [
    { n: '1', text: T('{не} stands before the negated word.') },
    { n: '2', text: T('{никто}, {ничто}, {никогда} + {не} + verb.') },
    { n: '3', text: T('{нет} "there is no" takes the genitive.') },
  ],
  notes: [
    { label: T('The preposition in the middle'), text: T('{никто} and {ничто} open up to take a preposition: {ни с кем} "with nobody", {ни в чём} "in nothing".') },
  ],
  examples: [
    { text: 'Бога не видел никто никогда', translit: 'Boga ne videl nikto nikogda', gloss: T('No one has ever seen God.') },
    { text: 'а не имею любви, - то я ничто', translit: 'a ne imeyu lyubvi, - to ya nichto', gloss: T('And if I do not have love, I am nothing.') },
    { text: 'ни смерть, ни жизнь, ни Ангелы', translit: 'ni smert’, ni zhizn’, ni Angelɨ', gloss: T('Neither death, nor life, nor angels.') },
  ],
  tables: [
    { caption: T('Questions and negatives'), head: [T('Question'), T('Negative'), T('Meaning')], rows: [['кто', 'никто', T('nobody')], ['что', 'ничто', T('nothing')], ['когда', 'никогда', T('never')], ['где', 'нигде', T('nowhere')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"I never read" is:'), options: [T('Я никогда читаю.'), T('Я никогда не читаю.'), T('Я ни читаю.')], answer: 1, explanation: T('{никогда} does not do away with {не} before the verb.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Никто ___ знает" ("Nobody knows").'), answer: 'не', hint: T('The second negative is missing.'), explanation: T('With {никто}, the verb also takes {не}.') },
    { kind: 'choose', prompt: T('In {не он сказал это}, what is denied?'), options: [T('that something was said'), T('that it was he'), T('that he exists')], answer: 1, explanation: T('{не} stands before {он}: someone said it, but not he.') },
    { kind: 'match', prompt: T('Match the question with its negative.'), pairs: [{ a: 'кто', b: 'никто' }, { a: 'что', b: 'ничто' }, { a: 'когда', b: 'никогда' }, { a: 'где', b: 'нигде' }], answer: [0, 1, 2, 3], explanation: T('The prefix {ни-} turns the question word into a negative.') },
  ],
};
