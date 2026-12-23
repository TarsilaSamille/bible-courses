import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Verbs in a row'),
  subtitle: T('来看 · 进城买食物 · 使我躺卧'),
  section: T('The verb'),
  bibleRef: ['JHN.1.39', 'JHN.4.7', 'MAT.11.28'],
  body: C(`Chinese puts two or more verbs in a row with no "to" or "and". Their order follows the order of the events.

## Go or come to do

First the movement, then the purpose: {来看} (lái kàn) "come to see", {去买} (qù mǎi) "go to buy", {来打水} (lái dǎ shuǐ) "come to draw water". In John 1:39 {你们来看} (nǐmen lái kàn) is "come and see".

## With what

The means comes first: {用手吃饭} (yòng shǒu chī fàn) "to eat with the hand", literally "use hand eat".

## One person, two roles

With {叫} (jiào), {使} (shǐ) and {请} (qǐng), the person in the middle is the object of the first verb and does the second: {他使我得安息} (tā shǐ wǒ dé ānxī) "he makes me have rest". {我} (wǒ) receives the action of {使} (shǐ) and is the one who rests.

{使} (shǐ) is written style. {叫} (jiào), which we met as "to call", here is "to make, to have (someone do)". {请} (qǐng) is "to ask, to invite": {他请我吃饭} (tā qǐng wǒ chī fàn) "he invites me to eat".

## Where {不} (bù) goes

The negative usually comes before the first verb: {我不去看} (wǒ bù qù kàn) "I am not going to see it".`),
  vocab: [
    V('进', '进', 'to enter (jìn)'),
    V('出', '出', 'to go out (chū)'),
    V('城', '城', 'city (chéng)'),
    V('走', '走', 'to walk, to leave (zǒu)'),
    V('用', '用', 'to use; with (yòng)'),
    V('手', '手', 'hand (shǒu)'),
    V('使', '使', 'to make, to cause (shǐ)'),
    V('叫', '叫', 'to make, to have; to call (jiào)'),
    V('请', '请', 'to ask, to invite (qǐng)'),
    V('安息', '安息', 'rest, to rest (ānxī)'),
    V('食物', '食物', 'food (shíwù)'),
  ],
  rules: [
    { n: '1', text: T('Movement + purpose: {来看} (lái kàn).') },
    { n: '2', text: T('Means + action: {用} (yòng)… + verb.') },
    { n: '3', text: T('{叫} (jiào), {使} (shǐ) or {请} (qǐng) + person + what they do.') },
  ],
  notes: [
    { label: T('{去} (qù) at the end'), text: T('Sometimes the movement also appears at the end: in John 4:8 the disciples {进城买食物去了} (jìn chéng mǎi shíwù qù le), "went into the city to buy food". The meaning is the same.') },
  ],
  examples: [
    { text: '你们来看。', translit: 'Nǐmen lái kàn.', gloss: T('Come and see.') },
    { text: '有一个撒马利亚的妇人来打水。', translit: 'Yǒu yī gè Sāmǎlìyà de fùrén lái dǎ shuǐ.', gloss: T('A woman of Samaria came to draw water.') },
    { text: '可以到我这里来，我就使你们得安息。', translit: 'Kěyǐ dào wǒ zhèlǐ lái, wǒ jiù shǐ nǐmen dé ānxī.', gloss: T('You may come to me, and I will give you rest.') },
    { text: '起来，拿你的褥子走吧！', translit: 'Qǐlái, ná nǐ de rùzi zǒu ba!', gloss: T('Get up, take your mat and walk!') },
  ],
  tables: [
    { caption: T('Who does each verb'), head: [T('Sentence'), T('First verb'), T('Second verb')], rows: [['他来看。', '他 (tā)', '他 (tā)'], ['他用手吃饭。', '他 (tā)', '他 (tā)'], ['他使我得安息。', '他 (tā)', '我 (wǒ)'], ['他请我吃饭。', '他 (tā)', '我 (wǒ)']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {他使我得安息} (tā shǐ wǒ dé ānxī), who rests?'), options: [T('他 (tā)'), T('both'), T('我 (wǒ)')], answer: 2, explanation: T('{我} (wǒ) is the object of {使} (shǐ) and does the second verb.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in "to buy": "门徒进城___食物" ("the disciples went into the city to buy food").'), answer: ['买', '買'], hint: T('Third tone; do not confuse it with "to sell".'), explanation: T('First they enter the city, then they buy: the order of the verbs is that of the events.') },
    { kind: 'choose', prompt: T('"I am going to see" (go in order to see) is:'), options: [T('我看去和 (wǒ kàn qù hé)'), T('看我去 (kàn wǒ qù)'), T('我去看 (wǒ qù kàn)')], answer: 2, explanation: T('The movement comes before the purpose, with no linking word.') },
    { kind: 'match', prompt: T('Match the phrase with its meaning.'), pairs: [{ a: '来打水 (lái dǎ shuǐ)', b: T('come to draw water') }, { a: '去买书 (qù mǎi shū)', b: T('go to buy books') }, { a: '请他来 (qǐng tā lái)', b: T('ask him to come') }, { a: '使他信 (shǐ tā xìn)', b: T('make him believe') }], answer: [0, 1, 2, 3], explanation: T('In the first two there is one person; in the last two, {他} (tā) does the second verb.') },
  ],
};
