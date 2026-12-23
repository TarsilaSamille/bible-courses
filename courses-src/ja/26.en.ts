import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('は (wa) and が (ga)'),
  subtitle: T('言があった。言は… (kotoba ga atta. kotoba wa…)'),
  section: T('Particles'),
  bibleRef: ['JHN.1.1', 'JHN.6.35', '1JN.4.10'],
  body: C(`Both particles can stand after the one who acts, but they say different things.

## {は} (wa): the topic

{は} presents what we are going to talk about, usually something already known. It is like "as for". The new information comes after it: {神は愛である} (Kami wa ai de aru) "God is love".

## {が} (ga): who it is

{が} points to who acts or what exists, often as new information. That is why the question word takes {が}: {だれが来ましたか} (dare ga kimashita ka) "who came?". So does the answer: {ヨハネが来ました} (Yohane ga kimashita) "John came".

## John 1:1 shows both

{初めに言があった} (hajime ni kotoba ga atta) brings the Word on stage, with {が}. The next sentence already knows it: {言は神と共にあった} (kotoba wa Kami to tomo ni atta).

## {は} for contrast

{は} also sets two things against each other: {水はあるが、パンはない} (mizu wa aru ga, pan wa nai) "there is water, but no bread". The {が} after the verb is another word: "but".

## Inside a description

In a clause that describes a noun, the one who acts takes {が}, not {は}: {神が造った人} (Kami ga tsukutta hito) "the person whom God made".`),
  vocab: [
    V('は', 'は', 'wa, marks the topic'),
    V('が', 'が', 'ga, marks who acts or exists'),
    V('初め', '初め', 'hajime, beginning'),
    V('言', '言', 'kotoba, the Word (John 1)'),
    V('共に', '共に', 'tomo ni, together'),
    V('罪', '罪', 'tsumi, sin'),
    V('痛い', '痛い', 'itai, painful'),
    V('頭', '頭', 'atama, head'),
  ],
  rules: [
    { n: '1', text: T('Known topic: {は} (wa).') },
    { n: '2', text: T('Question and answer about "who": {が} (ga).') },
    { n: '3', text: T('Contrast between two things: {は} (wa).') },
  ],
  notes: [
    { label: T('Both in one sentence'), text: T('{わたしは頭が痛い} (watashi wa atama ga itai) is "I have a headache": the topic is me, and what hurts is the head.') },
  ],
  examples: [
    { text: '初めに言があった。言は神と共にあった', translit: 'Hajime ni kotoba ga atta. Kotoba wa Kami to tomo ni atta.', gloss: T('In the beginning there was the Word. The Word was with God.') },
    { text: 'わたしが命のパンである', translit: 'Watashi ga inochi no pan de aru.', gloss: T('I am the one who is the bread of life.') },
    { text: 'わたしたちが神を愛したのではなく、神がわたしたちを愛して', translit: 'Watashitachi ga Kami o aishita no de wa naku, Kami ga watashitachi o aishite.', gloss: T('It is not that we loved God, but that God loved us.') },
  ],
  tables: [
    { caption: T('When to use them'), head: [T('Situation'), T('Particle'), T('Example')], rows: [[T('known topic'), 'は (wa)', '神は愛である (Kami wa ai de aru)'], [T('something comes on stage'), 'が (ga)', '光があった (hikari ga atta)'], [T('the question "who?"'), 'が (ga)', 'だれが来ましたか (dare ga kimashita ka)'], [T('contrast'), 'は (wa)', '水はある (mizu wa aru)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Someone asks {だれが来ましたか} (dare ga kimashita ka) "who came?". Which answer is natural?'), options: [T('ヨハネは来ました (Yohane wa kimashita)'), T('ヨハネを来ました (Yohane o kimashita)'), T('ヨハネが来ました (Yohane ga kimashita)')], answer: 2, explanation: T('"John" is the new information asked for, so it takes {が} (ga).') },
  exercises: [
    { kind: 'fill', prompt: T('"Who came?": {だれ} (dare) ___ {来ましたか} (kimashita ka). One hiragana letter.'), answer: 'が', hint: T('The question word cannot be the known topic.'), explanation: T('The one who acts is unknown, so {だれ} (dare) takes {が} (ga).') },
    { kind: 'choose', prompt: T('Why does the second sentence of John 1:1 say {言は} (kotoba wa), and not {言が} (kotoba ga)?'), options: [T('because the sentence is a question'), T('because the Word receives the action'), T('because the Word has already been introduced')], answer: 2, explanation: T('The first sentence brings it on stage with {が} (ga); after that it is the known topic.') },
    { kind: 'match', prompt: T('Match the particle with its role.'), pairs: [{ a: 'は (wa)', b: T('known topic') }, { a: 'が (ga)', b: T('who acts, new information') }, { a: 'を (o)', b: T('what receives the action') }, { a: 'の (no)', b: T('the owner') }], answer: [0, 1, 2, 3], explanation: T('Each particle comes right after the noun and shows its role.') },
  ],
};
