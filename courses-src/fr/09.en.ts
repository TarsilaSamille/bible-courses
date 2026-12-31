import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('Comparing'),
  subtitle: T('plus grand que, le plus grand, meilleur'),
  section: T('Adjectives and adverbs'),
  bibleRef: ['JHN.10.29', 'MAT.22.38', '1CO.13.13', 'LUK.15.12'],
  body: C(`To compare, French puts a word before the adjective and {que} after it.

## More, less, equal

{plus} … {que} is "more … than": {plus grand que moi} "bigger than I am". {moins} … {que} is "less … than". {aussi} … {que} is "as … as": {aussi sage que toi} "as wise as you".

## The greatest of all

Add the article: {le plus grand}, {la plus grande}, {les plus grands}. The group you speak of comes with {de}: {la plus grande de ces choses} "the greatest of these things".

If the adjective comes after the noun, the article is repeated: {l’homme le plus sage} "the wisest man".

## Forms of their own

{bon} makes {meilleur}, feminine {meilleure}: you do not say {plus bon}. {bien} "well" makes {mieux}: {elle chante mieux} "she sings better". {mauvais} makes {plus mauvais} or {pire} "worse".

English "better" serves both cases. In French, {meilleur} goes with a noun and {mieux} goes with a verb.`),
  vocab: [
    V('plus', 'plus', 'more'),
    V('moins', 'moins', 'less'),
    V('aussi', 'aussi', 'as; also'),
    V('que', 'que', 'that; than'),
    V('sage', 'sage', 'wise'),
    V('meilleur', 'meilleur', 'better, best (with a noun)'),
    V('mieux', 'mieux', 'better (with a verb)'),
    V('pire', 'pire', 'worse'),
    V('mauvais', 'mauvais', 'bad'),
    V('jeune', 'jeune', 'young'),
    V('chose', 'chose', 'thing'),
  ],
  rules: [
    { n: '1', text: T('{plus}, {moins}, {aussi} + adjective + {que}.') },
    { n: '2', text: T('Superlative: {le}, {la}, {les} + {plus} + adjective + {de}.') },
    { n: '3', text: T('{bon} gives {meilleur}; {bien} gives {mieux}.') },
  ],
  notes: [
    { label: T('The younger of two'), text: T('Luke 15.12 calls the younger son {le plus jeune}, though there are only two. French uses {le plus} both for two and for many.') },
  ],
  examples: [
    { text: 'Mon Père … est plus grand que tous', gloss: T('My Father … is greater than all.') },
    { text: 'C’est le premier et le plus grand commandement', gloss: T('It is the first and greatest commandment.') },
    { text: 'la plus grande de ces choses, c’est la charité', gloss: T('The greatest of these things is love.') },
    { text: 'Ce pain est meilleur que l’autre.', gloss: T('This bread is better than the other.') },
  ],
  tables: [
    { caption: T('Degrees'), head: [T('Base'), T('More'), T('The most')], rows: [['grand', 'plus grand', 'le plus grand'], ['sage', 'plus sage', 'le plus sage'], ['bon', 'meilleur', 'le meilleur'], ['bien', 'mieux', 'le mieux'], ['mauvais', 'pire, plus mauvais', 'le pire, le plus mauvais']] },
  ],
  exercise: { kind: 'choose', prompt: T('Fill in: "Ce livre est ___" ("this book is better").'), options: [T('meilleur'), T('plus bon'), T('meilleure')], answer: 0, explanation: T('{livre} is a masculine noun: the comparative of {bon} is {meilleur}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Il est ___ sage que moi" ("he is less wise than I am").'), answer: 'moins', hint: T('The opposite of {plus}.'), explanation: T('{moins} … {que} puts the one named before it below the one named after it.') },
    { kind: 'choose', prompt: T('"She sings better" is:'), options: [T('Elle chante mieux'), T('Elle chante meilleure'), T('Elle chante plus bien')], answer: 0, explanation: T('With a verb, "better" is {mieux}, which does not change.') },
    { kind: 'match', prompt: T('Match the French with its meaning.'), pairs: [{ a: 'plus grand que toi', b: T('bigger than you') }, { a: 'moins grand que toi', b: T('less big than you') }, { a: 'aussi grand que toi', b: T('as big as you') }, { a: 'le plus grand de tous', b: T('the biggest of all') }], answer: [0, 1, 2, 3], explanation: T('Only the superlative takes the article and {de}.') },
  ],
};
