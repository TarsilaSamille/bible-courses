import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Questions and relative clauses'),
  subtitle: T('מִי, מָה, אֲשֶׁר'),
  section: T('Prepositions, comparison, questions and time'),
  bibleRef: ['GEN.4.9', 'GEN.24.58', 'ISA.6.8', 'PSA.22.2', 'EXO.3.5'],
  body: C(`Biblical Hebrew has no question mark. The reader recognizes a question by its words.

## Yes or no questions

One puts {הֲ} (ha) on the front of the first word: {הֲשֹׁמֵר אָחִי אָנֹכִי} (hashomer aḥi anokhi) "am I my brother's keeper?". Do not confuse it with the article, which usually has {הַ} or {הָ}. {הֲלֹא} (halo) "is it not that...?" expects a "yes".

## The question words

{מִי} (mi) "who", {מָה} (ma) "what", {אֵי} (e) and {אַיֵּה} (ayye) "where", {לָמָּה} (lamma) and {מַדּוּעַ} (madduaʿ) "why", {מָתַי} (matay) "when", {אֵיךְ} (ekh) "how". The vowel of {מָה} varies: {מַה־טּוֹב} (mattov) "what is good?".

## The relative word

{אֲשֶׁר} (asher) "that, which, who" links a clause to a noun: {הָאָרֶץ אֲשֶׁר אַרְאֶךָּ} (haarets asher arekka) "the land that I will show you". It does not change with gender or number.

## With a preposition

When there is a noun before {אֲשֶׁר}, the preposition usually comes later, with a suffix. Without such a noun, it can be attached to {אֲשֶׁר}: {בַּאֲשֶׁר} (baasher) "where". {הַמָּקוֹם אֲשֶׁר אַתָּה עוֹמֵד עָלָיו} (hammaqom asher atta ʿomed ʿalav), literally "the place that you are standing on it", is "the place where you are standing".`),
  vocab: [
    V('מִי', 'מִי', 'who'),
    V('מָה', 'מָה', 'what'),
    V('אַיֵּה', 'אַיֵּה', 'where'),
    V('לָמָּה', 'לָמָּה', 'why, what for'),
    V('מַדּוּעַ', 'מַדּוּעַ', 'why'),
    V('מָתַי', 'מָתַי', 'when'),
    V('אֵיךְ', 'אֵיךְ', 'how'),
    V('אֲשֶׁר', 'אֲשֶׁר', 'that, which, who'),
    V('אֱנוֹשׁ', 'אֱנוֹשׁ', 'man, mortal'),
  ],
  rules: [
    { n: '1', text: T('{הֲ} on the first word makes a yes or no question.') },
    { n: '2', text: T('{מִי} asks about people, {מָה} about things.') },
    { n: '3', text: T('{אֲשֶׁר} is the same for masculine, feminine, singular and plural.') },
  ],
  notes: [
    { label: T('Answering "yes"'), text: T('To say "yes", it is common to repeat the main word of the question. In Genesis 24:58 Rebekah is asked {הֲתֵלְכִי} (hatelekhi) "will you go?", and she answers {אֵלֵךְ} (elekh) "I will go".') },
  ],
  examples: [
    { text: 'אֵי הֶבֶל אָחִיךָ', translit: 'e hevel aḥikha', gloss: T('Where is Abel your brother?') },
    { text: 'אֶת־מִי אֶשְׁלַח וּמִי יֵלֶךְ־לָנוּ', translit: 'et mi eshlaḥ umi yelekh lanu', gloss: T('Whom shall I send, and who will go for us?') },
    { text: 'אֵלִי אֵלִי לָמָה עֲזַבְתָּנִי', translit: 'eli eli lama ʿazavtani', gloss: T('My God, my God, why have you forsaken me?') },
    { text: 'הַמָּקוֹם אֲשֶׁר אַתָּה עוֹמֵד עָלָיו', translit: 'hammaqom asher atta ʿomed ʿalav', gloss: T('The place where you are standing.') },
  ],
  tables: [
    { caption: T('Question words'), head: [T('Hebrew'), T('Asks about')], rows: [['מִי', T('person')], ['מָה', T('thing')], ['אַיֵּה, אֵי', T('place')], ['מָתַי', T('time')], ['לָמָּה, מַדּוּעַ', T('reason')], ['אֵיךְ', T('manner')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Which of these is a question?'), options: [T('אָנֹכִי שֹׁמֵר'), T('הָאִישׁ הַשֹּׁמֵר'), T('הֲשֹׁמֵר אָחִי אָנֹכִי')], answer: 2, explanation: T('The {הֲ} on the first word opens a yes or no question.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in "who": {אֶת־}___ {אֶשְׁלַח} "whom shall I send?".'), answer: 'מִי', hint: T('Two letters; it asks about a person.'), explanation: T('{מִי} does not change; it is {אֶת־} that shows it is the object.') },
    { kind: 'choose', prompt: T('In {הַמָּקוֹם אֲשֶׁר אַתָּה עוֹמֵד עָלָיו}, what does the suffix of {עָלָיו} refer to?'), options: [T('{אַתָּה} "you"'), T('God'), T('{הַמָּקוֹם} "the place"')], answer: 2, explanation: T('"On it" picks up the place: this is how Hebrew says "where" or "on which".') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'מָה', b: T('what') }, { a: 'אַיֵּה', b: T('where') }, { a: 'מָתַי', b: T('when') }, { a: 'לָמָּה', b: T('why') }], answer: [0, 1, 2, 3], explanation: T('{לָמָּה} joins {לְ} and {מָה}: "for what?".') },
  ],
};
