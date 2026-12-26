import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('Suffixes: "my", "your", "our"'),
  subtitle: T('סוּסִי, סוּסֵנוּ, אָבִינוּ'),
  section: T('First texts'),
  bibleRef: ['PSA.27.1', 'PSA.119.105', 'RUT.1.16', 'ISA.9.6'],
  body: C(`"My", "your" and "our" are not separate words: they are endings attached to the noun. They are called pronominal suffixes.

## On a singular noun

{סוּס} (sus) "horse": {סוּסִי} (susi) "my horse", {סוּסְךָ} (susekha) "your horse", said to a man, {סוּסֵךְ} (susekh), said to a woman, {סוּסוֹ} (suso) "his horse", {סוּסָהּ} (susah) "her horse", {סוּסֵנוּ} (susenu) "our horse".

## On a plural noun

A {י} appears before the suffix: {סוּסַי} (susay) "my horses", {סוּסֶיךָ} (susekha) "your horses", {סוּסָיו} (susav) "his horses", {סוּסֵינוּ} (susenu) "our horses".

## Already definite

A noun with a suffix is definite and takes no article. The adjective that goes with it does: {סוּסִי הַטּוֹב} (susi hattov) "my good horse".

## With prepositions

The same endings join prepositions: {לִי} (li) "to me", {לְךָ} (lekha) "to you", {לוֹ} (lo) "to him", {לָנוּ} (lanu) "to us". With {לְ} one also expresses possession, since Hebrew has no verb "to have": {לִי סוּס} (li sus) "I have a horse", literally "to me a horse".`),
  vocab: [
    V('אָב', 'אָב', 'father'),
    V('אֵם', 'אֵם', 'mother'),
    V('אָח', 'אָח', 'brother'),
    V('נֵר', 'נֵר', 'lamp'),
    V('רֶגֶל', 'רֶגֶל', 'foot'),
    V('יֵשַׁע', 'יֵשַׁע', 'salvation'),
    V('קוֹל', 'קוֹל', 'voice, sound'),
    V('נֶפֶשׁ', 'נֶפֶשׁ', 'life, soul, person'),
    V('לְ', 'לְ', 'to, for'),
  ],
  rules: [
    { n: '1', text: T('{־ִי} "my", {־ְךָ} "your", {־וֹ} "his", {־ָהּ} "her", {־ֵנוּ} "our".') },
    { n: '2', text: T('A {י} before the suffix usually shows that several things are possessed.') },
    { n: '3', text: T('A noun with a suffix does not take the article.') },
  ],
  notes: [
    { label: T('Father and brother'), text: T('{אָב} and {אָח} (aḥ) "brother" gain a {י} even in the singular: {אָבִי} (avi) "my father", {אָבִיךָ} (avikha) "your father", {אָבִינוּ} (avinu) "our father", {אָחִיךָ} (aḥikha) "your brother".') },
  ],
  examples: [
    { text: 'יְהוָה אוֹרִי וְיִשְׁעִי', translit: 'Adonai ori veyishʿi', gloss: T('The Lord is my light and my salvation.') },
    { text: 'נֵר־לְרַגְלִי דְבָרֶךָ', translit: 'ner leragli devarekha', gloss: T('Your word is a lamp to my foot.') },
    { text: 'עַמֵּךְ עַמִּי וֵאלֹהַיִךְ אֱלֹהָי', translit: 'ʿammekh ʿammi velohayikh elohay', gloss: T('Your people is my people, and your God is my God.') },
    { text: 'בֵּן נִתַּן־לָנוּ', translit: 'ben nittan lanu', gloss: T('A son has been given to us.') },
  ],
  tables: [
    { caption: T('The suffixes with a noun and with a preposition'), head: [T('Person'), T('One horse'), T('Several'), 'לְ'], rows: [[T('I'), 'סוּסִי', 'סוּסַי', 'לִי'], [T('you, masc. sing.'), 'סוּסְךָ', 'סוּסֶיךָ', 'לְךָ'], [T('you, fem. sing.'), 'סוּסֵךְ', 'סוּסַיִךְ', 'לָךְ'], [T('he'), 'סוּסוֹ', 'סוּסָיו', 'לוֹ'], [T('she'), 'סוּסָהּ', 'סוּסֶיהָ', 'לָהּ'], [T('we'), 'סוּסֵנוּ', 'סוּסֵינוּ', 'לָנוּ'], [T('you, masc. pl.'), 'סוּסְכֶם', 'סוּסֵיכֶם', 'לָכֶם'], [T('they, masc.'), 'סוּסָם', 'סוּסֵיהֶם', 'לָהֶם']] },
  ],
  exercise: { kind: 'choose', prompt: T('What does {סוּסוֹ} mean?'), options: [T('her horse'), T('my horse'), T('his horse')], answer: 2, explanation: T('{־וֹ} at the end is "his"; "her" would be {־ָהּ}.') },
  exercises: [
    { kind: 'fill', prompt: T('Write "my voice", starting from {קוֹל}: ___'), answer: ['קוֹלִי', 'קֹלִי'], hint: T('Only one letter is added.'), explanation: T('The suffix for "my" is {־ִי}.') },
    { kind: 'choose', prompt: T('Which of these forms speaks of several horses?'), options: [T('סוּסֵנוּ'), T('סוּסָם'), T('סוּסֵינוּ')], answer: 2, explanation: T('The {י} before {־נוּ} shows that there are several: "our horses".') },
    { kind: 'match', prompt: T('Match the form with its meaning.'), pairs: [{ a: 'לִי', b: T('to me') }, { a: 'לָנוּ', b: T('to us') }, { a: 'לוֹ', b: T('to him') }, { a: 'לָהּ', b: T('to her') }], answer: [0, 1, 2, 3], explanation: T('They are the same endings as on the noun, now attached to {לְ}.') },
  ],
};
