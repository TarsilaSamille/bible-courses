import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('The definite article'),
  subtitle: T('הַמֶּלֶךְ, הָאָרֶץ'),
  section: T('Alphabet and article'),
  bibleRef: ['GEN.1.1', '2SA.12.7'],
  body: C(`Hebrew has a single article, "the". It is a syllable attached to the front of the word, and it does not change with gender or number.

## The common form

It is {הַ} (ha) plus a dagesh in the next letter, which is thus doubled: {מֶלֶךְ} (melekh) "a king", {הַמֶּלֶךְ} (hammelekh) "the king"; {יוֹם} (yom) "a day", {הַיּוֹם} (hayyom) "the day".

## Before א, ע and ר

These letters do not accept the doubling dagesh. In exchange, the vowel of the article becomes long: {הָאִישׁ} (haish) "the man", {הָעִיר} (haʿir) "the city", {הָרֹאשׁ} (harosh) "the head".

## Before ה and ח

There is no dagesh here either, but as a rule the article stays {הַ}: {הַחֹשֶׁךְ} (haḥoshekh) "the darkness". Before {חָ}, and before unstressed {הָ} or {עָ}, it is {הֶ}: {הֶחָכָם} (heḥakham) "the wise man", {הֶהָרִים} (heharim) "the mountains".

## Without the article

There is no word for "a" or "an": {אִישׁ} (ish) is "man" or "a man", depending on the sentence. And {אֶרֶץ} (erets) "land, earth" changes its vowel with the article: {הָאָרֶץ} (haarets) "the earth".`),
  vocab: [
    V('יוֹם', 'יוֹם', 'day'),
    V('אִישׁ', 'אִישׁ', 'man'),
    V('עִיר', 'עִיר', 'city'),
    V('רֹאשׁ', 'רֹאשׁ', 'head'),
    V('אֶרֶץ', 'אֶרֶץ', 'land, earth'),
    V('שָׁמַיִם', 'שָׁמַיִם', 'heavens, sky'),
    V('חֹשֶׁךְ', 'חֹשֶׁךְ', 'darkness'),
    V('הַר', 'הַר', 'mountain'),
    V('בַּיִת', 'בַּיִת', 'house'),
    V('חָכָם', 'חָכָם', 'wise'),
  ],
  rules: [
    { n: '1', text: T('The article is {הַ} + dagesh: {הַבַּיִת} (habbayit) "the house".') },
    { n: '2', text: T('Before {א}, {ע} and {ר}, it is generally {הָ}, without dagesh.') },
    { n: '3', text: T('The article is the same for masculine, feminine, singular and plural.') },
  ],
  notes: [
    { label: T('Today'), text: T('{הַיּוֹם} is "the day", but it also means "today": this day on which one is speaking.') },
  ],
  examples: [
    { text: 'אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ', translit: 'et hashshamayim veet haarets', gloss: T('The heavens and the earth.') },
    { text: 'אַתָּה הָאִישׁ', translit: 'atta haish', gloss: T('You are the man.') },
    { text: 'אֶל־הֶהָרִים', translit: 'el heharim', gloss: T('To the mountains.') },
  ],
  tables: [
    { caption: T('The article before each letter'), head: [T('Before'), T('Article'), T('Example')], rows: [[T('ordinary letter'), 'הַ + dagesh', 'הַמֶּלֶךְ'], ['א, ע, ר', 'הָ', 'הָאִישׁ'], ['ה, ח', 'הַ', 'הַחֹשֶׁךְ'], [T('חָ; unstressed הָ, עָ'), 'הֶ', 'הֶהָרִים']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "the king"?'), options: [T('הָמֶלֶךְ'), T('הֶמֶלֶךְ'), T('הַמֶּלֶךְ')], answer: 2, explanation: T('{מ} is an ordinary letter: {הַ} with dagesh.') },
  exercises: [
    { kind: 'fill', prompt: T('Add the article to {אֶרֶץ} and write the whole word: ___ "the earth".'), answer: 'הָאָרֶץ', hint: T('The article is attached in front of the alef.'), explanation: T('Before {א} the article is {הָ}, and here the vowel of the word also changes.') },
    { kind: 'choose', prompt: T('Why is there no dagesh after the article in {הָעִיר}?'), options: [T('the word is feminine'), T('the word is short'), T('{ע} is not doubled')], answer: 2, explanation: T('{ע} does not take the doubling dagesh, and the vowel of the article becomes long.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'הַיּוֹם', b: T('the day') }, { a: 'הָרֹאשׁ', b: T('the head') }, { a: 'הָעִיר', b: T('the city') }, { a: 'הַבַּיִת', b: T('the house') }], answer: [0, 1, 2, 3], explanation: T('Take off the article and the vocabulary word appears: {יוֹם}, {רֹאשׁ}, {עִיר}, {בַּיִת}.') },
  ],
};
