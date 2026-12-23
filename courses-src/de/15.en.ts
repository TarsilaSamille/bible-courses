import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Comparing'),
  subtitle: T('größer als, am größten, so groß wie'),
  section: T('Adjectives and adverbs'),
  bibleRef: ['1CO.13.13', 'MAT.6.25', 'JHN.15.13'],
  body: C(`German compares with endings, like English "small, smaller, smallest". It does so with long adjectives too, where English would use "more".

## More

Add {-er} to the adjective: {klein} gives {kleiner} "smaller", {schön} gives {schöner} "more beautiful". "Than" is {als}: {Er ist kleiner als du} "he is smaller than you".

## Most

Add {-st}. After the verb use {am … -sten}: {Dieses Haus ist am schönsten} "this house is the most beautiful". Before the noun use the article: {das schönste Haus} "the most beautiful house". The article also serves when the noun is left out: {die größte} "the greatest".

## The two dots

Several short adjectives gain the dots: {alt}, {älter}, {am ältesten}; {groß}, {größer}, {am größten}; {jung}, {jünger}, {am jüngsten}.

## Irregular ones

{gut}, {besser}, {am besten} "good, better, best"; {viel}, {mehr}, {am meisten} "much, more, most"; {hoch}, {höher}, {am höchsten} "high, higher, highest".

## Equal

{so … wie} is "as … as": {Er ist so groß wie sein Vater} "he is as tall as his father".

Before a noun the comparative also takes the usual endings: {ein größeres Haus} "a bigger house".`),
  vocab: [
    V('als', 'als', 'than'),
    V('wie', 'wie', 'as, like'),
    V('besser', 'gut', 'better'),
    V('viel', 'viel', 'much'),
    V('mehr', 'viel', 'more'),
    V('hoch', 'hoch', 'high'),
    V('dieser', 'dieser', 'this'),
    V('die Speise', 'Speise', 'food'),
    V('der Freund', 'Freund', 'friend'),
    V('der Berg', 'Berg', 'mountain'),
  ],
  rules: [
    { n: '1', text: T('"More": adjective + {-er}, and "than" is {als}.') },
    { n: '2', text: T('"Most": {am … -sten} after the verb; {der}, {die}, {das} + {-ste} before the noun.') },
    { n: '3', text: T('{gut}, {besser}, {am besten}; {viel}, {mehr}, {am meisten}.') },
  ],
  notes: [
    { label: T('denn in place of als'), text: T('The 1912 Bible uses {denn} for "than": {größere Liebe denn die} "greater love than this". Today it would be {als}.') },
  ],
  examples: [
    { text: 'aber die Liebe ist die größte unter ihnen', gloss: T('But love is the greatest among them.') },
    { text: 'Ist nicht das Leben mehr denn Speise?', gloss: T('Is not life more than food?') },
    { text: 'Niemand hat größere Liebe denn die', gloss: T('No one has greater love than this.') },
    { text: 'Der Berg ist höher als das Haus.', gloss: T('The mountain is higher than the house.') },
  ],
  tables: [
    { caption: T('Three degrees'), head: [T('Base'), T('More'), T('Most')], rows: [['klein', 'kleiner', 'am kleinsten'], ['alt', 'älter', 'am ältesten'], ['groß', 'größer', 'am größten'], ['gut', 'besser', 'am besten'], ['viel', 'mehr', 'am meisten'], ['hoch', 'höher', 'am höchsten']] },
  ],
  exercise: { kind: 'choose', prompt: T('"He is older than I am" is:'), options: [T('Er ist älter als ich.'), T('Er ist mehr alt als ich.'), T('Er ist am ältesten als ich.')], answer: 0, explanation: T('The comparative is made with {-er}, and {alt} gains the dots.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {gut}: "Dein Weg ist ___ als mein Weg" ("Your way is better than my way").'), answer: 'besser', hint: T('Irregular comparative.'), explanation: T('{gut} changes its root: {besser}, {am besten}.') },
    { kind: 'choose', prompt: T('"As big as" is:'), options: [T('so groß wie'), T('so größer wie'), T('so groß als')], answer: 0, explanation: T('With equality the adjective stays in its base form, and the second part is {wie}.') },
    { kind: 'match', prompt: T('Match the base form with the comparative.'), pairs: [{ a: 'viel', b: 'mehr' }, { a: 'gut', b: 'besser' }, { a: 'hoch', b: 'höher' }, { a: 'jung', b: 'jünger' }], answer: [0, 1, 2, 3], explanation: T('{hoch} loses its {c} in the comparative: {höher}.') },
  ],
};
