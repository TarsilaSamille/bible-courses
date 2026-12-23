import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('Vowels and the other signs'),
  subtitle: T('بَ، بُ، بِ، بْ، بّ'),
  section: T('Letters and sounds'),
  bibleRef: ['GEN.1.3', 'PSA.23.1'],
  body: C(`Arabic letters are mostly consonants. Short vowels are small signs above or below the letter. Printed Bibles usually have them all; newspapers and novels hardly use them.

## The three vowels

A stroke above is a (fatḥa): {بَ} (ba). A stroke below is i (kasra): {بِ} (bi). A small curl above is u (ḍamma): {بُ} (bu). The vowel is read after the letter that carries it.

The sign changes the word. With the same letters we have {كَتَبَ} (kataba) "he wrote", {كُتِبَ} (kutiba) "it was written" and {كُتُب} (kutub) "books".

## Long vowels

Sign plus letter gives a long vowel: {بَا} (bā), {بِي} (bī), {بُو} (bū). The long one lasts about twice as long. At the end of a word, ā is sometimes written {ى}: {إِلَى} (ilā) "to, towards".

## No vowel, and a doubled letter

A small circle (sukūn) says that the letter has no vowel: {بْ}. This is how diphthongs arise: {بَيْت} (bayt) "house", {يَوْم} (yawm) "day". The sign {ّ} (shadda) doubles the letter: {رَبّ} (rabb) "lord".

## Ending with n

Two equal signs at the end of a word are read with n: {ـٌ} (un), {ـً} (an), {ـٍ} (in). {كِتَابٌ} (kitābun) is "a book".`),
  vocab: [
    V('كَتَبَ', 'كتب', '(kataba) he wrote'),
    V('كُتُب', 'كتاب', '(kutub) books'),
    V('إِلَى', 'إلى', '(ilā) to, towards'),
    V('فِي', 'في', '(fī) in'),
    V('مَنْ', 'من', '(man) who'),
    V('مِنْ', 'من', '(min) from'),
    V('قَالَ', 'قال', '(qāla) he said'),
    V('كَانَ', 'كان', '(kāna) he was'),
    V('شَيْء', 'شيء', '(shayʾ) thing'),
    V('لَيْل', 'ليل', '(layl) night'),
  ],
  rules: [
    { n: '1', text: T('Stroke above: a. Stroke below: i. Curl above: u.') },
    { n: '2', text: T('A long vowel joins the sign and a letter: {ا}, {و} or {ي}.') },
    { n: '3', text: T('A double sign at the end of a word adds n: un, an, in.') },
  ],
  notes: [
    { label: T('Reading without signs'), text: T('Without the signs, {من} can be {مَنْ} (man) "who" or {مِنْ} (min) "from". The reader decides from the context. That is why it pays to learn each word with its vowels.') },
  ],
  examples: [
    { text: 'وَقَالَ اللهُ: «لِيَكُنْ نُورٌ»', translit: 'wa-qāla llāhu: li-yakun nūrun', gloss: T('And God said, "Let there be light".') },
    { text: 'الرَّبُّ رَاعِيَّ', translit: 'ar-rabbu rāʿiyya', gloss: T('The Lord is my shepherd.') },
    { text: 'كَانَ فِي الْعَالَمِ', translit: 'kāna fī l-ʿālami', gloss: T('He was in the world.') },
  ],
  tables: [
    { caption: T('The signs on {ب}'), head: [T('Sign'), T('Name'), T('Reading')], rows: [['بَ', 'fatḥa', 'ba'], ['بِ', 'kasra', 'bi'], ['بُ', 'ḍamma', 'bu'], ['بَا', 'fatḥa + alif', 'bā'], ['بِي', 'kasra + yāʾ', 'bī'], ['بُو', 'ḍamma + wāw', 'bū'], ['بْ', 'sukūn', 'b'], ['بَّ', 'shadda + fatḥa', 'bba'], ['بٌ، بًا، بٍ', 'tanwīn', 'bun, ban, bin']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you read {كُتُب}?'), options: [T('kataba'), T('kitāb'), T('kutub')], answer: 2, explanation: T('The first two letters carry the curl for u.') },
  exercises: [
    { kind: 'fill', prompt: T('Write yawm ("day") in Arabic: ___'), answer: 'يوم', hint: T('The signs are not required; write just the letters.'), explanation: T('The diphthong aw is written with the letter wāw without a vowel: {يَوْم}.') },
    { kind: 'choose', prompt: T('Which sign shows that the letter has no vowel?'), options: [T('بُ'), T('بِ'), T('بْ')], answer: 2, explanation: T('The small circle is called sukūn, "rest".') },
    { kind: 'match', prompt: T('Match the Arabic with its reading.'), pairs: [{ a: 'بَ', b: 'ba' }, { a: 'بُو', b: 'bū' }, { a: 'بِ', b: 'bi' }, { a: 'بٌ', b: 'bun' }], answer: [0, 1, 2, 3], explanation: T('The sign gives the vowel, the letter after it makes it long, and the double sign adds n.') },
  ],
};
