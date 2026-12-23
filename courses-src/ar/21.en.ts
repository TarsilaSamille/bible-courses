import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Derived verbs: forms II, III and IV'),
  subtitle: T('عَلَّمَ، بَارَكَ، أَرْسَلَ'),
  section: T('The verb'),
  bibleRef: ['GEN.1.28', 'JHN.17.17', 'MAT.10.1', 'JHN.8.12'],
  body: C(`From one root Arabic draws several verbs, fitting the three consonants into fixed patterns. Scholars number the patterns from I to X. The simple verb, such as {كَتَبَ} (kataba), is form I.

## Form II: the middle letter doubles

It often means "to make someone do": {عَلِمَ} (ʿalima) "he knew", {عَلَّمَ} (ʿallama) "he taught", that is, made someone know. Also {كَلَّمَ} (kallama) "he spoke to" and {قَدَّسَ} (qaddasa) "he sanctified". Present: {يُعَلِّمُ} (yuʿallimu).

## Form III: ā after the first letter

It usually directs the action at someone: {بَارَكَ} (bāraka) "he blessed". Present: {يُبَارِكُ} (yubāriku).

## Form IV: an {أَ} in front

It too is "to make someone do": {دَخَلَ} (dakhala) "he entered", {أَدْخَلَ} (adkhala) "he made enter"; {خَرَجَ} (kharaja) "he went out", {أَخْرَجَ} (akhraja) "he brought out". {أَرْسَلَ} (arsala) is "he sent". In the present the {أَ} disappears: {يُرْسِلُ} (yursilu). In the command it returns: {أَرْسِلْ} (arsil) "send!".

## The shared sign

In the present all three begin with u and have i before the last letter: {يُعَلِّمُ}, {يُبَارِكُ}, {يُرْسِلُ}. Compare the simple verb, which begins with a: {يَكْتُبُ} (yaktubu).

{آمَنَ} (āmana) "he believed", {يُؤْمِنُ} (yuʾminu) "he believes", is form IV: two hamzas have merged into {آ}.`),
  vocab: [
    V('عَلَّمَ', 'علم', '(ʿallama) he taught'),
    V('كَلَّمَ', 'كلم', '(kallama) he spoke to'),
    V('قَدَّسَ', 'قدس', '(qaddasa) he sanctified'),
    V('بَارَكَ', 'بارك', '(bāraka) he blessed'),
    V('أَرْسَلَ', 'أرسل', '(arsala) he sent'),
    V('دَخَلَ', 'دخل', '(dakhala) he entered'),
    V('خَرَجَ', 'خرج', '(kharaja) he went out'),
    V('آمَنَ', 'آمن', '(āmana) he believed'),
    V('أَعْطَى', 'أعطى', '(aʿṭā) he gave'),
    V('سُلْطَان', 'سلطان', '(sulṭān) authority'),
  ],
  rules: [
    { n: '1', text: T('Form II: doubled middle. Form III: ā after the first. Form IV: {أَ} in front.') },
    { n: '2', text: T('In the present, forms II, III and IV begin with u: {يُـ}.') },
    { n: '3', text: T('II and IV often mean "to make someone do".') },
  ],
  notes: [
    { label: T('Looking it up'), text: T('Printed Arabic dictionaries usually gather derived verbs under the root: {أَرْسَلَ} is found under {ر س ل}. To find the root, take away what the pattern added.') },
  ],
  examples: [
    { text: 'وَبَارَكَهُمُ اللهُ', translit: 'wa-bārakahumu llāhu', gloss: T('And God blessed them.') },
    { text: 'قَدِّسْهُمْ فِي حَقِّكَ', translit: 'qaddis-hum fī ḥaqqika', gloss: T('Sanctify them in your truth.') },
    { text: 'وَأَعْطَاهُمْ سُلْطَانًا', translit: 'wa-aʿṭāhum sulṭānan', gloss: T('And he gave them authority.') },
    { text: 'ثُمَّ كَلَّمَهُمْ يَسُوعُ', translit: 'thumma kallamahum yasūʿu', gloss: T('Then Jesus spoke to them.') },
  ],
  tables: [
    { caption: T('Forms I to IV'), head: [T('Form'), T('Past'), T('Present'), T('Meaning')], rows: [['I', 'عَلِمَ (ʿalima)', 'يَعْلَمُ (yaʿlamu)', T('to know')], ['II', 'عَلَّمَ (ʿallama)', 'يُعَلِّمُ (yuʿallimu)', T('to teach')], ['III', 'بَارَكَ (bāraka)', 'يُبَارِكُ (yubāriku)', T('to bless')], ['IV', 'أَرْسَلَ (arsala)', 'يُرْسِلُ (yursilu)', T('to send')], ['IV', 'أَدْخَلَ (adkhala)', 'يُدْخِلُ (yudkhilu)', T('to make enter')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{خَرَجَ} is "he went out". What does {أَخْرَجَ} mean?'), options: [T('he brought out'), T('he always goes out'), T('he did not go out')], answer: 0, explanation: T('The {أَ} of form IV means "to make someone do".') },
  exercises: [
    { kind: 'fill', prompt: T('Write "he sends", the present of {أَرْسَلَ}: ___'), answer: 'يرسل', hint: T('The {أَ} at the start disappears in the present.'), explanation: T('Form IV: it begins with {يُ} and has i in the middle: {يُرْسِلُ}.') },
    { kind: 'choose', prompt: T('Which of these verbs is form III?'), options: [T('بَارَكَ'), T('قَدَّسَ'), T('أَدْخَلَ')], answer: 0, explanation: T('The ā comes right after the first letter. {قَدَّسَ} is form II and {أَدْخَلَ} is form IV.') },
    { kind: 'match', prompt: T('Match the past with the present.'), pairs: [{ a: 'عَلَّمَ', b: 'يُعَلِّمُ' }, { a: 'بَارَكَ', b: 'يُبَارِكُ' }, { a: 'أَرْسَلَ', b: 'يُرْسِلُ' }, { a: 'آمَنَ', b: 'يُؤْمِنُ' }], answer: [0, 1, 2, 3], explanation: T('In all four the present begins with {يُ}, with u.') },
  ],
};
