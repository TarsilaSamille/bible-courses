import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('Command, wish and prohibition'),
  subtitle: T('שְׁמֹר, נֵלְכָה, אַל־תִּירָא'),
  section: T('Other verb forms and gutturals'),
  bibleRef: ['GEN.12.1', 'GEN.15.1', 'GEN.1.26', 'PSA.118.24'],
  body: C(`To command, wish and forbid, Hebrew starts from the yiqtol and changes it a little.

## The command

The imperative is, as a rule, the "you" form of the yiqtol without its prefix: {תִּשְׁמֹר} (tishmor) "you will keep", {שְׁמֹר} (shemor) "keep!". To a woman, {שִׁמְרִי} (shimri); to several people, {שִׁמְרוּ} (shimru). From {הָלַךְ} comes {לֵךְ} (lekh) "go!".

## "Let us go"

In the first person, {־ָה} at the end expresses will: {נֵלְכָה} (nelekha) "let us go". This form is called the cohortative. In verbs such as {עָשָׂה} the ending does not change, and {נַעֲשֶׂה} (naʿase) can be "we will make" or "let us make".

## "Let him do"

The jussive is a wish or command about "him" or "her". It is often identical to the yiqtol; in some verbs it is shorter: {יְהִי} (yehi) "let there be", beside {יִהְיֶה} (yihye) "there will be".

## Forbidding

The imperative is not negated. One uses {אַל} (al) with this short form for a request of the moment: {אַל־תִּירָא} (al tira) "do not fear". {לֹא} (lo) with the yiqtol, on the other hand, usually gives a standing rule: {לֹא תִּגְנֹב} (lo tignov) "you shall not steal".`),
  vocab: [
    V('אַל', 'אַל', 'not (in requests)'),
    V('יָרֵא', 'יָרֵא', 'to fear'),
    V('לֵךְ', 'הָלַךְ', 'go!'),
    V('שְׁמֹר', 'שָׁמַר', 'keep!'),
    V('שָׂמַח', 'שָׂמֵחַ', 'to rejoice'),
    V('חָזַק', 'חָזַק', 'to be strong'),
    V('נָא', 'נָא', 'please, now'),
    V('צֶלֶם', 'צֶלֶם', 'image'),
    V('מָגֵן', 'מָגֵן', 'shield'),
  ],
  rules: [
    { n: '1', text: T('Imperative = "you" form of the yiqtol without the {ת}.') },
    { n: '2', text: T('{אַל} + short form of the yiqtol: "do not do it" now. {לֹא} + yiqtol: "you shall not", a rule.') },
    { n: '3', text: T('{־ָה} at the end of the first person: "let us", "let me".') },
  ],
  notes: [
    { label: T('A command with "for you"'), text: T('In Genesis 12:1, {לֶךְ־לְךָ} (lekh lekha) is literally "go for yourself". The {לְךָ} gives the command a personal tone and is usually left untranslated: "go".') },
  ],
  examples: [
    { text: 'לֶךְ־לְךָ מֵאַרְצְךָ', translit: 'lekh lekha meartsekha', gloss: T('Go from your land.') },
    { text: 'אַל־תִּירָא אַבְרָם', translit: 'al tira avram', gloss: T('Do not fear, Abram.') },
    { text: 'נַעֲשֶׂה אָדָם בְּצַלְמֵנוּ', translit: 'naʿase adam betsalmenu', gloss: T('Let us make man in our image.') },
    { text: 'נָגִילָה וְנִשְׂמְחָה בוֹ', translit: 'nagila venismeḥa vo', gloss: T('Let us be glad and rejoice in it.') },
  ],
  tables: [
    { caption: T('Commanding and forbidding, with "to keep"'), head: [T('To whom'), T('Command'), T('Prohibition')], rows: [[T('a man'), 'שְׁמֹר', 'אַל־תִּשְׁמֹר'], [T('a woman'), 'שִׁמְרִי', 'אַל־תִּשְׁמְרִי'], [T('several people'), 'שִׁמְרוּ', 'אַל־תִּשְׁמְרוּ']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence gives a standing rule?'), options: [T('אַל־תִּירָא'), T('לֵךְ'), T('לֹא תִּגְנֹב')], answer: 2, explanation: T('{לֹא} with the yiqtol is the way of the commandments: "you shall not steal".') },
  exercises: [
    { kind: 'fill', prompt: T('From {תִּשְׁמֹר} "you will keep", make the command to a man: ___ "keep!".'), answer: ['שְׁמֹר', 'שְׁמוֹר'], hint: T('Take off the prefix.'), explanation: T('Without the {ת} the three root letters remain.') },
    { kind: 'choose', prompt: T('What does {נֵלְכָה} mean?'), options: [T('we went'), T('go!'), T('let us go')], answer: 2, explanation: T('The {נ} is "we", and the final {־ָה} expresses will.') },
    { kind: 'match', prompt: T('Match the form with the person spoken to.'), pairs: [{ a: 'שְׁמֹר', b: T('a man') }, { a: 'שִׁמְרִי', b: T('a woman') }, { a: 'שִׁמְרוּ', b: T('several men') }], answer: [0, 1, 2], explanation: T('{־ִי} marks the feminine singular and {־וּ} the plural, as in the yiqtol.') },
  ],
};
