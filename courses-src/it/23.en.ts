import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Where the adverb goes'),
  subtitle: T('parla lentamente; ho già mangiato'),
  section: T('The adverb'),
  bibleRef: ['JHN.11.26', 'PHP.4.4'],
  body: C(`The place of the adverb depends on its type.

## Manner: after the verb

{parla lentamente} "speaks slowly", {legge bene}. With an object, the adverb can come before it: {legge bene la lettera}.

## Frequency and short time words

{sempre} "always", {spesso} "often", {già} "already", {ancora} "still", {mai} "never" come right after a simple verb: {prega sempre}. In a compound tense they go in the middle: {ho già letto}, {è sempre venuto}.

## Exact time

{oggi}, {ieri} "yesterday", {domani} open or close the sentence: {domani arrivo}, {arrivo domani}.

## Quantity

{molto} and {troppo} come after the verb and before the adjective: {lavora molto}, {molto buono}.

## Meaning changes with place

{solo} "only" and {anche} "also" stand before what they refer to: {anche Pietro prega} "Peter too prays"; {Pietro prega anche} feels unfinished.`),
  vocab: [
    V('già', 'già', 'already'),
    V('ancora', 'ancora', 'still, yet'),
    V('spesso', 'spesso', 'often'),
    V('ieri', 'ieri', 'yesterday'),
    V('solo', 'solo', 'only'),
    V('anche', 'anche', 'also'),
    V('lavorare', 'lavorare', 'to work'),
    V('rallegrarsi', 'rallegrare', 'to rejoice'),
    V('poi', 'poi', 'then'),
  ],
  rules: [
    { n: '1', text: T('Manner: after the verb.') },
    { n: '2', text: T('In a compound tense, {già}, {mai}, {sempre}, {ancora} go between auxiliary and participle.') },
    { n: '3', text: T('{anche} and {solo}: before the word they highlight.') },
  ],
  notes: [
    { label: T('Ancora'), text: T('{ancora} is "still" and also "again, more": {ancora una volta} "one more time".') },
  ],
  examples: [
    { text: 'Rallegratevi sempre nel Signore', gloss: T('Rejoice in the Lord always.') },
    { text: 'abbiate fede anche in me', gloss: T('Have faith also in me.') },
    { text: 'Ho già letto il Vangelo di Marco.', gloss: T('I have already read the Gospel of Mark.') },
  ],
  tables: [
    { caption: T('Place of the adverb'), head: [T('Type'), T('Simple verb'), T('Compound tense')], rows: [[T('manner'), 'parla bene', 'ha parlato bene'], [T('frequency'), 'prega sempre', 'ha sempre pregato'], [T('exact time'), 'arrivo domani', 'è arrivato ieri']] },
  ],
  exercise: { kind: 'choose', prompt: T('"I have already read" is:'), options: [T('Già letto ho'), T('Ho letto già io'), T('Ho già letto')], answer: 2, explanation: T('{già} goes between the auxiliary and the participle.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Ha ___ pregato" ("he has already prayed").'), answer: 'già', hint: T('It has a final accent.'), explanation: T('The short time adverb sits in the middle of the compound tense.') },
    { kind: 'choose', prompt: T('"Peter too prays" (not only John) is:'), options: [T('Pietro anche prega sempre'), T('Prega Pietro anche'), T('Anche Pietro prega')], answer: 2, explanation: T('{anche} stands before the one being added.') },
    { kind: 'match', prompt: T('Match the adverb with its meaning.'), pairs: [{ a: 'ieri', b: T('yesterday') }, { a: 'spesso', b: T('often') }, { a: 'ancora', b: T('still') }, { a: 'già', b: T('already') }], answer: [0, 1, 2, 3], explanation: T('{ieri} marks the day; the other three stay next to the verb.') },
  ],
};
