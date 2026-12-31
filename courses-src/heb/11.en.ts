import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('The wayyiqtol and weak verbs'),
  subtitle: T('וַיֹּאמֶר, וַיֵּלֶךְ, וַיָּקָם'),
  section: T('Verbs and numbers'),
  bibleRef: ['GEN.1.4', 'GEN.7.7', 'GEN.12.4', 'GEN.22.3'],
  body: C(`When the Bible tells a story, the events come in a chain: "and he went, and he saw, and he said". The form used for this chain is the wayyiqtol.

## How it is formed

It is {וַ} plus a dagesh in the prefix of the yiqtol: {יֹאמַר} (yomar) "he will say", {וַיֹּאמֶר} (vayyomer) "and he said". In spite of its kinship with the yiqtol, in narrative it is translated with a past tense. In the "I" form the vowel becomes long: {וָאֹמַר} (vaomar) "and I said".

## A shorter form

The verb often shrinks: {יִרְאֶה} (yire) "he will see", {וַיַּרְא} (vayyar) "and he saw"; {יַעֲשֶׂה} (yaʿase) "he will make", {וַיַּעַשׂ} (vayyaʿas) "and he made".

## Weak verbs

These have in the root a letter that disappears or changes. Those that end in {ה}, such as {רָאָה} (raa) "to see", lose that ending. Those with {ו} or {י} in the middle, such as {קוּם} (qum) "to rise", show only two consonants in the qatal: {קָם} (qam). Those that begin with {נ}, such as {נָתַן} (natan) "to give", merge the {נ} into the next letter: {וַיִּתֵּן} (vayyitten) "and he gave".

## When the chain stops

Nothing can stand between the {וַ} and the verb. If a negative is needed, the qatal returns: {וְלֹא} (velo) plus the verb in the qatal.`),
  vocab: [
    V('וַיֹּאמֶר', 'אָמַר', 'and he said'),
    V('וַיַּרְא', 'רָאָה', 'and he saw'),
    V('וַיַּעַשׂ', 'עָשָׂה', 'and he made'),
    V('וַיֵּלֶךְ', 'הָלַךְ', 'and he went'),
    V('וַיָּבֹא', 'בּוֹא', 'and he came'),
    V('קָם', 'קוּם', 'to rise'),
    V('לָקַח', 'לָקַח', 'to take'),
    V('יָשַׁב', 'יָשַׁב', 'to sit, dwell'),
    V('יָצָא', 'יָצָא', 'to go out'),
    V('קָרָא', 'קָרָא', 'to call, read'),
  ],
  rules: [
    { n: '1', text: T('Wayyiqtol = {וַ} + dagesh + yiqtol, often shortened.') },
    { n: '2', text: T('In narrative, the wayyiqtol tells past events in sequence.') },
    { n: '3', text: T('Before {א}, in the "I" form, {וַ} becomes {וָ}: {וָאֹמַר}.') },
  ],
  notes: [
    { label: T('And it came to pass'), text: T('{וַיְהִי} (vayehi) is the wayyiqtol of {הָיָה} (haya). At the start of an account it means "and it happened that" and opens the scene. The {י} with sheva does not take the dagesh.') },
  ],
  examples: [
    { text: 'וַיַּרְא אֱלֹהִים אֶת־הָאוֹר', translit: 'vayyar elohim et haor', gloss: T('And God saw the light.') },
    { text: 'וַיֵּלֶךְ אַבְרָם', translit: 'vayyelekh avram', gloss: T('And Abram went.') },
    { text: 'וַיָּבֹא נֹחַ וּבָנָיו וְאִשְׁתּוֹ', translit: 'vayyavo noaḥ uvanav veishto', gloss: T('And Noah went in, with his sons and his wife.') },
    { text: 'וַיָּקָם וַיֵּלֶךְ אֶל־הַמָּקוֹם', translit: 'vayyaqom vayyelekh el hammaqom', gloss: T('And he rose and went to the place.') },
  ],
  tables: [
    { caption: T('From yiqtol to wayyiqtol'), head: [T('Verb'), 'Yiqtol', 'Wayyiqtol', T('Meaning')], rows: [['אָמַר', 'יֹאמַר', 'וַיֹּאמֶר', T('and he said')], ['הָלַךְ', 'יֵלֵךְ', 'וַיֵּלֶךְ', T('and he went')], ['בָּא', 'יָבוֹא', 'וַיָּבֹא', T('and he came')], ['קָם', 'יָקוּם', 'וַיָּקָם', T('and he rose')], ['רָאָה', 'יִרְאֶה', 'וַיַּרְא', T('and he saw')], ['עָשָׂה', 'יַעֲשֶׂה', 'וַיַּעַשׂ', T('and he made')], ['נָתַן', 'יִתֵּן', 'וַיִּתֵּן', T('and he gave')]] },
  ],
  exercise: { kind: 'choose', prompt: T('How is {וַיַּרְא} translated in a narrative?'), options: [T('and he will see'), T('may he see'), T('and he saw')], answer: 2, explanation: T('The wayyiqtol tells a past event, although it is formed from the yiqtol.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete Genesis 12:4 with the wayyiqtol of {הָלַךְ}: ___ {אַבְרָם} "and Abram went".'), answer: 'וַיֵּלֶךְ', hint: T('The first letter of the root, {ה}, does not appear.'), explanation: T('{וַ} with dagesh is added to the yiqtol {יֵלֵךְ}, and the last vowel changes.') },
    { kind: 'choose', prompt: T('What happens to the {נ} of {נָתַן} in {וַיִּתֵּן}?'), options: [T('it becomes {ה}'), T('it moves to the front'), T('it merges into the next letter')], answer: 2, explanation: T('This is why the {תּ} has a dagesh: it counts as two.') },
    { kind: 'match', prompt: T('Match the wayyiqtol with the "he" form of the qatal.'), pairs: [{ a: 'וַיַּעַשׂ', b: 'עָשָׂה' }, { a: 'וַיָּקָם', b: 'קָם' }, { a: 'וַיָּבֹא', b: 'בָּא' }, { a: 'וַיֹּאמֶר', b: 'אָמַר' }], answer: [0, 1, 2, 3], explanation: T('Take off {וַ} and the prefix {י}, and look for the remaining letters.') },
  ],
};
