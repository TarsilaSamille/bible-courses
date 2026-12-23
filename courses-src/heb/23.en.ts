import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Reading: Psalm 1:1-3'),
  subtitle: T('אַשְׁרֵי־הָאִישׁ'),
  section: T('Readings and combined forms'),
  bibleRef: ['PSA.1.1-3'],
  body: C(`The psalm describes a person first by what he does not do, then by what he does.

## Verse 1

{אַשְׁרֵי־הָאִישׁ} (ashre haish) "happy is the man": {אַשְׁרֵי} is a noun in the construct plural, literally "the happinesses of". Three negated qatals follow: {לֹא הָלַךְ} (lo halakh) "did not walk", {לֹא עָמָד} (lo ʿamad) "did not stand", {לֹא יָשָׁב} (lo yashav) "did not sit". The three move from walking to standing and to sitting down.

## Verse 2

{בְּתוֹרַת יְהוָה חֶפְצוֹ} (betorat Adonai ḥeftso) "in the law of the Lord is his delight": a sentence without a verb. Then comes a yiqtol, what he does continually: {יֶהְגֶּה} (yehge) "he meditates", or "murmurs", in a low voice.

## Verse 3

{כְּעֵץ שָׁתוּל} (keʿets shatul) "like a planted tree": {שָׁתוּל} is a passive participle. {פִּרְיוֹ יִתֵּן בְּעִתּוֹ} (piryo yitten beʿitto) "gives its fruit in its time" puts the object first. {עָלֵהוּ לֹא־יִבּוֹל} (ʿalehu lo yibbol) "its leaf does not wither". {יַצְלִיחַ} (yatsliaḥ) "prospers", "makes prosper", is Hifil.`),
  vocab: [
    V('אַשְׁרֵי', 'אַשְׁרֵי', 'happy, blessed'),
    V('עֵצָה', 'עֵצָה', 'counsel'),
    V('רָשָׁע', 'רָשָׁע', 'wicked'),
    V('חֵפֶץ', 'חֵפֶץ', 'delight, desire'),
    V('הָגָה', 'הָגָה', 'to murmur, meditate'),
    V('עֵץ', 'עֵץ', 'tree, wood'),
    V('פְּרִי', 'פְּרִי', 'fruit'),
    V('עָלֶה', 'עָלֶה', 'leaf'),
    V('נָבֵל', 'נָבֵל', 'to wither'),
    V('הִצְלִיחַ', 'הִצְלִיחַ', 'to prosper, make prosper'),
  ],
  rules: [
    { n: '1', text: T('The qatal can describe what someone does or does not do as a habit, seen as a whole.') },
    { n: '2', text: T('The object can come before the verb, for emphasis: {פִּרְיוֹ יִתֵּן}.') },
    { n: '3', text: T('{כְּ} opens the comparison: {כְּעֵץ} "like a tree".') },
  ],
  notes: [
    { label: T('Vowels at a pause'), text: T('At the end of a part of the verse the voice pauses, and the vowel often becomes long: {עָמַד} becomes {עָמָד}, {יָשַׁב} becomes {יָשָׁב}. The meaning is the same.') },
  ],
  examples: [
    { text: 'אַשְׁרֵי־הָאִישׁ אֲשֶׁר לֹא הָלַךְ בַּעֲצַת רְשָׁעִים', translit: 'ashre haish asher lo halakh baʿatsat reshaʿim', gloss: T('Happy is the man who did not walk in the counsel of the wicked.') },
    { text: 'וּבְתוֹרָתוֹ יֶהְגֶּה יוֹמָם וָלָיְלָה', translit: 'uvtorato yehge yomam valayela', gloss: T('And on his law he meditates day and night.') },
    { text: 'וְהָיָה כְּעֵץ שָׁתוּל עַל־פַּלְגֵי מָיִם', translit: 'vehaya keʿets shatul ʿal palge mayim', gloss: T('And he will be like a tree planted by streams of water.') },
  ],
  tables: [
    { caption: T('The forms of the psalm'), head: [T('Form'), T('What it is'), T('Meaning')], rows: [['הָלַךְ', 'qatal', T('walked')], ['יֶהְגֶּה', 'yiqtol', T('meditates')], ['שָׁתוּל', T('passive participle'), T('planted')], ['יַצְלִיחַ', 'yiqtol, Hifil', T('prospers')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{שָׁתוּל} "planted" has the same pattern as:'), options: [T('כֹּתֵב'), T('יִכְתֹּב'), T('כָּתוּב')], answer: 2, explanation: T('"A" and then "u": passive participle of the Qal.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in "like" attached to the word {עֵץ}: ___ {שָׁתוּל} "like a planted tree".'), answer: 'כְּעֵץ', hint: T('A one-letter preposition plus the word.'), explanation: T('{כְּ} is attached to the noun; without the article, the sheva stays.') },
    { kind: 'choose', prompt: T('In {פִּרְיוֹ יִתֵּן}, what is {פִּרְיוֹ}?'), options: [T('the subject: the one who gives'), T('a command'), T('the object: "its fruit"')], answer: 2, explanation: T('The tree is the one that gives; the fruit is what it gives, placed first.') },
    { kind: 'match', prompt: T('Match the Hebrew with its meaning.'), pairs: [{ a: 'חֶפְצוֹ', b: T('his delight') }, { a: 'פִּרְיוֹ', b: T('its fruit') }, { a: 'עָלֵהוּ', b: T('its leaf') }, { a: 'בְּעִתּוֹ', b: T('in its time') }], answer: [0, 1, 2, 3], explanation: T('The ending {־וֹ}, and here also {־הוּ}, is "his, its".') },
  ],
};
