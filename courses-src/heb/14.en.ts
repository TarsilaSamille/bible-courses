import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('The guttural letters'),
  subtitle: T('א ה ח ע, and ר with them'),
  section: T('Other verb forms and gutturals'),
  bibleRef: ['GEN.1.28', 'PSA.4.4', 'JOS.24.15'],
  body: C(`{א}, {ה}, {ח} and {ע} are throat letters. They change the vowels around them, and this explains many forms that look irregular.

## They are not doubled

They do not accept the doubling dagesh. Neither does {ר}. In exchange, the vowel before may become long: {הָאִישׁ} (haish) "the man". In the Piel, {קִדַּשׁ} (qiddash) has a dagesh, but {בֵּרַךְ} (berakh) "he blessed" does not, and the "i" becomes "e".

## They like "a"

Near them the vowel is often "a": {יִכְתֹּב} (yikhtov) "he will write", but {יִשְׁמַע} (yishmaʿ) "he will hear", because of the final {ע}.

## They ask for a very short vowel

Where other letters have a sheva that is pronounced, they usually have a hatef, a sheva next to a vowel: {עֲבָדִים} (ʿavadim) "servants", {אֱלֹהִים} (elohim) "God", {חֳלִי} (ḥoli) "sickness". In the yiqtol this appears in {יַעֲבֹד} (yaʿavod) "he will serve" and {יַעֲמֹד} (yaʿamod) "he will stand".

## The "a" that slips in

At the end of a word, after a long vowel other than "a", {ח} and {ע} gain an "a" read before them: {רוּחַ} (ruaḥ) "spirit", {שֹׁמֵעַ} (shomeaʿ) "hearing".`),
  vocab: [
    V('עָבַד', 'עָבַד', 'to serve, work'),
    V('עָמַד', 'עָמַד', 'to stand'),
    V('בֵּרַךְ', 'בֵּרַךְ', 'to bless'),
    V('בָּחַר', 'בָּחַר', 'to choose'),
    V('חֲלוֹם', 'חֲלוֹם', 'dream'),
    V('חֳלִי', 'חֳלִי', 'sickness'),
    V('חֶסֶד', 'חֶסֶד', 'steadfast love, kindness'),
    V('אֲדָמָה', 'אֲדָמָה', 'ground, soil'),
    V('אֱמֶת', 'אֱמֶת', 'truth, firmness'),
  ],
  rules: [
    { n: '1', text: T('{א}, {ה}, {ח}, {ע} and {ר} do not generally take a dagesh.') },
    { n: '2', text: T('With a guttural, expect "a" where the ordinary verb has another vowel: {יִשְׁמַע}.') },
    { n: '3', text: T('The three hatefs are {ֲ} "a", {ֱ} "e" and {ֳ} "o", all very short.') },
  ],
  notes: [
    { label: T('The case of ר'), text: T('{ר} behaves like the gutturals only in part: it is generally not doubled and sometimes attracts "a", but it accepts the ordinary sheva, as in {בָּרְכוּ} (barekhu) "bless!", said to several people.') },
  ],
  examples: [
    { text: 'וַיְבָרֶךְ אֹתָם אֱלֹהִים', translit: 'vayevarekh otam elohim', gloss: T('And God blessed them.') },
    { text: 'יְהוָה יִשְׁמַע בְּקָרְאִי אֵלָיו', translit: 'Adonai yishmaʿ beqori elav', gloss: T('The Lord will hear when I call to him.') },
    { text: 'וְאָנֹכִי וּבֵיתִי נַעֲבֹד אֶת־יְהוָה', translit: 'veanokhi uveti naʿavod et Adonai', gloss: T('But I and my house will serve the Lord.') },
  ],
  tables: [
    { caption: T('Ordinary verb and verb with a guttural'), head: [T('What changes'), T('Ordinary'), T('With guttural')], rows: [[T('"a" instead of "o"'), 'יִכְתֹּב', 'יִשְׁמַע'], [T('hatef after the prefix'), 'יִכְתֹּב', 'יַעֲמֹד'], [T('hatef instead of sheva'), 'כָּתְבוּ', 'בָּחֲרוּ'], [T('no dagesh in the Piel'), 'קִדַּשׁ', 'בֵּרַךְ']] },
  ],
  exercise: { kind: 'choose', prompt: T('Why does {בֵּרַךְ} have no dagesh in the middle letter?'), options: [T('the verb is Qal'), T('the word is plural'), T('{ר} is not doubled')], answer: 2, explanation: T('It is Piel, but {ר} refuses the dagesh, and the vowel before it becomes long.') },
  exercises: [
    { kind: 'fill', prompt: T('Like {יַעֲבֹד}, form "he will stand", from {עָמַד}: ___'), answer: ['יַעֲמֹד', 'יַעֲמוֹד'], hint: T('The "he" prefix plus the three root letters.'), explanation: T('The {ע} asks for the hatef, and the prefix takes "a".') },
    { kind: 'choose', prompt: T('Which of these words has a hatef?'), options: [T('מֶלֶךְ'), T('בְּרִית'), T('חֲלוֹם')], answer: 2, explanation: T('The sign under the {ח} joins sheva and pataḥ: it is a very short "a".') },
    { kind: 'match', prompt: T('Match each form with the effect of the guttural.'), pairs: [{ a: 'הָאִישׁ', b: T('the article\'s dagesh is missing') }, { a: 'יִשְׁמַע', b: T('last vowel "a" instead of "o"') }, { a: 'רוּחַ', b: T('"a" read before the last letter') }, { a: 'עֲבָדִים', b: T('hatef on the first letter') }], answer: [0, 1, 2, 3], explanation: T('These are the four habits of these letters.') },
  ],
};
