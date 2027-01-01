import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Comparing'),
  subtitle: T('greater than, the greatest, as good as'),
  section: T('The adverb'),
  bibleRef: ['1CO 13:13', 'JHN 14:28', 'PSA 19:10', 'ACT 26:5'],
  body: C(`To compare two, use the comparative. To pick out one among many, use the superlative.

## Short adjectives: -er, -est

{old}, {older}, {the oldest}. The second item comes after {than}: {he is older than I am}. If it ends in one vowel + one consonant, the consonant doubles: {big}, {bigger}. Consonant + {y} becomes {i}: {happy}, {happier}, {the happiest}.

## Long adjectives: more, most

{beautiful}, {more beautiful}, {the most beautiful}. Adverbs in {-ly} do the same: {more quickly}. Do not join the two marks: {more older} is wrong.

## Irregular ones

{good}, {better}, {the best}; {bad}, {worse}, {the worst}; {far}, {farther} "at a greater distance"; {much} and {many}, {more}, {the most}; {little}, {less}, {the least}.

## Equal or less

{as} + adjective + {as} says that two things are equal: {as white as snow} "white in the same degree". {not as} … {as} and {less} … {than} say that something has a lower degree: {less important than}.

## The superlative and the

An adjective in the superlative usually takes {the}, but not after a possessive: {my best friend}. The place goes with {in}, the group with {of}: {the oldest city in the world}, {the greatest of these}.`),
  vocab: [
    V('than', 'than', 'introduces the second item compared'),
    V('greater', 'great', 'more great'),
    V('better', 'good', 'more good'),
    V('best', 'good', 'good above all others'),
    V('worse', 'bad', 'more bad'),
    V('old', 'old', 'having lived or existed long'),
    V('big', 'big', 'large'),
    V('beautiful', 'beautiful', 'very pleasing to see'),
    V('less', 'less', 'a smaller amount or degree'),
    V('sweet', 'sweet', 'tasting like honey'),
    V('snow', 'snow', 'frozen white rain'),
  ],
  rules: [
    { n: '1', text: T('Short: {-er than}, {the} + {-est}. Long: {more} … {than}, {the most}.') },
    { n: '2', text: T('One mark at a time: {older} or {more}, not both together.') },
    { n: '3', text: T('Equality: {as} + adjective + {as}.') },
  ],
  notes: [
    { label: T('Two or more than two'), text: T('In 1 Corinthians 13:13 there are three things, so we read {the greatest of these}. In John 14:28 there are two, so we read {greater than}. Older English had double marks, such as {most straitest} in Acts 26:5; today this is a mistake.') },
  ],
  examples: [
    { text: 'but the greatest of these is charity', gloss: T('but love stands above the other two') },
    { text: 'for my Father is greater than I', gloss: T('because my Father is above me') },
    { text: 'sweeter also than honey and the honeycomb', gloss: T('with a taste better even than honey') },
    { text: 'This road is not as long as that one.', gloss: T('That road is longer than this one.') },
  ],
  tables: [
    { caption: T('Comparative and superlative'), head: [T('Adjective'), T('Comparative'), T('Superlative')], rows: [['old', 'older', 'the oldest'], ['big', 'bigger', 'the biggest'], ['happy', 'happier', 'the happiest'], ['beautiful', 'more beautiful', 'the most beautiful'], ['good', 'better', 'the best'], ['bad', 'worse', 'the worst']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('This house is older than that one.'), T('This house is more older than that one.'), T('This house is older that that one.')], answer: 0, explanation: T('{-er} is enough, and the comparison goes on with {than}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with the right form of {good}: "Your idea is ___ than mine".'), answer: 'better', hint: T('It is irregular and does not use {more}.'), explanation: T('The comparative of {good} is {better}.') },
    { kind: 'choose', prompt: T('{He is as old as John} means that he and John:'), options: [T('are the same age'), T('are of different ages'), T('are the oldest of all')], answer: 0, explanation: T('{as} … {as} marks equality.') },
    { kind: 'match', prompt: T('Match the adjective with its superlative.'), pairs: [{ a: 'good', b: 'the best' }, { a: 'bad', b: 'the worst' }, { a: 'little', b: 'the least' }, { a: 'much', b: 'the most' }], answer: [0, 1, 2, 3], explanation: T('All four are irregular and change their root or form.') },
  ],
};
