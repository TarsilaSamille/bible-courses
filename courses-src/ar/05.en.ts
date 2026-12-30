import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Masculine and feminine'),
  subtitle: T('مَلِك، مَلِكَة'),
  section: T('Noun and sentence'),
  bibleRef: ['MRK.5.34', 'PSA.118.24', 'MAT.22.38'],
  body: C(`Every Arabic noun is masculine or feminine. There is no neuter. Gender decides the form of the pronoun, adjective and verb that go with it.

## The feminine mark

Most feminine nouns end in {ة} (tāʾ marbūṭa): {مَلِك} (malik) "king", {مَلِكَة} (malika) "queen", {كَلِمَة} (kalima) "word". The vowel before it is a.

In a pause, at the end of a sentence, it sounds just a. When the word is linked to the next, it sounds t: {كَلِمَةُ اللهِ} (kalimatu llāhi) "the word of God".

## Feminine without a mark

Some nouns are feminine without {ة}. Women: {أُمّ} (umm) "mother", {بِنْت} (bint) "daughter, girl". Many parts of the body that come in pairs: {يَد} (yad) "hand", {عَيْن} (ʿayn) "eye". And some that are learned one by one: {شَمْس} (shams) "sun", {أَرْض} (arḍ) "earth", {نَفْس} (nafs) "soul".

## He, she, this

{هُوَ} (huwa) is "he" and {هِيَ} (hiya) is "she". {هذَا} (hādhā) is masculine "this" and {هذِهِ} (hādhihi) is feminine "this". Before a noun with the article: {هذَا الْبَاب} (hādhā l-bāb) "this door" and {هذِهِ الْكَلِمَة} (hādhihi l-kalima) "this word".

Things have gender too, which English does not mark: a door is "he" in Arabic, and the sun is "she".`),
  vocab: [
    V('مَلِك', 'ملك', '(malik) king'),
    V('مَلِكَة', 'ملكة', '(malika) queen'),
    V('كَلِمَة', 'كلمة', '(kalima) word'),
    V('أُمّ', 'أم', '(umm) mother'),
    V('أَب', 'أب', '(ab) father'),
    V('ابْن', 'ابن', '(ibn) son'),
    V('ابْنَة', 'ابنة', '(ibna) daughter'),
    V('نَفْس', 'نفس', '(nafs) soul'),
    V('يَد', 'يد', '(yad) hand'),
    V('هذَا', 'هذا', '(hādhā) this (masculine)'),
    V('هذِهِ', 'هذه', '(hādhihi) this (feminine)'),
  ],
  rules: [
    { n: '1', text: T('{ة} at the end of a word is nearly always feminine.') },
    { n: '2', text: T('Without a pause, {ة} is read t; in pause, just the vowel a.') },
    { n: '3', text: T('Masculine: {هُوَ}, {هذَا}. Feminine: {هِيَ}, {هذِهِ}.') },
  ],
  notes: [
    { label: T('An a that is not written'), text: T('In {هذَا} and {هذِهِ} the first a is long but has no alif. It is an old spelling kept in a few very common words, such as {ذلِكَ} (dhālika) "that".') },
  ],
  examples: [
    { text: 'يَا ابْنَةُ، إِيمَانُكِ قَدْ شَفَاكِ', translit: 'yā bnatu, īmānuki qad shafāki', gloss: T('Daughter, your faith has healed you.') },
    { text: 'هذَا هُوَ الْيَوْمُ', translit: 'hādhā huwa l-yawmu', gloss: T('This is the day.') },
    { text: 'هذِهِ هِيَ الْوَصِيَّةُ الْأُولَى', translit: 'hādhihi hiya l-waṣiyyatu l-ūlā', gloss: T('This is the first commandment.') },
  ],
  tables: [
    { caption: T('Masculine and feminine pairs'), head: [T('Masculine'), T('Feminine'), T('Meaning')], rows: [['مَلِك (malik)', 'مَلِكَة (malika)', T('king, queen')], ['ابْن (ibn)', 'ابْنَة (ibna)', T('son, daughter')], ['تِلْمِيذ (tilmīdh)', 'تِلْمِيذَة (tilmīdha)', T('disciple')], ['مُؤْمِن (muʾmin)', 'مُؤْمِنَة (muʾmina)', T('believer')], ['هُوَ (huwa)', 'هِيَ (hiya)', T('he, she')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Which of these nouns is feminine, even without {ة}?'), options: [T('بَيْت'), T('كِتَاب'), T('أَرْض')], answer: 2, explanation: T('{أَرْض} "earth" is one of the feminine nouns without a mark.') },
  exercises: [
    { kind: 'fill', prompt: T('Write the feminine of {مَلِك}: ___ ("queen")'), answer: 'ملكة', hint: T('Add the feminine letter.'), explanation: T('With {ة} at the end, "king" becomes "queen": {مَلِكَة}.') },
    { kind: 'choose', prompt: T('How do you say "this word"?'), options: [T('هذَا الْكَلِمَة'), T('هُوَ الْكَلِمَة'), T('هذِهِ الْكَلِمَة')], answer: 2, explanation: T('{كَلِمَة} is feminine and calls for {هذِهِ}.') },
    { kind: 'match', prompt: T('Match the masculine with the feminine.'), pairs: [{ a: 'ابْن', b: 'ابْنَة' }, { a: 'هُوَ', b: 'هِيَ' }, { a: 'هذَا', b: 'هذِهِ' }, { a: 'مُؤْمِن', b: 'مُؤْمِنَة' }], answer: [0, 1, 2, 3], explanation: T('Nouns gain {ة} in the feminine; the pronoun and the demonstrative have their own form.') },
  ],
};
