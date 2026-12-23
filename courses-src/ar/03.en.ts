import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('New sounds, hamza and the doubled letter'),
  subtitle: T('قَلْب، كَلْب؛ عَلِمَ، عَلَّمَ'),
  section: T('Letters and sounds'),
  bibleRef: ['JHN.4.24', 'JHN.8.32', 'MAT.28.20'],
  body: C(`Some Arabic sounds do not exist in English. Hearing the difference matters, because it keeps words apart.

## Four heavy letters

{ص} (ṣ), {ض} (ḍ), {ط} (ṭ) and {ظ} (ẓ) are said with the back of the tongue raised, and the vowel beside them sounds darker. Compare {سَيْف} (sayf) "sword" and {صَيْف} (ṣayf) "summer", {تِين} (tīn) "fig" and {طِين} (ṭīn) "clay".

## Throat sounds

{ح} (ḥ) is a strong h, breathed from the middle of the throat: {حَقّ} (ḥaqq) "truth". {ع} (ʿ) comes from the same place, with voice: {عَيْن} (ʿayn) "eye". {خ} (kh) scrapes like the ch of Scottish "loch". {غ} (gh) is the same sound with voice. {ق} (q) is a k said far back: {قَلْب} (qalb) "heart", but {كَلْب} (kalb) "dog".

## Hamza

Hamza {ء} (ʾ) is a brief cut in the voice. At the start of a word it sits on alif: {أَنَا} (anā) "I", {إِلَى} (ilā) "to". Inside the word its seat varies: {سَأَلَ} (saʾala) "he asked", {مُؤْمِن} (muʾmin) "believer", {بِئْر} (biʾr) "well", {مَاء} (māʾ) "water".

## The doubled letter

Shadda makes the consonant last twice as long. {عَلِمَ} (ʿalima) is "he knew"; {عَلَّمَ} (ʿallama) is "he taught".`),
  vocab: [
    V('قَلْب', 'قلب', '(qalb) heart'),
    V('كَلْب', 'كلب', '(kalb) dog'),
    V('سَيْف', 'سيف', '(sayf) sword'),
    V('عَيْن', 'عين', '(ʿayn) eye'),
    V('حَقّ', 'حق', '(ḥaqq) truth'),
    V('مَاء', 'ماء', '(māʾ) water'),
    V('سَأَلَ', 'سأل', '(saʾala) he asked'),
    V('عَلِمَ', 'علم', '(ʿalima) he knew'),
    V('عَلَّمَ', 'علم', '(ʿallama) he taught'),
    V('مُؤْمِن', 'مؤمن', '(muʾmin) believer'),
  ],
  rules: [
    { n: '1', text: T('{ص}, {ض}, {ط} and {ظ} are the heavy partners of {س}, {د}, {ت} and {ذ}.') },
    { n: '2', text: T('At the start of a word, hamza goes above alif with a or u, and below it with i.') },
    { n: '3', text: T('Shadda counts as two consonants: the syllable closes on the first and opens on the second.') },
  ],
  notes: [
    { label: T('The alif with a wave'), text: T('Hamza followed by ā is written {آ}. So begin {آدَم} (ādam) "Adam" and {آمَنَ} (āmana) "he believed".') },
  ],
  examples: [
    { text: 'وَالْحَقُّ يُحَرِّرُكُمْ', translit: 'wa-l-ḥaqqu yuḥarrirukum', gloss: T('And the truth will set you free.') },
    { text: 'وَعَلِّمُوهُمْ', translit: 'wa-ʿallimūhum', gloss: T('And teach them.') },
    { text: 'قَلْبٌ وَكَلْبٌ', translit: 'qalbun wa-kalbun', gloss: T('A heart and a dog.') },
  ],
  tables: [
    { caption: T('Light and heavy'), head: [T('Light'), T('Heavy'), T('Example'), T('Meaning')], rows: [['س (s)', 'ص (ṣ)', 'صَيْف (ṣayf)', T('summer')], ['ت (t)', 'ط (ṭ)', 'طِين (ṭīn)', T('clay')], ['د (d)', 'ض (ḍ)', 'أَرْض (arḍ)', T('earth')], ['ذ (dh)', 'ظ (ẓ)', 'ظِلّ (ẓill)', T('shadow')]] },
  ],
  exercise: { kind: 'choose', prompt: T('What does {قَلْب} (qalb) mean?'), options: [T('heart'), T('dog'), T('sword')], answer: 0, explanation: T('With {ق} it is "heart"; with {ك}, {كَلْب}, it is "dog".') },
  exercises: [
    { kind: 'fill', prompt: T('Write māʾ ("water") in Arabic: ___'), answer: 'ماء', hint: T('It ends in hamza without a seat, on the line.'), explanation: T('After the long vowel ā, final hamza stands alone: {مَاء}.') },
    { kind: 'choose', prompt: T('What does shadda change in {عَلَّمَ}?'), options: [T('The l lasts twice as long'), T('The l loses its vowel'), T('The a becomes long')], answer: 0, explanation: T('It is read ʿal-la-ma, with two l\'s. Without shadda and with i, {عَلِمَ}, the word is "he knew".') },
    { kind: 'match', prompt: T('Match the light letter with the heavy one.'), pairs: [{ a: 'س', b: 'ص' }, { a: 'ت', b: 'ط' }, { a: 'د', b: 'ض' }, { a: 'ذ', b: 'ظ' }], answer: [0, 1, 2, 3], explanation: T('Each pair is said in nearly the same place; in the heavy ones the back of the tongue rises.') },
  ],
};
