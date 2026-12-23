import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('The doer, the thing done and the action'),
  subtitle: T('كَاتِب، مَكْتُوب، كِتَابَة'),
  section: T('The verb'),
  bibleRef: ['MAT.4.4', 'JHN.1.6', 'MAT.9.9', 'LUK.2.11'],
  body: C(`From a verb Arabic draws three very useful nouns: the one who acts, the thing that received the action and the action itself.

## The one who acts

In the simple verb the pattern is ā after the first letter and i after the second: {كَاتِب} (kātib) "one who writes, writer", {خَالِق} (khāliq) "creator", {جَالِس} (jālis) "sitting".

## The thing done

The pattern is {مَـ} and ū: {مَكْتُوب} (maktūb) "written".

## In derived verbs

Both begin with {مُـ}. The vowel before the last letter decides: i is the one who acts, a the one who receives. {مُرْسِل} (mursil) "one who sends", {مُرْسَل} (mursal) "sent". So too {مُعَلِّم} (muʿallim) "teacher", {مُخَلِّص} (mukhalliṣ) "saviour" and {مُؤْمِن} (muʾmin) "believer".

They are nouns and adjectives: they have gender, number, case and article.

## The action

The action noun of the simple verb is learned one by one: {كِتَابَة} (kitāba) "writing", {دُخُول} (dukhūl) "entrance", {مَعْرِفَة} (maʿrifa) "knowledge". In derived verbs the pattern is regular: II {تَعْلِيم} (taʿlīm) "teaching", IV {إِرْسَال} (irsāl) "sending", VIII {اِجْتِمَاع} (ijtimāʿ) "meeting", X {اِسْتِغْفَار} (istighfār) "asking forgiveness".`),
  vocab: [
    V('كَاتِب', 'كاتب', '(kātib) writer, scribe'),
    V('مَكْتُوب', 'مكتوب', '(maktūb) written'),
    V('خَالِق', 'خالق', '(khāliq) creator'),
    V('مُعَلِّم', 'معلم', '(muʿallim) teacher'),
    V('مُخَلِّص', 'مخلص', '(mukhalliṣ) saviour'),
    V('مُرْسَل', 'مرسل', '(mursal) sent'),
    V('جَالِس', 'جالس', '(jālis) sitting'),
    V('مَعْرِفَة', 'معرفة', '(maʿrifa) knowledge'),
    V('تَعْلِيم', 'تعليم', '(taʿlīm) teaching'),
    V('مَسِيح', 'مسيح', '(masīḥ) Messiah, Christ'),
  ],
  rules: [
    { n: '1', text: T('Simple verb: {كَاتِب} the doer, {مَكْتُوب} the thing done.') },
    { n: '2', text: T('Derived verbs: {مُـ} with i, the doer; {مُـ} with a, the receiver.') },
    { n: '3', text: T('The action noun is regular only in derived verbs.') },
  ],
  notes: [
    { label: T('One vowel separates two roles'), text: T('In John 1:6, John the Baptist is {مُرْسَلٌ مِنَ اللهِ} (mursalun mina llāhi) "sent from God", with a. With i, {مُرْسِل} would be "the one who sends".') },
  ],
  examples: [
    { text: 'مَكْتُوبٌ: لَيْسَ بِالْخُبْزِ وَحْدَهُ يَحْيَا الْإِنْسَانُ', translit: 'maktūbun: laysa bi-l-khubzi waḥdahu yaḥyā l-insānu', gloss: T('It is written: man does not live by bread alone.') },
    { text: 'كَانَ إِنْسَانٌ مُرْسَلٌ مِنَ اللهِ', translit: 'kāna insānun mursalun mina llāhi', gloss: T('There was a man sent from God.') },
    { text: 'رَأَى إِنْسَانًا جَالِسًا', translit: 'raʾā insānan jālisan', gloss: T('He saw a man sitting.') },
    { text: 'مُخَلِّصٌ هُوَ الْمَسِيحُ الرَّبُّ', translit: 'mukhalliṣun huwa l-masīḥu r-rabbu', gloss: T('A saviour, who is the Messiah, the Lord.') },
  ],
  tables: [
    { caption: T('The three nouns of the verb'), head: [T('Verb'), T('Doer'), T('Thing done'), T('Action')], rows: [['كَتَبَ (kataba)', 'كَاتِب (kātib)', 'مَكْتُوب (maktūb)', 'كِتَابَة (kitāba)'], ['خَلَقَ (khalaqa)', 'خَالِق (khāliq)', 'مَخْلُوق (makhlūq)', 'خَلْق (khalq)'], ['عَلَّمَ (ʿallama)', 'مُعَلِّم (muʿallim)', 'مُعَلَّم (muʿallam)', 'تَعْلِيم (taʿlīm)'], ['بَارَكَ (bāraka)', 'مُبَارِك (mubārik)', 'مُبَارَك (mubārak)', 'مُبَارَكَة (mubāraka)'], ['أَرْسَلَ (arsala)', 'مُرْسِل (mursil)', 'مُرْسَل (mursal)', 'إِرْسَال (irsāl)']] },
  ],
  exercise: { kind: 'choose', prompt: T('{خَلَقَ} is "he created". How do you say "creator"?'), options: [T('خَالِق'), T('مَخْلُوق'), T('خَلْق')], answer: 0, explanation: T('The doer pattern has ā after the first letter. {مَخْلُوق} is "created" and {خَلْق} is "creation".') },
  exercises: [
    { kind: 'fill', prompt: T('Write "written", starting from {كَتَبَ}: ___'), answer: 'مكتوب', hint: T('An m in front and ū before the last letter.'), explanation: T('It is the pattern of the thing done: {مَكْتُوب}, the word in Matthew 4:4.') },
    { kind: 'choose', prompt: T('What does {مُرْسِل}, with i, mean?'), options: [T('one who sends'), T('sent'), T('sending')], answer: 0, explanation: T('In derived verbs, i marks the doer. "Sent" is {مُرْسَل}, with a.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'مُعَلِّم', b: T('one who teaches') }, { a: 'تَعْلِيم', b: T('teaching') }, { a: 'كَاتِب', b: T('one who writes') }, { a: 'كِتَابَة', b: T('writing') }], answer: [0, 1, 2, 3], explanation: T('In each pair, one word names the person and the other the action.') },
  ],
};
