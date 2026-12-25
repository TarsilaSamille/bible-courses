import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('Adjectives'),
  subtitle: T('אִישׁ טוֹב, אִשָּׁה טוֹבָה'),
  section: T('Nouns, adjectives and pronouns'),
  bibleRef: ['GEN.1.16', 'GEN.1.31', 'PSA.100.5', 'DEU.8.7'],
  body: C(`The Hebrew adjective comes after the noun and agrees with it in gender and number. It has four forms, all "good": {טוֹב} (tov) masculine, {טוֹבָה} (tova) feminine, {טוֹבִים} (tovim) masculine plural, {טוֹבוֹת} (tovot) feminine plural.

## Next to the noun

{אִישׁ טוֹב} (ish tov) "a good man", {אִשָּׁה טוֹבָה} (ishsha tova) "a good woman". If the noun is definite, the adjective also takes the article: {הָאִישׁ הַטּוֹב} (haish hattov) "the good man", literally "the man the good".

## As a statement

Without an article on the adjective, the sentence states something: {הָאִישׁ טוֹב} (haish tov) "the man is good". Hebrew does not need the verb "to be" here. The adjective may come first: {טוֹב הָאִישׁ} (tov haish), with the same basic meaning.

## Agreeing with the gender

What counts is the real gender of the noun, not its ending. {עָרִים} (ʿarim) "cities" is feminine, hence {עָרִים גְּדֹלוֹת} (ʿarim gedolot) "great cities". {אָבוֹת} (avot) "fathers" is masculine, hence {אָבוֹת טוֹבִים} (avot tovim) "good fathers".

## A vowel that shortens

In {גָּדוֹל} (gadol) "great, big" the first vowel becomes a sheva when the word grows: {גְּדוֹלָה} (gedola), {גְּדוֹלִים} (gedolim).`),
  vocab: [
    V('טוֹב', 'טוֹב', 'good'),
    V('גָּדוֹל', 'גָּדוֹל', 'great, big'),
    V('קָטֹן', 'קָטֹן', 'small'),
    V('רַע', 'רַע', 'bad, evil'),
    V('קָדוֹשׁ', 'קָדוֹשׁ', 'holy'),
    V('חָדָשׁ', 'חָדָשׁ', 'new'),
    V('רַב', 'רַב', 'much, many'),
    V('צַדִּיק', 'צַדִּיק', 'righteous'),
    V('מְאֹד', 'מְאֹד', 'very'),
    V('גּוֹי', 'גּוֹי', 'nation, people'),
  ],
  rules: [
    { n: '1', text: T('The adjective follows the noun and agrees in gender and number.') },
    { n: '2', text: T('Noun with article + adjective with article: {הָאִישׁ הַטּוֹב} "the good man".') },
    { n: '3', text: T('Noun with article + adjective without article: {הָאִישׁ טוֹב} "the man is good".') },
  ],
  notes: [
    { label: T('The name of God'), text: T('{יְהוָה} are the four letters of the name of God. Out of reverence, Jewish tradition reads {אֲדֹנָי} (Adonai) "Lord" in its place, and the vowel points come from that reading. The Latin letters here follow that tradition.') },
  ],
  examples: [
    { text: 'וְהִנֵּה־טוֹב מְאֹד', translit: 'vehinne tov meod', gloss: T('And behold, it was very good.') },
    { text: 'אֶת־הַמָּאוֹר הַגָּדֹל', translit: 'et hammaor haggadol', gloss: T('The great light.') },
    { text: 'אֶל־אֶרֶץ טוֹבָה', translit: 'el erets tova', gloss: T('To a good land.') },
    { text: 'כִּי־טוֹב יְהוָה', translit: 'ki tov Adonai', gloss: T('For the Lord is good.') },
  ],
  tables: [
    { caption: T('The four forms'), head: [T('Meaning'), 'Masc. sing.', 'Fem. sing.', 'Masc. pl.', 'Fem. pl.'], rows: [[T('good'), 'טוֹב', 'טוֹבָה', 'טוֹבִים', 'טוֹבוֹת'], [T('great'), 'גָּדוֹל', 'גְּדוֹלָה', 'גְּדוֹלִים', 'גְּדוֹלוֹת'], [T('bad'), 'רַע', 'רָעָה', 'רָעִים', 'רָעוֹת'], [T('new'), 'חָדָשׁ', 'חֲדָשָׁה', 'חֲדָשִׁים', 'חֲדָשׁוֹת']] },
  ],
  exercise: { kind: 'choose', prompt: T('What does {הָאִישׁ טוֹב} mean?'), options: [T('the good man'), T('the man is good'), T('a good man')], answer: 1, explanation: T('The noun has the article and the adjective does not: it is a full sentence.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with the form of {טוֹב}: {אִשָּׁה} ___ "a good woman".'), answer: 'טוֹבָה', hint: T('The noun is feminine singular.'), explanation: T('The adjective takes {־ָה} to agree with {אִשָּׁה}.') },
    { kind: 'choose', prompt: T('Which is the right form of "great cities"?'), options: [T('עָרִים גְּדֹלִים'), T('עָרִים גְּדֹלוֹת'), T('עָרִים גָּדוֹל')], answer: 1, explanation: T('{עָרִים} ends like a masculine, but it is feminine, and the adjective follows the real gender.') },
    { kind: 'match', prompt: T('Match the Hebrew with its meaning.'), pairs: [{ a: 'הַיּוֹם הַגָּדוֹל', b: T('the great day') }, { a: 'הַיּוֹם גָּדוֹל', b: T('the day is great') }, { a: 'יוֹם גָּדוֹל', b: T('a great day') }], answer: [0, 1, 2], explanation: T('What decides is where the article is: on both, on the noun alone or on neither.') },
  ],
};
