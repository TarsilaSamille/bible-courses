import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('The alphabet and the vowels'),
  subtitle: T('א ב ג ד ה ו ז'),
  section: T('Alphabet and article'),
  bibleRef: ['GEN.1.1', 'DEU.6.4'],
  body: C(`Hebrew is written from right to left. The alphabet has 22 letters, all of them consonants in principle. The vowels are dots and strokes placed next to them, mostly underneath.

## Reading a syllable

Read the consonant first and then its vowel. {מֶלֶךְ} (melekh) "king" has three letters: {מֶ} me, {לֶ} le, {ךְ} kh.

## The dot inside the letter

This dot is called dagesh. In three letters it changes the sound: {בּ} is b and {ב} is v; {כּ} is k and {כ} is kh; {פּ} is p and {פ} is f. The letters {ג}, {ד} and {ת} can also have the dot, but many readers today pronounce them the same with it or without it. In other cases the dagesh doubles the consonant.

## Letters with a final form

Five letters change shape at the end of a word: {כ}, {מ}, {נ}, {פ} and {צ} become {ך}, {ם}, {ן}, {ף} and {ץ}.

## The sheva

The two vertical dots under a letter stand for a very short "e" or for no sound: {בְּרִית} (berit) "covenant", {מַלְכָּה} (malka) "queen".

## Writing in Latin letters

{ח} is written ḥ and sounds like the "ch" in Scottish "loch". {ע} is written ʿ and many people do not pronounce it. {א}, which is silent, is not written, nor is silent {ה} at the end: {תּוֹרָה} (tora) "teaching, law".`),
  vocab: [
    V('מֶלֶךְ', 'מֶלֶךְ', 'king'),
    V('מַלְכָּה', 'מַלְכָּה', 'queen'),
    V('בְּרִית', 'בְּרִית', 'covenant'),
    V('תּוֹרָה', 'תּוֹרָה', 'teaching, law'),
    V('שָׁלוֹם', 'שָׁלוֹם', 'peace'),
    V('רוּחַ', 'רוּחַ', 'spirit, wind'),
    V('אוֹר', 'אוֹר', 'light'),
    V('אָב', 'אָב', 'father'),
  ],
  rules: [
    { n: '1', text: T('Read from right to left, consonant and then vowel.') },
    { n: '2', text: T('Without the dot, {ב}, {כ} and {פ} sound v, kh and f.') },
    { n: '3', text: T('{ו}, {י} and {ה} also help to mark vowels: {אוֹר} (or) "light", with {וֹ} for "o".') },
  ],
  notes: [
    { label: T('The "a" that is read first'), text: T('In {רוּחַ} (ruaḥ) "spirit", the stroke under the final {ח} is read before it: ruaḥ, not ruḥa. This happens when a word ends in {ח}, {ע} or {הּ} after a long vowel other than "a".') },
  ],
  examples: [
    { text: 'בְּרֵאשִׁית בָּרָא אֱלֹהִים', translit: 'bereshit bara elohim', gloss: T('In the beginning God created.') },
    { text: 'שְׁמַע יִשְׂרָאֵל', translit: 'shemaʿ yisrael', gloss: T('Hear, Israel.') },
    { text: 'שַׂר־שָׁלוֹם', translit: 'sar shalom', gloss: T('Prince of peace.') },
  ],
  tables: [
    { caption: T('The letters'), head: [T('Letter'), T('Name'), T('In Latin letters')], rows: [['א', 'alef', T('not written')], ['ב', 'bet', 'b, v'], ['ג', 'gimel', 'g'], ['ד', 'dalet', 'd'], ['ה', 'he', 'h'], ['ו', 'vav', 'v; o, u'], ['ז', 'zayin', 'z'], ['ח', 'ḥet', 'ḥ'], ['ט', 'tet', 't'], ['י', 'yod', 'y; i, e'], ['כ ך', 'kaf', 'k, kh'], ['ל', 'lamed', 'l'], ['מ ם', 'mem', 'm'], ['נ ן', 'nun', 'n'], ['ס', 'samekh', 's'], ['ע', 'ʿayin', 'ʿ'], ['פ ף', 'pe', 'p, f'], ['צ ץ', 'tsade', 'ts'], ['ק', 'qof', 'q'], ['ר', 'resh', 'r'], ['שׁ', 'shin', 'sh'], ['שׂ', 'sin', 's'], ['ת', 'tav', 't']] },
    { caption: T('The vowels, with the letter mem'), head: [T('Sign'), T('Name'), T('Sound')], rows: [['מַ', 'pataḥ', 'a'], ['מָ', 'qamats', T('a; sometimes o')], ['מֵ', 'tsere', 'e'], ['מֶ', 'segol', 'e'], ['מִ', 'ḥireq', 'i'], ['מֹ', 'ḥolem', 'o'], ['מֻ', 'qubbuts', 'u'], ['מוּ', 'shureq', 'u'], ['מְ', 'sheva', T('short e or nothing')]] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you read {שָׁלוֹם}?'), options: [T('salom'), T('shalom'), T('shalim')], answer: 1, explanation: T('The dot on the right makes {שׁ}, sh; with {וֹ} the vowel is "o".') },
  exercises: [
    { kind: 'fill', prompt: T('Write in Hebrew, without the dots, the word melekh "king": ___'), answer: 'מֶלֶךְ', hint: T('There are three letters, and the last one has a final form.'), explanation: T('They are mem, lamed and kaf; at the end of a word kaf is written {ך}.') },
    { kind: 'choose', prompt: T('Which of these letters is a final mem?'), options: [T('ס'), T('ם'), T('ט')], answer: 1, explanation: T('Final mem is square; samekh, which looks similar, is rounded at the bottom.') },
    { kind: 'match', prompt: T('Match each letter with its final form.'), pairs: [{ a: 'כ', b: 'ך' }, { a: 'נ', b: 'ן' }, { a: 'פ', b: 'ף' }, { a: 'צ', b: 'ץ' }], answer: [0, 1, 2, 3], explanation: T('In these four the stroke goes down below the line at the end of a word.') },
  ],
};
