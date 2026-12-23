import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Seis partículas do dia a dia'),
  subtitle: T('で (de), と (to), も (mo), から (kara), まで (made), より (yori)'),
  section: T('Partículas'),
  bibleRef: ['MAT.4.4', 'MAT.28.20', 'MRK.4.41'],
  body: C(`Estas partículas dizem onde se age, com quem, de onde e até onde.

## {で} (de): palco e meio

{で} marca o lugar em que a ação acontece: {家で食べる} (ie de taberu) «comer em casa». Marca também o meio: {舟で行く} (fune de iku) «ir de barco». Compare: {家にいる} (ie ni iru) «estar em casa» só diz onde a pessoa está.

## {と} (to): com, e

{弟子と行く} (deshi to iku) é «ir com o discípulo». Entre nomes é «e», numa lista completa: {パンと水} (pan to mizu) «pão e água».

## {も} (mo): também

{も} toma o lugar de {は} (wa), {が} (ga) ou {を} (o): {わたしも行く} (watashi mo iku) «eu também vou». Repetido, é «tanto um como o outro».

## {から} (kara) e {まで} (made)

{から} é «desde, de»; {まで} é «até»: {朝から夜まで} (asa kara yoru made) «da manhã até a noite».

Depois de um verbo, {から} dá o motivo: {来るから} (kuru kara) «porque vem».

## {より} (yori)

{より} é «do que» nas comparações. Em cartas e textos formais também quer dizer «de, da parte de».`),
  vocab: [
    V('で', 'で', 'de, em (ação), por meio de'),
    V('と', 'と', 'to, com, e'),
    V('も', 'も', 'mo, também'),
    V('から', 'から', 'kara, desde, porque'),
    V('まで', 'まで', 'made, até'),
    V('だけ', 'だけ', 'dake, só'),
    V('風', '風', 'kaze, vento'),
    V('舟', '舟', 'fune, barco'),
    V('終り', '終り', 'owari, fim'),
    V('生きる', '生きる', 'ikiru, viver'),
  ],
  rules: [
    { n: '1', text: T('Lugar da ação: {で} (de). Lugar onde se está: {に} (ni).') },
    { n: '2', text: T('De… até: {から} (kara)… {まで} (made).') },
    { n: '3', text: T('{も} (mo) substitui {は} (wa), {が} (ga) e {を} (o).') },
  ],
  notes: [
    { label: T('{から} (kara) depois de nome'), text: T('Colado ao nome é origem: {神から} (Kami kara) «de Deus». Para dizer «porque é Deus» entra {だ} (da): {神だから} (Kami da kara).') },
  ],
  examples: [
    { text: '人はパンだけで生きるものではなく', translit: 'Hito wa pan dake de ikiru mono de wa naku.', gloss: T('O ser humano não vive só de pão.') },
    { text: 'わたしは世の終りまで、いつもあなたがたと共にいるのである', translit: 'Watashi wa yo no owari made, itsumo anatagata to tomo ni iru no de aru.', gloss: T('Eu estou sempre convosco, até o fim do mundo.') },
    { text: '風も海も従わせるとは', translit: 'Kaze mo umi mo shitagawaseru to wa.', gloss: T('Que ele faça obedecer tanto o vento como o mar!') },
  ],
  tables: [
    { caption: T('As seis partículas'), head: [T('Partícula'), T('Sentido'), T('Exemplo')], rows: [['で', T('em (ação), por meio de'), '家で (ie de)'], ['と', T('com, e'), '弟子と (deshi to)'], ['も', T('também'), 'わたしも (watashi mo)'], ['から', T('desde, de'), '朝から (asa kara)'], ['まで', T('até'), '夜まで (yoru made)'], ['より', T('do que'), '山より (yama yori)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «comer em casa»?'), options: [T('家に食べる (ie ni taberu)'), T('家で食べる (ie de taberu)'), T('家へ食べる (ie e taberu)')], answer: 1, explanation: T('Comer é uma ação, e o lugar da ação leva {で} (de).') },
  exercises: [
    { kind: 'fill', prompt: T('«Até a noite»: {夜} (yoru) ___. Duas letras de hiragana.'), answer: 'まで', hint: T('É o par de {から} (kara), «desde».'), explanation: T('{まで} (made) marca o ponto final; {から} (kara) marca o começo.') },
    { kind: 'choose', prompt: T('{父が来るから} (chichi ga kuru kara) quer dizer:'), options: [T('até o pai vir'), T('porque o pai vem'), T('com o pai')], answer: 1, explanation: T('Depois de um verbo no não passado, {から} (kara) dá o motivo.') },
    { kind: 'match', prompt: T('Ligue a expressão ao sentido.'), pairs: [{ a: '舟で (fune de)', b: T('de barco') }, { a: '弟子と (deshi to)', b: T('com o discípulo') }, { a: '朝から (asa kara)', b: T('desde a manhã') }, { a: 'わたしも (watashi mo)', b: T('eu também') }], answer: [0, 1, 2, 3], explanation: T('A partícula sozinha muda o papel do nome.') },
  ],
};
