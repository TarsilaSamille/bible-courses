import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Having, being near and other relations'),
  subtitle: T('لِ، بِ، عِنْدَ، بَيْنَ'),
  section: T('The small words'),
  bibleRef: ['PSA.24.1', 'MAT.14.17', 'JHN.1.14', 'MAT.6.13'],
  body: C(`Some relation words have a single letter and attach to the next noun. Others are old nouns of place, ending in a.

## {لِ}: for, belonging to

{لِ} (li) marks the owner or the receiver. With the article, the alif drops: {لِلرَّبِّ} (li-r-rabbi) "the Lord's, to the Lord". With a pronoun the vowel becomes a: {لَهُ} (lahu) "his, to him", {لَكَ} (laka) "yours, to you"; but {لِي} (lī) "mine, to me".

## Saying "have"

Arabic does not use a verb like our "have". It says "to him there is": {لَهُ ابْنٌ} (lahu bnun) "he has a son", {لِي كِتَابٌ} (lī kitābun) "I have a book". The thing owned is the subject, ending in u. In the past {كَانَ} comes in: {كَانَ لَهُ ابْنٌ} (kāna lahu bnun) "he had a son".

## {بِ}: with, by means of

{بِ} (bi) shows the means or the contact: {بِاسْمِي} (bi-smī) "in my name", {بِالْحَقِّ} (bi-l-ḥaqqi) "with the truth".

## Place and time

{عِنْدَ} (ʿinda) is "beside, with" and also "to have on hand": {عِنْدَنَا} (ʿindanā) "we have here". {بَيْنَ} (bayna) is "between, among", {قَبْلَ} (qabla) "before", {بَعْدَ} (baʿda) "after", {تَحْتَ} (taḥta) "under", {فَوْقَ} (fawqa) "above", {أَمَامَ} (amāma) "in front of". The noun after them goes into the genitive.`),
  vocab: [
    V('لِ', 'ل', '(li) for, to'),
    V('بِ', 'ب', '(bi) with, by, in'),
    V('عِنْدَ', 'عند', '(ʿinda) beside, with'),
    V('بَيْنَ', 'بين', '(bayna) between, among'),
    V('قَبْلَ', 'قبل', '(qabla) before'),
    V('بَعْدَ', 'بعد', '(baʿda) after'),
    V('تَحْتَ', 'تحت', '(taḥta) under'),
    V('فَوْقَ', 'فوق', '(fawqa) above'),
    V('أَمَامَ', 'أمام', '(amāma) in front of'),
    V('جَسَد', 'جسد', '(jasad) body, flesh'),
  ],
  rules: [
    { n: '1', text: T('{لِ} + {ال} is written {لِلْ}, without alif.') },
    { n: '2', text: T('"Have" is {لِ} or {عِنْدَ} + owner, and the thing owned stays in the nominative.') },
    { n: '3', text: T('Before a pronoun, {لِ} becomes {لَ}, except in {لِي}.') },
  ],
  notes: [
    { label: T('"Between" with a pronoun'), text: T('{بَيْنَ} attaches to the pronoun: {بَيْنَنَا} (baynanā) "among us", as in John 1:14. With two pronouns the word is repeated: {بَيْنِي وَبَيْنَكَ} (baynī wa-baynaka) "between me and you".') },
  ],
  examples: [
    { text: 'لِلرَّبِّ الْأَرْضُ وَمِلْؤُهَا', translit: 'li-r-rabbi l-arḍu wa-milʾuhā', gloss: T('The earth is the Lord\'s, and its fullness.') },
    { text: 'لَيْسَ عِنْدَنَا ههُنَا إِلَّا خَمْسَةُ أَرْغِفَةٍ وَسَمَكَتَانِ', translit: 'laysa ʿindanā hāhunā illā khamsatu arghifatin wa-samakatāni', gloss: T('We have here only five loaves and two fish.') },
    { text: 'وَالْكَلِمَةُ صَارَ جَسَدًا وَحَلَّ بَيْنَنَا', translit: 'wa-l-kalimatu ṣāra jasadan wa-ḥalla baynanā', gloss: T('And the Word became flesh and dwelt among us.') },
    { text: 'لِأَنَّ لَكَ الْمُلْكَ', translit: 'li-anna laka l-mulka', gloss: T('For yours is the kingdom.') },
  ],
  tables: [
    { caption: T('"Have" with {لِ}'), head: [T('Owner'), T('Has a book')], rows: [[T('I'), 'لِي كِتَابٌ (lī kitābun)'], [T('you (man)'), 'لَكَ كِتَابٌ (laka kitābun)'], [T('he'), 'لَهُ كِتَابٌ (lahu kitābun)'], [T('she'), 'لَهَا كِتَابٌ (lahā kitābun)'], [T('we'), 'لَنَا كِتَابٌ (lanā kitābun)'], [T('they'), 'لَهُمْ كِتَابٌ (lahum kitābun)']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you write "to the Lord"?'), options: [T('لِلرَّبِّ'), T('لِالرَّبِّ'), T('لِلرَّبُّ')], answer: 0, explanation: T('The alif of the article disappears after {لِ}, and the noun ends in i.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {لِ} + "he": "___ ابْنٌ" ("he has a son")'), answer: 'له', hint: T('A single word: the preposition with the pronoun attached.'), explanation: T('Before a pronoun {لِ} has a: {لَهُ}. "A son" is the subject.') },
    { kind: 'choose', prompt: T('In {لِي كِتَابٌ}, why does the last word end in un?'), options: [T('Because "book" is the subject'), T('Because it follows a preposition'), T('Because "book" is the object')], answer: 0, explanation: T('The sentence says "to me there is a book": the book is the subject, in the nominative.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'قَبْلَ', b: T('before') }, { a: 'بَعْدَ', b: T('after') }, { a: 'تَحْتَ', b: T('under') }, { a: 'فَوْقَ', b: T('above') }], answer: [0, 1, 2, 3], explanation: T('They are two pairs of opposites: one of time, the other of place.') },
  ],
};
