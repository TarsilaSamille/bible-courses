import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('The yiqtol and the most common verbs'),
  subtitle: T('יִכְתֹּב, יֹאמַר, יִהְיֶה'),
  section: T('Verbs and numbers'),
  bibleRef: ['EXO.3.14', 'EXO.15.18', '1SA.16.7'],
  body: C(`Beside the qatal there is another form, the yiqtol, also called the imperfect. Here the person comes at the beginning of the verb: {יִכְתֹּב} (yikhtov) "he will write".

## The prefixes

{א} is "I": {אֶכְתֹּב} (ekhtov). {נ} is "we": {נִכְתֹּב} (nikhtov). {י} is "he", and {ת} serves for "you" and for "she": {תִּכְתֹּב} (tikhtov) can be "you will write", said to a man, or "she will write". In the plural there is also an ending: {יִכְתְּבוּ} (yikhtevu) "they will write".

## What it expresses

The yiqtol speaks of what is not yet complete: the future, what is usually done, what may or must happen. So it also serves to forbid: {לֹא תִּגְנֹב} (lo tignov) "you shall not steal".

## The most used verbs

Several of the most common verbs lose a letter or change their vowels in the yiqtol. {הָלַךְ} (halakh) "to go" makes {יֵלֵךְ} (yelekh). {נָתַן} (natan) "to give" makes {יִתֵּן} (yitten). {אָמַר} (amar) "to say" makes {יֹאמַר} (yomar). {הָיָה} (haya) "to be" makes {יִהְיֶה} (yihye). Since they are very frequent, they are worth learning by heart.`),
  vocab: [
    V('הָלַךְ', 'הָלַךְ', 'to go, walk'),
    V('בָּא', 'בּוֹא', 'to come, enter'),
    V('נָתַן', 'נָתַן', 'to give'),
    V('אָכַל', 'אָכַל', 'to eat'),
    V('רָאָה', 'רָאָה', 'to see'),
    V('עָשָׂה', 'עָשָׂה', 'to do, make'),
    V('מָלַךְ', 'מָלַךְ', 'to reign'),
    V('גָּנַב', 'גָּנַב', 'to steal'),
    V('עוֹלָם', 'עוֹלָם', 'eternity, time without end'),
  ],
  rules: [
    { n: '1', text: T('In the yiqtol, the person comes at the front of the verb.') },
    { n: '2', text: T('{א} "I", {ת} "you" or "she", {י} "he", {נ} "we".') },
    { n: '3', text: T('The yiqtol can be future, habit, possibility or duty; the context tells which.') },
  ],
  notes: [
    { label: T('"I am who I am"'), text: T('In Exodus 3:14, {אֶהְיֶה} (ehye) is the yiqtol of {הָיָה} in the "I" form. This is why it is translated both "I am" and "I will be".') },
  ],
  examples: [
    { text: 'יְהוָה יִמְלֹךְ לְעֹלָם וָעֶד', translit: 'Adonai yimlokh leʿolam vaʿed', gloss: T('The Lord will reign for ever and ever.') },
    { text: 'אֶהְיֶה אֲשֶׁר אֶהְיֶה', translit: 'ehye asher ehye', gloss: T('I am who I am.') },
    { text: 'הָאָדָם יִרְאֶה לַעֵינַיִם וַיהוָה יִרְאֶה לַלֵּבָב', translit: 'haadam yire laʿenayim vadonai yire lallevav', gloss: T('Man looks at the outward appearance, but the Lord looks at the heart.') },
  ],
  tables: [
    { caption: T('The yiqtol of "to write"'), head: [T('Person'), 'Singular', 'Plural'], rows: [[T('1st'), 'אֶכְתֹּב', 'נִכְתֹּב'], [T('2nd masc.'), 'תִּכְתֹּב', 'תִּכְתְּבוּ'], [T('2nd fem.'), 'תִּכְתְּבִי', 'תִּכְתֹּבְנָה'], [T('3rd masc.'), 'יִכְתֹּב', 'יִכְתְּבוּ'], [T('3rd fem.'), 'תִּכְתֹּב', 'תִּכְתֹּבְנָה']] },
    { caption: T('Common verbs in the "he" form'), head: [T('Meaning'), 'Qatal', 'Yiqtol'], rows: [[T('to go'), 'הָלַךְ', 'יֵלֵךְ'], [T('to come'), 'בָּא', 'יָבוֹא'], [T('to give'), 'נָתַן', 'יִתֵּן'], [T('to say'), 'אָמַר', 'יֹאמַר'], [T('to eat'), 'אָכַל', 'יֹאכַל'], [T('to see'), 'רָאָה', 'יִרְאֶה'], [T('to do'), 'עָשָׂה', 'יַעֲשֶׂה'], [T('to be'), 'הָיָה', 'יִהְיֶה']] },
  ],
  exercise: { kind: 'choose', prompt: T('{תִּכְתֹּב} can be "you will write" and also:'), options: [T('she will write'), T('I will write'), T('we will write')], answer: 0, explanation: T('The prefix {ת} serves for "you" and for "she".') },
  exercises: [
    { kind: 'fill', prompt: T('Like {יִכְתֹּב}, form "he will keep", from {שָׁמַר}: ___'), answer: ['יִשְׁמֹר', 'יִשְׁמוֹר'], hint: T('Put the "he" prefix before the three root letters.'), explanation: T('The prefix {יִ} plus the root {שׁמר} gives {יִשְׁמֹר}.') },
    { kind: 'choose', prompt: T('Which of these forms is "we"?'), options: [T('נִשְׁמֹר'), T('אֶשְׁמֹר'), T('יִשְׁמְרוּ')], answer: 0, explanation: T('{נ} is the prefix for "we": "we will keep".') },
    { kind: 'match', prompt: T('Match the qatal with the yiqtol of the same verb.'), pairs: [{ a: 'הָלַךְ', b: 'יֵלֵךְ' }, { a: 'נָתַן', b: 'יִתֵּן' }, { a: 'אָמַר', b: 'יֹאמַר' }, { a: 'הָיָה', b: 'יִהְיֶה' }], answer: [0, 1, 2, 3], explanation: T('In {יֵלֵךְ} the {ה} disappears, and in {יִתֵּן} the {נ} merges into the next letter.') },
  ],
};
