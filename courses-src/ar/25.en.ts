import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('The passive voice'),
  subtitle: T('كُتِبَ، يُكْتَبُ'),
  section: T('The verb'),
  bibleRef: ['JHN.20.31', 'MAT.7.7', '1CO.15.4', 'MAT.5.7'],
  body: C(`Arabic makes the passive by changing vowels, with no helping verb. The consonants stay the same.

## Past: u, i

{كَتَبَ} (kataba) "he wrote" becomes {كُتِبَ} (kutiba) "it was written". Derived verbs do the same: {أَرْسَلَ} (arsala), {أُرْسِلَ} (ursila) "he was sent"; {عَلَّمَ} (ʿallama), {عُلِّمَ} (ʿullima) "he was taught". The vowels come before the last letter: u at the start, i at the end.

## Present: u, a

{يَكْتُبُ} (yaktubu) "he writes" becomes {يُكْتَبُ} (yuktabu) "it is written". Also {يُفْتَحُ} (yuftaḥu) "it is opened".

## Weak letter

{قَالَ} (qāla) "he said" becomes {قِيلَ} (qīla) "it was said", and in the present {يُقَالُ} (yuqālu) "it is said".

## The subject

What was the object becomes the subject and ends in u: {كُتِبَ الْكِتَابُ} (kutiba l-kitābu) "the book was written". The verb agrees with it in gender: {كُتِبَتْ} (kutibat) "it was written", of something feminine.

The passive usually leaves the doer unsaid. If the doer matters, Arabic prefers the active sentence.

## Event or state

{كُتِبَ} tells what happened: "it was written". {مَكْتُوبٌ} (maktūbun) says how the thing stands: "it is written".`),
  vocab: [
    V('وَلَدَ', 'ولد', '(walada) he begot, she bore'),
    V('دَفَنَ', 'دفن', '(dafana) he buried'),
    V('فَتَحَ', 'فتح', '(fataḥa) he opened'),
    V('رَحِمَ', 'رحم', '(raḥima) he had mercy'),
    V('خَلَقَ', 'خلق', '(khalaqa) he created'),
    V('دَفَعَ', 'دفع', '(dafaʿa) he handed over'),
    V('قَرَعَ', 'قرع', '(qaraʿa) he knocked'),
    V('حَسَبَ', 'حسب', '(ḥasaba) according to'),
    V('قَبْر', 'قبر', '(qabr) tomb'),
    V('ثَالِث', 'ثالث', '(thālith) third'),
  ],
  rules: [
    { n: '1', text: T('Passive in the past: u at the start, i before the last letter.') },
    { n: '2', text: T('Passive in the present: u at the start, a before the last letter.') },
    { n: '3', text: T('The former object becomes the subject, in the nominative.') },
  ],
  notes: [
    { label: T('A hidden passive'), text: T('"Was born" is passive in Arabic as in English: {وُلِدَ} (wulida), from the verb "to bear, beget". It is the angel\'s word in Luke 2:11.') },
  ],
  examples: [
    { text: 'وَأَمَّا هذِهِ فَقَدْ كُتِبَتْ لِتُؤْمِنُوا', translit: 'wa-ammā hādhihi fa-qad kutibat li-tuʾminū', gloss: T('But these have been written so that you may believe.') },
    { text: 'اِقْرَعُوا يُفْتَحْ لَكُمْ', translit: 'iqraʿū yuftaḥ lakum', gloss: T('Knock, and it will be opened to you.') },
    { text: 'وَأَنَّهُ دُفِنَ', translit: 'wa-annahu dufina', gloss: T('And that he was buried.') },
    { text: 'طُوبَى لِلرُّحَمَاءِ، لِأَنَّهُمْ يُرْحَمُونَ', translit: 'ṭūbā li-r-ruḥamāʾi, li-annahum yurḥamūna', gloss: T('Blessed are the merciful, for they will be shown mercy.') },
  ],
  tables: [
    { caption: T('Active and passive'), head: [T('Active, past'), T('Passive, past'), T('Passive, present')], rows: [['كَتَبَ (kataba)', 'كُتِبَ (kutiba)', 'يُكْتَبُ (yuktabu)'], ['فَتَحَ (fataḥa)', 'فُتِحَ (futiḥa)', 'يُفْتَحُ (yuftaḥu)'], ['دَفَنَ (dafana)', 'دُفِنَ (dufina)', 'يُدْفَنُ (yudfanu)'], ['أَرْسَلَ (arsala)', 'أُرْسِلَ (ursila)', 'يُرْسَلُ (yursalu)'], ['عَلَّمَ (ʿallama)', 'عُلِّمَ (ʿullima)', 'يُعَلَّمُ (yuʿallamu)'], ['قَالَ (qāla)', 'قِيلَ (qīla)', 'يُقَالُ (yuqālu)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which form means "it was opened"?'), options: [T('فَتَحَ'), T('فُتِحَ'), T('يُفْتَحُ')], answer: 1, explanation: T('In the past passive the vowels are u, i. {يُفْتَحُ} is present, "it is opened".') },
  exercises: [
    { kind: 'fill', prompt: T('Write "it was said", the passive of {قَالَ}: ___'), answer: 'قيل', hint: T('The long vowel changes to ī.'), explanation: T('In a verb with a weak middle letter, u and i merge into ī: {قِيلَ}.') },
    { kind: 'choose', prompt: T('In {كُتِبَ الْكِتَابُ}, why does {الْكِتَابُ} end in u?'), options: [T('Because it is the object'), T('Because it is the subject of the passive'), T('Because it is the one who wrote')], answer: 1, explanation: T('In the passive, what receives the action takes the place of the subject.') },
    { kind: 'match', prompt: T('Match the active with the passive.'), pairs: [{ a: 'خَلَقَ', b: 'خُلِقَ' }, { a: 'أَرْسَلَ', b: 'أُرْسِلَ' }, { a: 'عَلَّمَ', b: 'عُلِّمَ' }, { a: 'يَكْتُبُ', b: 'يُكْتَبُ' }], answer: [0, 1, 2, 3], explanation: T('Only the vowels change; the consonants are the same.') },
  ],
};
