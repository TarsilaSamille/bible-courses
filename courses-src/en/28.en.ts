import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Conjunctions'),
  subtitle: T('because, so, although, while'),
  section: T('Conjunctions and numbers'),
  bibleRef: ['1JN.4.19', 'PSA.23.4', 'JHN.9.4'],
  body: C(`A conjunction joins sentences and shows how they are related.

## Cause and result

{because} brings in the cause: {he wept because he was sad}. {so} brings in the result: {he was sad, so he wept}. Before a noun use {because of}: {because of the rain}.

{why} asks for the cause, and {because} answers it.

## Contrast

{but}, {although} and {though} set two ideas against each other: {although he was tired, he went on} "he was tired, but this did not stop him". One conjunction is enough, with no {but} in the second part. Before a noun use {in spite of}.

## Time

{when}, {while} "during the time that", {before}, {after}, {until} "up to the time that". When they speak of the future, they take the present: {when he comes, I will tell him}.

## yet

{yet} has two uses. As a conjunction it is "but, even so": {he was poor, yet he gave}. As an adverb it is "up to now" in negatives and questions: {not yet}.

## In the KJV

{for} joins many sentences with the meaning "since, because": {for thou art with me}. In today's conversation we say {because}.`),
  vocab: [
    V('because', 'because', 'for the reason that'),
    V('so', 'so', 'for that reason'),
    V('but', 'but', 'however'),
    V('although', 'although', 'in spite of the fact that'),
    V('though', 'though', 'although'),
    V('while', 'while', 'during the time that'),
    V('before', 'before', 'earlier than'),
    V('after', 'after', 'later than'),
    V('tired', 'tired', 'needing rest'),
    V('rain', 'rain', 'water falling from the clouds'),
  ],
  rules: [
    { n: '1', text: T('{because} + sentence; {because of} + noun.') },
    { n: '2', text: T('{although} or {but}: one per sentence.') },
    { n: '3', text: T('After {when}, {until}, {before} and {after}, the future is said with the present.') },
  ],
  notes: [
    { label: T('though and thought'), text: T('Do not mix up {though} "although" with {thought} "past of think" or {through} "from one side to the other". The spelling is similar; the sound is not.') },
  ],
  examples: [
    { text: 'We love him, because he first loved us', gloss: T('He loved us first, and that is why we love him.') },
    { text: 'Yea, though I walk through the valley of the shadow of death, I will fear no evil', gloss: T('Even if I walk through the darkest valley, I will not be afraid.') },
    { text: 'I must work the works of him that sent me, while it is day', gloss: T('As long as there is daylight, I have to do the work of the one who sent me.') },
    { text: 'Wait here until she comes.', gloss: T('Do not leave before she arrives.') },
  ],
  tables: [
    { caption: T('Pairs that are easily mixed up'), head: [T('Before a sentence'), T('Before a noun'), T('Meaning')], rows: [['because it rained', 'because of the rain', T('cause')], ['although it rained', 'in spite of the rain', T('contrast')], ['while it rained', 'during the rain', T('time')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('Although he was tired, but he went on.'), T('Although he was tired, he went on.'), T('Because of he was tired, he slept.')], answer: 1, explanation: T('{although} is not followed by {but}, and {because of} takes a noun.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with a two-letter word: "He was ill, ___ he stayed at home" (the second part is the result).'), answer: 'so', hint: T('It brings in the result.'), explanation: T('{so} introduces the result; {because} would introduce the cause.') },
    { kind: 'choose', prompt: T('She has not come yet. Which sentence is right?'), options: [T('When she will come, I will tell her.'), T('When she comes, I will tell her.'), T('When she will come, I tell her.')], answer: 1, explanation: T('After {when}, the future is said with the present; {will} stays in the other part.') },
    { kind: 'match', prompt: T('Match the conjunction with the idea.'), pairs: [{ a: 'because', b: T('cause') }, { a: 'so', b: T('result') }, { a: 'although', b: T('contrast') }, { a: 'while', b: T('time') }], answer: [0, 1, 2, 3], explanation: T('Each conjunction shows a different relation between the two parts.') },
  ],
};
