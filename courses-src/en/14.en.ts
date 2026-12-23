import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('Countable and uncountable nouns'),
  subtitle: T('a loaf, much bread, some advice'),
  section: T('Noun and article'),
  bibleRef: ['MRK.8.5', 'JHN.15.5', 'JAS.1.5'],
  body: C(`Some nouns can be counted: {one loaf}, {two loaves}. Others are seen as a mass: {bread}, {water}. These have no plural and take no {a}.

## The surprising ones

In English we do not count {advice} "what one should do", {information} "facts", {news} "report of recent events" and {furniture} "tables, chairs, beds". The verb is singular: {the news is good}.

To count them, use {a piece of}: {a piece of advice}, {two pieces of advice}.

## Large and small amounts

{many} goes with what we count: {many people}. {much} goes with what we do not count: {much water}. In conversation {much} appears more in questions and negatives; in a statement we prefer {a lot of}, which serves for both.

For a small amount, use {few} with countable nouns and {little} with uncountable ones. With {a}, the sense is positive: {a few friends} "some friends", {a little time} "some time".

## some and any

{some} is common in statements and offers: {I have some bread}. {any} is common in questions and negatives: {Do you have any bread?}, {I do not have any books}.`),
  vocab: [
    V('bread', 'bread', 'food baked from flour'),
    V('loaf', 'loaf', 'one shaped piece of bread'),
    V('water', 'water', 'clear liquid we drink'),
    V('advice', 'advice', 'words on what to do'),
    V('information', 'information', 'facts about something'),
    V('news', 'news', 'report of recent events'),
    V('furniture', 'furniture', 'tables, chairs, beds'),
    V('fruit', 'fruit', 'what a plant bears'),
    V('wisdom', 'wisdom', 'good judgement'),
    V('people', 'people', 'persons'),
  ],
  rules: [
    { n: '1', text: T('Uncountable: no {a}, no plural, singular verb.') },
    { n: '2', text: T('{many} and {few} with countable nouns; {much} and {little} with uncountable ones.') },
    { n: '3', text: T('Question and negative: usually {any}. Statement and offer: usually {some}.') },
  ],
  notes: [
    { label: T('people is plural'), text: T('{people} takes a plural verb: {the people are here}. For just one, say {one person}.') },
  ],
  examples: [
    { text: 'How many loaves have ye?', gloss: T('How many loaves do you have?') },
    { text: 'the same bringeth forth much fruit', gloss: T('that person bears a lot of fruit') },
    { text: 'If any of you lack wisdom, let him ask of God', gloss: T('Anyone who needs wisdom should ask God for it.') },
    { text: 'She gave me some good advice.', gloss: T('She told me wisely what to do.') },
  ],
  tables: [
    { caption: T('Amounts'), head: [T('Meaning'), T('Countable'), T('Uncountable')], rows: [[T('a large amount'), 'many books', 'much water'], [T('a large amount (common)'), 'a lot of books', 'a lot of water'], [T('a small amount'), 'a few books', 'a little water'], [T('hardly any'), 'few books', 'little water']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('I need an information.'), T('I need some informations.'), T('I need some information.')], answer: 2, explanation: T('{information} is not counted: no {an} and no plural.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "How ___ people came?" (you ask for a number).'), answer: 'many', hint: T('{people} can be counted.'), explanation: T('With a plural countable noun, the question is {how many}.') },
    { kind: 'choose', prompt: T('{I have a few friends} says that the person:'), options: [T('has no friends'), T('has a great many friends'), T('has some friends')], answer: 2, explanation: T('{a few} is positive: "some". Without {a}, {few} would be "hardly any".') },
    { kind: 'match', prompt: T('Match the beginning with the noun that fits.'), pairs: [{ a: 'a', b: 'letter' }, { a: 'many', b: 'letters' }, { a: 'much', b: 'water' }, { a: 'an', b: 'angel' }], answer: [0, 1, 2, 3], explanation: T('{a} and {an} take a singular countable noun, {many} takes a plural, and {much} takes an uncountable noun.') },
  ],
};
