import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('The three cases of the noun'),
  subtitle: T('النُّورُ، النُّورَ، النُّورِ'),
  section: T('Noun and sentence'),
  bibleRef: ['GEN 1:4-5', 'GEN 1:1'],
  body: C(`The last vowel of the noun shows its role in the sentence. This is called case, and there are three.

## Ending u: the one who acts

The nominative ends in u. It is the case of the subject and, in the verbless sentence, also of what is said about it: {النُّورُ} (an-nūru) "the light", when it acts.

## Ending a: what receives the action

The accusative ends in a. It is the case of the object: in {رَأَى اللهُ النُّورَ} (raʾā llāhu n-nūra) "God saw the light", the light is what is seen. It is also the case of what is said of the subject after {كَانَ}, and of many expressions of time.

## Ending i: after a preposition

The genitive ends in i. It comes after a preposition, such as {فِي} (fī) "in" or {بَيْنَ} (bayna) "between": {بَيْنَ النُّورِ} (bayna n-nūri) "between the light". It also comes after another noun, in the sense of "of", the subject of the next lesson.

## With and without the article

With the article the vowel is single. Without it, the vowel comes with n: {كِتَابٌ} (kitābun), {كِتَابًا} (kitāban), {كِتَابٍ} (kitābin). In the accusative with n a supporting alif is written, except after {ة} and {اء}: {كَلِمَةً} (kalimatan), {مَسَاءً} (masāʾan).

## In pause

At the end of a sentence, in speech, the short vowel and the n of un and in usually drop. The printed text shows them all the same.`),
  vocab: [
    V('نَهَار', 'نهار', '(nahār) daytime'),
    V('فَصَلَ', 'فصل', '(faṣala) he separated'),
    V('بَيْنَ', 'بين', '(bayna) between'),
    V('حَسَن', 'حسن', '(ḥasan) good, fine'),
    V('قَرَأَ', 'قرأ', '(qaraʾa) he read'),
    V('دَعَا', 'دعا', '(daʿā) he called'),
    V('وَجْه', 'وجه', '(wajh) face'),
    V('مَسَاء', 'مساء', '(masāʾ) evening'),
    V('صَبَاح', 'صباح', '(ṣabāḥ) morning'),
    V('مَدِينَة', 'مدينة', '(madīna) city'),
  ],
  rules: [
    { n: '1', text: T('u: subject. a: object. i: after a preposition or another noun.') },
    { n: '2', text: T('With the article: u, a, i. Without it: un, an, in.') },
    { n: '3', text: T('The accusative with n takes a written alif: {كِتَابًا}.') },
  ],
  notes: [
    { label: T('Nouns outside the chart'), text: T('Personal names like {مَرْيَمُ} (maryamu) take no n and have just two forms: {مَرْيَمُ} and {مَرْيَمَ} (maryama). And the feminine plural in {-āt} uses i in the accusative as well: {السَّمَاوَاتِ} (as-samāwāti) "the heavens", object in Genesis 1:1.') },
  ],
  examples: [
    { text: 'وَرَأَى اللهُ النُّورَ أَنَّهُ حَسَنٌ', translit: 'wa-raʾā llāhu n-nūra annahu ḥasanun', gloss: T('And God saw that the light was good.') },
    { text: 'وَفَصَلَ اللهُ بَيْنَ النُّورِ وَالظُّلْمَةِ', translit: 'wa-faṣala llāhu bayna n-nūri wa-ẓ-ẓulmati', gloss: T('And God separated the light from the darkness.') },
    { text: 'وَدَعَا اللهُ النُّورَ نَهَارًا', translit: 'wa-daʿā llāhu n-nūra nahāran', gloss: T('And God called the light day.') },
  ],
  tables: [
    { caption: T('The cases of {كِتَاب}'), head: [T('Case'), T('With the article'), T('Without it'), T('Role')], rows: [[T('nominative'), 'الْكِتَابُ (al-kitābu)', 'كِتَابٌ (kitābun)', T('subject')], [T('accusative'), 'الْكِتَابَ (al-kitāba)', 'كِتَابًا (kitāban)', T('object')], [T('genitive'), 'الْكِتَابِ (al-kitābi)', 'كِتَابٍ (kitābin)', T('after a preposition or noun')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In {رَأَى اللهُ النُّورَ}, what is the role of {النُّورَ}?'), options: [T('object'), T('subject'), T('after a preposition')], answer: 0, explanation: T('The ending a marks the object. The subject is {اللهُ}, ending in u.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: {قَرَأْتُ ___} ("I read a book")'), answer: 'كتابا', hint: T('Object without the article: do not forget the supporting letter at the end.'), explanation: T('The indefinite object ends in {-an}, written with alif: {كِتَابًا}.') },
    { kind: 'choose', prompt: T('Which is right for "in the house"?'), options: [T('فِي الْبَيْتِ'), T('فِي الْبَيْتُ'), T('فِي الْبَيْتَ')], answer: 0, explanation: T('After a preposition the noun goes into the genitive, ending in i.') },
    { kind: 'match', prompt: T('Match the form with the role.'), pairs: [{ a: 'الْمَلِكُ', b: T('the king, subject') }, { a: 'الْمَلِكَ', b: T('the king, object') }, { a: 'مَلِكًا', b: T('a king, object') }, { a: 'مِنَ الْمَلِكِ', b: T('from the king') }], answer: [0, 1, 2, 3], explanation: T('The article says whether it is "the" or "a"; the final vowel says the role.') },
  ],
};
