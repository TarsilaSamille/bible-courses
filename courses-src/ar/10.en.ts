import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('"The house of the Lord": two nouns together'),
  subtitle: T('بَيْتُ الرَّبِّ، كِتَابِي'),
  section: T('Noun and sentence'),
  bibleRef: ['GEN.1.2', 'JHN.6.35', 'PSA.119.105', 'JHN.17.17'],
  body: C(`To say "of", Arabic puts two nouns side by side: {بَيْتُ الرَّبِّ} (baytu r-rabbi) "the house of the Lord". Grammarians call this iḍāfa, "joining".

## Three rules

The first noun takes neither the article nor final n. The second goes into the genitive, ending in i. And it is the second that decides whether the whole is definite: {كِتَابُ مَلِكٍ} (kitābu malikin) "a book of a king", but {مَلِكُ الْأَرْضِ} (maliku l-arḍi) "the king of the earth".

The first noun changes case with the sentence: u, a or i. Nothing may come between the two, not even an adjective.

The chain can grow: {بَابُ بَيْتِ الْمَلِكِ} (bābu bayti l-maliki) "the door of the king's house".

## My, your, his

The owner can be a pronoun attached to the noun: {كِتَابِي} (kitābī) "my book", {كِتَابُكَ} (kitābuka) "your book", {كِتَابُهُ} (kitābuhu) "his book". The ending {-ī} "my" swallows the case vowel. After i, {-hu} sounds {-hi}: {فِي بَيْتِهِ} (fī baytihi) "in his house".

The letter {ة} becomes {ت} before the pronoun: {كَلِمَة} (kalima), {كَلِمَتُهُ} (kalimatuhu) "his word".

## Father and brother

{أَب} (ab) "father" and {أَخ} (akh) "brother" lengthen the case vowel in this joining: {أَبُو} (abū), {أَبَا} (abā), {أَبِي} (abī). That is why the Lord's Prayer opens with {أَبَانَا} (abānā).`),
  vocab: [
    V('رَبّ', 'رب', '(rabb) lord'),
    V('أَخ', 'أخ', '(akh) brother'),
    V('سِرَاج', 'سراج', '(sirāj) lamp'),
    V('رِجْل', 'رجل', '(rijl) foot'),
    V('كَلَام', 'كلام', '(kalām) words, speech'),
    V('سَبِيل', 'سبيل', '(sabīl) path'),
    V('اسْم', 'اسم', '(ism) name'),
    V('مَلَكُوت', 'ملكوت', '(malakūt) kingdom'),
    V('مَجْد', 'مجد', '(majd) glory'),
    V('حَقّ', 'حق', '(ḥaqq) truth'),
  ],
  rules: [
    { n: '1', text: T('First noun: no article, no n. Second noun: genitive.') },
    { n: '2', text: T('The second noun decides whether the whole is definite.') },
    { n: '3', text: T('With a pronoun, {ة} becomes {ت}: {كَلِمَة}, {كَلِمَتُهُ}.') },
  ],
  notes: [
    { label: T('Possessive and article do not mix'), text: T('{كِتَابِي} is already definite, so it takes no {ال}. It works as in English: "my book", not "the my book".') },
  ],
  examples: [
    { text: 'وَرُوحُ اللهِ يَرِفُّ عَلَى وَجْهِ الْمِيَاهِ', translit: 'wa-rūḥu llāhi yariffu ʿalā wajhi l-miyāhi', gloss: T('And the Spirit of God was hovering over the face of the waters.') },
    { text: 'سِرَاجٌ لِرِجْلِي كَلَامُكَ وَنُورٌ لِسَبِيلِي', translit: 'sirājun li-rijlī kalāmuka wa-nūrun li-sabīlī', gloss: T('Your word is a lamp to my foot and a light to my path.') },
    { text: 'أَنَا هُوَ خُبْزُ الْحَيَاةِ', translit: 'anā huwa khubzu l-ḥayāti', gloss: T('I am the bread of life.') },
  ],
  tables: [
    { caption: T('The attached pronouns'), head: [T('Owner'), T('Ending'), T('Example')], rows: [[T('I'), '{-ī}', 'كِتَابِي (kitābī)'], [T('you (man)'), '{-ka}', 'كِتَابُكَ (kitābuka)'], [T('you (woman)'), '{-ki}', 'كِتَابُكِ (kitābuki)'], [T('he'), '{-hu}', 'كِتَابُهُ (kitābuhu)'], [T('she'), '{-hā}', 'كِتَابُهَا (kitābuhā)'], [T('we'), '{-nā}', 'كِتَابُنَا (kitābunā)'], [T('you (several)'), '{-kum}', 'كِتَابُكُمْ (kitābukum)'], [T('they'), '{-hum}', 'كِتَابُهُمْ (kitābuhum)']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "the spirit of God"?'), options: [T('الرُّوحُ اللهِ'), T('رُوحُ اللهِ'), T('رُوحٌ اللهُ')], answer: 1, explanation: T('The first noun takes neither article nor n, and the second ends in i.') },
  exercises: [
    { kind: 'fill', prompt: T('Write "my word", starting from {كَلِمَة}: ___'), answer: 'كلمتي', hint: T('The final feminine letter changes before the pronoun.'), explanation: T('{ة} becomes {ت} and takes {-ī}: {كَلِمَتِي}.') },
    { kind: 'choose', prompt: T('Why does {بَيْتُ الرَّبِّ} mean "the house" and not "a house"?'), options: [T('The first noun ends in u'), T('The second noun is definite'), T('The second noun ends in i')], answer: 1, explanation: T('The second noun decides: {الرَّبِّ} has the article, so the whole becomes definite.') },
    { kind: 'match', prompt: T('Match the possessive with the owner.'), pairs: [{ a: 'كِتَابُنَا', b: T('we') }, { a: 'كِتَابُهُ', b: T('he') }, { a: 'كِتَابُهَا', b: T('she') }, { a: 'كِتَابُكُمْ', b: T('you (several)') }], answer: [0, 1, 2, 3], explanation: T('The attached pronoun says whose book it is.') },
  ],
};
