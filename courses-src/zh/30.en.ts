import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Reading: Proverbs 10'),
  subtitle: T('恨能挑启争端；爱能遮掩一切过错。'),
  section: T('Readings'),
  bibleRef: ['PRO.10.1', 'PRO.10.4', 'PRO.10.12'],
  body: C(`In Proverbs 10 most verses have two halves, separated by {；}. The second answers the first, usually by contrast. If a word is unknown, look for the one that fills the same place in the other half.

## Proverbs 10:1

{智慧之子使父亲欢乐；愚昧之子叫母亲担忧。} (zhìhuì zhī zǐ shǐ fùqīn huānlè; yúmèi zhī zǐ jiào mǔqīn dānyōu.) The two halves have the same pattern: kind of son + "make" + father or mother + feeling. {智慧} (zhìhuì) "wisdom" is opposed to {愚昧} (yúmèi) "folly"; {欢乐} (huānlè) "to be glad", to {担忧} (dānyōu) "to worry". {使} (shǐ) and {叫} (jiào) do the same work and vary only for style.

## Proverbs 10:4

{手懒的，要受贫穷；手勤的，却要富足。} (shǒu lǎn de, yào shòu pínqióng; shǒu qín de, què yào fùzú.) There is no word "person": {手懒的} (shǒu lǎn de) is "one with a lazy hand". {却} (què) stands after that subject and marks the turn.

## Proverbs 10:12

{恨能挑启争端；爱能遮掩一切过错。} (hèn néng tiǎoqǐ zhēngduān; ài néng zhēyǎn yīqiè guòcuò.) Here {恨} (hèn) "hatred" and {爱} (ài) "love" are subjects, with no article or change of form. {能} (néng) appears in both halves: each has its power.`),
  vocab: [
    V('箴言', '箴言', 'proverb (zhēnyán)'),
    V('智慧', '智慧', 'wisdom, wise (zhìhuì)'),
    V('愚昧', '愚昧', 'folly, foolish (yúmèi)'),
    V('欢乐', '欢乐', 'glad, to be glad (huānlè)'),
    V('担忧', '担忧', 'to worry (dānyōu)'),
    V('懒', '懒', 'lazy (lǎn)'),
    V('勤', '勤', 'diligent (qín)'),
    V('贫穷', '贫穷', 'poverty, poor (pínqióng)'),
    V('富足', '富足', 'to be well off (fùzú)'),
    V('恨', '恨', 'hatred, to hate (hèn)'),
    V('遮掩', '遮掩', 'to cover (zhēyǎn)'),
    V('过错', '过错', 'fault, wrong (guòcuò)'),
  ],
  rules: [
    { n: '1', text: T('{；} separates the two halves of the proverb.') },
    { n: '2', text: T('Words in the same place correspond, usually as opposites.') },
    { n: '3', text: T('Description + {的} (de) with no noun: "the one who is so".') },
  ],
  notes: [
    { label: T('One word, several roles'), text: T('{爱} (ài) can be "to love" or "love"; {恨} (hèn), "to hate" or "hatred". The form is the same: the place in the sentence decides.') },
  ],
  examples: [
    { text: '智慧之子使父亲欢乐；愚昧之子叫母亲担忧。', translit: 'Zhìhuì zhī zǐ shǐ fùqīn huānlè; yúmèi zhī zǐ jiào mǔqīn dānyōu.', gloss: T('A wise son makes his father glad; a foolish son makes his mother worry.') },
    { text: '手懒的，要受贫穷；手勤的，却要富足。', translit: 'Shǒu lǎn de, yào shòu pínqióng; shǒu qín de, què yào fùzú.', gloss: T('The one with a lazy hand will suffer poverty; the one with a diligent hand will be well off.') },
    { text: '恨能挑启争端；爱能遮掩一切过错。', translit: 'Hèn néng tiǎoqǐ zhēngduān; ài néng zhēyǎn yīqiè guòcuò.', gloss: T('Hatred stirs up strife; love covers all wrongs.') },
  ],
  tables: [
    { caption: T('Words that answer each other'), head: [T('Verse'), T('First half'), T('Second half')], rows: [['10.1', '智慧之子 (zhìhuì zhī zǐ)', '愚昧之子 (yúmèi zhī zǐ)'], ['10.1', '父亲 (fùqīn)', '母亲 (mǔqīn)'], ['10.1', '欢乐 (huānlè)', '担忧 (dānyōu)'], ['10.4', '懒 (lǎn)', '勤 (qín)'], ['10.4', '贫穷 (pínqióng)', '富足 (fùzú)'], ['10.12', '恨 (hèn)', '爱 (ài)']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {手勤的，却要富足} (shǒu qín de, què yào fùzú), who is {手勤的} (shǒu qín de)?'), options: [T('one who works with a diligent hand'), T('the father\'s hand'), T('one who has no hands')], answer: 0, explanation: T('{的} (de) with no noun after it means "the one who is so".') },
  exercises: [
    { kind: 'fill', prompt: T('Complete Proverbs 10:12 with the opposite of "hatred": "恨能挑启争端；___能遮掩一切过错。"'), answer: ['爱', '愛'], hint: T('One character, very common in John.'), explanation: T('The two halves are opposed word by word: {恨} (hèn) and {爱} (ài).') },
    { kind: 'choose', prompt: T('In {智慧之子使父亲欢乐} (zhìhuì zhī zǐ shǐ fùqīn huānlè), who is glad?'), options: [T('the father'), T('the son'), T('the mother')], answer: 0, explanation: T('After {使} (shǐ), the person named does the second verb: {父亲} (fùqīn).') },
    { kind: 'match', prompt: T('Match each word with its opposite.'), pairs: [{ a: '智慧 (zhìhuì)', b: '愚昧 (yúmèi)' }, { a: '懒 (lǎn)', b: '勤 (qín)' }, { a: '贫穷 (pínqióng)', b: '富足 (fùzú)' }, { a: '欢乐 (huānlè)', b: '担忧 (dānyōu)' }], answer: [0, 1, 2, 3], explanation: T('They are the pairs of Proverbs 10:1 and 10:4.') },
  ],
};
