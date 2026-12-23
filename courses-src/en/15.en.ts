import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Irregular plurals and \'s'),
  subtitle: T('man, men; child, children; the man\'s son'),
  section: T('Noun and article'),
  bibleRef: ['MRK.10.14', 'PSA.119.105', 'JHN.21.16'],
  body: C(`Some very old nouns do not form the plural with {-s}.

## The vowel changes

{man}, {men}; {woman}, {women}; {foot}, {feet}; {tooth}, {teeth}. The rest of the word stays the same. In {women}, the first vowel sounds like the i in "win".

## Ending in -en

{child}, {children} "sons and daughters, young ones"; {ox}, {oxen} "large farm animals".

## No change

{sheep}, {fish}, {series} "set of things in order". The verb shows the number: {the sheep is here}, {the sheep are here}.

## From f to ves

{loaf}, {loaves}; {life}, {lives}; {wife}, {wives}; {leaf}, {leaves}. Not all of them change: {belief}, {beliefs}.

## Possession with 's

To say whose something is, put {'s} after the owner: {the man's son} "the son of that man". The owner comes first, and the thing owned loses its own {the}.

If the plural already ends in {s}, the apostrophe is enough: {the brothers' house} "the house of the brothers". If it does not end in {s}, {'s} comes back: {the children's bread} "the bread of the children".`),
  vocab: [
    V('men', 'man', 'adult male persons'),
    V('women', 'woman', 'adult female persons'),
    V('children', 'child', 'young ones; sons and daughters'),
    V('feet', 'foot', 'what we stand on'),
    V('teeth', 'tooth', 'what we chew with'),
    V('sheep', 'sheep', 'farm animal that gives wool'),
    V('fish', 'fish', 'animal that lives in water'),
    V('wife', 'wife', 'married woman'),
    V('leaf', 'leaf', 'flat green part of a plant'),
    V('lamp', 'lamp', 'object that gives light'),
    V('feed', 'feed', 'to give food to'),
  ],
  rules: [
    { n: '1', text: T('{man, men}; {foot, feet}; {tooth, teeth}: the vowel changes.') },
    { n: '2', text: T('{child, children}; {sheep, sheep}; {wife, wives}: learn the pair.') },
    { n: '3', text: T('Owner + {\'s} + thing; plural in {s}, just the apostrophe.') },
  ],
  notes: [
    { label: T('fishes and brethren'), text: T('The KJV has {two fishes}; today, when counting, {two fish} is usual. {brethren} is an older plural of {brother}: today {brothers}.') },
  ],
  examples: [
    { text: 'Suffer the little children to come unto me', gloss: T('Let the little children come to me.') },
    { text: 'Thy word is a lamp unto my feet, and a light unto my path', gloss: T('Your word lights up the way where I walk.') },
    { text: 'Feed my sheep', gloss: T('Give food to my flock.') },
    { text: 'The woman\'s sons are here.', gloss: T('The sons of the woman are here.') },
  ],
  tables: [
    { caption: T('Irregular plurals'), head: ['Singular', 'Plural', T('Meaning')], rows: [['man', 'men', T('adult male')], ['woman', 'women', T('adult female')], ['foot', 'feet', T('end of the leg')], ['child', 'children', T('young person')], ['wife', 'wives', T('married woman')], ['sheep', 'sheep', T('wool animal')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Which plural is right?'), options: [T('two children'), T('two childs'), T('two childrens')], answer: 0, explanation: T('{children} is already plural and takes no further {-s}.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {foot} in the plural: "He washed their ___".'), answer: 'feet', hint: T('The vowel changes, with no -s.'), explanation: T('In {foot} the plural changes {oo} to {ee}, as in {tooth}, {teeth}.') },
    { kind: 'choose', prompt: T('A house that belongs to several brothers is:'), options: [T('the brothers\' house'), T('the brother\'s house'), T('the house\'s brothers')], answer: 0, explanation: T('The plural {brothers} already ends in {s} and takes just the apostrophe. With {\'s} it would be one brother.') },
    { kind: 'match', prompt: T('Match the singular with the plural.'), pairs: [{ a: 'woman', b: 'women' }, { a: 'life', b: 'lives' }, { a: 'tooth', b: 'teeth' }, { a: 'ox', b: 'oxen' }], answer: [0, 1, 2, 3], explanation: T('Each follows a group: a changing vowel, {f} that becomes {v}, and the ending {-en}.') },
  ],
};
