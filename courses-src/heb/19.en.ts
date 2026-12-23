import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Comparisons and colors'),
  subtitle: T('טוֹב מִן, לָבָן, שָׁחֹר'),
  section: T('Prepositions, comparison, questions and time'),
  bibleRef: ['PRO.8.11', 'ECC.7.1', 'SNG.1.5', '1SA.9.2'],
  body: C(`The Hebrew adjective has no special form for "better" or "bigger". Comparison is made with {מִן} (min), the same word as "from".

## "More than"

{טוֹב מִן} (tov min) is literally "good from", that is, "better than": {טוֹבָה חָכְמָה מִפְּנִינִים} (tova ḥokhma mippeninim) "wisdom is better than jewels". The adjective still agrees with the noun.

## The highest degree

For "the biggest" or "the smallest", the article is often enough: {הַקָּטָן} (haqqatan) "the smallest, the youngest". The context shows that the highest degree is meant.

## Equality

"Like, as" is {כְּ}: {כַּשֶּׁלֶג} (kashsheleg) "like snow".

## The colors

They are ordinary adjectives and agree with the noun: {לָבָן} (lavan) "white", feminine {לְבָנָה} (levana); {שָׁחֹר} (shaḥor) "black", feminine {שְׁחֹרָה} (sheḥora); {אָדֹם} (adom) "red", feminine {אֲדֻמָּה} (adumma). The Bible also speaks of color with nouns, such as {תְּכֵלֶת} (tekhelet), a blue-violet thread or cloth.`),
  vocab: [
    V('חָכְמָה', 'חָכְמָה', 'wisdom'),
    V('לָבָן', 'לָבָן', 'white'),
    V('שָׁחֹר', 'שָׁחֹר', 'black'),
    V('אָדֹם', 'אָדֹם', 'red'),
    V('תְּכֵלֶת', 'תְּכֵלֶת', 'blue-violet, blue cloth'),
    V('שֶׁלֶג', 'שֶׁלֶג', 'snow'),
    V('יַיִן', 'יַיִן', 'wine'),
    V('שֶׁמֶן', 'שֶׁמֶן', 'oil'),
    V('גָּבֹהַּ', 'גָּבֹהַּ', 'high, tall'),
    V('כֶּסֶף', 'כֶּסֶף', 'silver, money'),
  ],
  rules: [
    { n: '1', text: T('Adjective + {מִן} = "more than".') },
    { n: '2', text: T('The adjective does not change its degree; it is {מִן} that compares.') },
    { n: '3', text: T('Colors agree: {לָבָן}, {לְבָנָה}.') },
  ],
  notes: [
    { label: T('Red, man and ground'), text: T('{אָדֹם} "red", {אָדָם} (adam) "human being" and {אֲדָמָה} (adama) "ground" share the same first three consonants. Genesis 2:7 brings the last two together: the man is formed from the dust of the ground.') },
  ],
  examples: [
    { text: 'כִּי־טוֹבָה חָכְמָה מִפְּנִינִים', translit: 'ki tova ḥokhma mippeninim', gloss: T('For wisdom is better than jewels.') },
    { text: 'טוֹב שֵׁם מִשֶּׁמֶן טוֹב', translit: 'tov shem mishshemen tov', gloss: T('A good name is better than good oil.') },
    { text: 'גָּבֹהַּ מִכָּל־הָעָם', translit: 'gavoah mikkol haʿam', gloss: T('Taller than all the people.') },
    { text: 'שְׁחוֹרָה אֲנִי וְנָאוָה', translit: 'sheḥora ani venava', gloss: T('I am dark and lovely.') },
  ],
  tables: [
    { caption: T('Colors'), head: [T('Meaning'), T('Masculine'), T('Feminine')], rows: [[T('white'), 'לָבָן', 'לְבָנָה'], [T('black'), 'שָׁחֹר', 'שְׁחֹרָה'], [T('red'), 'אָדֹם', 'אֲדֻמָּה']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {טוֹבָה חָכְמָה מִפְּנִינִים}, what shows the comparison?'), options: [T('the ending {־ָה} of {טוֹבָה}'), T('{מִ} attached to {פְּנִינִים}'), T('the word order')], answer: 1, explanation: T('Attached {מִן} means "than"; {־ָה} is just the feminine.') },
  exercises: [
    { kind: 'fill', prompt: T('Write the feminine of {לָבָן}: ___ "white".'), answer: 'לְבָנָה', hint: T('Add the common feminine ending.'), explanation: T('The color agrees like any adjective, and the first vowel shortens.') },
    { kind: 'choose', prompt: T('How do you say "greater than the king"?'), options: [T('גָּדוֹל כַּמֶּלֶךְ'), T('גָּדוֹל מִן־הַמֶּלֶךְ'), T('הַמֶּלֶךְ הַגָּדוֹל')], answer: 1, explanation: T('{מִן} compares; with {כְּ} it would be "great like the king".') },
    { kind: 'match', prompt: T('Match the Hebrew with its meaning.'), pairs: [{ a: 'שֶׁלֶג לָבָן', b: T('white snow') }, { a: 'סוּס שָׁחֹר', b: T('black horse') }, { a: 'טוֹב מִיַּיִן', b: T('better than wine') }, { a: 'כַּשֶּׁלֶג', b: T('like snow') }], answer: [0, 1, 2, 3], explanation: T('The adjective comes after the noun, {מִן} compares and {כְּ} makes equal.') },
  ],
};
