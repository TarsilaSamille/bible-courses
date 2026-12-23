import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('Third-declension adjectives and numbers'),
  subtitle: T('omnis, omne; unus, duo, tres'),
  section: T('Declensions and the verb sum'),
  bibleRef: ['MRK.12.29', 'LUK.15.11', 'MAT.11.30'],
  body: C(`Not every adjective follows {bonus}. Many follow the third declension.

## Two forms in the nominative

{omnis} "all, every" serves masculine and feminine, and {omne} the neuter: {omnis homo}, {omnis civitas}, {omne verbum}. So too {fortis} "strong" and {suavis} "gentle".

## One form or three

{potens, potentis} "powerful" has a single form for the three genders. Some have three: {acer}, {acris}, {acre} "sharp".

## The cases

The ablative singular usually ends in {-i}: {omni}. The neuter plural ends in {-ia}, {omnia}, and the genitive plural in {-ium}, {omnium}.

## The numbers

{unus}, {duo} and {tres} are declined. {unus} has three genders: {unus}, {una}, {unum}, with genitive {unius} and dative {uni}. From four to ten they do not change: {quatuor}, {quinque}, {sex}, {septem}, {octo}, {novem}, {decem}.

## A thousand

{mille} "a thousand" is not declined. The plural {milia} "thousands" is, and it takes the genitive: {duo milia hominum}.`),
  vocab: [
    V('omnis', 'omnis', 'all, every'),
    V('fortis', 'fortis', 'strong, brave'),
    V('suavis', 'suavis', 'gentle, sweet'),
    V('humilis', 'humilis', 'humble'),
    V('potens', 'potens', 'powerful (gen. potentis)'),
    V('unus', 'unus', 'one'),
    V('duo', 'duo', 'two'),
    V('tres', 'tres', 'three'),
    V('septem', 'septem', 'seven'),
    V('decem', 'decem', 'ten'),
    V('primus', 'primus', 'first'),
    V('secundus', 'secundus', 'second'),
  ],
  rules: [
    { n: '1', text: T('{omnis} for masculine and feminine, {omne} for neuter.') },
    { n: '2', text: T('Third-declension adjective: ablative in {-i}, neuter plural in {-ia}.') },
    { n: '3', text: T('{unus}, {duo}, {tres} are declined; {quatuor} to {decem} are not.') },
  ],
  notes: [
    { label: T('Different endings, same agreement'), text: T('Noun and adjective can belong to different declensions: {in omni terra}, {servus fortis}. What matches is gender, number and case.') },
  ],
  examples: [
    { text: 'Dominus Deus tuus, Deus unus est', gloss: T('The Lord your God is one God.') },
    { text: 'Homo quidam habuit duos filios', gloss: T('A certain man had two sons.') },
    { text: 'Jugum enim meum suave est', gloss: T('For my yoke is gentle.') },
  ],
  tables: [
    { caption: T('The adjective omnis'), head: [T('Case'), 'Sing. m., f.', 'Sing. n.', 'Plur. m., f.', 'Plur. n.'], rows: [[T('Nominative'), 'omnis', 'omne', 'omnes', 'omnia'], [T('Genitive'), 'omnis', 'omnis', 'omnium', 'omnium'], [T('Dative'), 'omni', 'omni', 'omnibus', 'omnibus'], [T('Accusative'), 'omnem', 'omne', 'omnes', 'omnia'], [T('Ablative'), 'omni', 'omni', 'omnibus', 'omnibus']] },
    { caption: T('Two and three'), head: [T('Case'), '2 m.', '2 f.', '2 n.', '3 m., f.', '3 n.'], rows: [[T('Nominative'), 'duo', 'duæ', 'duo', 'tres', 'tria'], [T('Genitive'), 'duorum', 'duarum', 'duorum', 'trium', 'trium'], [T('Dative'), 'duobus', 'duabus', 'duobus', 'tribus', 'tribus'], [T('Accusative'), 'duos', 'duas', 'duo', 'tres', 'tria'], [T('Ablative'), 'duobus', 'duabus', 'duobus', 'tribus', 'tribus']] },
  ],
  exercise: { kind: 'choose', prompt: T('"Gentle yoke" ({jugum}, neuter) is:'), options: [T('jugum suavis'), T('jugum suavum'), T('jugum suave')], answer: 2, explanation: T('The neuter singular of these adjectives ends in {-e}. {suavis} is masculine and feminine.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "cum ___ filiis" ("with three sons"; use {tres}).'), answer: 'tribus', hint: T('{cum} takes the ablative, and here the number is declined.'), explanation: T('The ablative of {tres} is {tribus}, as in third-declension nouns.') },
    { kind: 'choose', prompt: T('On its own, {omnia} means:'), options: [T('all women'), T('every man'), T('all things')], answer: 2, explanation: T('{omnia} is neuter plural, and a neuter without a noun speaks of things.') },
    { kind: 'match', prompt: T('Match the number with its meaning.'), pairs: [{ a: 'septem', b: T('seven') }, { a: 'novem', b: T('nine') }, { a: 'decem', b: T('ten') }, { a: 'quinque', b: T('five') }], answer: [0, 1, 2, 3], explanation: T('From four to ten, the number has a single form.') },
  ],
};
