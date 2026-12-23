import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('The adjective and comparison'),
  subtitle: T('كَبِير، أَكْبَر'),
  section: T('Noun and sentence'),
  bibleRef: ['JHN.10.11', 'JHN.14.28', 'GEN.1.16', '1CO.13.13'],
  body: C(`The adjective comes after the noun and copies it in four things: gender, number, case and article. {الْبَيْتُ الْكَبِيرُ} (al-baytu l-kabīru) "the big house", {بَيْتٌ كَبِيرٌ} (baytun kabīrun) "a big house", {الْمَدِينَةُ الْكَبِيرَةُ} (al-madīnatu l-kabīratu) "the big city".

## The article decides

With the article on both, it is a phrase: "the big house". With the article on the noun alone, it is a sentence: {الْبَيْتُ كَبِيرٌ} (al-baytu kabīrun) "the house is big".

## Bigger, smaller

The comparative has a single pattern: {أَ}, two consonants together, a, last consonant. From {كَبِير} (kabīr) "big" comes {أَكْبَر} (akbar) "bigger"; from {عَظِيم} (ʿaẓīm) "great", {أَعْظَم} (aʿẓam). "Than" is {مِنْ} (min): {أَعْظَمُ مِنْ} (aʿẓamu min) "greater than".

This form does not change for feminine or plural, and takes no n.

## The biggest

For "the biggest", the same word takes the article, {النُّورَ الْأَكْبَرَ} (an-nūra l-akbara) "the greater light", or joins what follows: {أَكْبَرُ مَلِكٍ} (akbaru malikin) "the greatest king", {أَعْظَمَهُنَّ} (aʿẓamahunna) "the greatest of them".

With the article there is a feminine of its own: {الْعُظْمَى} (al-ʿuẓmā) "the great, the greatest", as with {الْوَصِيَّةُ} (al-waṣiyyatu) "the commandment", feminine in Arabic.`),
  vocab: [
    V('كَبِير', 'كبير', '(kabīr) big'),
    V('صَغِير', 'صغير', '(ṣaghīr) small'),
    V('عَظِيم', 'عظيم', '(ʿaẓīm) great'),
    V('صَالِح', 'صالح', '(ṣāliḥ) good'),
    V('رَاعٍ', 'راع', '(rāʿin) shepherd'),
    V('أَعْظَم', 'أعظم', '(aʿẓam) greater'),
    V('حُكْم', 'حكم', '(ḥukm) rule'),
    V('رَجَاء', 'رجاء', '(rajāʾ) hope'),
    V('إِيمَان', 'إيمان', '(īmān) faith'),
    V('قَدِيم', 'قديم', '(qadīm) old, ancient'),
  ],
  rules: [
    { n: '1', text: T('The adjective follows the noun in gender, number, case and article.') },
    { n: '2', text: T('Comparative: pattern {أَكْبَر} + {مِنْ} "than".') },
    { n: '3', text: T('The comparative takes no final n and does not change with {مِنْ}.') },
  ],
  notes: [
    { label: T('Good, better'), text: T('{خَيْر} (khayr) means "good, goodness", and with {مِنْ} it means "better than". It is a comparative without the usual pattern, because it is so common.') },
  ],
  examples: [
    { text: 'أَنَا هُوَ الرَّاعِي الصَّالِحُ', translit: 'anā huwa r-rāʿī ṣ-ṣāliḥu', gloss: T('I am the good shepherd.') },
    { text: 'لِأَنَّ أَبِي أَعْظَمُ مِنِّي', translit: 'li-anna abī aʿẓamu minnī', gloss: T('Because my Father is greater than I.') },
    { text: 'النُّورَ الْأَكْبَرَ لِحُكْمِ النَّهَارِ', translit: 'an-nūra l-akbara li-ḥukmi n-nahāri', gloss: T('The greater light to rule the day.') },
    { text: 'وَلكِنَّ أَعْظَمَهُنَّ الْمَحَبَّةُ', translit: 'wa-lākinna aʿẓamahunna l-maḥabbatu', gloss: T('But the greatest of these is love.') },
  ],
  tables: [
    { caption: T('From adjective to comparative'), head: [T('Adjective'), T('Comparative'), T('Meaning')], rows: [['كَبِير (kabīr)', 'أَكْبَر (akbar)', T('big, bigger')], ['صَغِير (ṣaghīr)', 'أَصْغَر (aṣghar)', T('small, smaller')], ['عَظِيم (ʿaẓīm)', 'أَعْظَم (aʿẓam)', T('great, greater')], ['كَثِير (kathīr)', 'أَكْثَر (akthar)', T('many, more')], ['قَرِيب (qarīb)', 'أَقْرَب (aqrab)', T('near, nearer')], ['حَسَن (ḥasan)', 'أَحْسَن (aḥsan)', T('good, better')]] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "the big city"?'), options: [T('الْمَدِينَةُ الْكَبِيرَةُ'), T('الْمَدِينَةُ كَبِيرَةٌ'), T('الْمَدِينَةُ الْكَبِيرُ')], answer: 0, explanation: T('The adjective copies the article and the feminine. The second option is the sentence "the city is big".') },
  exercises: [
    { kind: 'fill', prompt: T('Write the comparative of {كَبِير} ("bigger"): ___'), answer: ['أكبر', 'اكبر'], hint: T('One letter before the three consonants, with no long vowel.'), explanation: T('The ī of {كَبِير} drops and {أَ} comes in at the start: {أَكْبَر}.') },
    { kind: 'choose', prompt: T('After a comparative, which word means "than"?'), options: [T('مِنْ'), T('إِلَى'), T('مَعَ')], answer: 0, explanation: T('One says {أَعْظَمُ مِنِّي} "greater than I", with {مِنْ}, which is also "from".') },
    { kind: 'match', prompt: T('Match the adjective with its comparative.'), pairs: [{ a: 'صَغِير', b: 'أَصْغَر' }, { a: 'عَظِيم', b: 'أَعْظَم' }, { a: 'كَثِير', b: 'أَكْثَر' }, { a: 'قَرِيب', b: 'أَقْرَب' }], answer: [0, 1, 2, 3], explanation: T('The three consonants are the same in both.') },
  ],
};
