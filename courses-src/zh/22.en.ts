import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Asking questions'),
  subtitle: T('吗 · 谁 · 什么 · 哪里'),
  section: T('Pronouns and questions'),
  bibleRef: ['JHN.11.26', 'JHN.18.38', 'JHN.14.5'],
  body: C(`A question in Chinese does not change the word order. There are three ways to ask.

## {吗} (ma) at the end

Put {吗} (ma) at the end of a statement and it becomes a yes-or-no question: {你信} (nǐ xìn) "you believe", {你信吗} (nǐ xìn ma) "do you believe?". The answer repeats the verb: {我信} (wǒ xìn) or {我不信} (wǒ bù xìn).

## The question word in the place of the answer

{谁} (shéi) "who", {什么} (shénme) "what", {哪里} (nǎlǐ) "where", {怎样} (zěnyàng) and {怎么} (zěnme) "how", {为什么} (wèishénme) "why". They stand where the answer would stand: {他是谁} (tā shì shéi) is, word for word, "he is who?", and {你要什么} (nǐ yào shénme), "you want what?". These questions do not usually take {吗} (ma).

## Verb + {不} (bù) + verb

Both sides are offered: {你去不去} (nǐ qù bù qù) "are you going or not?". In Matthew 12:10 they ask Jesus whether healing on the Sabbath {可以不可以} (kěyǐ bù kěyǐ) "is allowed or not".

## {呢} (ne)

{呢} (ne) at the end softens the question or returns it: {你呢} (nǐ ne) "and you?". In the Bible it goes with many questions with {什么} (shénme) and {怎么} (zěnme).`),
  vocab: [
    V('吗', '吗', 'question particle (ma)'),
    V('谁', '谁', 'who (shéi)'),
    V('什么', '什么', 'what (shénme)'),
    V('哪里', '哪里', 'where (nǎlǐ)'),
    V('怎么', '怎么', 'how (zěnme)'),
    V('怎样', '怎样', 'how, in what way (zěnyàng)'),
    V('为什么', '为什么', 'why (wèishénme)'),
    V('呢', '呢', 'softening particle (ne)'),
    V('知道', '知道', 'to know (zhīdào)'),
    V('路', '路', 'road, way (lù)'),
  ],
  rules: [
    { n: '1', text: T('Statement + {吗} (ma): yes-or-no question.') },
    { n: '2', text: T('The question word stands in the place of the answer.') },
    { n: '3', text: T('With verb + {不} (bù) + verb do not use {吗} (ma).') },
  ],
  notes: [
    { label: T('Do not confuse'), text: T('{谁} (shéi) is also read shuí. And do not confuse {哪里} (nǎlǐ) "where?", with third tone and {口} (kǒu) on the left, with {那里} (nàlǐ) "there".') },
  ],
  examples: [
    { text: '你信这话吗？', translit: 'Nǐ xìn zhè huà ma?', gloss: T('Do you believe this?') },
    { text: '真理是什么呢？', translit: 'Zhēnlǐ shì shénme ne?', gloss: T('What is truth?') },
    { text: '我们不知道你往哪里去，怎么知道那条路呢？', translit: 'Wǒmen bù zhīdào nǐ wǎng nǎlǐ qù, zěnme zhīdào nà tiáo lù ne?', gloss: T('We do not know where you are going; how can we know the way?') },
    { text: '安息日治病可以不可以？', translit: 'Ānxīrì zhì bìng kěyǐ bù kěyǐ?', gloss: T('Is it allowed to heal on the Sabbath?') },
  ],
  tables: [
    { caption: T('Question and answer'), head: [T('Question'), T('Answer'), T('What changes')], rows: [['他是谁？', '他是约翰。', '谁 (shéi) → 约翰 (Yuēhàn)'], ['你要什么？', '我要水。', '什么 (shénme) → 水 (shuǐ)'], ['他在哪里？', '他在家。', '哪里 (nǎlǐ) → 家 (jiā)'], ['你信吗？', '我信。', T('吗 (ma) drops')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"Who is he?" is:'), options: [T('谁他是？ (shéi tā shì)'), T('他是谁？ (tā shì shéi)'), T('是他谁？ (shì tā shéi)')], answer: 1, explanation: T('{谁} (shéi) stands in the place of the answer, after {是} (shì).') },
  exercises: [
    { kind: 'fill', prompt: T('Complete John 11:26: "你信这话___？" ("Do you believe this?")'), answer: ['吗', '嗎'], hint: T('The answer will be yes or no.'), explanation: T('{吗} (ma) turns the statement into a yes-or-no question.') },
    { kind: 'choose', prompt: T('How do you answer "yes" to {你去吗} (nǐ qù ma)?'), options: [T('我吗 (wǒ ma)'), T('我去 (wǒ qù)'), T('我不去 (wǒ bù qù)')], answer: 1, explanation: T('You repeat the verb of the question.') },
    { kind: 'match', prompt: T('Match the question word with its meaning.'), pairs: [{ a: '谁 (shéi)', b: T('who') }, { a: '哪里 (nǎlǐ)', b: T('where') }, { a: '怎么 (zěnme)', b: T('how') }, { a: '为什么 (wèishénme)', b: T('why') }], answer: [0, 1, 2, 3], explanation: T('{为什么} (wèishénme) contains {什么} (shénme): literally, "for what".') },
  ],
};
