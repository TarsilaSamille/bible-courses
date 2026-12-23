import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('Personal and possessive pronouns'),
  subtitle: T('я, меня, мне; мой, его, свой'),
  section: T('Pronouns and numerals'),
  bibleRef: ['JHN.1.11', 'JHN.10.27', 'JHN.14.27'],
  body: C(`Personal pronouns have cases too, like "I, me" in English.

## I, you, he

The genitive and the accusative are the same: {меня} "me", {тебя} "you", {его} "him", {её} "her", {нас}, {вас}, {их} "them". The dative is {мне}, {тебе}, {ему}, {ей}, {нам}, {вам}, {им}: {я даю вам} "I give to you".

{вы} is for several people and also for one person, with respect.

## The {н} after a preposition

{он}, {она}, {оно} and {они} gain {н-} after a preposition: {его}, but {у него} "by him"; {им}, but {с ним} "with him".

## My, your, his

{мой}, {твой}, {наш}, {ваш} change with the noun: {мой дом}, {моя вера}, {наше слово}. But {его} "his", {её} "her" and {их} "their" stay the same: {его дом}, {его вера}.

## {свой}

{свой} shows that the thing belongs to the subject itself. {Он любит своего брата}: the brother is his own. {Он любит его брата}: the brother is another man's. In English "his brother" leaves the doubt; Russian settles it.`),
  vocab: [
    V('ты', 'ты', 'you (one person)'),
    V('мы', 'мы', 'we'),
    V('вы', 'вы', 'you (several, or polite)'),
    V('они', 'они', 'they'),
    V('мой', 'мой', 'my'),
    V('наш', 'наш', 'our'),
    V('свой', 'свой', 'one\'s own'),
    V('давать', 'давать', 'to give'),
    V('крест', 'крест', 'cross'),
    V('принять', 'принять', 'to receive, accept'),
  ],
  rules: [
    { n: '1', text: T('Genitive and accusative are the same: {меня}, {тебя}, {его}, {её}, {нас}, {вас}, {их}.') },
    { n: '2', text: T('After a preposition the third person gains {н-}: {у него}, {к ней}, {с ними}.') },
    { n: '3', text: T('The possessives {его}, {её}, {их} do not change and take no {н-}: {у его брата}.') },
  ],
  notes: [
    { label: T('Capitals of respect'), text: T('The Synodal Bible writes with a capital the pronouns that refer to God and to Jesus: {Он}, {Его}, {Мой}. This helps you know who is meant.') },
  ],
  examples: [
    { text: 'мир Мой даю вам', translit: 'mir Moy dayu vam', gloss: T('My peace I give to you.') },
    { text: 'Я знаю их; и они идут за Мною', translit: 'Ya znayu ikh; i oni idut za Mnoyu', gloss: T('I know them, and they follow me.') },
    { text: 'Пришел к своим, и свои Его не приняли', translit: 'Prishel k svoim, i svoi Yego ne prinyali', gloss: T('He came to his own, and his own did not receive him.') },
  ],
  tables: [
    { caption: T('The personal pronouns'), head: [T('Nominative'), T('Genitive and accusative'), T('Dative'), 'Instrumental', T('Prepositional')], rows: [['я', 'меня', 'мне', 'мной', 'обо мне'], ['ты', 'тебя', 'тебе', 'тобой', 'о тебе'], ['он, оно', 'его', 'ему', 'им', 'о нём'], ['она', 'её', 'ей', 'ей', 'о ней'], ['мы', 'нас', 'нам', 'нами', 'о нас'], ['вы', 'вас', 'вам', 'вами', 'о вас'], ['они', 'их', 'им', 'ими', 'о них']] },
  ],
  exercise: { kind: 'choose', prompt: T('"He loves his own brother":'), options: [T('Он любит его брата.'), T('Он любит свой брат.'), T('Он любит своего брата.')], answer: 2, explanation: T('{свой} points to the subject, and the accusative of a person is the same as the genitive: {своего брата}.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {мы} in the dative: "Он даёт ___ хлеб" ("He gives us bread").'), answer: 'нам', hint: T('It rhymes with the dative of {вы}.'), explanation: T('The dative of {мы} is {нам}, as {вам} is that of {вы}.') },
    { kind: 'choose', prompt: T('"By him" is:'), options: [T('у его'), T('у ему'), T('у него')], answer: 2, explanation: T('After a preposition the pronoun {его} gains {н-}.') },
    { kind: 'match', prompt: T('Match the pronoun with its dative.'), pairs: [{ a: 'я', b: 'мне' }, { a: 'ты', b: 'тебе' }, { a: 'он', b: 'ему' }, { a: 'они', b: 'им' }], answer: [0, 1, 2, 3], explanation: T('The dative answers {кому?} "to whom?".') },
  ],
};
