import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('The day, the week and the feasts'),
  subtitle: T('עֶרֶב, בֹּקֶר, שַׁבָּת, חֹדֶשׁ'),
  section: T('Prepositions, comparison, questions and time'),
  bibleRef: ['GEN.1.5', 'GEN.2.3', 'LEV.23.24', 'ECC.3.1'],
  body: C(`The words for time appear in the Bible from its first page.

## The day

{עֶרֶב} (ʿerev) "evening" and {בֹּקֶר} (boqer) "morning" mark the day in Genesis 1, in that order. {יוֹם} (yom) "day" can be the whole day or only the light part, in contrast with {לַיְלָה} (layela) "night".

## The week

{שָׁבוּעַ} (shavuaʿ) "week" comes from the same root as {שֶׁבַע} (shevaʿ) "seven". The seventh day is {שַׁבָּת} (shabbat), linked to the verb {שָׁבַת} (shavat) "to cease, stop". The other days have no name of their own in the Bible: they are counted.

## The month

{חֹדֶשׁ} (ḥodesh) "month" is also the new moon, and has the root of {חָדָשׁ} (ḥadash) "new". Months are usually numbered: {בַּחֹדֶשׁ הַשְּׁבִיעִי} (baḥodesh hashsheviʿi) "in the seventh month". Names such as {נִיסָן} (nisan) appear in late books, such as Esther.

## The feasts

{מוֹעֵד} (moʿed) is the appointed time, the fixed meeting. {חַג} (ḥag) is the pilgrimage feast: {פֶּסַח} (pesaḥ) "Passover", {שָׁבֻעוֹת} (shavuʿot) "Weeks", {סֻכּוֹת} (sukkot) "Booths".`),
  vocab: [
    V('עֶרֶב', 'עֶרֶב', 'evening'),
    V('בֹּקֶר', 'בֹּקֶר', 'morning'),
    V('שָׁבוּעַ', 'שָׁבוּעַ', 'week'),
    V('חֹדֶשׁ', 'חֹדֶשׁ', 'month, new moon'),
    V('מוֹעֵד', 'מוֹעֵד', 'appointed time, feast'),
    V('חַג', 'חַג', 'pilgrimage feast'),
    V('פֶּסַח', 'פֶּסַח', 'Passover'),
    V('שָׁבַת', 'שָׁבַת', 'to cease, stop'),
    V('מָחָר', 'מָחָר', 'tomorrow'),
    V('עַתָּה', 'עַתָּה', 'now'),
  ],
  rules: [
    { n: '1', text: T('The Bible numbers the days and usually the months as well.') },
    { n: '2', text: T('{בְּ} shows the moment: {בַּבֹּקֶר} (babboqer) "in the morning".') },
    { n: '3', text: T('The same root links words: {חָדָשׁ} "new" and {חֹדֶשׁ} "month"; {שֶׁבַע} "seven" and {שָׁבוּעַ} "week".') },
  ],
  notes: [
    { label: T('To stop, not just to rest'), text: T('The verb in Genesis 2:2-3 is {שָׁבַת}: God ceased from the work. It is with this "ceasing" that the text links the seventh day.') },
  ],
  examples: [
    { text: 'וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם אֶחָד', translit: 'vayehi ʿerev vayehi voqer yom eḥad', gloss: T('And there was evening and there was morning, one day.') },
    { text: 'וַיְבָרֶךְ אֱלֹהִים אֶת־יוֹם הַשְּׁבִיעִי', translit: 'vayevarekh elohim et yom hashsheviʿi', gloss: T('And God blessed the seventh day.') },
    { text: 'לַכֹּל זְמָן וְעֵת לְכָל־חֵפֶץ', translit: 'lakkol zeman veʿet lekhol ḥefets', gloss: T('For everything there is a season, and a time for every purpose.') },
  ],
  tables: [
    { caption: T('From the shortest to the longest'), head: [T('Hebrew'), T('Meaning'), 'Plural'], rows: [['יוֹם', T('day'), 'יָמִים'], ['שָׁבוּעַ', T('week'), 'שָׁבֻעוֹת'], ['חֹדֶשׁ', T('month'), 'חֳדָשִׁים'], ['שָׁנָה', T('year'), 'שָׁנִים']] },
  ],
  exercise: { kind: 'choose', prompt: T('In Genesis 1:5, what comes first?'), options: [T('the evening'), T('the morning'), T('the seventh day')], answer: 0, explanation: T('The verse says {וַיְהִי־עֶרֶב} and only then {וַיְהִי־בֹקֶר}.') },
  exercises: [
    { kind: 'fill', prompt: T('Write in Hebrew the plural of {יוֹם}: ___ "days".'), answer: 'יָמִים', hint: T('The vav in the middle disappears, and the common masculine plural ending is added.'), explanation: T('{יוֹם} is masculine and has an irregular plural.') },
    { kind: 'choose', prompt: T('With which word does {חֹדֶשׁ} "month" share its root?'), options: [T('חָדָשׁ'), T('חֹשֶׁךְ'), T('קֹדֶשׁ')], answer: 0, explanation: T('The three consonants are {ח}, {ד} and {שׁ}: the month begins with the new moon.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'שָׁבוּעַ', b: T('week') }, { a: 'בֹּקֶר', b: T('morning') }, { a: 'עֶרֶב', b: T('evening') }, { a: 'מוֹעֵד', b: T('appointed time') }], answer: [0, 1, 2, 3], explanation: T('{מוֹעֵד} is also used for the feasts, which have a fixed date.') },
  ],
};
