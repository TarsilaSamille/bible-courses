import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Adverbs'),
  subtitle: T('מְאֹד, שָׁם, הַיּוֹם'),
  section: T('Adverb and negation'),
  bibleRef: ['GEN.1.7', 'GEN.12.5', 'GEN.15.1', 'PSA.121.6'],
  body: C(`The adverb tells how, where, when or how much. Hebrew has no ending of its own for it, like English "-ly", and so it draws adverbs from several places.

## Words that are already adverbs

{מְאֹד} (meod) "very", {שָׁם} (sham) "there", {פֹּה} (po) "here", {כֹּה} (ko) and {כֵּן} (ken) "thus, so", {עַתָּה} (ʿatta) "now", {אָז} (az) "then", {עוֹד} (ʿod) "still, more". {מְאֹד} comes after the adjective: {טוֹב מְאֹד} (tov meod) "very good".

## A noun used as an adverb

{הַיּוֹם} (hayyom) "today" is "the day". With {בְּ}, a noun tells in what manner: {בְּשָׁלוֹם} (beshalom) "in peace".

## The ending ־ָם

Some words have it: {יוֹמָם} (yomam) "by day", {חִנָּם} (ḥinnam) "for nothing, without cause".

## Where to

An unstressed {־ָה} at the end shows direction: {אֶרֶץ} (erets) "land", {אַרְצָה} (artsa) "to the land"; {שָׁמָּה} (shamma) "to there".

## A verb that acts as an adverb

{שָׁב} (shav) "to return" next to another verb can mean "again": {וַיָּשָׁב וַיִּשְׁלַח} (vayyashov vayyishlaḥ) "and he sent again".`),
  vocab: [
    V('שָׁם', 'שָׁם', 'there'),
    V('פֹּה', 'פֹּה', 'here'),
    V('כֵּן', 'כֵּן', 'so, thus'),
    V('עַתָּה', 'עַתָּה', 'now'),
    V('אָז', 'אָז', 'then'),
    V('עוֹד', 'עוֹד', 'still, more'),
    V('יוֹמָם', 'יוֹמָם', 'by day'),
    V('חִנָּם', 'חִנָּם', 'for nothing, without cause'),
    V('הַרְבֵּה', 'הַרְבֵּה', 'much, a lot'),
    V('מְעַט', 'מְעַט', 'a little'),
  ],
  rules: [
    { n: '1', text: T('{מְאֹד} comes after the word it strengthens.') },
    { n: '2', text: T('Unstressed {־ָה} at the end = "to, toward".') },
    { n: '3', text: T('{בְּ} + noun can serve as an adverb of manner.') },
  ],
  notes: [
    { label: T('Two different {־ָה}'), text: T('The {־ָה} of the feminine is stressed: {טוֹבָה} (tova). The one for direction is not: in {אַרְצָה} the stress stays at the beginning, ARtsa.') },
  ],
  examples: [
    { text: 'וַיְהִי־כֵן', translit: 'vayehi khen', gloss: T('And it was so.') },
    { text: 'וַיֵּצְאוּ לָלֶכֶת אַרְצָה כְּנַעַן', translit: 'vayyetseu lalekhet artsa kenaʿan', gloss: T('And they set out to go to the land of Canaan.') },
    { text: 'שְׂכָרְךָ הַרְבֵּה מְאֹד', translit: 'sekharekha harbe meod', gloss: T('Your reward is very great.') },
    { text: 'יוֹמָם הַשֶּׁמֶשׁ לֹא־יַכֶּכָּה', translit: 'yomam hashshemesh lo yakkekka', gloss: T('By day the sun will not strike you.') },
  ],
  tables: [
    { caption: T('Common adverbs'), head: [T('Question'), T('Hebrew'), T('Meaning')], rows: [[T('where?'), 'פֹּה, שָׁם', T('here, there')], [T('when?'), 'עַתָּה, אָז', T('now, then')], [T('how?'), 'כֹּה, כֵּן', T('thus')], [T('how much?'), 'מְאֹד, מְעַט', T('very, a little')]] },
  ],
  exercise: { kind: 'choose', prompt: T('What does the ending of {אַרְצָה} show?'), options: [T('feminine: "good land"'), T('possession: "my land"'), T('direction: "to the land"')], answer: 2, explanation: T('It is the unstressed {־ָה}, which shows where one is going.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in "very": {טוֹב} ___ "very good".'), answer: 'מְאֹד', hint: T('It is at the end of creation, in Genesis 1:31.'), explanation: T('In Hebrew this adverb comes after the adjective.') },
    { kind: 'choose', prompt: T('How do you say "by day"?'), options: [T('יוֹמַיִם'), T('יָמִים'), T('יוֹמָם')], answer: 2, explanation: T('The ending {־ָם} makes the adverb; {יוֹמַיִם} is "two days" and {יָמִים} is "days".') },
    { kind: 'match', prompt: T('Match the adverb with its meaning.'), pairs: [{ a: 'שָׁם', b: T('there') }, { a: 'עַתָּה', b: T('now') }, { a: 'כֵּן', b: T('so') }, { a: 'עוֹד', b: T('still') }], answer: [0, 1, 2, 3], explanation: T('Do not confuse {שָׁם} "there" with {שֵׁם} "name".') },
  ],
};
