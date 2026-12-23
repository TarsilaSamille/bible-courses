import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('The perfect: έχω γράψει'),
  subtitle: T('έχω δει, είχα γράψει'),
  section: T('The verb'),
  bibleRef: ['JHN.20.25'],
  body: C(`With {έχω} and a fixed form in {-ει} Greek says "I have written": {έχω γράψει}.

## The fixed form

It is the "he" form that follows {να}: {να γράψει}, {έχω γράψει}; {να δει}, {έχω δει} "I have seen"; {να πει}, {έχω πει}; {να έρθει}, {έχω έρθει}. It does not change. What changes is {έχω}: {έχουμε γράψει} "we have written".

## When to use it

When the past action matters now, or as an experience: {Έχεις διαβάσει το βιβλίο;} "Have you read the book?", {Δεν έχω πάει στην Ελλάδα} "I have not been to Greece".

## When not to use it

To tell what happened at a given moment, Greek prefers the aorist: {Χθες είδα τον Πέτρο} "yesterday I saw Peter".

## I had written

{είχα} in place of {έχω} takes the action further back: {είχα γράψει} "I had written". With {θα}, {θα έχω γράψει} is "I will have written".`),
  vocab: [
    V('Ελλάδα', 'Ελλάδα', 'Greece'),
    V('ήδη', 'ήδη', 'already'),
    V('ακόμα', 'ακόμα', 'still, yet'),
    V('ποτέ', 'ποτέ', 'never; ever'),
    V('φορά', 'φορά', 'time, occasion'),
    V('τελειώνω', 'τελειώνω', 'to finish'),
    V('χάνω', 'χάνω', 'to lose'),
    V('αλλάζω', 'αλλάζω', 'to change'),
    V('φεύγω', 'φεύγω', 'to leave'),
    V('δει', 'βλέπω', 'seen, with έχω'),
  ],
  rules: [
    { n: '1', text: T('Perfect: {έχω} + form in {-ει}: {έχω γράψει}, {έχεις γράψει}, {έχει γράψει}.') },
    { n: '2', text: T('Only {έχω} changes; the form in {-ει} is fixed.') },
    { n: '3', text: T('With a stated time, aorist: {χθες έγραψα}.') },
  ],
  notes: [
    { label: T('The ancient perfect'), text: T('New Testament Greek made the perfect in a single word, sometimes repeating the first consonant: {γέγραπται} "it is written", from the same {γράφω}. Those forms went out of use, and {έχω} took their place.') },
  ],
  examples: [
    { text: 'ἑωράκαμεν τὸν κύριον', translit: 'eorákamen ton kírion', gloss: T('Ancient Greek: We have seen the Lord.') },
    { text: 'Έχουμε δει τον Κύριο.', translit: 'ékhume dhi ton kírio', gloss: T('The same in today\'s Greek: We have seen the Lord.') },
    { text: 'Όταν ήρθε η Μαρία, ο Πέτρος είχε φύγει.', translit: 'ótan írthe i maría, o pétros íkhe fíyi', gloss: T('When Mary came, Peter had left.') },
  ],
  tables: [
    { caption: T('Three tenses with έχω'), head: [T('Form'), T('Example'), T('Meaning')], rows: [['έχω + -ει', 'έχω διαβάσει', T('I have read')], ['είχα + -ει', 'είχα διαβάσει', T('I had read')], ['θα έχω + -ει', 'θα έχω διαβάσει', T('I will have read')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"We have eaten" is:'), options: [T('Έχουμε φάει.'), T('Έχουμε φάμε.'), T('Έχω φάμε.')], answer: 0, explanation: T('Only {έχω} shows the person; {φάει} stays fixed.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {γράφω} in the fixed form in {-ει}: "Έχω ___ το γράμμα" ("I have written the letter").'), answer: 'γράψει', hint: T('The "he" form after {να}.'), explanation: T('{να γράψει} gives {έχω γράψει}.') },
    { kind: 'choose', prompt: T('With "yesterday", which sentence does Greek use for "I saw Peter"?'), options: [T('Χθες είδα τον Πέτρο.'), T('Χθες έχω δει τον Πέτρο.'), T('Χθες θα δω τον Πέτρο.')], answer: 0, explanation: T('A definite past moment calls for the aorist.') },
    { kind: 'match', prompt: T('Match the form with its meaning.'), pairs: [{ a: 'έχω πει', b: T('I have said') }, { a: 'είχα πει', b: T('I had said') }, { a: 'θα έχω πει', b: T('I will have said') }, { a: 'θα πω', b: T('I will say') }], answer: [0, 1, 2, 3], explanation: T('{πει} does not change; the tense lies in {έχω}, {είχα} and {θα}.') },
  ],
};
