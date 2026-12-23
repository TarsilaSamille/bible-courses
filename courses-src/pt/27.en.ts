import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Joining one clause inside another'),
  subtitle: T('que, porque, quando, embora, para que, antes que'),
  section: T('Linking words'),
  bibleRef: ['JHN.20.31', 'JHN.11.25', 'MAT.26.34', 'ACT.13.28'],
  body: C(`Subordinating conjunctions put one clause at the service of another. Many of them decide the mood of the verb.

## que

After {saber}, {dizer}, {ver} and {crer}, {que} "that" introduces a fact, in the indicative: {sei que ele vive} "I know that he lives". After {querer} and {pedir} it introduces a wish, in the subjunctive: {quero que ele viva} "I want him to live".

## Cause

{porque} "because" takes the indicative. {como} at the start of a sentence is also cause: {Como era tarde, ficaram} "as it was late, they stayed".

## Purpose

{para que} and {a fim de que} "so that" take the subjunctive: {para que creiais} "so that you may believe".

## Concession

{embora} and {ainda que} "although, even though" introduce an obstacle that does not stop the rest. They take the subjunctive: {ainda que esteja morto, viverá} "though he be dead, he will live".

## Time

{quando} "when" and {logo que} "as soon as" take the indicative in the past and the future subjunctive in the future: {quando veio} "when he came", {quando vier} "when he comes". {antes que} "before" takes the subjunctive: {antes que o galo cante} "before the rooster crows".

## Result

{tão} … {que} "so … that" and {de tal maneira que} "in such a way that" take the indicative when they tell the result: {de tal maneira que deu} "in such a way that he gave".`),
  vocab: [
    V('embora', 'embora', 'although'),
    V('antes que', 'antes que', 'before'),
    V('logo que', 'logo que', 'as soon as'),
    V('enquanto', 'enquanto', 'while'),
    V('como', 'como', 'as; like'),
    V('tão', 'tão', 'so'),
    V('morto', 'morto', 'dead'),
    V('viver', 'viver', 'to live'),
    V('cantar', 'cantar', 'to sing, to crow'),
    V('fim', 'fim', 'purpose; end'),
  ],
  rules: [
    { n: '1', text: T('{para que}, {embora}, {ainda que}, {antes que}: subjunctive.') },
    { n: '2', text: T('{porque}: indicative.') },
    { n: '3', text: T('{quando}: indicative in the past, future subjunctive in the future.') },
  ],
  notes: [
    { label: T('Embora on its own'), text: T('After {ir} or {mandar}, {embora} is an adverb meaning "away": {ele foi embora} "he went away". Without a second clause it is not a conjunction.') },
  ],
  examples: [
    { text: 'para que creiais que Jesus é o Cristo', gloss: T('So that you may believe that Jesus is the Christ.') },
    { text: 'quem crê em mim, ainda que esteja morto, viverá', gloss: T('Whoever believes in me, though he be dead, will live.') },
    { text: 'antes que o galo cante, três vezes me negarás', gloss: T('Before the rooster crows, you will deny me three times.') },
    { text: 'embora não achassem alguma causa de morte', gloss: T('Although they found no cause for death.') },
  ],
  tables: [
    { caption: T('The conjunction and the mood'), head: [T('Relation'), T('Conjunction'), T('Mood')], rows: [[T('cause'), 'porque, como', T('indicative')], [T('purpose'), 'para que', T('subjunctive')], [T('concession'), 'embora, ainda que', T('subjunctive')], [T('earlier time'), 'antes que', T('subjunctive')], [T('result'), 'tão … que', T('indicative')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence follows the standard?'), options: [T('Embora seja tarde, fico.'), T('Embora é tarde, fico.'), T('Embora será tarde, fico.')], answer: 0, explanation: T('{embora} takes the subjunctive: {seja}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Ele fala para que todos ___" (ouvir: "so that all may hear").'), answer: ['ouçam', 'oiçam'], hint: T('Start from {ouço}.'), explanation: T('{para que} takes the subjunctive, and {ouço} gives {ouça}, {ouçam}.') },
    { kind: 'choose', prompt: T('In {Como chovia, ficamos em casa}, {como} shows:'), options: [T('cause'), T('comparison'), T('purpose')], answer: 0, explanation: T('At the start of a sentence {como} can mean "because": the rain is the reason for staying.') },
    { kind: 'match', prompt: T('Match the conjunction with the relation.'), pairs: [{ a: 'porque', b: T('cause') }, { a: 'a fim de que', b: T('purpose') }, { a: 'embora', b: T('obstacle that does not stop') }, { a: 'logo que', b: T('time') }], answer: [0, 1, 2, 3], explanation: T('Knowing the relation helps to choose the mood of the verb.') },
  ],
};
