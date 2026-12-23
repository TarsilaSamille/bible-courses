import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Future, duty and ability'),
  subtitle: T('要 · 必 · 能 · 可以 · 应当'),
  section: T('The verb'),
  bibleRef: ['LUK.1.31', 'MRK.10.27', '1JN.4.7'],
  body: C(`To speak of the future, duty or possibility, put a word before the main verb. The verb stays the same.

## Future and will

{要} (yào) is "to want" and also "going to": {我要去} (wǒ yào qù) "I want to go" or "I am going to go". {会} (huì) shows what is likely, in today's speech: {他会来} (tā huì lái) "he will come". {必} (bì) is "surely" and is very common in biblical promises: {必得安慰} (bì dé ānwèi) "will be comforted".

## Ability

{能} (néng) is having the capacity or the conditions: {神凡事都能} (Shén fánshì dōu néng) "God can do all things". {可以} (kěyǐ) is having permission or being possible: {你可以去} (nǐ kěyǐ qù) "you may go". {会} (huì) is also "to know how to", something learned: {他会念} (tā huì niàn) "he can read".

## Duty

{应当} (yīngdāng) is "should, ought to": {我们应当彼此相爱} (wǒmen yīngdāng bǐcǐ xiāng'ài) "we ought to love one another". The short form is {当} (dāng). {必须} (bìxū) is stronger: "must, have to".

## Negating

Put {不} (bù) before it: {不能} (bù néng) "cannot", {不要} (bùyào) "do not", {不可以} (bù kěyǐ) "not allowed".`),
  vocab: [
    V('要', '要', 'to want; going to (yào)'),
    V('会', '会', 'to know how; will likely (huì)'),
    V('必', '必', 'surely (bì)'),
    V('能', '能', 'can, to be able (néng)'),
    V('可以', '可以', 'may, to be allowed (kěyǐ)'),
    V('应当', '应当', 'should, ought to (yīngdāng)'),
    V('当', '当', 'should (short form) (dāng)'),
    V('必须', '必须', 'must (bìxū)'),
    V('安慰', '安慰', 'to comfort, comfort (ānwèi)'),
    V('彼此', '彼此', 'one another (bǐcǐ)'),
  ],
  rules: [
    { n: '1', text: T('Word of future, duty or ability + unchanged verb.') },
    { n: '2', text: T('{能} (néng): capacity. {可以} (kěyǐ): permission. {会} (huì): a learned skill.') },
    { n: '3', text: T('{必} (bì) in promises: "surely".') },
  ],
  notes: [
    { label: T('The wish {愿} (yuàn)'), text: T('For a wish or prayer the Bible uses {愿} (yuàn): {愿你的国降临} (yuàn nǐ de guó jiànglín) "may your kingdom come". It stands at the start of the sentence.') },
  ],
  examples: [
    { text: '你要怀孕生子', translit: 'Nǐ yào huáiyùn shēng zǐ', gloss: T('You will conceive and bear a son.') },
    { text: '因为神凡事都能。', translit: 'Yīnwèi Shén fánshì dōu néng.', gloss: T('For God can do all things.') },
    { text: '我们应当彼此相爱，因为爱是从神来的。', translit: 'Wǒmen yīngdāng bǐcǐ xiāng\'ài, yīnwèi ài shì cóng Shén lái de.', gloss: T('We ought to love one another, because love comes from God.') },
    { text: '哀恸的人有福了！因为他们必得安慰。', translit: 'Āitòng de rén yǒu fú le! Yīnwèi tāmen bì dé ānwèi.', gloss: T('Blessed are those who mourn, because they will be comforted.') },
  ],
  tables: [
    { caption: T('Before the verb'), head: [T('Word'), T('Idea'), T('Example')], rows: [['要 (yào)', T('will, future'), '我要去 (wǒ yào qù)'], ['会 (huì)', T('likelihood, skill'), '他会来 (tā huì lái)'], ['能 (néng)', T('capacity'), '我不能去 (wǒ bù néng qù)'], ['可以 (kěyǐ)', T('permission'), '你可以去 (nǐ kěyǐ qù)'], ['应当 (yīngdāng)', T('duty'), '你应当去 (nǐ yīngdāng qù)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which word gives permission?'), options: [T('应当 (yīngdāng)'), T('可以 (kěyǐ)'), T('必须 (bìxū)')], answer: 1, explanation: T('{可以} (kěyǐ) is "it is allowed". The other two speak of duty.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in "surely", one character: "他们___得安慰" ("they will be comforted").'), answer: '必', hint: T('Common in promises; it looks like "heart" cut by a stroke.'), explanation: T('{必} (bì) gives certainty to the promise in Matthew 5:4.') },
    { kind: 'choose', prompt: T('{我们应当彼此相爱} (wǒmen yīngdāng bǐcǐ xiāng\'ài) expresses:'), options: [T('a permission'), T('a duty'), T('a past fact')], answer: 1, explanation: T('{应当} (yīngdāng) says what one ought to do.') },
    { kind: 'match', prompt: T('Match the sentence with its meaning.'), pairs: [{ a: '我不能去 (wǒ bù néng qù)', b: T('I am not able to go') }, { a: '你可以去 (nǐ kěyǐ qù)', b: T('you have permission to go') }, { a: '你必须去 (nǐ bìxū qù)', b: T('you have to go') }, { a: '不要去 (bùyào qù)', b: T('do not go') }], answer: [0, 1, 2, 3], explanation: T('The word before {去} (qù) changes the meaning; the verb stays the same.') },
  ],
};
