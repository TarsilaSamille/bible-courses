import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('Essential verbs of the story'),
  subtitle: T('كَانَ، قَالَ، جَاءَ، ذَهَبَ'),
  section: T('The verb'),
  bibleRef: ['JHN.1.10', 'GEN.12.4', 'JHN.20.18'],
  body: C(`Six verbs carry much of the Bible's stories: {كَانَ} (kāna) "he was", {قَالَ} (qāla) "he said", {جَاءَ} (jāʾa) "he came", {ذَهَبَ} (dhahaba) "he went", {رَأَى} (raʾā) "he saw", {صَارَ} (ṣāra) "he became".

## Verbs with ā in the middle

In {كَانَ}, {قَالَ}, {جَاءَ} and {صَارَ} the middle letter of the root is weak and has become ā. Before an ending that starts with a consonant, the long vowel shortens and changes: {كُنْتُ} (kuntu) "I was", {قُلْتُ} (qultu) "I said", {جِئْتُ} (jiʾtu) "I came". In the other forms ā stays: {كَانَتْ} (kānat) "she was", {قَالُوا} (qālū) "they said".

{ذَهَبَ} is regular: {ذَهَبْتُ} (dhahabtu) "I went".

## The past of "to be"

In the present the sentence has no verb: {هُوَ مَلِكٌ} (huwa malikun) "he is a king". In the past {كَانَ} comes in, and what is said of the subject ends in {-an}: {كَانَ مَلِكًا} (kāna malikan) "he was a king".

## Coming and going

The destination takes {إِلَى} (ilā) "to": {جَاءَ إِلَى الْبَيْتِ} (jāʾa ilā l-bayti) "he came to the house". {جَاءَ} brings near; {ذَهَبَ} takes away.

## And then

{فَ} (fa) attached to the verb links the story: "and then, so".`),
  vocab: [
    V('كَانَ', 'كان', '(kāna) he was'),
    V('قَالَ', 'قال', '(qāla) he said'),
    V('جَاءَ', 'جاء', '(jāʾa) he came'),
    V('ذَهَبَ', 'ذهب', '(dhahaba) he went'),
    V('رَأَى', 'رأى', '(raʾā) he saw'),
    V('صَارَ', 'صار', '(ṣāra) he became'),
    V('أَخْبَرَ', 'أخبر', '(akhbara) he told'),
    V('فَ', 'ف', '(fa) and then, so'),
    V('كَمَا', 'كما', '(kamā) as'),
    V('رَجُل', 'رجل', '(rajul) man'),
  ],
  rules: [
    { n: '1', text: T('Before {-tu}, {-ta}, {-ti}, {-nā}, ā shortens: {كُنْتُ}, {قُلْتُ}, {جِئْتُ}.') },
    { n: '2', text: T('"To be" in the present: no verb. In the past: {كَانَ}.') },
    { n: '3', text: T('"Come to" and "go to" take {إِلَى}.') },
  ],
  notes: [
    { label: T('The colour of the short vowel'), text: T('In {كَانَ} and {قَالَ} the root has {و}, and the short vowel is u: {قُلْتُ}. In {جَاءَ} and {صَارَ} the root has {ي}, and the short vowel is i: {جِئْتُ}.') },
  ],
  examples: [
    { text: 'كَانَ فِي الْعَالَمِ', translit: 'kāna fī l-ʿālami', gloss: T('He was in the world.') },
    { text: 'فَذَهَبَ أَبْرَامُ كَمَا قَالَ لَهُ الرَّبُّ', translit: 'fa-dhahaba abrāmu kamā qāla lahu r-rabbu', gloss: T('So Abram went, as the Lord had told him.') },
    { text: 'فَجَاءَتْ مَرْيَمُ الْمَجْدَلِيَّةُ وَأَخْبَرَتِ التَّلَامِيذَ', translit: 'fa-jāʾat maryamu l-majdaliyyatu wa-akhbarati t-talāmīdha', gloss: T('And Mary Magdalene came and told the disciples.') },
  ],
  tables: [
    { caption: T('The past of the four verbs'), head: [T('Person'), 'كَانَ', 'قَالَ', 'جَاءَ', 'ذَهَبَ'], rows: [[T('he'), 'كَانَ (kāna)', 'قَالَ (qāla)', 'جَاءَ (jāʾa)', 'ذَهَبَ (dhahaba)'], [T('she'), 'كَانَتْ (kānat)', 'قَالَتْ (qālat)', 'جَاءَتْ (jāʾat)', 'ذَهَبَتْ (dhahabat)'], [T('you (man)'), 'كُنْتَ (kunta)', 'قُلْتَ (qulta)', 'جِئْتَ (jiʾta)', 'ذَهَبْتَ (dhahabta)'], [T('I'), 'كُنْتُ (kuntu)', 'قُلْتُ (qultu)', 'جِئْتُ (jiʾtu)', 'ذَهَبْتُ (dhahabtu)'], [T('they'), 'كَانُوا (kānū)', 'قَالُوا (qālū)', 'جَاءُوا (jāʾū)', 'ذَهَبُوا (dhahabū)'], [T('we'), 'كُنَّا (kunnā)', 'قُلْنَا (qulnā)', 'جِئْنَا (jiʾnā)', 'ذَهَبْنَا (dhahabnā)']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "I said"?'), options: [T('قَالْتُ'), T('قَالَتْ'), T('قُلْتُ')], answer: 2, explanation: T('Before {-tu} ā shortens and becomes u. {قَالَتْ} is "she said".') },
  exercises: [
    { kind: 'fill', prompt: T('Write "she came" with the verb {جَاءَ}: ___'), answer: 'جاءت', hint: T('The "she" ending starts with a vowel: ā does not change.'), explanation: T('With the ending {-at} the long ā stays: {جَاءَتْ}.') },
    { kind: 'choose', prompt: T('Which sentence says "he was in the world"?'), options: [T('هُوَ فِي الْعَالَمِ'), T('كُنْتُ فِي الْعَالَمِ'), T('كَانَ فِي الْعَالَمِ')], answer: 2, explanation: T('{هُوَ فِي الْعَالَمِ} is present, "he is"; {كُنْتُ} is "I was".') },
    { kind: 'match', prompt: T('Match the verb with its meaning.'), pairs: [{ a: 'ذَهَبْتُ', b: T('I went') }, { a: 'جَاءُوا', b: T('they came') }, { a: 'كُنَّا', b: T('we were') }, { a: 'قَالَتْ', b: T('she said') }], answer: [0, 1, 2, 3], explanation: T('In {كُنَّا} the n of the root and the n of the ending meet in a shadda.') },
  ],
};
