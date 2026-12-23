import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('The 28 letters and how they join'),
  subtitle: T('ا ب ت ث ج ح خ'),
  section: T('Letters and sounds'),
  bibleRef: ['JHN.11.35', 'JHN.4.24', 'JHN.8.12'],
  body: C(`Arabic is written from right to left. There are 28 letters and no capitals. The form in brackets, in Latin letters, shows how each word sounds: {نُور} (nūr) "light", {بَاب} (bāb) "door".

## Each letter has shapes

Inside a word the letters hold hands, as in our joined handwriting. So the same letter changes a little at the start, in the middle and at the end. {ب} (b) alone has a long tail; at the start of a word only the tooth with its dot is left: {بـ}.

## The dots

Many letters share one body and are told apart by dots. {ب} (b) has one dot below, {ت} (t) has two above, {ث} (th) has three above. The same goes for {ج} (j), {ح} (ḥ) and {خ} (kh).

## Six that let go

{ا}, {د}, {ذ}, {ر}, {ز} and {و} join the letter before them but not the one after. After them the next letter starts afresh. In {نُور}, {ن} touches {و}, and {ر} stands apart.

## Three long letters

{ا}, {و} and {ي} are also used to write the long vowels ā, ū and ī. Short vowels are signs off the line, the subject of the next lesson.`),
  vocab: [
    V('نُور', 'نور', '(nūr) light'),
    V('بَاب', 'باب', '(bāb) door'),
    V('بَيْت', 'بيت', '(bayt) house'),
    V('كِتَاب', 'كتاب', '(kitāb) book'),
    V('رَبّ', 'رب', '(rabb) lord'),
    V('سَلَام', 'سلام', '(salām) peace'),
    V('يَوْم', 'يوم', '(yawm) day'),
    V('رُوح', 'روح', '(rūḥ) spirit'),
    V('عَالَم', 'عالم', '(ʿālam) world'),
    V('يَسُوع', 'يسوع', '(yasūʿ) Jesus'),
  ],
  rules: [
    { n: '1', text: T('Read from right to left.') },
    { n: '2', text: T('{ا}, {د}, {ذ}, {ر}, {ز} and {و} do not join the next letter.') },
    { n: '3', text: T('The dots are part of the letter: change the dot and you change the letter.') },
  ],
  notes: [
    { label: T('Two letters in one piece'), text: T('{ل} (l) followed by {ا} (ā) is written as one special piece: {لا} (lā), the word "no, not". You also see it inside {سَلَام} (salām) "peace".') },
  ],
  examples: [
    { text: 'بَكَى يَسُوعُ.', translit: 'bakā yasūʿu.', gloss: T('Jesus wept.') },
    { text: 'اللهُ رُوحٌ', translit: 'Allāhu rūḥun', gloss: T('God is spirit.') },
    { text: 'أَنَا هُوَ نُورُ الْعَالَمِ', translit: 'anā huwa nūru l-ʿālami', gloss: T('I am the light of the world.') },
  ],
  tables: [
    { caption: T('The letters in alphabetical order'), head: [T('Letter'), T('Sound'), T('Name'), T('Start'), T('Middle'), T('End')], rows: [['ا', 'ā', 'alif', 'ا', 'ـا', 'ـا'], ['ب', 'b', 'bāʾ', 'بـ', 'ـبـ', 'ـب'], ['ت', 't', 'tāʾ', 'تـ', 'ـتـ', 'ـت'], ['ث', 'th', 'thāʾ', 'ثـ', 'ـثـ', 'ـث'], ['ج', 'j', 'jīm', 'جـ', 'ـجـ', 'ـج'], ['ح', 'ḥ', 'ḥāʾ', 'حـ', 'ـحـ', 'ـح'], ['خ', 'kh', 'khāʾ', 'خـ', 'ـخـ', 'ـخ'], ['د', 'd', 'dāl', 'د', 'ـد', 'ـد'], ['ذ', 'dh', 'dhāl', 'ذ', 'ـذ', 'ـذ'], ['ر', 'r', 'rāʾ', 'ر', 'ـر', 'ـر'], ['ز', 'z', 'zāy', 'ز', 'ـز', 'ـز'], ['س', 's', 'sīn', 'سـ', 'ـسـ', 'ـس'], ['ش', 'sh', 'shīn', 'شـ', 'ـشـ', 'ـش'], ['ص', 'ṣ', 'ṣād', 'صـ', 'ـصـ', 'ـص'], ['ض', 'ḍ', 'ḍād', 'ضـ', 'ـضـ', 'ـض'], ['ط', 'ṭ', 'ṭāʾ', 'طـ', 'ـطـ', 'ـط'], ['ظ', 'ẓ', 'ẓāʾ', 'ظـ', 'ـظـ', 'ـظ'], ['ع', 'ʿ', 'ʿayn', 'عـ', 'ـعـ', 'ـع'], ['غ', 'gh', 'ghayn', 'غـ', 'ـغـ', 'ـغ'], ['ف', 'f', 'fāʾ', 'فـ', 'ـفـ', 'ـف'], ['ق', 'q', 'qāf', 'قـ', 'ـقـ', 'ـق'], ['ك', 'k', 'kāf', 'كـ', 'ـكـ', 'ـك'], ['ل', 'l', 'lām', 'لـ', 'ـلـ', 'ـل'], ['م', 'm', 'mīm', 'مـ', 'ـمـ', 'ـم'], ['ن', 'n', 'nūn', 'نـ', 'ـنـ', 'ـن'], ['ه', 'h', 'hāʾ', 'هـ', 'ـهـ', 'ـه'], ['و', 'w, ū', 'wāw', 'و', 'ـو', 'ـو'], ['ي', 'y, ī', 'yāʾ', 'يـ', 'ـيـ', 'ـي']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which of these letters does not join the next one?'), options: [T('ب'), T('د'), T('س')], answer: 1, explanation: T('{د} is one of the six letters that let go: {ا}, {د}, {ذ}, {ر}, {ز}, {و}.') },
  exercises: [
    { kind: 'fill', prompt: T('Write "door" (bāb) in Arabic: ___'), answer: 'باب', hint: T('Three letters; the long vowel is written too.'), explanation: T('The sound ā is written with alif, and alif does not join the letter after it.') },
    { kind: 'choose', prompt: T('Which letter has three dots above?'), options: [T('ت'), T('ث'), T('ب')], answer: 1, explanation: T('{ث} (th) has three dots above; {ت} (t) has two; {ب} (b) has one below.') },
    { kind: 'match', prompt: T('Match the letter with its sound.'), pairs: [{ a: 'ن', b: 'n' }, { a: 'ر', b: 'r' }, { a: 'م', b: 'm' }, { a: 'ك', b: 'k' }], answer: [0, 1, 2, 3], explanation: T('Each of these four letters has a single sound, and the transcription uses a single sign for it.') },
  ],
};
