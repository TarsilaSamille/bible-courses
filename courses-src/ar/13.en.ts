import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('The present and the future'),
  subtitle: T('يَكْتُبُ، سَيَكْتُبُ'),
  section: T('The verb'),
  bibleRef: ['JHN.10.27', 'PSA.23.6', 'JHN.14.26'],
  body: C(`The past marks the person at the end. The present marks it at the start, and sometimes at the end too: {كَتَبَ} (kataba) "he wrote", {يَكْتُبُ} (yaktubu) "he writes, he is writing".

## The four letters at the start

{أَ} "I", {تَ} "you, she", {يَ} "he, they", {نَ} "we": {أَكْتُبُ} (aktubu), {تَكْتُبُ} (taktubu), {يَكْتُبُ}, {نَكْتُبُ} (naktubu). {تَكْتُبُ} serves for "you", to a man, and for "she"; the context decides.

Some persons also take an ending: {تَكْتُبِينَ} (taktubīna) "you write" (a woman), {يَكْتُبُونَ} (yaktubūna) "they write".

## The middle vowel

It changes from verb to verb and is learned with it: {كَتَبَ}, {يَكْتُبُ}, with u; {سَمِعَ} (samiʿa), {يَسْمَعُ} (yasmaʿu), with a; {عَرَفَ} (ʿarafa), {يَعْرِفُ} (yaʿrifu), with i.

## The future

Just attach {سَ} (sa) in front: {سَيَكْتُبُ} (sa-yaktubu) "he will write". The word {سَوْفَ} (sawfa) does the same: {سَوْفَ يَكْتُبُ} (sawfa yaktubu).

## Other uses

With {كَانَ} before it, the present describes a habit or a scene in the past: {كَانَ يَكْتُبُ} (kāna yaktubu) "he was writing, he used to write".

The object can be an attached pronoun; "me" is {-nī}: {يَعْرِفُنِي} (yaʿrifunī) "he knows me".`),
  vocab: [
    V('سَمِعَ', 'سمع', '(samiʿa) he heard'),
    V('عَرَفَ', 'عرف', '(ʿarafa) he knew'),
    V('تَبِعَ', 'تبع', '(tabiʿa) he followed'),
    V('سَكَنَ', 'سكن', '(sakana) he dwelt'),
    V('أَرْسَلَ', 'أرسل', '(arsala) he sent'),
    V('فَعَلَ', 'فعل', '(faʿala) he did'),
    V('عَمِلَ', 'عمل', '(ʿamila) he made, worked'),
    V('صَوْت', 'صوت', '(ṣawt) voice'),
    V('سَوْفَ', 'سوف', '(sawfa) (marks the future)'),
    V('كُلّ', 'كل', '(kull) all, every'),
  ],
  rules: [
    { n: '1', text: T('Start of the present: {أَ} I, {تَ} you or she, {يَ} he, {نَ} we.') },
    { n: '2', text: T('Future: {سَ} attached, or {سَوْفَ} apart, before the present.') },
    { n: '3', text: T('{كَانَ} + present: an action that lasted or was repeated in the past.') },
  ],
  notes: [
    { label: T('The verb with ā goes back to its root'), text: T('{قَالَ} (qāla) "he said" makes {يَقُولُ} (yaqūlu) "he says": the {و} of the root comes back in the present. The same happens with {كَانَ} (kāna), which makes {يَكُونُ} (yakūnu).') },
  ],
  examples: [
    { text: 'خِرَافِي تَسْمَعُ صَوْتِي، وَأَنَا أَعْرِفُهَا', translit: 'khirāfī tasmaʿu ṣawtī, wa-anā aʿrifuhā', gloss: T('My sheep hear my voice, and I know them.') },
    { text: 'وَأَسْكُنُ فِي بَيْتِ الرَّبِّ', translit: 'wa-askunu fī bayti r-rabbi', gloss: T('And I dwell in the house of the Lord.') },
    { text: 'سَيُرْسِلُهُ الْآبُ بِاسْمِي', translit: 'sa-yursiluhu l-ābu bi-smī', gloss: T('The Father will send him in my name.') },
  ],
  tables: [
    { caption: T('The present of {كَتَبَ}'), head: [T('Person'), 'Singular', 'Dual', 'Plural'], rows: [[T('he, they'), 'يَكْتُبُ (yaktubu)', 'يَكْتُبَانِ (yaktubāni)', 'يَكْتُبُونَ (yaktubūna)'], [T('she, they (women)'), 'تَكْتُبُ (taktubu)', 'تَكْتُبَانِ (taktubāni)', 'يَكْتُبْنَ (yaktubna)'], [T('you (men)'), 'تَكْتُبُ (taktubu)', 'تَكْتُبَانِ (taktubāni)', 'تَكْتُبُونَ (taktubūna)'], [T('you (women)'), 'تَكْتُبِينَ (taktubīna)', 'تَكْتُبَانِ (taktubāni)', 'تَكْتُبْنَ (taktubna)'], [T('I, we'), 'أَكْتُبُ (aktubu)', '–', 'نَكْتُبُ (naktubu)']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "they write"?'), options: [T('كَتَبُوا'), T('يَكْتُبُونَ'), T('تَكْتُبِينَ')], answer: 1, explanation: T('The present for "they" has {يَ} at the start and {-ūna} at the end. {كَتَبُوا} is past.') },
  exercises: [
    { kind: 'fill', prompt: T('Write "we hear" (verb {سَمِعَ}): ___'), answer: 'نسمع', hint: T('The letter for "we" goes at the start.'), explanation: T('{نَ} marks "we" and the middle vowel is a: {نَسْمَعُ}.') },
    { kind: 'choose', prompt: T('Which form is future?'), options: [T('يَكْتُبُ'), T('سَيَكْتُبُ'), T('كَانَ يَكْتُبُ')], answer: 1, explanation: T('{سَ} attached to the present gives the future. With {كَانَ} we have "he was writing".') },
    { kind: 'match', prompt: T('Match the verb with the person.'), pairs: [{ a: 'أَكْتُبُ', b: T('I') }, { a: 'نَكْتُبُ', b: T('we') }, { a: 'يَكْتُبُ', b: T('he') }, { a: 'تَكْتُبِينَ', b: T('you (to a woman)') }], answer: [0, 1, 2, 3], explanation: T('The first letter gives the person; the ending {-īna} marks "you" said to a woman.') },
  ],
};
