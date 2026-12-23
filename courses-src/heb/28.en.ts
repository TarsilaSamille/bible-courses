import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('"First, second, third"'),
  subtitle: T('רִאשׁוֹן, שֵׁנִי, שְׁלִישִׁי'),
  section: T('Ordinals'),
  bibleRef: ['GEN.1.8', 'GEN.1.13', 'EXO.12.2', 'ISA.44.6'],
  body: C(`Ordinals tell the position in a sequence. In Hebrew they are adjectives: they come after the noun and agree with it.

## First

{רִאשׁוֹן} (rishon) "first" comes from {רֹאשׁ} (rosh) "head", not from the number "one". The opposite is {אַחֲרוֹן} (aḥaron) "last", from the root of {אַחַר} (aḥar) "after".

## From second to tenth

They are formed from the number with {־ִי} at the end: {שֵׁנִי} (sheni) "second", {שְׁלִישִׁי} (shelishi) "third", {רְבִיעִי} (reviʿi) "fourth". The feminine ends in {־ִית}: {שְׁלִישִׁית} (shelishit), {שְׁבִיעִית} (sheviʿit) "seventh".

## No crossing over

The exchange of genders seen from three to ten does not happen here. A masculine noun calls for a masculine ordinal: {יוֹם שְׁלִישִׁי} (yom shelishi) "third day". A feminine noun calls for a feminine one: {הַשָּׁנָה הַשְּׁבִיעִית} (hashshana hashsheviʿit) "the seventh year".

## After ten

There is no special form. The ordinary number is used, and the context shows that it means order.

## Once more

The feminine {שֵׁנִית} (shenit) on its own means "a second time".`),
  vocab: [
    V('רִאשׁוֹן', 'רִאשׁוֹן', 'first'),
    V('שֵׁנִי', 'שֵׁנִי', 'second'),
    V('שְׁלִישִׁי', 'שְׁלִישִׁי', 'third'),
    V('רְבִיעִי', 'רְבִיעִי', 'fourth'),
    V('חֲמִישִׁי', 'חֲמִישִׁי', 'fifth'),
    V('שִׁשִּׁי', 'שִׁשִּׁי', 'sixth'),
    V('שְׁבִיעִי', 'שְׁבִיעִי', 'seventh'),
    V('עֲשִׂירִי', 'עֲשִׂירִי', 'tenth'),
    V('אַחֲרוֹן', 'אַחֲרוֹן', 'last'),
  ],
  rules: [
    { n: '1', text: T('The ordinal is an adjective: it comes after the noun and agrees with it.') },
    { n: '2', text: T('Masculine in {־ִי}, feminine in {־ִית}, from "second" to "tenth".') },
    { n: '3', text: T('Above ten, the ordinary number serves as an ordinal.') },
  ],
  notes: [
    { label: T('The first day in Genesis'), text: T('Genesis 1:5 says {יוֹם אֶחָד} (yom eḥad) "one day", with the ordinary number. From the second on come the ordinals: {יוֹם שֵׁנִי} (yom sheni), {יוֹם שְׁלִישִׁי}.') },
  ],
  examples: [
    { text: 'וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם שֵׁנִי', translit: 'vayehi ʿerev vayehi voqer yom sheni', gloss: T('And there was evening and there was morning, a second day.') },
    { text: 'רִאשׁוֹן הוּא לָכֶם לְחָדְשֵׁי הַשָּׁנָה', translit: 'rishon hu lakhem leḥodshe hashshana', gloss: T('It is the first of the months of the year for you.') },
    { text: 'אֲנִי רִאשׁוֹן וַאֲנִי אַחֲרוֹן', translit: 'ani rishon vaani aḥaron', gloss: T('I am the first and I am the last.') },
  ],
  tables: [
    { caption: T('Number and ordinal'), head: [T('Value'), T('Number, with feminine'), 'Ordinal masc.', 'Ordinal fem.'], rows: [['1', 'אַחַת', 'רִאשׁוֹן', 'רִאשׁוֹנָה'], ['2', 'שְׁתַּיִם', 'שֵׁנִי', 'שֵׁנִית'], ['3', 'שָׁלֹשׁ', 'שְׁלִישִׁי', 'שְׁלִישִׁית'], ['4', 'אַרְבַּע', 'רְבִיעִי', 'רְבִיעִית'], ['5', 'חָמֵשׁ', 'חֲמִישִׁי', 'חֲמִישִׁית'], ['6', 'שֵׁשׁ', 'שִׁשִּׁי', 'שִׁשִּׁית'], ['7', 'שֶׁבַע', 'שְׁבִיעִי', 'שְׁבִיעִית'], ['8', 'שְׁמֹנֶה', 'שְׁמִינִי', 'שְׁמִינִית'], ['9', 'תֵּשַׁע', 'תְּשִׁיעִי', 'תְּשִׁיעִית'], ['10', 'עֶשֶׂר', 'עֲשִׂירִי', 'עֲשִׂירִית']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which word does {רִאשׁוֹן} "first" come from?'), options: [T('אֶחָד'), T('רֹאשׁ'), T('אִישׁ')], answer: 1, explanation: T('The first is the one at the "head".') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in "third": {יוֹם} ___'), answer: 'שְׁלִישִׁי', hint: T('It comes from the root of {שָׁלֹשׁ}.'), explanation: T('{יוֹם} is masculine, so the ordinal ends in {־ִי}.') },
    { kind: 'choose', prompt: T('How do you say "the seventh year"?'), options: [T('הַשָּׁנָה הַשְּׁבִיעִי'), T('הַשָּׁנָה הַשְּׁבִיעִית'), T('שֶׁבַע שָׁנִים')], answer: 1, explanation: T('{שָׁנָה} is feminine and calls for {־ִית}; {שֶׁבַע שָׁנִים} is "seven years".') },
    { kind: 'match', prompt: T('Match the number with the ordinal.'), pairs: [{ a: 'שְׁנַיִם', b: 'שֵׁנִי' }, { a: 'אַרְבַּע', b: 'רְבִיעִי' }, { a: 'שֵׁשׁ', b: 'שִׁשִּׁי' }, { a: 'עֶשֶׂר', b: 'עֲשִׂירִי' }], answer: [0, 1, 2, 3], explanation: T('In {רְבִיעִי} the {א} of {אַרְבַּע} disappears.') },
  ],
};
