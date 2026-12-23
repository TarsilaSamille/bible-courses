import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('The plural that changes inside'),
  subtitle: T('كِتَاب، كُتُب؛ رَجُل، رِجَال'),
  section: T('Noun and sentence'),
  bibleRef: ['JHN.14.2', 'PSA.23.6', 'MAT.10.1', 'JHN.10.27'],
  body: C(`In English, "foot" becomes "feet": the word changes inside. In Arabic many nouns do this: {كِتَاب} (kitāb), {كُتُب} (kutub) "books"; {رَجُل} (rajul), {رِجَال} (rijāl) "men". The root consonants stay; the vowels change. This is the broken plural.

## The patterns

No rule tells you beforehand which plural each noun has. But the patterns repeat, and in time the ear knows them: {قَلْب} (qalb), {قُلُوب} (qulūb) "hearts"; {وَلَد} (walad), {أَوْلَاد} (awlād) "children"; {مَنْزِل} (manzil), {مَنَازِل} (manāzil) "dwellings"; {تِلْمِيذ} (tilmīdh), {تَلَامِيذ} (talāmīdh) "disciples". Learn each noun with its plural.

## Things in the plural count as "she"

The plural of things and animals usually calls for feminine singular agreement: {كُتُبٌ جَدِيدَةٌ} (kutubun jadīdatun) "new books", {هذِهِ الْكُتُبُ} (hādhihi l-kutubu) "these books". In John 10:27 so do the sheep: {خِرَافِي تَسْمَعُ} (khirāfī tasmaʿu) "my sheep hear", with the verb for "she".

The plural of people calls for the plural: {رِجَالٌ صَالِحُونَ} (rijālun ṣāliḥūna) "good men".

## The cases

Many of these plurals take the three ordinary vowels. Those of a long pattern, like {مَنَازِلُ} (manāzilu), take no n.`),
  vocab: [
    V('رِجَال', 'رجل', '(rijāl) men'),
    V('قُلُوب', 'قلب', '(qulūb) hearts'),
    V('أَوْلَاد', 'ولد', '(awlād) children'),
    V('تَلَامِيذ', 'تلميذ', '(talāmīdh) disciples'),
    V('مَنَازِل', 'منزل', '(manāzil) dwellings'),
    V('أَيَّام', 'يوم', '(ayyām) days'),
    V('مِيَاه', 'ماء', '(miyāh) waters'),
    V('خِرَاف', 'خروف', '(khirāf) sheep'),
    V('كَثِير', 'كثير', '(kathīr) many, much'),
    V('جَدِيد', 'جديد', '(jadīd) new'),
  ],
  rules: [
    { n: '1', text: T('In the broken plural the consonants stay and the vowels change.') },
    { n: '2', text: T('Plural of things or animals: usual agreement in the feminine singular.') },
    { n: '3', text: T('Plural of people: adjective in the plural.') },
  ],
  notes: [
    { label: T('The alif that slips in'), text: T('Many plurals have an ā before the last part of the word: {رِجَال}, {مَنَازِل}, {أَوْلَاد}. When you see an unknown word like this, take the ā away and look for the root: it usually leads to the singular.') },
  ],
  examples: [
    { text: 'فِي بَيْتِ أَبِي مَنَازِلُ كَثِيرَةٌ', translit: 'fī bayti abī manāzilu kathīratun', gloss: T('In my Father\'s house there are many dwellings.') },
    { text: 'كُلَّ أَيَّامِ حَيَاتِي', translit: 'kulla ayyāmi ḥayātī', gloss: T('All the days of my life.') },
    { text: 'ثُمَّ دَعَا تَلَامِيذَهُ', translit: 'thumma daʿā talāmīdhahu', gloss: T('Then he called his disciples.') },
  ],
  tables: [
    { caption: T('Some patterns'), head: ['Singular', 'Plural', T('Meaning')], rows: [['كِتَاب (kitāb)', 'كُتُب (kutub)', T('books')], ['سَبِيل (sabīl)', 'سُبُل (subul)', T('paths')], ['بَيْت (bayt)', 'بُيُوت (buyūt)', T('houses')], ['قَلْب (qalb)', 'قُلُوب (qulūb)', T('hearts')], ['رَجُل (rajul)', 'رِجَال (rijāl)', T('men')], ['وَلَد (walad)', 'أَوْلَاد (awlād)', T('children')], ['غُصْن (ghuṣn)', 'أَغْصَان (aghṣān)', T('branches')], ['مَنْزِل (manzil)', 'مَنَازِل (manāzil)', T('dwellings')], ['رَغِيف (raghīf)', 'أَرْغِفَة (arghifa)', T('loaves')]] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the plural of {كِتَاب}?'), options: [T('كِتَابَانِ'), T('كِتَابُونَ'), T('كُتُب')], answer: 2, explanation: T('The vowels change to u, u. {كِتَابَانِ} is "two books".') },
  exercises: [
    { kind: 'fill', prompt: T('Write the plural of {رَجُل} ("men"): ___'), answer: 'رجال', hint: T('The three consonants stay, and an ā comes in before the last one.'), explanation: T('Singular {رَجُل}, plural {رِجَال}.') },
    { kind: 'choose', prompt: T('How do you say "new books"?'), options: [T('كُتُبٌ جَدِيدٌ'), T('كُتُبٌ جَدِيدُونَ'), T('كُتُبٌ جَدِيدَةٌ')], answer: 2, explanation: T('Books are things: the adjective goes into the feminine singular.') },
    { kind: 'match', prompt: T('Match the singular with the plural.'), pairs: [{ a: 'قَلْب', b: 'قُلُوب' }, { a: 'وَلَد', b: 'أَوْلَاد' }, { a: 'مَنْزِل', b: 'مَنَازِل' }, { a: 'يَوْم', b: 'أَيَّام' }], answer: [0, 1, 2, 3], explanation: T('The root consonants help you recognize the pair.') },
  ],
};
