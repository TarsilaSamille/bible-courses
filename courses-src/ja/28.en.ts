import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Six everyday particles'),
  subtitle: T('で (de), と (to), も (mo), から (kara), まで (made), より (yori)'),
  section: T('Particles'),
  bibleRef: ['MAT.4.4', 'MAT.28.20', 'MRK.4.41'],
  body: C(`These particles say where one acts, with whom, from where and up to where.

## {で} (de): stage and means

{で} marks the place where the action happens: {家で食べる} (ie de taberu) "to eat at home". It also marks the means: {舟で行く} (fune de iku) "to go by boat". Compare: {家にいる} (ie ni iru) "to be at home" only says where the person is.

## {と} (to): with, and

{弟子と行く} (deshi to iku) is "to go with the disciple". Between nouns it is "and", in a complete list: {パンと水} (pan to mizu) "bread and water".

## {も} (mo): also

{も} takes the place of {は} (wa), {が} (ga) or {を} (o): {わたしも行く} (watashi mo iku) "I am going too". Repeated, it is "both one and the other".

## {から} (kara) and {まで} (made)

{から} is "from, since"; {まで} is "until, as far as": {朝から夜まで} (asa kara yoru made) "from morning until night".

After a verb, {から} gives the reason: {来るから} (kuru kara) "because he comes".

## {より} (yori)

{より} is "than" in comparisons. In letters and formal texts it also means "from, on the part of".`),
  vocab: [
    V('で', 'で', 'de, at (action), by means of'),
    V('と', 'と', 'to, with, and'),
    V('も', 'も', 'mo, also'),
    V('から', 'から', 'kara, from, because'),
    V('まで', 'まで', 'made, until, as far as'),
    V('だけ', 'だけ', 'dake, only'),
    V('風', '風', 'kaze, wind'),
    V('舟', '舟', 'fune, boat'),
    V('終り', '終り', 'owari, end'),
    V('生きる', '生きる', 'ikiru, to live'),
  ],
  rules: [
    { n: '1', text: T('Place of the action: {で} (de). Place where one is: {に} (ni).') },
    { n: '2', text: T('From… until: {から} (kara)… {まで} (made).') },
    { n: '3', text: T('{も} (mo) replaces {は} (wa), {が} (ga) and {を} (o).') },
  ],
  notes: [
    { label: T('{から} (kara) after a noun'), text: T('Right after a noun it is origin: {神から} (Kami kara) "from God". To say "because he is God" you add {だ} (da): {神だから} (Kami da kara).') },
  ],
  examples: [
    { text: '人はパンだけで生きるものではなく', translit: 'Hito wa pan dake de ikiru mono de wa naku.', gloss: T('A person does not live by bread alone.') },
    { text: 'わたしは世の終りまで、いつもあなたがたと共にいるのである', translit: 'Watashi wa yo no owari made, itsumo anatagata to tomo ni iru no de aru.', gloss: T('I am always with you, until the end of the world.') },
    { text: '風も海も従わせるとは', translit: 'Kaze mo umi mo shitagawaseru to wa.', gloss: T('To make both the wind and the sea obey!') },
  ],
  tables: [
    { caption: T('The six particles'), head: [T('Particle'), T('Meaning'), T('Example')], rows: [['で', T('at (action), by means of'), '家で (ie de)'], ['と', T('with, and'), '弟子と (deshi to)'], ['も', T('also'), 'わたしも (watashi mo)'], ['から', T('from, since'), '朝から (asa kara)'], ['まで', T('until'), '夜まで (yoru made)'], ['より', T('than'), '山より (yama yori)']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "to eat at home"?'), options: [T('家に食べる (ie ni taberu)'), T('家で食べる (ie de taberu)'), T('家へ食べる (ie e taberu)')], answer: 1, explanation: T('Eating is an action, and the place of the action takes {で} (de).') },
  exercises: [
    { kind: 'fill', prompt: T('"Until night": {夜} (yoru) ___. Two hiragana letters.'), answer: 'まで', hint: T('It is the partner of {から} (kara), "from".'), explanation: T('{まで} (made) marks the end point; {から} (kara) marks the start.') },
    { kind: 'choose', prompt: T('{父が来るから} (chichi ga kuru kara) means:'), options: [T('until the father comes'), T('because the father comes'), T('with the father')], answer: 1, explanation: T('After a verb in the non-past, {から} (kara) gives the reason.') },
    { kind: 'match', prompt: T('Match the phrase with its meaning.'), pairs: [{ a: '舟で (fune de)', b: T('by boat') }, { a: '弟子と (deshi to)', b: T('with the disciple') }, { a: '朝から (asa kara)', b: T('since morning') }, { a: 'わたしも (watashi mo)', b: T('I too') }], answer: [0, 1, 2, 3], explanation: T('The particle alone changes the role of the noun.') },
  ],
};
