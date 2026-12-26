import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Modals and the passive'),
  subtitle: T('must, may, can; it was made'),
  section: T('The verb'),
  bibleRef: ['JHN.3.30', 'JHN.3.7', 'EXO.20.13'],
  body: C(`Modals are short helping verbs that say whether something is possible, allowed or necessary.

## The most common

{can} "be able to", {may} "be allowed to" or "perhaps will", {must} "have the duty to", {should} "it would be right to", {will} for the future.

## How they work

They take no {-s}, and the next verb stays in the base form, without {to}: {he must increase} "he has to become greater". They take {not} without {do}: {we cannot see}. In a question they come before the subject: {Can you hear?}.

{must not} forbids: {you must not go} "it is forbidden". But {do not have to} says there is no need: {you do not have to go} "you may stay if you like".

## The passive voice

In the passive, the subject receives the action. It is formed with {be} + past participle. In regular verbs the participle is the same as the past: {called}. In irregular verbs it has to be learned: {make}, {made}; {write}, {written}; {give}, {given}.

{God made the world} becomes {the world was made by God}.

## Together

Modal + {be} + participle: {it must be done} "someone has to do it".`),
  vocab: [
    V('can', 'can', 'to be able to'),
    V('may', 'may', 'to be allowed to; perhaps will'),
    V('must', 'must', 'to have the duty to'),
    V('should', 'should', 'it would be right to'),
    V('written', 'write', 'put into letters'),
    V('given', 'give', 'handed over'),
    V('born', 'born', 'brought into life'),
    V('kill', 'kill', 'to take a life'),
    V('increase', 'increase', 'to become greater'),
    V('decrease', 'decrease', 'to become less'),
  ],
  rules: [
    { n: '1', text: T('Modal + base form, without {to} and without {-s}.') },
    { n: '2', text: T('Passive: {be} + participle; {by} shows who acts.') },
    { n: '3', text: T('{must not} forbids; {do not have to} removes the need.') },
  ],
  notes: [
    { label: T('shall and shalt'), text: T('In the KJV, {shall} is very common: {thou shalt not kill} is a command. In today\'s English it would be {do not kill} or {you must not kill}. {shall} lives on in invitations: {Shall we pray?} "Would you like us to pray?".') },
  ],
  examples: [
    { text: 'He must increase, but I must decrease', gloss: T('He has to become greater, and I have to become less.') },
    { text: 'Ye must be born again', gloss: T('You all have to be born another time.') },
    { text: 'Thou shalt not kill', gloss: T('Do not take a life.') },
    { text: 'The letter was written by Paul.', gloss: T('Paul wrote the letter.') },
  ],
  tables: [
    { caption: T('From active to passive'), head: [T('Tense'), T('Active'), T('Passive')], rows: [[T('present'), 'they call him', 'he is called'], [T('past'), 'they called him', 'he was called'], [T('with a modal'), 'they must call him', 'he must be called']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('She can hear.'), T('She cans hear.'), T('She can to hear.')], answer: 0, explanation: T('A modal takes no {-s}, and the next verb comes without {to}.') },
  exercises: [
    { kind: 'fill', prompt: T('Turn into the passive: "God gave the law": "The law was ___ by God".'), answer: 'given', hint: T('Use the participle of the same verb.'), explanation: T('The passive is {be} + participle, and the participle of {give} is {given} (not {gave}).') },
    { kind: 'choose', prompt: T('{You do not have to go} means:'), options: [T('there is no need for you to go'), T('you are forbidden to go'), T('you did not go')], answer: 0, explanation: T('{do not have to} removes the duty; it is {must not} that forbids.') },
    { kind: 'match', prompt: T('Match the modal with the idea.'), pairs: [{ a: 'can', b: T('ability') }, { a: 'must', b: T('duty') }, { a: 'should', b: T('advice') }, { a: 'will', b: T('future') }], answer: [0, 1, 2, 3], explanation: T('Each modal adds an idea to the verb that follows.') },
  ],
};
