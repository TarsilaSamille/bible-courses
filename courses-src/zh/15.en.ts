import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('How it is done: {地} (de) and {得} (de)'),
  subtitle: T('慢慢地说 · 说得好'),
  section: T('The verb'),
  bibleRef: ['JAS.1.19', 'GAL.5.7', 'JHN.20.4'],
  body: C(`Three little words sound the same, de, in the neutral tone, and are written differently. {的} (de) links to a noun. The other two link to a verb.

## {地} (de): before the verb

Manner + {地} (de) + verb. It is like the ending "-ly": {慢慢地说} (mànmàn de shuō) "to speak slowly", {快快地听} (kuàikuài de tīng) "to listen quickly". Repeating the adjective is common: {慢慢} (mànmàn), {快快} (kuàikuài). It tells the attitude of the one who acts.

## {得} (de): after the verb

Verb + {得} (de) + adjective. It judges the result: {你说得好} (nǐ shuō de hǎo) "you have spoken well", {他跑得很快} (tā pǎo de hěn kuài) "he runs very fast". In this use there is no {了} (le) after the verb.

## The difference

In {慢慢地说} (mànmàn de shuō) a way of speaking is asked for. In {说得慢} (shuō de màn) we judge how the person spoke. The first suits commands and advice; the second suits comments.

## A little

{一下} (yīxià) after the verb makes the action brief or the request softer: {看一下} (kàn yīxià) "to have a look". It belongs to today's speech.`),
  vocab: [
    V('地', '地', 'manner, before the verb (de)'),
    V('得', '得', 'judgement, after the verb (de)'),
    V('快', '快', 'fast, quick (kuài)'),
    V('慢', '慢', 'slow (màn)'),
    V('跑', '跑', 'to run (pǎo)'),
    V('更', '更', 'more, even more (gèng)'),
    V('动怒', '动怒', 'to get angry (dòngnù)'),
    V('先', '先', 'first, before (xiān)'),
    V('坟墓', '坟墓', 'tomb (fénmù)'),
    V('一下', '一下', 'a bit, briefly (yīxià)'),
  ],
  rules: [
    { n: '1', text: T('Manner + {地} (de) + verb.') },
    { n: '2', text: T('Verb + {得} (de) + judgement.') },
    { n: '3', text: T('{的} (de) goes before a noun, not a verb.') },
  ],
  notes: [
    { label: T('The same characters, another sound'), text: T('On its own {地} (dì) is "earth, ground", as in {天地} (tiāndì). And {得} (dé) is "to obtain", as in {得生命} (dé shēngmìng) "to obtain life".') },
  ],
  examples: [
    { text: '快快地听，慢慢地说，慢慢地动怒', translit: 'kuàikuài de tīng, mànmàn de shuō, mànmàn de dòngnù', gloss: T('quick to listen, slow to speak, slow to get angry') },
    { text: '你们向来跑得好', translit: 'Nǐmen xiànglái pǎo de hǎo', gloss: T('You had always been running well.') },
    { text: '那门徒比彼得跑得更快，先到了坟墓', translit: 'Nà méntú bǐ Bǐdé pǎo de gèng kuài, xiān dào le fénmù', gloss: T('That disciple ran faster than Peter and reached the tomb first.') },
  ],
  tables: [
    { caption: T('The three ways of writing "de"'), head: [T('Character'), T('Pattern'), T('Example')], rows: [['的', T('description + de + noun'), '我的书 (wǒ de shū)'], ['地', T('manner + de + verb'), '慢慢地说 (mànmàn de shuō)'], ['得', T('verb + de + judgement'), '说得好 (shuō de hǎo)']] },
  ],
  exercise: { kind: 'choose', prompt: T('"You have spoken well" is:'), options: [T('你说得好 (nǐ shuō de hǎo)'), T('你好地说 (nǐ hǎo de shuō)'), T('你说好的 (nǐ shuō hǎo de)')], answer: 0, explanation: T('The judgement on the action comes after the verb, with {得} (de).') },
  exercises: [
    { kind: 'fill', prompt: T('Choose among 的, 地 and 得: "慢慢___说" ("to speak slowly").'), answer: '地', hint: T('What follows the gap is a verb.'), explanation: T('Manner before the verb takes {地} (de).') },
    { kind: 'choose', prompt: T('In {他跑得很快} (tā pǎo de hěn kuài), what does {得} (de) introduce?'), options: [T('how he runs'), T('where he runs to'), T('whom he runs with')], answer: 0, explanation: T('After {得} (de) comes the judgement: {很快} (hěn kuài) "very fast".') },
    { kind: 'match', prompt: T('Match the phrase with its meaning.'), pairs: [{ a: '快快地听 (kuàikuài de tīng)', b: T('to listen quickly') }, { a: '跑得快 (pǎo de kuài)', b: T('to run fast') }, { a: '说得好 (shuō de hǎo)', b: T('to speak well') }, { a: '看一下 (kàn yīxià)', b: T('to have a look') }], answer: [0, 1, 2, 3], explanation: T('Before the verb, {地} (de); after it, {得} (de) or {一下} (yīxià).') },
  ],
};
