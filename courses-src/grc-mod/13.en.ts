import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('The future: θα'),
  subtitle: T('θα γράψω, θα έρθει'),
  section: T('The verb'),
  bibleRef: ['MAT.22.37', 'JHN.11.25'],
  body: C(`If you learnt {να γράψω}, you already have the future: just replace {να} with {θα}.

## How it is formed

{θα γράψω} "I will write", {θα γράψεις} "you will write", {θα έρθει} "he will come", {θα δούμε} "we will see". {θα} does not change; only the verb ending does.

## Once or always

The choice is the same as before. {Αύριο θα γράψω στον Παύλο} "tomorrow I will write to Paul", once. {Θα γράφω κάθε μέρα} "I will write every day", repeated.

## To be and to have

{είμαι} and {έχω} have a single form: {θα είμαι} "I will be", {θα έχω} "I will have".

## The negative

{δεν} comes before {θα}: {Δεν θα πάω} "I will not go".

## The ancient future

New Testament Greek made the future in a single word, with an s: {ἀγαπήσεις} "you shall love". Today the same syllable appears after {θα}: {θα αγαπήσεις}. {θα} was born from the verb {θέλω} "I want" together with {να}.`),
  vocab: [
    V('θα', 'θα', 'future particle'),
    V('αύριο', 'αύριο', 'tomorrow'),
    V('κάθε', 'κάθε', 'every, each'),
    V('μέρα', 'μέρα', 'day'),
    V('πάντα', 'πάντα', 'always'),
    V('νύχτα', 'νύχτα', 'night'),
    V('μαζί', 'μαζί', 'together'),
    V('περιμένω', 'περιμένω', 'to wait'),
    V('γυρίζω', 'γυρίζω', 'to return'),
    V('χαρά', 'χαρά', 'joy'),
  ],
  rules: [
    { n: '1', text: T('Future: {θα} + the same form that follows {να}.') },
    { n: '2', text: T('Single action: {θα γράψω}. Repeated: {θα γράφω}.') },
    { n: '3', text: T('Negative: {δεν θα} + verb.') },
  ],
  notes: [
    { label: T('Two words for "day"'), text: T('{ημέρα} and {μέρα} are the same word. The short form is the more common in conversation: {κάθε μέρα} "every day". After {κάθε} the noun is singular.') },
  ],
  examples: [
    { text: 'ἀγαπήσεις κύριον τὸν θεόν σου', translit: 'aghapísis kírion ton theón su', gloss: T('Ancient Greek: You shall love the Lord your God.') },
    { text: 'Θα αγαπήσεις τον Κύριο, τον Θεό σου.', translit: 'tha aghapísis ton kírio, ton theó su', gloss: T('The same in today\'s Greek: You shall love the Lord, your God.') },
    { text: 'Αύριο θα είμαστε όλοι μαζί.', translit: 'ávrio tha ímaste óli mazí', gloss: T('Tomorrow we will all be together.') },
  ],
  tables: [
    { caption: T('Once and repeated'), head: [T('Verb'), T('Once'), T('Repeated')], rows: [['γράφω', 'θα γράψω', 'θα γράφω'], ['διαβάζω', 'θα διαβάσω', 'θα διαβάζω'], ['μιλάω', 'θα μιλήσω', 'θα μιλάω'], ['βλέπω', 'θα δω', 'θα βλέπω'], ['έρχομαι', 'θα έρθω', 'θα έρχομαι']] },
  ],
  exercise: { kind: 'choose', prompt: T('"The Lord will come" is:'), options: [T('Ο Κύριος να έρθει.'), T('Ο Κύριος θα έρθει.'), T('Ο Κύριος θα ήρθε.')], answer: 1, explanation: T('{θα} makes the future and takes the form that follows {να}: {έρθει}.') },
  exercises: [
    { kind: 'fill', prompt: T('Put it in the future: "Αύριο ___ δω τον αδελφό μου" ("tomorrow I will see my brother").'), answer: 'θα', hint: T('The future particle.'), explanation: T('{θα} comes before the verb and does not change with the person.') },
    { kind: 'choose', prompt: T('Which sentence speaks of a future habit?'), options: [T('Θα διαβάσω αύριο.'), T('Θα διαβάζω κάθε μέρα.'), T('Διάβασα χθες.')], answer: 1, explanation: T('The present stem after {θα} shows repetition, and {κάθε μέρα} confirms it.') },
    { kind: 'match', prompt: T('Match the present with the future.'), pairs: [{ a: 'βλέπω', b: 'θα δω' }, { a: 'λέω', b: 'θα πω' }, { a: 'τρώω', b: 'θα φάω' }, { a: 'είμαι', b: 'θα είμαι' }], answer: [0, 1, 2, 3], explanation: T('The future uses the past stem; {είμαι} uses the same form as the present.') },
  ],
};
