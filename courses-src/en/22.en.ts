import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Prepositions of time and place'),
  subtitle: T('in the morning, on the first day, at night'),
  section: T('Prepositions'),
  bibleRef: ['JHN.1.1', 'LUK.24.1', 'MAT.2.1', 'MRK.1.33'],
  body: C(`{in}, {on} and {at} each look at time and space in a different way: as something that contains, as a surface or day, and as a point.

## Time

{in} goes with periods: {in May}, {in the morning}, {in the days of Herod}. {on} goes with days: {on Sunday}, {on the first day}. {at} goes with an exact point: {at six}, {at noon} "at 12 in the day". Notice {at night}.

## Place

{in} is "inside": {in the house}, {in Jerusalem}. {on} is "touching a surface": {on the table}. {at} is a point: {at the door}.

## Movement

{to} shows the destination: {he went to Rome}. {into} shows the entering: {he went into the house}. {from} shows the origin. {to} does not go with someone who stays still: {he is in Rome}.

{arrive} does not use {to}: {arrive in Rome}, {arrive at the door}.

## Length and limit

{for three days} gives the length, {since Monday} the starting point. {until Friday} and {by Friday} both look to an end: {until} says that the action lasts up to that time; {by} gives the latest time for it to be done.`),
  vocab: [
    V('in', 'in', 'inside; during'),
    V('on', 'on', 'touching a surface; with days'),
    V('at', 'at', 'marks a point'),
    V('into', 'into', 'to the inside of'),
    V('from', 'from', 'shows the origin'),
    V('until', 'until', 'up to a certain time'),
    V('arrive', 'arrive', 'to reach a place'),
    V('noon', 'noon', '12 in the day'),
    V('week', 'week', 'seven days'),
    V('wise', 'wise', 'having good judgement'),
  ],
  rules: [
    { n: '1', text: T('Time: {in} + period, {on} + day, {at} + hour.') },
    { n: '2', text: T('Place: {in} inside, {on} on a surface, {at} at a point.') },
    { n: '3', text: T('Destination: {to}; entering: {into}; {arrive} with {in} or {at}.') },
  ],
  notes: [
    { label: T('in the beginning'), text: T('In John 1:1, {in the beginning} sees the start as a period of time, and it has {the}. {at the beginning of the letter} is the point where the letter starts.') },
  ],
  examples: [
    { text: 'Now upon the first day of the week, very early in the morning', gloss: T('At a very early hour on the first day of the week.') },
    { text: 'Now when Jesus was born in Bethlehem of Judaea in the days of Herod the king', gloss: T('When Jesus was born in Bethlehem, while Herod was king.') },
    { text: 'And all the city was gathered together at the door', gloss: T('The whole town had come to the entrance.') },
    { text: 'She arrived in Rome on Monday at noon.', gloss: T('She reached Rome at 12 on Monday.') },
  ],
  tables: [
    { caption: T('in, on, at'), head: [T('Idea'), T('Time'), T('Place')], rows: [['in', 'in May, in the morning', 'in the house, in Rome'], ['on', 'on Sunday, on the first day', 'on the table'], ['at', 'at six, at noon, at night', 'at the door']] },
  ],
  exercise: { kind: 'choose', prompt: T('Six o\'clock, Sunday. Which is right?'), options: [T('in Sunday at six'), T('on Sunday at six'), T('at Sunday on six')], answer: 1, explanation: T('A day takes {on}; an hour takes {at}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with a two-letter word: "The book is ___ the table" (it lies there, touching the top).'), answer: 'on', hint: T('Contact with a surface.'), explanation: T('{on} shows that something rests on a surface.') },
    { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('They arrived to Rome.'), T('They arrived in Rome.'), T('They arrived into the Rome.')], answer: 1, explanation: T('{arrive} goes with {in} for cities and countries, not with {to}.') },
    { kind: 'match', prompt: T('Match the phrase with the idea.'), pairs: [{ a: 'for two days', b: T('length of time') }, { a: 'since Monday', b: T('starting point') }, { a: 'into the house', b: T('entering') }, { a: 'from Rome', b: T('origin') }], answer: [0, 1, 2, 3], explanation: T('Each preposition answers a question: how long, since when, to the inside of what, from where.') },
  ],
};
