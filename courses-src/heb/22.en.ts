import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Reading: Ruth 1:16-17'),
  subtitle: T('עַמֵּךְ עַמִּי'),
  section: T('Readings and combined forms'),
  bibleRef: ['RUT.1.16-17'],
  body: C(`Ruth is speaking to Naomi, her mother-in-law. So every "you" in this text is feminine.

## The request

{אַל־תִּפְגְּעִי־בִי} (al tifgeʿi vi) "do not press me": {אַל} plus the feminine "you" form, with {־ִי} at the end. {לְעָזְבֵךְ} (leʿozvekh) "to leave you" is an infinitive with the suffix {־ֵךְ}, "you", said to a woman.

## Going and lodging

{אֶל־אֲשֶׁר תֵּלְכִי אֵלֵךְ} (el asher telekhi elekh) "wherever you go, I will go". The same verb comes twice: {תֵּלְכִי} is "you", {אֵלֵךְ} is "I". The pair is repeated with "to spend the night": {תָּלִינִי אָלִין} (talini alin).

## People and God

{עַמֵּךְ עַמִּי} (ʿammekh ʿammi) "your people is my people". There is no verb, only the suffixes "your" and "my".

## Verse 17

{תָּמוּתִי אָמוּת} (tamuti amut) "you die, I will die", in the same mold. {אֶקָּבֵר} (eqqaver) "I will be buried" is Nifal, with a passive meaning. {הַמָּוֶת יַפְרִיד} (hammavet yafrid) "death will separate" is Hifil, with "he", because {מָוֶת} is masculine.`),
  vocab: [
    V('פָּגַע', 'פָּגַע', 'to meet; with {בְּ}, to press'),
    V('עָזַב', 'עָזַב', 'to leave, forsake'),
    V('שׁוּב', 'שׁוּב', 'to return'),
    V('לָן', 'לוּן', 'to spend the night'),
    V('עַם', 'עַם', 'people'),
    V('מֵת', 'מוּת', 'to die'),
    V('קָבַר', 'קָבַר', 'to bury'),
    V('מָוֶת', 'מָוֶת', 'death'),
    V('שָׁם', 'שָׁם', 'there'),
    V('כֹּה', 'כֹּה', 'thus'),
  ],
  rules: [
    { n: '1', text: T('Feminine "you" in the yiqtol: {ת} in front and {־ִי} at the end: {תֵּלְכִי}.') },
    { n: '2', text: T('Suffix for "your, you" to a woman: {־ֵךְ}.') },
    { n: '3', text: T('Two terms side by side make a sentence: {עַמֵּךְ עַמִּי}.') },
  ],
  notes: [
    { label: T('The oath formula'), text: T('{כֹּה יַעֲשֶׂה יְהוָה לִי וְכֹה יֹסִיף} (ko yaʿase Adonai li vekho yosif) "thus may the Lord do to me, and more" is an oath: Ruth calls down on herself a punishment she does not name, should she break her word.') },
  ],
  examples: [
    { text: 'כִּי אֶל־אֲשֶׁר תֵּלְכִי אֵלֵךְ וּבַאֲשֶׁר תָּלִינִי אָלִין', translit: 'ki el asher telekhi elekh uvaasher talini alin', gloss: T('For wherever you go, I will go, and where you spend the night, I will spend the night.') },
    { text: 'עַמֵּךְ עַמִּי וֵאלֹהַיִךְ אֱלֹהָי', translit: 'ʿammekh ʿammi velohayikh elohay', gloss: T('Your people is my people, and your God is my God.') },
    { text: 'בַּאֲשֶׁר תָּמוּתִי אָמוּת וְשָׁם אֶקָּבֵר', translit: 'baasher tamuti amut vesham eqqaver', gloss: T('Where you die, I will die, and there I will be buried.') },
  ],
  tables: [
    { caption: T('You and I'), head: [T('You, feminine'), T('I'), T('Verb')], rows: [['תֵּלְכִי', 'אֵלֵךְ', T('to go')], ['תָּלִינִי', 'אָלִין', T('to spend the night')], ['תָּמוּתִי', 'אָמוּת', T('to die')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Why does Ruth say {תֵּלְכִי} and not {תֵּלֵךְ}?'), options: [T('because she herself is a woman'), T('because she is speaking to a woman'), T('because she is speaking to several people')], answer: 1, explanation: T('The {־ִי} marks the gender of the listener, Naomi, not of the speaker.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in "my people": {עַמֵּךְ} ___'), answer: 'עַמִּי', hint: T('The same word, with the "I" suffix.'), explanation: T('{עַם} plus {־ִי} gives {עַמִּי}, with a doubled {מ}.') },
    { kind: 'choose', prompt: T('{אֶקָּבֵר} means:'), options: [T('I will bury'), T('I will be buried'), T('you will be buried')], answer: 1, explanation: T('It is Nifal, passive, and the initial {א} is "I". The {נ} of the Nifal has merged into the {קּ}.') },
    { kind: 'match', prompt: T('Match the Hebrew with its meaning.'), pairs: [{ a: 'אֵלֵךְ', b: T('I will go') }, { a: 'תֵּלְכִי', b: T('you will go') }, { a: 'אָמוּת', b: T('I will die') }, { a: 'תָּמוּתִי', b: T('you will die') }], answer: [0, 1, 2, 3], explanation: T('{א} in front is "I"; {ת} in front with {־ִי} at the end is feminine "you".') },
  ],
};
