import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('"Me", "you", "him": the object of the verb'),
  subtitle: T('שְׁלָחַנִי, יְבָרֶכְךָ, אֹתוֹ'),
  section: T('Readings and combined forms'),
  bibleRef: ['EXO.3.14', 'NUM.6.24', 'GEN.1.27', 'PSA.8.5'],
  body: C(`"God sent me", "may he keep you": Hebrew has two ways of saying "me", "you", "him".

## Attached to the verb

The suffix is attached to the end of the verb: {שָׁלַח} (shalaḥ) "he sent", {שְׁלָחַנִי} (shelaḥani) "he sent me"; {יִשְׁמֹר} (yishmor) "he will keep", {יִשְׁמָרְךָ} (yishmorkha) "he will keep you". The word grows and the vowels inside change, but the root consonants are still there.

## The endings

{־נִי} is "me", {־ךָ} is "you", {־הוּ} or {־וֹ} is "him", {־הָ} or {־ָהּ} is "her", {־נוּ} is "us", {־ם} is "them". Nearly all look like the suffixes of the noun; the main difference is {־נִי}, with {נ}.

## An extra נ

In the yiqtol a {נ} may come before the suffix, and it merges: {תִּזְכְּרֶנּוּ} (tizkerennu) "you remember him".

## With אֵת

The other way is to put the suffix on the object marker: {אֹתִי} (oti) "me", {אֹתוֹ} (oto) "him", {אֹתָהּ} (otah) "her", {אֹתָם} (otam) "them". So {בָּרָא אֹתוֹ} (bara oto) is "he created him". Both ways say the same.`),
  vocab: [
    V('שָׁלַח', 'שָׁלַח', 'to send'),
    V('שְׁלָחַנִי', 'שָׁלַח', 'he sent me'),
    V('יְבָרֶכְךָ', 'בֵּרַךְ', 'may he bless you'),
    V('שָׁמַר', 'שָׁמַר', 'to keep, guard'),
    V('זָכַר', 'זָכַר', 'to remember'),
    V('עָזַב', 'עָזַב', 'to leave, forsake'),
    V('אָהַב', 'אָהַב', 'to love'),
    V('אֹתוֹ', 'אֵת', 'him, it'),
    V('אָדָם', 'אָדָם', 'man, human being'),
  ],
  rules: [
    { n: '1', text: T('{־נִי} on a verb is "me"; {־ִי} on a noun is "my".') },
    { n: '2', text: T('The suffix on a verb shows who receives the action, not who does it.') },
    { n: '3', text: T('{אֹתוֹ} and a suffix on the verb amount to the same: "him".') },
  ],
  notes: [
    { label: T('How to read a long word'), text: T('Take the suffix off the end and the prefix off the beginning, and look for the root. {יְבָרֶכְךָ} (yevarekhekha): {י} "he", {ברך} "bless", {־ךָ} "you".') },
  ],
  examples: [
    { text: 'אֶהְיֶה שְׁלָחַנִי אֲלֵיכֶם', translit: 'ehye shelaḥani alekhem', gloss: T('"I Am" has sent me to you.') },
    { text: 'יְבָרֶכְךָ יְהוָה וְיִשְׁמְרֶךָ', translit: 'yevarekhekha Adonai veyishmerekha', gloss: T('May the Lord bless you and keep you.') },
    { text: 'מָה־אֱנוֹשׁ כִּי־תִזְכְּרֶנּוּ', translit: 'ma enosh ki tizkerennu', gloss: T('What is man, that you remember him?') },
    { text: 'בְּצֶלֶם אֱלֹהִים בָּרָא אֹתוֹ', translit: 'betselem elohim bara oto', gloss: T('In the image of God he created him.') },
  ],
  tables: [
    { caption: T('The two ways'), head: [T('Meaning'), T('Ending on the verb'), T('With אֵת')], rows: [[T('me'), '־נִי', 'אֹתִי'], [T('you, masc. sing.'), '־ךָ', 'אֹתְךָ'], [T('him'), '־הוּ, ־וֹ', 'אֹתוֹ'], [T('her'), '־הָ, ־ָהּ', 'אֹתָהּ'], [T('us'), '־נוּ', 'אֹתָנוּ'], [T('them'), '־ם', 'אֹתָם']] },
  ],
  exercise: { kind: 'choose', prompt: T('Who sends and who is sent in {שְׁלָחַנִי}?'), options: [T('he sends, I am sent'), T('I send, he is sent'), T('we send, he is sent')], answer: 0, explanation: T('The verb with no other ending is "he", and {־נִי} is "me".') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in the object marker with its suffix: {בָּרָא} ___ "he created him".'), answer: ['אֹתוֹ', 'אוֹתוֹ'], hint: T('It is {אֵת} with the "him" ending.'), explanation: T('With the "him" suffix, {אֵת} becomes {אֹתוֹ}.') },
    { kind: 'choose', prompt: T('What does {יִשְׁמָרְךָ} mean?'), options: [T('he will keep you'), T('you will keep him'), T('he will keep me')], answer: 0, explanation: T('{י} in front is "he"; {־ךָ} at the end is "you".') },
    { kind: 'match', prompt: T('Match the form with its meaning.'), pairs: [{ a: 'אֹתִי', b: T('me') }, { a: 'אֹתָהּ', b: T('her') }, { a: 'אֹתָנוּ', b: T('us') }, { a: 'אֹתָם', b: T('them') }], answer: [0, 1, 2, 3], explanation: T('The endings are the same suffixes you saw on the noun.') },
  ],
};
