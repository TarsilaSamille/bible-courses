import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Participles'),
  subtitle: T('כֹּתֵב, כָּתוּב'),
  section: T('Other verb forms and gutturals'),
  bibleRef: ['PSA.1.6', 'PSA.118.26', 'EXO.13.21', 'GEN.4.9'],
  body: C(`The participle is half verb and half noun. It does not mark person, only gender and number, like an adjective.

## The active one

In the Qal, the first vowel is "o": {כֹּתֵב} (kotev) "writing, who writes". The feminine is usually {כֹּתֶבֶת} (kotevet), and the plurals are {כֹּתְבִים} (kotevim) and {כֹּתְבוֹת} (kotevot).

## The passive one

{כָּתוּב} (katuv) "written", feminine {כְּתוּבָה} (ketuva). From it comes the habit of quoting with "it is written".

## The time comes from the context

The participle shows something in progress. The one who acts has to be named: {אֲנִי הֹלֵךְ} (ani holekh) "I am going", "I was going". It can also point to what is about to happen.

## As a noun

It often names the doer: {שֹׁמֵר} (shomer) "guard, keeper", {רֹעֶה} (roʿe) "shepherd". With the article it amounts to "the one who": {הַבָּא} (habba) "the one who comes".

## In the other patterns

Piel, Pual, Hifil, Hofal and Hitpael put {מ} in front: {מְדַבֵּר} (medabber) "speaking", {מְבָרֵךְ} (mevarekh) "blessing", {מַשְׁלִיךְ} (mashlikh) "throwing".`),
  vocab: [
    V('כֹּתֵב', 'כָּתַב', 'writing, one who writes'),
    V('כָּתוּב', 'כָּתוּב', 'written'),
    V('שֹׁמֵר', 'שֹׁמֵר', 'keeper, guard'),
    V('יוֹשֵׁב', 'יָשַׁב', 'sitting, inhabitant'),
    V('אֹיֵב', 'אֹיֵב', 'enemy'),
    V('בָּרוּךְ', 'בָּרוּךְ', 'blessed'),
    V('מְדַבֵּר', 'דִּבֶּר', 'speaking'),
    V('דֶּרֶךְ', 'דֶּרֶךְ', 'way'),
    V('רָשָׁע', 'רָשָׁע', 'wicked'),
  ],
  rules: [
    { n: '1', text: T('Active participle of the Qal: the vowel "o" after the first letter.') },
    { n: '2', text: T('Passive participle of the Qal: {־ָ־} and {־וּ־}, as in {כָּתוּב}.') },
    { n: '3', text: T('Article + participle = "the one who".') },
  ],
  notes: [
    { label: T('Blessed and blessing'), text: T('{בָּרוּךְ} (barukh) "blessed" is a passive participle of the Qal. The verb "to bless", however, is Piel: {בֵּרַךְ} (berakh), and "blessing" is {מְבָרֵךְ}.') },
  ],
  examples: [
    { text: 'כִּי־יוֹדֵעַ יְהוָה דֶּרֶךְ צַדִּיקִים', translit: 'ki yodeaʿ Adonai derekh tsaddiqim', gloss: T('For the Lord knows the way of the righteous.') },
    { text: 'בָּרוּךְ הַבָּא בְּשֵׁם יְהוָה', translit: 'barukh habba beshem Adonai', gloss: T('Blessed is the one who comes in the name of the Lord.') },
    { text: 'וַיהוָה הֹלֵךְ לִפְנֵיהֶם', translit: 'vadonai holekh lifnehem', gloss: T('And the Lord was going before them.') },
  ],
  tables: [
    { caption: T('The participles of the Qal'), head: [T('Form'), T('Active'), T('Passive')], rows: [['masc. sing.', 'כֹּתֵב', 'כָּתוּב'], ['fem. sing.', 'כֹּתֶבֶת', 'כְּתוּבָה'], ['masc. pl.', 'כֹּתְבִים', 'כְּתוּבִים'], ['fem. pl.', 'כֹּתְבוֹת', 'כְּתוּבוֹת']] },
  ],
  exercise: { kind: 'choose', prompt: T('What does {הַבָּא} mean?'), options: [T('the one who comes'), T('he will come'), T('come!')], answer: 0, explanation: T('Article plus participle is translated "the one who".') },
  exercises: [
    { kind: 'fill', prompt: T('Write the passive participle of {כָּתַב}: ___ "written".'), answer: ['כָּתוּב', 'כָּתֻב'], hint: T('The vowel "u" comes between the last two letters.'), explanation: T('The passive of the Qal has "a" and then "u": katuv.') },
    { kind: 'choose', prompt: T('{אֹיֵב} (oyev) "enemy" has the form of:'), options: [T('an active participle of the Qal'), T('a passive participle of the Qal'), T('a qatal')], answer: 0, explanation: T('The vowels are "o" and "e", as in {כֹּתֵב}: "the one who hates".') },
    { kind: 'match', prompt: T('Match the participle with its meaning.'), pairs: [{ a: 'שֹׁמֵר', b: T('keeping') }, { a: 'כֹּתֵב', b: T('writing') }, { a: 'מְדַבֵּר', b: T('speaking') }, { a: 'בָּרוּךְ', b: T('blessed') }], answer: [0, 1, 2, 3], explanation: T('{מְ} in front, here, belongs to the Piel; "a" and "u" mark the passive.') },
  ],
};
