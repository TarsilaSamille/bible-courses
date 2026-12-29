import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('Saying no: {不} (bù) and {没} (méi)'),
  subtitle: T('我不怕。他没有来。'),
  section: T('The verb'),
  bibleRef: ['JHN.1.5', 'JHN.2.3', 'JHN.2.4', 'LUK.1.30'],
  body: C(`Chinese has two main negatives, and both come before the verb.

## {不} (bù)

{不} (bù) denies what is general, the present, the future or the will: {我不怕} (wǒ bù pà) "I do not fear", {他不来} (tā bù lái) "he is not coming" or "he will not come". It also denies {是} (shì) and adjectives: {他不是我的朋友} (tā bù shì wǒ de péngyou) "he is not my friend", {不好} (bù hǎo) "not good".

## {没} (méi) and {没有} (méiyǒu)

{没} (méi) is the negative of {有} (yǒu) "to have, there is": {我没有书} (wǒ méiyǒu shū) "I have no book". You do not say {不} (bù) with {有} (yǒu).

Before another verb, {没} (méi) or {没有} (méiyǒu) denies that something happened: {他没有来} (tā méiyǒu lái) "he did not come".

## The same sentence, two meanings

{他不吃} (tā bù chī) is "he does not eat" or "he does not want to eat". {他没吃} (tā méi chī) is "he did not eat".

## Forbidding

{不要} (bùyào) is "do not": {不要怕} (bùyào pà) "do not fear". {不可} (bùkě) is more solemn, common in the commandments: {不可杀人} (bùkě shā rén) "you shall not kill".

## Not yet

{还没有} (hái méiyǒu) is "not yet": {时候还没有到} (shíhou hái méiyǒu dào) "the hour has not yet come".`),
  vocab: [
    V('不', '不', 'not (bù)'),
    V('没', '没', 'not (past; with 有 yǒu) (méi)'),
    V('没有', '没有', 'not to have, there is not (méiyǒu)'),
    V('不要', '不要', 'do not (bùyào)'),
    V('不可', '不可', 'must not (bùkě)'),
    V('还', '还', 'still, yet (hái)'),
    V('黑暗', '黑暗', 'darkness (hēi\'àn)'),
    V('却', '却', 'yet, however (què)'),
    V('接受', '接受', 'to accept (jiēshòu)'),
    V('时候', '时候', 'time, moment (shíhou)'),
    V('到', '到', 'to arrive (dào)'),
    V('朋友', '朋友', 'friend (péngyou)'),
  ],
  rules: [
    { n: '1', text: T('{不} (bù) + verb or adjective: present, future, will, habit.') },
    { n: '2', text: T('{没} (méi) or {没有} (méiyǒu) + verb: it did not happen.') },
    { n: '3', text: T('{有} (yǒu) is negated with {没} (méi).') },
  ],
  notes: [
    { label: T('The tone of {不} (bù)'), text: T('In {不是} (bù shì) and {不要} (bùyào) the second character has the fourth tone, so {不} (bù) sounds like bú. In {不可} (bùkě) and {不怕} (bù pà) look at the next tone: {可} (kě) has the third, {怕} (pà) the fourth.') },
  ],
  examples: [
    { text: '黑暗却不接受光。', translit: 'Hēi\'àn què bù jiēshòu guāng.', gloss: T('Yet the darkness does not accept the light.') },
    { text: '他们没有酒了。', translit: 'Tāmen méiyǒu jiǔ le.', gloss: T('They have no more wine.') },
    { text: '我的时候还没有到。', translit: 'Wǒ de shíhou hái méiyǒu dào.', gloss: T('My hour has not yet come.') },
    { text: '马利亚，不要怕！', translit: 'Mǎlìyà, bùyào pà!', gloss: T('Mary, do not be afraid!') },
  ],
  tables: [
    { caption: T('{不} (bù) or {没} (méi)'), head: [T('Sentence'), 'Pinyin', T('Meaning')], rows: [['他不来。', 'Tā bù lái.', T('he is not coming')], ['他没有来。', 'Tā méiyǒu lái.', T('he did not come')], ['他没有书。', 'Tā méiyǒu shū.', T('he has no book')], ['他不是门徒。', 'Tā bù shì méntú.', T('he is not a disciple')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"He did not come" (it did not happen) is:'), options: [T('他不来 (tā bù lái)'), T('他没有来 (tā méiyǒu lái)'), T('他不要来 (tā bùyào lái)')], answer: 1, explanation: T('{没有} (méiyǒu) before the verb denies a past fact. {不} (bù) speaks of the present, the future or the will.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete John 1:5: "黑暗却___接受光" ("the darkness does not accept the light").'), answer: '不', hint: T('The sentence is in the present; one character.'), explanation: T('{不} (bù) denies the present or the will: it does not accept.') },
    { kind: 'choose', prompt: T('What is the negative of {我有书} (wǒ yǒu shū)?'), options: [T('我不有书 (wǒ bù yǒu shū)'), T('我没有书 (wǒ méiyǒu shū)'), T('我不是书 (wǒ bù shì shū)')], answer: 1, explanation: T('The verb {有} (yǒu) takes only {没} (méi).') },
    { kind: 'match', prompt: T('Match the negative with its meaning.'), pairs: [{ a: '不是 (bù shì)', b: T('is not') }, { a: '没有 (méiyǒu)', b: T('not to have') }, { a: '不要 (bùyào)', b: T('do not') }, { a: '还没有 (hái méiyǒu)', b: T('not yet') }], answer: [0, 1, 2, 3], explanation: T('{没} (méi) goes with {有} (yǒu), and {还} (hái) adds "yet".') },
  ],
};
