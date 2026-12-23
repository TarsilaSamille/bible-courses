import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Comparative and superlative'),
  subtitle: T('fortis, fortior, fortissimus'),
  section: T('Declensions and the verb sum'),
  bibleRef: ['JHN.14.28', '1CO.13.13', '1CO.15.9'],
  body: C(`Latin usually marks comparison on the adjective itself, with no separate word for "more".

## The comparative

To the stem add {-ior} for masculine and feminine, and {-ius} for the neuter: {fortis}, {fortior} "stronger", {fortius}. It follows the third declension: {fortiorem}, {fortiores}. But the ablative is in {-e} and the neuter plural in {-a}: {fortiore}, {fortiora}.

## Than

There are two ways. With {quam}, the second term stays in the same case as the first: {Petrus fortior est quam Paulus}. Without {quam}, it goes in the ablative: {Petrus fortior est Paulo}. The Vulgate sometimes uses {super} with the accusative.

## The superlative

{-issimus} is "most" or "very": {fortissimus} "strongest, very strong". Adjectives in {-er} have {-errimus}: {pulcher}, {pulcherrimus} "most beautiful". Some in {-ilis} have {-illimus}: {facilis}, {facillimus} "very easy".

## The irregular ones

They are the most used: {bonus}, {melior}, {optimus}; {malus}, {pejor}, {pessimus}; {magnus}, {major}, {maximus}; {parvus}, {minor}, {minimus}.

## The best of all

The group compared goes in the genitive: {minimus Apostolorum} "the least of the apostles".`),
  vocab: [
    V('quam', 'quam', 'than'),
    V('fortior', 'fortis', 'stronger'),
    V('melior', 'bonus', 'better'),
    V('major', 'magnus', 'greater'),
    V('minor', 'parvus', 'smaller, less'),
    V('pejor', 'malus', 'worse'),
    V('parvus', 'parvus', 'small'),
    V('pulcher', 'pulcher', 'beautiful'),
    V('facilis', 'facilis', 'easy'),
    V('misericordia', 'misericordia', 'mercy (f.)'),
  ],
  rules: [
    { n: '1', text: T('Comparative: {-ior} for masculine and feminine, {-ius} for neuter.') },
    { n: '2', text: T('"Than": {quam}, or the ablative alone.') },
    { n: '3', text: T('Superlative: {-issimus}, {-errimus}, {-illimus}.') },
  ],
  notes: [
    { label: T('Comparative for superlative'), text: T('In 1 Corinthians 13:13 the Vulgate uses {major} with a genitive for three things: {major autem horum est caritas}. The meaning is "the greatest of these".') },
  ],
  examples: [
    { text: 'quia Pater major me est', gloss: T('For the Father is greater than I.') },
    { text: 'Quoniam melior est misericordia tua super vitas', gloss: T('For your mercy is better than lives.') },
    { text: 'Ego enim sum minimus Apostolorum', gloss: T('For I am the least of the apostles.') },
  ],
  tables: [
    { caption: T('Degrees of the adjective'), head: [T('Adjective'), T('Comparative'), T('Superlative'), T('Meaning')], rows: [['fortis', 'fortior, fortius', 'fortissimus', T('strong')], ['altus', 'altior, altius', 'altissimus', T('high')], ['pulcher', 'pulchrior, pulchrius', 'pulcherrimus', T('beautiful')], ['facilis', 'facilior, facilius', 'facillimus', T('easy')], ['bonus', 'melior, melius', 'optimus', T('good')], ['malus', 'pejor, pejus', 'pessimus', T('bad')], ['magnus', 'major, majus', 'maximus', T('great')], ['parvus', 'minor, minus', 'minimus', T('small')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In {Pater major me est}, why {me}?'), options: [T('it is the direct object'), T('it is ablative, "than I"'), T('it is the subject of {est}')], answer: 1, explanation: T('Without {quam}, the second term of the comparison goes in the ablative.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Petrus ___ est quam servus" ("Peter is stronger than the servant"; use {fortis}).'), answer: 'fortior', hint: T('Masculine comparative, nominative.'), explanation: T('The masculine and feminine comparative ending is added to the stem {fort-}.') },
    { kind: 'choose', prompt: T('"A stronger word" ({verbum}, neuter) is:'), options: [T('verbum fortior'), T('verbum fortius'), T('verbum fortissimum')], answer: 1, explanation: T('The neuter comparative ends in {-ius}. {fortissimum} is superlative.') },
    { kind: 'match', prompt: T('Match the adjective with its comparative.'), pairs: [{ a: 'bonus', b: 'melior' }, { a: 'malus', b: 'pejor' }, { a: 'magnus', b: 'major' }, { a: 'parvus', b: 'minor' }], answer: [0, 1, 2, 3], explanation: T('These four change their stem, like "good" and "better".') },
  ],
};
