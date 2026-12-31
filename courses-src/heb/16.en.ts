import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Infinitives'),
  subtitle: T('לִשְׁמֹר, לַעֲשׂוֹת, זָכוֹר'),
  section: T('Other verb forms and gutturals'),
  bibleRef: ['GEN.2.17', 'EXO.20.8', 'ECC.3.7', '1KI.3.9'],
  body: C(`Hebrew has two infinitives. The more common one is called the construct and corresponds to English "to write, to do, to go".

## The construct with לְ

It appears very often with {לְ} "to": {לִשְׁמֹר} (lishmor) "to keep, in order to keep", {לִכְתֹּב} (likhtov) "to write". Weak verbs have forms of their own: {לַעֲשׂוֹת} (laʿasot) "to do", {לָלֶכֶת} (lalekhet) "to go", {לָתֵת} (latet) "to give", {לִהְיוֹת} (lihyot) "to be". Those that end in {ה} in the qatal make {־וֹת} in the infinitive.

## With "when"

After {בְּ}, and with a suffix to say who acts, the infinitive shows the moment: {בְּקוּמֶךָ} (bequmekha), a form used at a pause, is "when you rise".

## The absolute

The other infinitive, such as {זָכוֹר} (zakhor) "to remember", takes neither the prefix {לְ} nor a suffix. Placed next to the same verb, it strengthens the idea: {מוֹת תָּמוּת} (mot tamut), literally "to die you will die", means "you will surely die". On its own it can serve as a command: {זָכוֹר} "remember".`),
  vocab: [
    V('זָכַר', 'זָכַר', 'to remember'),
    V('מֵת', 'מוּת', 'to die'),
    V('שָׁפַט', 'שָׁפַט', 'to judge, govern'),
    V('בָּכָה', 'בָּכָה', 'to weep'),
    V('עֵת', 'עֵת', 'time, moment'),
    V('בִּקֵּשׁ', 'בִּקֵּשׁ', 'to seek'),
    V('שַׁבָּת', 'שַׁבָּת', 'Sabbath'),
    V('מִצְוָה', 'מִצְוָה', 'commandment'),
    V('שָׁכַב', 'שָׁכַב', 'to lie down'),
  ],
  rules: [
    { n: '1', text: T('Construct infinitive + {לְ} = "to do", "in order to do".') },
    { n: '2', text: T('Verbs in {־ָה} make the construct infinitive in {־וֹת}: {עָשָׂה}, {לַעֲשׂוֹת}.') },
    { n: '3', text: T('Absolute infinitive next to the same verb = emphasis.') },
  ],
  notes: [
    { label: T('The quotation marks of Hebrew'), text: T('{לֵאמֹר} (lemor) is the infinitive of {אָמַר} with {לְ}. In narrative it opens direct speech and works like a colon and quotation marks: "saying:".') },
  ],
  examples: [
    { text: 'מוֹת תָּמוּת', translit: 'mot tamut', gloss: T('You will surely die.') },
    { text: 'זָכוֹר אֶת־יוֹם הַשַּׁבָּת לְקַדְּשׁוֹ', translit: 'zakhor et yom hashshabbat leqaddesho', gloss: T('Remember the Sabbath day, to keep it holy.') },
    { text: 'עֵת לַחֲשׁוֹת וְעֵת לְדַבֵּר', translit: 'ʿet laḥashot veʿet ledabber', gloss: T('A time to be silent and a time to speak.') },
    { text: 'לִשְׁפֹּט אֶת־עַמְּךָ', translit: 'lishpot et ʿammekha', gloss: T('To judge your people.') },
  ],
  tables: [
    { caption: T('Construct infinitives with {לְ}'), head: [T('Verb'), T('Infinitive'), T('Meaning')], rows: [['שָׁמַר', 'לִשְׁמֹר', T('to keep')], ['עָשָׂה', 'לַעֲשׂוֹת', T('to do')], ['הָלַךְ', 'לָלֶכֶת', T('to go')], ['נָתַן', 'לָתֵת', T('to give')], ['בָּא', 'לָבוֹא', T('to come')], ['דִּבֶּר', 'לְדַבֵּר', T('to speak')]] },
  ],
  exercise: { kind: 'choose', prompt: T('What does {מוֹת תָּמוּת} mean?'), options: [T('you will not die'), T('you will surely die'), T('you died')], answer: 1, explanation: T('The absolute infinitive next to the same verb strengthens the statement.') },
  exercises: [
    { kind: 'fill', prompt: T('Form "to keep", from {שָׁמַר}, with the prefix {לְ}: ___'), answer: ['לִשְׁמֹר', 'לִשְׁמוֹר'], hint: T('The prefix is attached to the three root letters.'), explanation: T('Before a sheva, {לְ} becomes {לִ}: lishmor.') },
    { kind: 'choose', prompt: T('Which verb does {לָתֵת} come from?'), options: [T('מֵת'), T('נָתַן'), T('הָיָה')], answer: 1, explanation: T('It is "to give": the two {נ} of {נָתַן} do not appear in the infinitive.') },
    { kind: 'match', prompt: T('Match the infinitive with its meaning.'), pairs: [{ a: 'לַעֲשׂוֹת', b: T('to do') }, { a: 'לָלֶכֶת', b: T('to go') }, { a: 'לִהְיוֹת', b: T('to be') }, { a: 'לְדַבֵּר', b: T('to speak') }], answer: [0, 1, 2, 3], explanation: T('{לַעֲשׂוֹת} and {לִהְיוֹת} have {־וֹת} because they come from verbs in {ה}.') },
  ],
};
