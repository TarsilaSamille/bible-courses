import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Numbers and amounts'),
  subtitle: T('two thousand, the third day, all of them'),
  section: T('Conjunctions and numbers'),
  bibleRef: ['MAT.18.22', 'JHN.6.9', 'GEN.1.5'],
  body: C(`Numbers answer "how many" and "in what order". Other words speak of the whole group or of a part of it.

## Counting

{one}, {two}, {three} … {twelve}. From 13 to 19, {-teen}: {thirteen}. The tens, {-ty}: {thirty}. The stress helps to tell them apart: thirTEEN, THIRty. From 21 to 99 there is a hyphen: {twenty-one}.

{hundred} and {thousand} stay singular after a number: {two thousand people}. With no exact number, they take {-s} and {of}: {thousands of people} "a very large number".

## Order

{first}, {second}, {third}; after that, as a rule, {-th}: {fourth}, {sixth}. Note {fifth} for {five} and {twelfth} for {twelve}. The day of the month uses this form: {on May 3rd}.

## Times

{once} "one time", {twice} "two times"; after that, {three times}.

## Parts of a group

{both} is for two and takes a plural: {both are here}. {each} and {every} take a singular: {every day is new}.

With {all of}, {some of} and {none of}, the verb looks at the noun that follows: {all of the water is good}, {all of the men are here}. With {none of} + plural, both the singular, more formal, and the plural are accepted: {none of them is here}, {none of them are here}.`),
  vocab: [
    V('hundred', 'hundred', '100'),
    V('thousand', 'thousand', '1,000'),
    V('second', 'second', 'number two in order'),
    V('third', 'third', 'number three in order'),
    V('once', 'once', 'one time'),
    V('twice', 'twice', 'two times'),
    V('both', 'both', 'the two together'),
    V('each', 'each', 'every one, taken singly'),
    V('every', 'every', 'all, taken one by one'),
    V('none', 'none', 'not one'),
    V('half', 'half', 'one of two equal parts'),
  ],
  rules: [
    { n: '1', text: T('{two hundred}, {two thousand}, without {-s}; {hundreds of}, {thousands of}, with {-s}.') },
    { n: '2', text: T('{each} and {every} + singular; {both} + plural.') },
    { n: '3', text: T('With {all of} and {some of}, the verb agrees with the noun that follows.') },
  ],
  notes: [
    { label: T('Numbers in the KJV'), text: T('{twain} is {two}, {thrice} is {three times}, {ninety and nine} is {ninety-nine}. In {seventy times seven}, {times} is already plural.') },
  ],
  examples: [
    { text: 'I say not unto thee, Until seven times: but, Until seventy times seven', gloss: T('I tell you not just seven times, but seventy times seven.') },
    { text: 'There is a lad here, which hath five barley loaves, and two small fishes', gloss: T('A boy here has five loaves and two little fish.') },
    { text: 'And the evening and the morning were the first day', gloss: T('Evening and morning made up day one.') },
    { text: 'Every house has a door.', gloss: T('There is no house without a door.') },
  ],
  tables: [
    { caption: T('Counting and order'), head: [T('Number'), T('Counting'), T('Order')], rows: [['1', 'one', 'first'], ['2', 'two', 'second'], ['3', 'three', 'third'], ['5', 'five', 'fifth'], ['12', 'twelve', 'twelfth'], ['20', 'twenty', 'twentieth']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say 2,000 people?'), options: [T('two thousands people'), T('two thousands of people'), T('two thousand people')], answer: 2, explanation: T('After an exact number, {thousand} stays singular and has no {of}.') },
  exercises: [
    { kind: 'fill', prompt: T('Write the form of {three} that shows order: "the ___ day".'), answer: 'third', hint: T('It is irregular: just adding -th is not enough.'), explanation: T('The first three have their own forms: {first}, {second}, {third}.') },
    { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('All of the water are good.'), T('All of the men is good.'), T('All of the water is good.')], answer: 2, explanation: T('The verb agrees with the noun: {water} takes a singular, {men} takes a plural.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'once', b: T('one time') }, { a: 'twice', b: T('two times') }, { a: 'both', b: T('the two together') }, { a: 'half', b: T('50 per cent') }], answer: [0, 1, 2, 3], explanation: T('{twice} counts times, and {both} speaks of two people or things together.') },
  ],
};
