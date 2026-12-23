import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Paired sentences: {若} (ruò)… {就} (jiù), {虽然} (suīrán)… {也} (yě)'),
  subtitle: T('若 … 就 · 虽然 … 也 · 不是 … 乃是'),
  section: T('The sentence'),
  bibleRef: ['JHN.14.15', 'JHN.11.25', 'MAT.5.17'],
  body: C(`Many sentences in the Chinese Bible have two halves, and each half carries a signal word. When you see the first, expect the second.

## Condition: {若} (ruò)… {就} (jiù)

{若} (ruò) is "if"; {就} (jiù) is "then" and stands after the subject, next to the verb: {你若信，就必得救} (nǐ ruò xìn, jiù bì dé jiù) "if you believe, you will be saved". {若} (ruò) too can come after the subject, as here. In today's speech "if" is usually {如果} (rúguǒ).

## Concession: {虽然} (suīrán)… {也} (yě)

{虽然} (suīrán) is "although"; {也} (yě) "even so" opens the second half. Instead of {也} (yě) there may be {但是} (dànshì) or {却} (què).

## Correction: {不是} (bù shì)… {乃是} (nǎi shì)

"Not this, but that": one thing is denied and another affirmed. {乃是} (nǎi shì) belongs to the written language; speech uses {而是} (ér shì).

## Everyone: {凡} (fán)… {都} (dōu)

{凡} (fán) is "everyone who, all that"; {都} (dōu) or {就} (jiù) comes after it: {凡信他的都得救} (fán xìn tā de dōu dé jiù) "all who believe in him are saved".`),
  vocab: [
    V('若', '若', 'if (ruò)'),
    V('就', '就', 'then, at once (jiù)'),
    V('虽然', '虽然', 'although (suīrán)'),
    V('也', '也', 'also; even so (yě)'),
    V('乃是', '乃是', 'but rather is (nǎi shì)'),
    V('凡', '凡', 'everyone who, all (fán)'),
    V('遵守', '遵守', 'to keep, to obey (zūnshǒu)'),
    V('命令', '命令', 'command (mìnglìng)'),
    V('得救', '得救', 'to be saved (dé jiù)'),
    V('成全', '成全', 'to fulfil (chéngquán)'),
  ],
  rules: [
    { n: '1', text: T('{若} (ruò) opens the condition; {就} (jiù) opens the result.') },
    { n: '2', text: T('{虽然} (suīrán) calls for {也} (yě), {却} (què) or {但是} (dànshì) in the second half.') },
    { n: '3', text: T('{不是} (bù shì) A {乃是} (nǎi shì) B: not A, but B.') },
  ],
  notes: [
    { label: T('The "if" that is not there'), text: T('{就} (jiù) alone can already show the condition. In Matthew 7:7, {寻找，就寻见} (xúnzhǎo, jiù xúnjiàn) is "seek and you will find", or "if you seek, you will find".') },
  ],
  examples: [
    { text: '你们若爱我，就必遵守我的命令。', translit: 'Nǐmen ruò ài wǒ, jiù bì zūnshǒu wǒ de mìnglìng.', gloss: T('If you love me, you will keep my commands.') },
    { text: '信我的人虽然死了，也必复活', translit: 'Xìn wǒ de rén suīrán sǐ le, yě bì fùhuó', gloss: T('The one who believes in me, even though he dies, will rise again.') },
    { text: '我来不是要废掉，乃是要成全。', translit: 'Wǒ lái bù shì yào fèidiào, nǎi shì yào chéngquán.', gloss: T('I have not come to abolish but to fulfil.') },
    { text: '因为凡祈求的，就得着', translit: 'Yīnwèi fán qíqiú de, jiù dézháo', gloss: T('For everyone who asks receives.') },
  ],
  tables: [
    { caption: T('The two halves'), head: [T('First'), T('Second'), T('Relation')], rows: [['若 (ruò)', '就 (jiù)', T('condition')], ['虽然 (suīrán)', '也 (yě)', T('concession')], ['不是 (bù shì)', '乃是 (nǎi shì)', T('correction')], ['凡 (fán)', '都 (dōu)', T('totality')], ['因为 (yīnwèi)', '所以 (suǒyǐ)', T('cause')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In "I have not come to abolish but to fulfil", which pair is used?'), options: [T('若 (ruò)… 就 (jiù)'), T('虽然 (suīrán)… 也 (yě)'), T('不是 (bù shì)… 乃是 (nǎi shì)')], answer: 2, explanation: T('The first part is denied and the second affirmed.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete John 14:15 with "if": "你们___爱我，就必遵守我的命令。"'), answer: '若', hint: T('One character, written style; it pairs with {就} (jiù).'), explanation: T('{若} (ruò) comes after the subject {你们} (nǐmen) and opens the condition.') },
    { kind: 'choose', prompt: T('After reading {虽然} (suīrán), what do you expect?'), options: [T('a result, with 所以 (suǒyǐ)'), T('a list of nouns, with 和 (hé)'), T('a contrast, with 也 (yě), 却 (què) or 但是 (dànshì)')], answer: 2, explanation: T('{虽然} (suīrán) grants a fact, and the second half says something that contrasts with it.') },
    { kind: 'match', prompt: T('Match the first word with its partner.'), pairs: [{ a: '若 (ruò)', b: '就 (jiù)' }, { a: '虽然 (suīrán)', b: '也 (yě)' }, { a: '不是 (bù shì)', b: '乃是 (nǎi shì)' }, { a: '因为 (yīnwèi)', b: '所以 (suǒyǐ)' }], answer: [0, 1, 2, 3], explanation: T('Condition, concession, correction and cause: each relation has its most common pair.') },
  ],
};
