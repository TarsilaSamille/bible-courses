import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Final reading: Psalm 121'),
  subtitle: T('אֶשָּׂא עֵינַי אֶל־הֶהָרִים'),
  section: T('Final reading'),
  bibleRef: ['PSA.121.1-8'],
  body: C(`In this psalm almost everything is already familiar. One root returns six times: {שׁמר} "to keep".

## Verses 1 and 2

{אֶשָּׂא} (essa) "I lift up" is the "I" form of the yiqtol of {נָשָׂא} (nasa); the {נ} has merged into the {שּׂ}. {מֵאַיִן} (meayin) "from where" joins {מִן} and a question word. {עֶזְרִי} (ʿezri) is "my help". {עֹשֵׂה שָׁמַיִם וָאָרֶץ} (ʿose shamayim vaarets) "maker of heaven and earth" is a participle in the construct.

## Verses 3 and 4

{אַל־יִתֵּן} (al yitten) "may he not let", literally "may he not give", uses the "not" of wishes. Right after comes certainty, with {לֹא}: {לֹא־יָנוּם וְלֹא יִישָׁן} (lo yanum velo yishan) "he neither slumbers nor sleeps".

## Verses 5 and 6

{שֹׁמְרֶךָ} (shomerekha) "your keeper" is a participle with a suffix. {יַכֶּכָּה} (yakkekka) "will strike you" is Hifil, from {הִכָּה} (hikka) "to strike", with the suffix "you".

## Verses 7 and 8

{יִשְׁמָרְךָ} (yishmorkha) "he will keep you" and {יִשְׁמֹר} (yishmor) "he will keep" are yiqtol. {צֵאתְךָ וּבוֹאֶךָ} (tsetekha uvoekha) "your going out and your coming in" are two infinitives with suffixes.`),
  vocab: [
    V('נָשָׂא', 'נָשָׂא', 'to lift, carry'),
    V('עֵזֶר', 'עֵזֶר', 'help'),
    V('נוּם', 'נוּם', 'to slumber'),
    V('יָשֵׁן', 'יָשֵׁן', 'to sleep'),
    V('צֵל', 'צֵל', 'shade, shadow'),
    V('יָמִין', 'יָמִין', 'right hand, right side'),
    V('שֶׁמֶשׁ', 'שֶׁמֶשׁ', 'sun'),
    V('יָרֵחַ', 'יָרֵחַ', 'moon'),
    V('הִכָּה', 'הִכָּה', 'to strike'),
    V('עוֹלָם', 'עוֹלָם', 'eternity'),
  ],
  rules: [
    { n: '1', text: T('The same root in different forms: {שֹׁמְרֶךָ} "your keeper", {יִשְׁמֹר} "he will keep".') },
    { n: '2', text: T('{אַל} for the wish in verse 3, {לֹא} for the certainty in verse 4.') },
    { n: '3', text: T('An infinitive with a suffix tells who acts: {צֵאתְךָ} "your going out".') },
  ],
  notes: [
    { label: T('The songs of ascents'), text: T('The title {שִׁיר לַמַּעֲלוֹת} (shir lammaʿalot) "a song for the ascents" opens this psalm. Fifteen psalms, from 120 to 134, have a title of this kind. Many connect them with the journeys to Jerusalem for the feasts.') },
  ],
  examples: [
    { text: 'אֶשָּׂא עֵינַי אֶל־הֶהָרִים מֵאַיִן יָבֹא עֶזְרִי', translit: 'essa ʿenay el heharim meayin yavo ʿezri', gloss: T('I lift up my eyes to the mountains: from where will my help come?') },
    { text: 'עֶזְרִי מֵעִם יְהוָה עֹשֵׂה שָׁמַיִם וָאָרֶץ', translit: 'ʿezri meʿim Adonai ʿose shamayim vaarets', gloss: T('My help is from the Lord, maker of heaven and earth.') },
    { text: 'יְהוָה שֹׁמְרֶךָ יְהוָה צִלְּךָ', translit: 'Adonai shomerekha Adonai tsillekha', gloss: T('The Lord is your keeper, the Lord is your shade.') },
    { text: 'יְהוָה יִשְׁמָר־צֵאתְךָ וּבוֹאֶךָ מֵעַתָּה וְעַד־עוֹלָם', translit: 'Adonai yishmor tsetekha uvoekha meʿatta veʿad ʿolam', gloss: T('The Lord will keep your going out and your coming in, from now and forever.') },
  ],
  tables: [
    { caption: T('The root "to keep" in the psalm'), head: [T('Verse'), T('Form'), T('What it is')], rows: [['3', 'שֹׁמְרֶךָ', T('participle + "your"')], ['4', 'שׁוֹמֵר', T('participle')], ['5', 'שֹׁמְרֶךָ', T('participle + "your"')], ['7', 'יִשְׁמָרְךָ', T('yiqtol + "you"')], ['7', 'יִשְׁמֹר', 'yiqtol'], ['8', 'יִשְׁמָר־', 'yiqtol']] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the difference between {שֹׁמְרֶךָ} and {יִשְׁמָרְךָ}?'), options: [T('"my keeper" and "he will keep me"'), T('"your keeper" and "he will keep you"'), T('none, they are the same form')], answer: 1, explanation: T('The first is a participle used as a noun; the second is a yiqtol, with the prefix {י}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in "my help": ___ {מֵעִם יְהוָה}'), answer: 'עֶזְרִי', hint: T('It is {עֵזֶר} with the "I" suffix.'), explanation: T('The suffix {־ִי} is "my", and the vowels of the word adjust.') },
    { kind: 'choose', prompt: T('Why does verse 3 say {אַל־יִתֵּן} and not {לֹא יִתֵּן}?'), options: [T('because it tells the past'), T('because it expresses a wish'), T('because it is a question')], answer: 1, explanation: T('{אַל} goes with requests and wishes: "may he not let".') },
    { kind: 'match', prompt: T('Match the Hebrew with its meaning.'), pairs: [{ a: 'עֵינַי', b: T('my eyes') }, { a: 'עֶזְרִי', b: T('my help') }, { a: 'צִלְּךָ', b: T('your shade') }, { a: 'אֶשָּׂא', b: T('I lift up') }], answer: [0, 1, 2, 3], explanation: T('The suffixes tell whose it is; the {א} in front of the verb is "I".') },
  ],
};
