import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('When to use the'),
  subtitle: T('the light, the first day, the poor'),
  section: T('Noun and article'),
  bibleRef: ['JHN.4.24', 'GEN.1.5', 'PSA.19.1', '1JN.4.8'],
  body: C(`{the} signals that the listener knows which one we mean. The useful question is "which one?". If there is an answer, use {the}.

## We know which one

Because it was mentioned: {I saw a man. The man was old.} Because the phrase explains it: {the light of the world}. Because there is just one in that place: {the sun}, {the door}.

It is also used with {first}, {last} and the superlative: {the first day}, {the best} "better than all others".

## the with a plural

A plural takes {the} when it is definite: {the books on the table} "those particular books".

## In general, without the

To speak of a whole class or of an idea, plural and uncountable nouns go without an article: {books are useful} "books in general", {love is patient} "love as such".

## A group of people

{the} + adjective speaks of the group: {the poor} "people who have little". The verb is plural: {the poor are here}.

## God

{God} is a proper name and has no article: {God is love}. {a god} or {the gods} speak of one god among others or of several.`),
  vocab: [
    V('sun', 'sun', 'star that lights our day'),
    V('door', 'door', 'what closes an entrance'),
    V('table', 'table', 'furniture with a flat top'),
    V('first', 'first', 'before all others'),
    V('last', 'last', 'after all others'),
    V('poor', 'poor', 'having little'),
    V('spirit', 'spirit', 'being without a body'),
    V('worship', 'worship', 'to honour as God'),
    V('heaven', 'heaven', 'the sky; where God is'),
    V('night', 'night', 'dark hours of the day'),
  ],
  rules: [
    { n: '1', text: T('If the question "which one?" has an answer, use {the}.') },
    { n: '2', text: T('A class in general: plural or uncountable without an article.') },
    { n: '3', text: T('A definite plural takes {the}: {the books on the table}.') },
  ],
  notes: [
    { label: T('The sound of the'), text: T('Before a consonant the vowel is weak: {the door}. Before a vowel sound it sounds like "thee": {the hour}. The spelling does not change.') },
  ],
  examples: [
    { text: 'God is a Spirit: and they that worship him must worship him in spirit and in truth', gloss: T('God is spirit, and those who worship him must do so in spirit and truth.') },
    { text: 'And God called the light Day, and the darkness he called Night', gloss: T('God named the light Day and the darkness Night.') },
    { text: 'The heavens declare the glory of God', gloss: T('The skies show how great God is.') },
    { text: 'Children need love.', gloss: T('Every child, in general, needs to be loved.') },
  ],
  tables: [
    { caption: T('Definite or general'), head: [T('With the'), T('Without the')], rows: [['the books on the table', 'books are useful'], ['the bread she made', 'bread is good'], ['the love of God', 'love is patient'], ['the children in the house', 'children need love']] },
  ],
  exercise: { kind: 'choose', prompt: T('You speak of children in general. Which sentence fits?'), options: [T('The children need the love.'), T('Children need love.'), T('The children needs love.')], answer: 1, explanation: T('When speaking of the whole class, plural and uncountable nouns go without {the}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with an article: "Close ___ door, please" (this room has one door).'), answer: 'the', hint: T('Whoever hears it knows which one.'), explanation: T('There is one known door, and the question "which one?" has an answer.') },
    { kind: 'choose', prompt: T('{the poor} means:'), options: [T('one poor man'), T('poor people'), T('poverty')], answer: 1, explanation: T('{the} + adjective names the group, with a plural verb.') },
    { kind: 'match', prompt: T('Match the example with the reason.'), pairs: [{ a: 'the first day', b: T('order in a series') }, { a: 'the sun', b: T('there is just one') }, { a: 'the light of the world', b: T('the phrase says which') }, { a: 'God', b: T('proper name, no article') }], answer: [0, 1, 2, 3], explanation: T('In each {the} the question "which one?" has an answer; {God} is already a name.') },
  ],
};
