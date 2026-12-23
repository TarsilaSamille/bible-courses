import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('The past: كَتَبَ'),
  subtitle: T('كَتَبَ، كَتَبَتْ، كَتَبْتُ'),
  section: T('The verb'),
  bibleRef: ['GEN.1.1', 'JHN.19.22', 'MAT.14.20'],
  body: C(`Nearly every Arabic word grows from a root of three consonants. From {ك ت ب} come {كَتَبَ} (kataba) "he wrote", {كِتَاب} (kitāb) "book", {كَاتِب} (kātib) "writer" and {مَكْتُوب} (maktūb) "written". The dictionary lists the verb as "he, in the past", because it is the shortest form.

## The person goes at the end

In the past, the ending says who acted: {كَتَبْتُ} (katabtu) "I wrote", {كَتَبْتَ} (katabta) "you wrote" (a man), {كَتَبْتِ} (katabti) (a woman), {كَتَبَتْ} (katabat) "she wrote", {كَتَبْنَا} (katabnā) "we wrote", {كَتَبُوا} (katabū) "they wrote". The pronoun is not needed.

The alif at the end of {كَتَبُوا} is written but not read.

## The middle vowel

It can be a, i or, more rarely, u: {كَتَبَ}, but {سَمِعَ} (samiʿa) "he heard". Learn it with the verb.

## Verb before subject

The commonest order in the Bible is verb, subject, object. With the verb first, it stays singular even if the subject is plural: {سَمِعَ التَّلَامِيذُ} (samiʿa t-talāmīdhu) "the disciples heard". If the subject comes first, the verb agrees in number: {التَّلَامِيذُ سَمِعُوا} (at-talāmīdhu samiʿū).

## قَدْ

{قَدْ} (qad) before the past confirms that the thing is already done: "already", "has", or nothing in translation.`),
  vocab: [
    V('خَلَقَ', 'خلق', '(khalaqa) he created'),
    V('أَكَلَ', 'أكل', '(akala) he ate'),
    V('شَبِعَ', 'شبع', '(shabiʿa) he was satisfied'),
    V('سَمِعَ', 'سمع', '(samiʿa) he heard'),
    V('أَخَذَ', 'أخذ', '(akhadha) he took'),
    V('فَتَحَ', 'فتح', '(fataḥa) he opened'),
    V('عَرَفَ', 'عرف', '(ʿarafa) he knew'),
    V('تِلْمِيذ', 'تلميذ', '(tilmīdh) disciple'),
    V('جَمِيع', 'جميع', '(jamīʿ) all'),
    V('قَدْ', 'قد', '(qad) already (before a verb)'),
  ],
  rules: [
    { n: '1', text: T('"I" {-tu}, "you" {-ta} or {-ti}, "she" {-at}, "we" {-nā}, "they" {-ū}.') },
    { n: '2', text: T('Verb before the subject: singular. Subject before the verb: they agree in number.') },
    { n: '3', text: T('The dictionary form is "he", in the past: {كَتَبَ}.') },
  ],
  notes: [
    { label: T('One verse, two agreements'), text: T('Matthew 14:20 says {فَأَكَلَ الْجَمِيعُ وَشَبِعُوا} (fa-akala l-jamīʿu wa-shabiʿū). The first verb comes before the subject and stays singular; the second comes after it and goes plural.') },
  ],
  examples: [
    { text: 'فِي الْبَدْءِ خَلَقَ اللهُ السَّمَاوَاتِ وَالْأَرْضَ', translit: 'fī l-badʾi khalaqa llāhu s-samāwāti wa-l-arḍa', gloss: T('In the beginning God created the heavens and the earth.') },
    { text: 'مَا كَتَبْتُ قَدْ كَتَبْتُ', translit: 'mā katabtu qad katabtu', gloss: T('What I have written, I have written.') },
    { text: 'فَأَكَلَ الْجَمِيعُ وَشَبِعُوا', translit: 'fa-akala l-jamīʿu wa-shabiʿū', gloss: T('They all ate and were satisfied.') },
  ],
  tables: [
    { caption: T('كَتَبَ "to write" in the past'), head: [T('Person'), 'Singular', T('Dual'), 'Plural'], rows: [[T('he, they'), 'كَتَبَ (kataba)', 'كَتَبَا (katabā)', 'كَتَبُوا (katabū)'], [T('she, they (women)'), 'كَتَبَتْ (katabat)', 'كَتَبَتَا (katabatā)', 'كَتَبْنَ (katabna)'], [T('you (men)'), 'كَتَبْتَ (katabta)', 'كَتَبْتُمَا (katabtumā)', 'كَتَبْتُمْ (katabtum)'], [T('you (women)'), 'كَتَبْتِ (katabti)', 'كَتَبْتُمَا (katabtumā)', 'كَتَبْتُنَّ (katabtunna)'], [T('I, we'), 'كَتَبْتُ (katabtu)', '–', 'كَتَبْنَا (katabnā)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which form means "she wrote"?'), options: [T('كَتَبْتُ'), T('كَتَبَتْ'), T('كَتَبْتَ')], answer: 1, explanation: T('The "she" ending is {-at}: the vowel comes before the t. In {-tu} and {-ta} it comes after.') },
  exercises: [
    { kind: 'fill', prompt: T('Write "we wrote" (verb {كَتَبَ}): ___'), answer: 'كتبنا', hint: T('The "we" ending is -nā.'), explanation: T('Drop the final a and add the "we" ending: {كَتَبْنَا}.') },
    { kind: 'choose', prompt: T('Verb first: how do you say "the disciples heard"?'), options: [T('سَمِعُوا التَّلَامِيذُ'), T('سَمِعَ التَّلَامِيذُ'), T('سَمِعْنَا التَّلَامِيذُ')], answer: 1, explanation: T('Before the subject the verb stays singular. The plural appears only when the subject comes first.') },
    { kind: 'match', prompt: T('Match the verb with the person.'), pairs: [{ a: 'كَتَبُوا', b: T('they') }, { a: 'كَتَبْنَا', b: T('we') }, { a: 'كَتَبْتِ', b: T('you (to a woman)') }, { a: 'كَتَبَ', b: T('he') }], answer: [0, 1, 2, 3], explanation: T('The verb ending already says who acted.') },
  ],
};
