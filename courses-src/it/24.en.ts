import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('Negation'),
  subtitle: T('non, mai, più, ancora, neanche'),
  section: T('The adverb'),
  bibleRef: ['JHN.11.26', 'MRK.4.40', 'REV.21.4'],
  body: C(`{non} comes before the verb and the pronouns that go with it: {non lo so} "I do not know".

## non and a second word

{non … mai} "never", {non … più} "no longer", {non … ancora} "not yet", {non … niente} "nothing", {non … nessuno} "no one": {non parlo mai}, {non parlo più}.

## In a compound tense

{mai}, {più} and {ancora} go in the middle: {non ho mai visto}. {nessuno} and {niente}, at the end: {non ho visto nessuno}.

## When the negative word opens the sentence

{non} drops: {nessuno viene}, {mai ho visto questo}.

## Neither, nor

{né … né} "neither … nor": {né oro né argento}. {neanche}, {nemmeno} and {neppure} are "not even, neither": {neanch’io} "me neither". With the verb after them they do without {non}: {neanch’io voglio}.

## No

{no} is the answer. {non} goes with the verb.`),
  vocab: [
    V('non', 'non', 'not'),
    V('no', 'no', 'no'),
    V('mai', 'mai', 'never'),
    V('né', 'né', 'nor'),
    V('neanche', 'neanche', 'not even, neither'),
    V('morire', 'morire', 'to die'),
    V('fede', 'fede', 'faith'),
    V('dolore', 'dolore', 'pain'),
    V('argento', 'argento', 'silver'),
  ],
  rules: [
    { n: '1', text: T('{non} + pronoun + verb: {non lo so}.') },
    { n: '2', text: T('{non} + verb + {mai}, {più}, {ancora}.') },
    { n: '3', text: T('Negative word before the verb: no {non}.') },
  ],
  notes: [
    { label: T('Mai without non'), text: T('In a question, {mai} alone is "ever": {sei mai stato a Roma?} "have you ever been to Rome?".') },
  ],
  examples: [
    { text: 'e chiunque vive e crede in me, non morirà mai', gloss: T('And everyone who lives and believes in me will never die.') },
    { text: 'Non avete ancora fede?', gloss: T('Have you still no faith?') },
    { text: 'e non ci sarà più la morte', gloss: T('And there will be no more death.') },
  ],
  tables: [
    { caption: T('Negative pairs'), head: [T('Pair'), T('Meaning'), T('Example')], rows: [['non … mai', T('never'), 'non dormo mai'], ['non … più', T('no longer'), 'non dormo più'], ['non … ancora', T('not yet'), 'non dormo ancora'], ['non … nessuno', T('no one'), 'non vedo nessuno']] },
  ],
  exercise: { kind: 'choose', prompt: T('"I no longer speak" is:'), options: [T('Non parlo più'), T('Non parlo mai'), T('Non parlo ancora')], answer: 0, explanation: T('{più} ends what used to happen. {mai} is "never".') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Non ho ___ visto Roma" ("I have never seen Rome").'), answer: 'mai', hint: T('Between auxiliary and participle.'), explanation: T('{non … mai} is "never", and {mai} sits in the middle of the compound tense.') },
    { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('Neanch’io voglio'), T('Neanch’io non voglio'), T('Non neanch’io voglio')], answer: 0, explanation: T('Before the verb, {neanche} already negates on its own.') },
    { kind: 'match', prompt: T('Match the sentence with its meaning.'), pairs: [{ a: 'non dorme mai', b: T('he never sleeps') }, { a: 'non dorme più', b: T('he no longer sleeps') }, { a: 'non dorme ancora', b: T('he is not asleep yet') }], answer: [0, 1, 2], explanation: T('Only the second word changes, and the meaning with it.') },
  ],
};
