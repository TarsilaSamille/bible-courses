import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Commands, requests and prohibitions'),
  subtitle: T('اُكْتُبْ! لَا تَخَفْ!'),
  section: T('The verb'),
  bibleRef: ['JHN.5.8', 'LUK.1.30', 'MAT.7.7', 'MAT.9.9'],
  body: C(`The command grows out of the cut form of the present, the same one that follows {لَمْ} (lam).

## How it is made

In the simple verb, start from {تَكْتُبْ} (taktub) and take off {تَ}. What is left begins with two consonants, so it gains an alif with a vowel: {اُكْتُبْ} (uktub) "write!". The vowel of the alif is u when the middle of the verb has u, and i otherwise: {اِسْمَعْ} (ismaʿ) "hear!", {اِذْهَبْ} (idhhab) "go!".

To a woman add {-ī}: {اُكْتُبِي} (uktubī). To several men, {-ū}: {اُكْتُبُوا} (uktubū).

After another linked word, the alif is written and not said: {اِمْشِ} (imshi) "walk!", but {وَامْشِ} (wa-mshi) "and walk!".

## Short commands

If what is left already begins with a consonant and a vowel, no alif is needed: {قُلْ} (qul) "say!", {قُمْ} (qum) "get up!", {كُنْ} (kun) "be!". With {-ī} and {-ū} the long vowel returns: {قُولِي} (qūlī), {قُولُوا} (qūlū).

## Forbidding

{لَا} (lā) + cut form: {لَا تَخَفْ} (lā takhaf) "do not fear!", to a man; {لَا تَخَافِي} (lā takhāfī), to a woman; {لَا تَخَافُوا} (lā takhāfū), to several people.

## "Let there be"

For the third person use {لِ} (li) + cut form: {لِيَكُنْ نُورٌ} (li-yakun nūrun) "let there be light".

To call someone, put {يَا} (yā) before the name: {يَا رَبُّ} (yā rabbu) "O Lord".`),
  vocab: [
    V('قَامَ', 'قام', '(qāma) he rose'),
    V('حَمَلَ', 'حمل', '(ḥamala) he carried'),
    V('مَشَى', 'مشى', '(mashā) he walked'),
    V('طَلَبَ', 'طلب', '(ṭalaba) he asked, sought'),
    V('وَجَدَ', 'وجد', '(wajada) he found'),
    V('خَافَ', 'خاف', '(khāfa) he feared'),
    V('سَرِير', 'سرير', '(sarīr) bed'),
    V('مَرْيَم', 'مريم', '(maryam) Mary'),
    V('نِعْمَة', 'نعمة', '(niʿma) grace'),
    V('يَا', 'يا', '(yā) O (calling)'),
  ],
  rules: [
    { n: '1', text: T('Command: cut form of "you", without {تَ}, with alif if it starts with two consonants.') },
    { n: '2', text: T('Prohibition: {لَا} + cut form, keeping {تَ}.') },
    { n: '3', text: T('Woman: {-ī}. Several: {-ū}.') },
  ],
  notes: [
    { label: T('Two different {لَا}'), text: T('{لَا تَخَافُ} (lā takhāfu), with final u, is a statement: "you do not fear". {لَا تَخَفْ}, with the cut form, is a prohibition: "do not fear!".') },
  ],
  examples: [
    { text: 'احْمِلْ سَرِيرَكَ وَامْشِ', translit: 'iḥmil sarīraka wa-mshi', gloss: T('Carry your bed and walk.') },
    { text: 'لَا تَخَافِي يَا مَرْيَمُ', translit: 'lā takhāfī yā maryamu', gloss: T('Do not fear, Mary.') },
    { text: 'اُطْلُبُوا تَجِدُوا', translit: 'uṭlubū tajidū', gloss: T('Seek and you will find.') },
    { text: 'فَقَالَ لَهُ: «اتْبَعْنِي»', translit: 'fa-qāla lahu: itbaʿnī', gloss: T('And he said to him, "Follow me".') },
  ],
  tables: [
    { caption: T('The command in five verbs'), head: [T('Verb'), T('To a man'), T('To a woman'), T('To several')], rows: [['كَتَبَ (kataba)', 'اُكْتُبْ (uktub)', 'اُكْتُبِي (uktubī)', 'اُكْتُبُوا (uktubū)'], ['سَمِعَ (samiʿa)', 'اِسْمَعْ (ismaʿ)', 'اِسْمَعِي (ismaʿī)', 'اِسْمَعُوا (ismaʿū)'], ['ذَهَبَ (dhahaba)', 'اِذْهَبْ (idhhab)', 'اِذْهَبِي (idhhabī)', 'اِذْهَبُوا (idhhabū)'], ['قَالَ (qāla)', 'قُلْ (qul)', 'قُولِي (qūlī)', 'قُولُوا (qūlū)'], ['كَانَ (kāna)', 'كُنْ (kun)', 'كُونِي (kūnī)', 'كُونُوا (kūnū)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which form is the command "hear!", said to a man?'), options: [T('يَسْمَعُ'), T('اِسْمَعْ'), T('سَمِعَ')], answer: 1, explanation: T('The command has alif in place of {تَ}. The others are "he hears" and "he heard".') },
  exercises: [
    { kind: 'fill', prompt: T('Write the command "say!", to several men (verb {قَالَ}): ___'), answer: 'قولوا', hint: T('The long vowel is ū, and so is the ending.'), explanation: T('In the plural the long vowel returns: {قُولُوا}.') },
    { kind: 'choose', prompt: T('How do you say "do not fear!" to a woman?'), options: [T('لَا تَخَفْ'), T('لَا تَخَافِي'), T('لَا تَخَافُوا')], answer: 1, explanation: T('The ending {-ī} marks the woman. It is what the angel says to Mary in Luke 1:30.') },
    { kind: 'match', prompt: T('Match the command with its meaning.'), pairs: [{ a: 'اِذْهَبِي', b: T('go! (to a woman)') }, { a: 'اِذْهَبُوا', b: T('go! (to several)') }, { a: 'لَا تَذْهَبْ', b: T('do not go!') }, { a: 'قُمْ', b: T('get up!') }], answer: [0, 1, 2, 3], explanation: T('The ending says who is addressed, and {لَا} turns the command into a prohibition.') },
  ],
};
