import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Derived verbs: forms V to X'),
  subtitle: T('تَعَلَّمَ، اِجْتَمَعَ، اِسْتَغْفَرَ'),
  section: T('The verb'),
  bibleRef: ['MAT.11.29', '1CO.13.4', 'MAT.3.16', 'MAT.18.20', 'PHP.4.13'],
  body: C(`The next forms add {ت} (t), {ن} (n) or {ست} (st). In general the action comes back to the one who acts.

## V and VI: {تَ} before II and III

Form V is II with {تَ}: {عَلَّمَ} (ʿallama) "he taught", {تَعَلَّمَ} (taʿallama) "he learned", that is, taught himself. VI is III with {تَ}, often an action between people or an attitude: {تَفَاخَرَ} (tafākhara) "he boasted".

## VII and VIII: an alif and a letter

VII puts {انـ} in front and works like English "open" with nobody doing it: {فَتَحَ} (fataḥa) "he opened (something)", {اِنْفَتَحَ} (infataḥa) "it opened".

VIII puts {ت} after the first root letter: {جَمَعَ} (jamaʿa) "he gathered (things)", {اِجْتَمَعَ} (ijtamaʿa) "he met, came together"; {اِعْتَرَفَ} (iʿtarafa) "he confessed".

## X: {است}

It is often "to ask for" or "to seek": {غَفَرَ} (ghafara) "he forgave", {اِسْتَغْفَرَ} (istaghfara) "he asked forgiveness". But also {اِسْتَطَاعَ} (istaṭāʿa) "he was able" and {اِسْتَيْقَظَ} (istayqaẓa) "he woke up".

## The present

V and VI have a in all the middle vowels: {يَتَعَلَّمُ} (yataʿallamu). VII, VIII and X have i before the last letter: {يَجْتَمِعُ} (yajtamiʿu), {يَسْتَغْفِرُ} (yastaghfiru). The alif at the start just helps pronunciation and, in speech, disappears after a vowel.

Form IX is rare and serves almost only for colours.`),
  vocab: [
    V('تَعَلَّمَ', 'تعلم', '(taʿallama) he learned'),
    V('تَفَاخَرَ', 'تفاخر', '(tafākhara) he boasted'),
    V('اِنْفَتَحَ', 'انفتح', '(infataḥa) it opened'),
    V('جَمَعَ', 'جمع', '(jamaʿa) he gathered'),
    V('اِجْتَمَعَ', 'اجتمع', '(ijtamaʿa) he came together'),
    V('اِعْتَرَفَ', 'اعترف', '(iʿtarafa) he confessed'),
    V('غَفَرَ', 'غفر', '(ghafara) he forgave'),
    V('اِسْتَغْفَرَ', 'استغفر', '(istaghfara) he asked forgiveness'),
    V('اِسْتَطَاعَ', 'استطاع', '(istaṭāʿa) he was able'),
    V('اِسْتَيْقَظَ', 'استيقظ', '(istayqaẓa) he woke up'),
  ],
  rules: [
    { n: '1', text: T('V: {تَ} + doubled middle. VI: {تَ} + ā.') },
    { n: '2', text: T('VII: {انـ} before the root. VIII: {ت} after the first letter. X: {است} before the root.') },
    { n: '3', text: T('The initial alif of VII, VIII and X drops in speech after a vowel.') },
  ],
  notes: [
    { label: T('Where the root is'), text: T('In {اِجْتَمَعَ} the {ت} is not part of the root, which is {ج م ع}. If a verb begins with {ا} and has {ت} in third place, suspect form VIII; but if it begins with {است}, it is usually form X.') },
  ],
  examples: [
    { text: 'وَتَعَلَّمُوا مِنِّي', translit: 'wa-taʿallamū minnī', gloss: T('And learn from me.') },
    { text: 'الْمَحَبَّةُ لَا تَتَفَاخَرُ', translit: 'al-maḥabbatu lā tatafākharu', gloss: T('Love does not boast.') },
    { text: 'السَّمَاوَاتُ قَدِ انْفَتَحَتْ لَهُ', translit: 'as-samāwātu qadi nfataḥat lahu', gloss: T('The heavens were opened to him.') },
    { text: 'أَسْتَطِيعُ كُلَّ شَيْءٍ فِي الْمَسِيحِ', translit: 'astaṭīʿu kulla shayʾin fī l-masīḥi', gloss: T('I can do all things in Christ.') },
  ],
  tables: [
    { caption: T('Forms V to X'), head: [T('Form'), T('Past'), T('Present'), T('Meaning')], rows: [['V', 'تَعَلَّمَ (taʿallama)', 'يَتَعَلَّمُ (yataʿallamu)', T('to learn')], ['VI', 'تَفَاخَرَ (tafākhara)', 'يَتَفَاخَرُ (yatafākharu)', T('to boast')], ['VII', 'اِنْفَتَحَ (infataḥa)', 'يَنْفَتِحُ (yanfatiḥu)', T('to open (by itself)')], ['VIII', 'اِجْتَمَعَ (ijtamaʿa)', 'يَجْتَمِعُ (yajtamiʿu)', T('to come together')], ['X', 'اِسْتَغْفَرَ (istaghfara)', 'يَسْتَغْفِرُ (yastaghfiru)', T('to ask forgiveness')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{عَلَّمَ} is "he taught". What does {تَعَلَّمَ} mean?'), options: [T('he had someone taught'), T('he learned'), T('he forgave')], answer: 1, explanation: T('The {تَ} of form V turns the action back on the one who acts.') },
  exercises: [
    { kind: 'fill', prompt: T('Write form X of {غَفَرَ} ("he asked forgiveness"): ___'), answer: 'استغفر', hint: T('Three letters go before the root.'), explanation: T('With {است} in front, "forgive" becomes "ask forgiveness": {اِسْتَغْفَرَ}.') },
    { kind: 'choose', prompt: T('What is the root of {اِجْتَمَعَ}?'), options: [T('ج ت م'), T('ج م ع'), T('ا ج ت')], answer: 1, explanation: T('In form VIII the alif and the {ت} are additions.') },
    { kind: 'match', prompt: T('Match the simple verb with the derived one.'), pairs: [{ a: 'فَتَحَ', b: 'اِنْفَتَحَ' }, { a: 'جَمَعَ', b: 'اِجْتَمَعَ' }, { a: 'غَفَرَ', b: 'اِسْتَغْفَرَ' }, { a: 'عَلِمَ', b: 'تَعَلَّمَ' }], answer: [0, 1, 2, 3], explanation: T('The three root consonants are the same in each pair.') },
  ],
};
