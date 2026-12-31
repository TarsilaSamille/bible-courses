import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Verbs with a weak letter'),
  subtitle: T('وَجَدَ، سَارَ، دَعَا'),
  section: T('The verb'),
  bibleRef: ['MAT.7.8', 'PSA.23.3-4', 'JHN.20.18'],
  body: C(`{و} and {ي} are weak letters: inside the root they turn into a vowel or vanish. There are few types, and each has its own way.

## Weak at the start

{وَجَدَ} (wajada) "he found" loses its {و} in the present: {يَجِدُ} (yajidu).

## Weak in the middle

In the past there is ā; in the present ū, ī or ā returns: {قَالَ} (qāla), {يَقُولُ} (yaqūlu); {سَارَ} (sāra) "he walked", {يَسِيرُ} (yasīru); {خَافَ} (khāfa) "he feared", {يَخَافُ} (yakhāfu). Before an ending with a consonant the vowel shortens: {سِرْتُ} (sirtu) "I walked". So too in the cut form: {لَمْ يَقُلْ} (lam yaqul).

## Weak at the end

{دَعَا} (daʿā) "he called", {يَدْعُو} (yadʿū); {مَشَى} (mashā) "he walked", {يَمْشِي} (yamshī); {بَقِيَ} (baqiya) "he remained", {يَبْقَى} (yabqā). In the first person the letter comes back: {دَعَوْتُ} (daʿawtu). In the cut form the final vowel becomes short: {لَمْ يَدْعُ} (lam yadʿu).

Before {-at} "she", the final ā drops: from {رَأَى} (raʾā) "he saw" comes {رَأَتْ} (raʾat) "she saw". This verb also loses its hamza in the present: {يَرَى} (yarā).

## Two equal letters

This is not weakness, but it changes too: {رَدَّ} (radda) "he gave back", {يَرُدُّ} (yaruddu). Before an ending with a consonant the two come apart: {رَدَدْتُ} (radadtu).`),
  vocab: [
    V('وَجَدَ', 'وجد', '(wajada) he found'),
    V('سَارَ', 'سار', '(sāra) he walked, travelled'),
    V('خَافَ', 'خاف', '(khāfa) he feared'),
    V('بَاعَ', 'باع', '(bāʿa) he sold'),
    V('دَعَا', 'دعا', '(daʿā) he called'),
    V('مَشَى', 'مشى', '(mashā) he walked'),
    V('بَقِيَ', 'بقي', '(baqiya) he remained'),
    V('رَأَى', 'رأى', '(raʾā) he saw'),
    V('رَدَّ', 'رد', '(radda) he gave back'),
    V('وَادٍ', 'واد', '(wādin) valley'),
  ],
  rules: [
    { n: '1', text: T('{و} at the start: it usually vanishes in the present.') },
    { n: '2', text: T('Weak in the middle: the long vowel shortens before a consonant ending or in the cut form.') },
    { n: '3', text: T('Weak at the end: the final vowel becomes short in the cut form.') },
  ],
  notes: [
    { label: T('Finding the root behind an ā'), text: T('The form {قَالَ} alone does not say whether its ā comes from {و} or {ي}. The present usually shows it: {يَقُولُ} points to {و}, and {يَسِيرُ} to {ي}.') },
  ],
  examples: [
    { text: 'وَمَنْ يَطْلُبُ يَجِدُ', translit: 'wa-man yaṭlubu yajidu', gloss: T('And whoever seeks finds.') },
    { text: 'يَرُدُّ نَفْسِي', translit: 'yaruddu nafsī', gloss: T('He restores my soul.') },
    { text: 'إِذَا سِرْتُ فِي وَادِي ظِلِّ الْمَوْتِ', translit: 'idhā sirtu fī wādī ẓilli l-mawti', gloss: T('When I walk in the valley of the shadow of death.') },
    { text: 'أَنَّهَا رَأَتِ الرَّبَّ', translit: 'annahā raʾati r-rabba', gloss: T('That she had seen the Lord.') },
  ],
  tables: [
    { caption: T('The weak verbs'), head: [T('He, past'), T('I, past'), T('He, present'), T('After {لَمْ}')], rows: [['وَجَدَ (wajada)', 'وَجَدْتُ (wajadtu)', 'يَجِدُ (yajidu)', 'يَجِدْ (yajid)'], ['قَالَ (qāla)', 'قُلْتُ (qultu)', 'يَقُولُ (yaqūlu)', 'يَقُلْ (yaqul)'], ['سَارَ (sāra)', 'سِرْتُ (sirtu)', 'يَسِيرُ (yasīru)', 'يَسِرْ (yasir)'], ['خَافَ (khāfa)', 'خِفْتُ (khiftu)', 'يَخَافُ (yakhāfu)', 'يَخَفْ (yakhaf)'], ['دَعَا (daʿā)', 'دَعَوْتُ (daʿawtu)', 'يَدْعُو (yadʿū)', 'يَدْعُ (yadʿu)'], ['مَشَى (mashā)', 'مَشَيْتُ (mashaytu)', 'يَمْشِي (yamshī)', 'يَمْشِ (yamshi)'], ['بَقِيَ (baqiya)', 'بَقِيتُ (baqītu)', 'يَبْقَى (yabqā)', 'يَبْقَ (yabqa)']] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the present of {وَجَدَ}?'), options: [T('يَوْجِدُ'), T('يَجُودُ'), T('يَجِدُ')], answer: 2, explanation: T('The {و} at the start vanishes in the present.') },
  exercises: [
    { kind: 'fill', prompt: T('Write "I walked" (verb {سَارَ}): ___'), answer: 'سرت', hint: T('The long vowel shortens before the "I" ending.'), explanation: T('The ā becomes short i: {سِرْتُ}, as in Psalm 23:4.') },
    { kind: 'choose', prompt: T('What does {يَقُولُ} become after {لَمْ}?'), options: [T('لَمْ يَقُولُ'), T('لَمْ قَالَ'), T('لَمْ يَقُلْ')], answer: 2, explanation: T('The cut form loses its final vowel, and the ū shortens.') },
    { kind: 'match', prompt: T('Match the past with the present.'), pairs: [{ a: 'دَعَا', b: 'يَدْعُو' }, { a: 'مَشَى', b: 'يَمْشِي' }, { a: 'رَأَى', b: 'يَرَى' }, { a: 'خَافَ', b: 'يَخَافُ' }], answer: [0, 1, 2, 3], explanation: T('The present reveals the weak letter that the past hid, or keeps the ā.') },
  ],
};
