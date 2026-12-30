import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Numbers'),
  subtitle: T('وَاحِد، اِثْنَان، ثَلَاثَة'),
  section: T('Noun and sentence'),
  bibleRef: ['JHN.6.9', 'MAT.14.17', 'MAT.4.2', 'JHN.2.1', 'GEN.1.5'],
  body: C(`Counting in Arabic calls for attention to gender and to the form of the noun counted.

## One and two

{وَاحِد} (wāḥid) is an adjective and comes after: {رَجُلٌ وَاحِدٌ} (rajulun wāḥidun), {كَلِمَةٌ وَاحِدَةٌ} (kalimatun wāḥidatun). For two the dual is enough: {رَجُلَانِ} (rajulāni).

## From three to ten

The number comes first, and the noun goes into the plural, in the genitive. Gender crosses over: number with {ة} for a masculine noun, without {ة} for a feminine one. {ثَلَاثَةُ رِجَالٍ} (thalāthatu rijālin) "three men", {ثَلَاثُ كَلِمَاتٍ} (thalāthu kalimātin) "three words". What counts is the gender of the singular.

## From eleven to ninety-nine

The noun stays singular, in {-an}: {أَحَدَ عَشَرَ رَجُلًا} (aḥada ʿashara rajulan) "eleven men", {عِشْرُونَ رَجُلًا} (ʿishrūna rajulan) "twenty men". The unit comes before the ten: {خَمْسَةٌ وَعِشْرُونَ} (khamsatun wa-ʿishrūna) "twenty-five", word for word "five and twenty". The tens end in {-ūna}, or {-īna} outside the nominative.

## A hundred and a thousand

The noun stays singular, in the genitive: {مِائَةُ رَجُلٍ} (miʾatu rajulin), {أَلْفُ رَجُلٍ} (alfu rajulin).

## First, second, third

{أَوَّل} (awwal) "first", {ثَانٍ} (thānin) "second", {ثَالِث} (thālith) "third", {رَابِع} (rābiʿ) "fourth". They are adjectives and agree with the noun.`),
  vocab: [
    V('وَاحِد', 'واحد', '(wāḥid) one'),
    V('اِثْنَانِ', 'اثنان', '(ithnāni) two'),
    V('ثَلَاثَة', 'ثلاثة', '(thalātha) three'),
    V('خَمْسَة', 'خمسة', '(khamsa) five'),
    V('سَبْعَة', 'سبعة', '(sabʿa) seven'),
    V('عَشَرَة', 'عشرة', '(ʿashara) ten'),
    V('أَرْبَعُونَ', 'أربعون', '(arbaʿūna) forty'),
    V('مِائَة', 'مائة', '(miʾa) a hundred'),
    V('أَلْف', 'ألف', '(alf) a thousand'),
    V('رَغِيف', 'رغيف', '(raghīf) loaf'),
  ],
  rules: [
    { n: '1', text: T('3 to 10: noun in the plural, genitive, with crossed gender.') },
    { n: '2', text: T('11 to 99: noun in the singular, in {-an}.') },
    { n: '3', text: T('100 and 1000: noun in the singular, genitive.') },
  ],
  notes: [
    { label: T('Loaves are masculine'), text: T('In Matthew 14:17 we read {خَمْسَةُ أَرْغِفَةٍ} (khamsatu arghifatin). The singular {رَغِيف} (raghīf) is masculine, so the number has {ة}. The plural {أَرْغِفَة} (arghifa) ends in {ة}, but it is not what decides.') },
  ],
  examples: [
    { text: 'خَمْسَةُ أَرْغِفَةِ شَعِيرٍ وَسَمَكَتَانِ', translit: 'khamsatu arghifati shaʿīrin wa-samakatāni', gloss: T('Five barley loaves and two fish.') },
    { text: 'صَامَ أَرْبَعِينَ نَهَارًا وَأَرْبَعِينَ لَيْلَةً', translit: 'ṣāma arbaʿīna nahāran wa-arbaʿīna laylatan', gloss: T('He fasted forty days and forty nights.') },
    { text: 'وَفِي الْيَوْمِ الثَّالِثِ كَانَ عُرْسٌ', translit: 'wa-fī l-yawmi th-thālithi kāna ʿursun', gloss: T('And on the third day there was a wedding.') },
    { text: 'وَكَانَ مَسَاءٌ وَكَانَ صَبَاحٌ يَوْمًا وَاحِدًا', translit: 'wa-kāna masāʾun wa-kāna ṣabāḥun yawman wāḥidan', gloss: T('And there was evening and there was morning, one day.') },
  ],
  tables: [
    { caption: T('One to ten'), head: [T('Number'), T('With a masculine'), T('With a feminine')], rows: [['1', 'رَجُلٌ وَاحِدٌ (rajulun wāḥidun)', 'كَلِمَةٌ وَاحِدَةٌ (kalimatun wāḥidatun)'], ['2', 'رَجُلَانِ (rajulāni)', 'كَلِمَتَانِ (kalimatāni)'], ['3', 'ثَلَاثَةُ رِجَالٍ (thalāthatu rijālin)', 'ثَلَاثُ كَلِمَاتٍ (thalāthu kalimātin)'], ['4', 'أَرْبَعَةُ رِجَالٍ (arbaʿatu rijālin)', 'أَرْبَعُ كَلِمَاتٍ (arbaʿu kalimātin)'], ['5', 'خَمْسَةُ رِجَالٍ (khamsatu rijālin)', 'خَمْسُ كَلِمَاتٍ (khamsu kalimātin)'], ['6', 'سِتَّةُ رِجَالٍ (sittatu rijālin)', 'سِتُّ كَلِمَاتٍ (sittu kalimātin)'], ['7', 'سَبْعَةُ رِجَالٍ (sabʿatu rijālin)', 'سَبْعُ كَلِمَاتٍ (sabʿu kalimātin)'], ['8', 'ثَمَانِيَةُ رِجَالٍ (thamāniyatu rijālin)', 'ثَمَانِي كَلِمَاتٍ (thamānī kalimātin)'], ['9', 'تِسْعَةُ رِجَالٍ (tisʿatu rijālin)', 'تِسْعُ كَلِمَاتٍ (tisʿu kalimātin)'], ['10', 'عَشَرَةُ رِجَالٍ (ʿasharatu rijālin)', 'عَشْرُ كَلِمَاتٍ (ʿashru kalimātin)']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "seven words"?'), options: [T('سَبْعَةُ كَلِمَاتٍ'), T('سَبْعُ كَلِمَةٍ'), T('سَبْعُ كَلِمَاتٍ')], answer: 2, explanation: T('"Word" is feminine: the number has no {ة}, and the noun goes into the plural.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in "five": "___ رِجَالٍ" ("five men")'), answer: 'خمسة', hint: T('Gender crosses over.'), explanation: T('"Man" is masculine, and the number takes {ة}: {خَمْسَةُ رِجَالٍ}.') },
    { kind: 'choose', prompt: T('In {أَرْبَعِينَ نَهَارًا} "forty days", what form is "day" in?'), options: [T('plural, in -in'), T('dual'), T('singular, in -an')], answer: 2, explanation: T('From 11 to 99 the noun counted stays in the singular, in the accusative.') },
    { kind: 'match', prompt: T('Match the number with its meaning.'), pairs: [{ a: 'ثَالِث', b: T('third') }, { a: 'ثَلَاثَة', b: T('three') }, { a: 'مِائَة', b: T('a hundred') }, { a: 'أَلْف', b: T('a thousand') }], answer: [0, 1, 2, 3], explanation: T('{ثَالِث} and {ثَلَاثَة} share a root; the pattern with ā after the first letter gives the order.') },
  ],
};
