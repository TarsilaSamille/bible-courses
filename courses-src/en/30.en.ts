import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('The order of the sentence'),
  subtitle: T('God so loved the world; give us bread; there was light'),
  section: T('The sentence'),
  bibleRef: ['JHN.3.16', 'GEN.1.3', 'JHN.14.27'],
  body: C(`English shows who does what by word order, not by endings.

## Subject, verb, object

{The father saw the son} and {the son saw the father} have the same words and opposite meanings. That is why the order is firm.

## The rest of the sentence

Place and time go at the end, usually in that order: {he taught the people there every day}. An adjective comes before the noun and has no plural: {the good shepherds}.

## Two objects

With {give}, {tell}, {show} and {send}, there are two orders: {give him bread} or {give bread to him}.

## A subject is needed

If there is no other subject, {it} comes in: {it is late}, {it rained}. To say that something exists, use {there is} or {there are}, according to the noun that follows: {there is a lad here} "a boy is here", {there are two men}. In the past, {there was} and {there were}.

## Inversion

In today's English the helping verb moves to the front in questions and after a negative word that opens the sentence: {Never have I seen this}. The KJV inverts more often: {then spake Jesus}, {In him was life}. Look for the verb and ask who acts.`),
  vocab: [
    V('world', 'world', 'the earth and its people'),
    V('father', 'father', 'male parent'),
    V('son', 'son', 'male child'),
    V('show', 'show', 'to let someone see'),
    V('send', 'send', 'to cause to go'),
    V('lad', 'lad', 'boy'),
    V('good', 'good', 'of high quality; kind'),
    V('peace', 'peace', 'calm, absence of war'),
    V('there', 'there', 'in that place; with be, shows existence'),
    V('leave', 'leave', 'to let something remain'),
  ],
  rules: [
    { n: '1', text: T('Subject + verb + object + place + time.') },
    { n: '2', text: T('Adjective before the noun, with no plural: {good men}.') },
    { n: '3', text: T('Existence: {there is} + singular, {there are} + plural.') },
  ],
  notes: [
    { label: T('have is not used for existence'), text: T('{have} needs an owner: {the house has two doors}. To say that something exists somewhere, use {there}: {there are two doors}.') },
  ],
  examples: [
    { text: 'For God so loved the world, that he gave his only begotten Son', gloss: T('God loved the world so much that he gave his one and only Son.') },
    { text: 'And God said, Let there be light: and there was light', gloss: T('God told light to exist, and it did.') },
    { text: 'Peace I leave with you, my peace I give unto you', gloss: T('I leave you peace; I give you my own peace.') },
    { text: 'She sent them a letter yesterday.', gloss: T('A letter went from her to them the day before today.') },
  ],
  tables: [
    { caption: T('The sentence in order'), head: [T('Subject'), T('Verb'), T('Object'), T('Place'), T('Time')], rows: [['he', 'taught', 'the people', 'there', 'every day'], ['they', 'took', 'the bread', 'home', 'yesterday'], ['we', 'will read', 'the Psalm', 'in church', 'on Sunday']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence is in the right order?'), options: [T('She read the letter at home yesterday.'), T('She read at home yesterday the letter.'), T('Read she the letter yesterday at home.')], answer: 0, explanation: T('The object stays next to the verb; place and time go at the end.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with a form of {be}: "There ___ two men at the door" (now).'), answer: 'are', hint: T('Present tense; look at the number of the noun.'), explanation: T('The verb agrees with {two men}, which is plural.') },
    { kind: 'choose', prompt: T('In {Peace I leave with you}, the subject is:'), options: [T('I'), T('peace'), T('you')], answer: 0, explanation: T('{Peace} is the object, placed first for emphasis. In the usual order: {I leave peace with you}.') },
    { kind: 'match', prompt: T('Match two sentences with the same meaning.'), pairs: [{ a: 'Give him bread.', b: 'Give bread to him.' }, { a: 'Tell us the truth.', b: 'Tell the truth to us.' }, { a: 'Send me a letter.', b: 'Send a letter to me.' }], answer: [0, 1, 2], explanation: T('The person can come right after the verb, without {to}, or at the end, with {to}.') },
  ],
};
