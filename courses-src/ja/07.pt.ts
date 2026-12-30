import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('Os verbos essenciais'),
  subtitle: T('ある (aru), いる (iru), 行く (iku), 来る (kuru)'),
  section: T('O verbo'),
  bibleRef: ['GEN.1.3', 'JHN.1.6', '1JN.4.8'],
  body: C(`O verbo japonês fecha a frase. Ele não muda com a pessoa: {行く} (iku) é «vou, vais, vai, vamos, vão».

## Ser

Na conversa educada se diz {です} (desu); entre amigos, {だ} (da). Muitas Bíblias usam a forma escrita {である} (de aru): {神は愛である} (Kami wa ai de aru) «Deus é amor».

## Haver e estar

São dois verbos. {ある} (aru) serve para coisas; {いる} (iru), para pessoas e animais. Quem existe leva a partícula {が} (ga): {水がある} (mizu ga aru) «há água», {子供がいる} (kodomo ga iru) «há uma criança».

## Ir, vir, fazer

{行く} (iku) «ir», {来る} (kuru) «vir», {する} (suru) «fazer». Com um nome antes, {する} forma muitos verbos: {感謝する} (kansha suru) «dar graças».

## Duas partículas úteis

{を} (o) marca o que recebe a ação: {パンを食べる} (pan o taberu) «comer pão». {に} (ni) marca o destino ou o lugar onde algo está: {町に行く} (machi ni iku) «ir à cidade».`),
  vocab: [
    V('ある', 'ある', 'aru, haver, estar (coisas)'),
    V('いる', 'いる', 'iru, haver, estar (pessoas, animais)'),
    V('行く', '行く', 'iku, ir'),
    V('来る', '来る', 'kuru, vir'),
    V('する', 'する', 'suru, fazer'),
    V('言う', '言う', 'iu, dizer'),
    V('見る', '見る', 'miru, ver'),
    V('食べる', '食べる', 'taberu, comer'),
    V('知る', '知る', 'shiru, saber, conhecer'),
    V('感謝する', '感謝する', 'kansha suru, dar graças'),
  ],
  rules: [
    { n: '1', text: T('O verbo vem no fim e não muda com a pessoa.') },
    { n: '2', text: T('Coisas: {ある} (aru). Pessoas e animais: {いる} (iru).') },
    { n: '3', text: T('{を} (o) marca o objeto; {に} (ni) marca o destino.') },
  ],
  notes: [
    { label: T('Quando a Bíblia usa {ある} (aru) para gente'), text: T('No estilo literário {ある} (aru) também aparece com pessoas. João 1:6 diz {ひとりの人があって} (hitori no hito ga atte) «houve um homem».') },
  ],
  examples: [
    { text: '光があった', translit: 'Hikari ga atta.', gloss: T('Houve luz.') },
    { text: '子供が水を飲む。', translit: 'Kodomo ga mizu o nomu.', gloss: T('A criança bebe água.') },
    { text: 'わたしは町に行く。', translit: 'Watashi wa machi ni iku.', gloss: T('Eu vou à cidade.') },
  ],
  tables: [
    { caption: T('Verbos com a sua partícula'), head: [T('Frase'), T('Leitura'), T('Sentido')], rows: [['水がある', 'mizu ga aru', T('há água')], ['人がいる', 'hito ga iru', T('há uma pessoa')], ['町に来る', 'machi ni kuru', T('vir à cidade')], ['光を見る', 'hikari o miru', T('ver a luz')], ['神を知る', 'Kami o shiru', T('conhecer a Deus')]] },
  ],
  exercise: { kind: 'choose', prompt: T('No japonês de hoje, como se diz «há uma criança»?'), options: [T('子供がある (kodomo ga aru)'), T('子供がいる (kodomo ga iru)'), T('子供をいる (kodomo o iru)')], answer: 1, explanation: T('Com pessoas usa-se {いる} (iru), e quem existe leva {が} (ga).') },
  exercises: [
    { kind: 'fill', prompt: T('«Há água»: {水} (mizu) {が} (ga) ___. O verbo em duas letras de hiragana.'), answer: 'ある', hint: T('Água é coisa, não pessoa.'), explanation: T('Para coisas o verbo é {ある} (aru); {いる} (iru) é para pessoas e animais.') },
    { kind: 'choose', prompt: T('Qual frase quer dizer «comer pão»?'), options: [T('パンに食べる (pan ni taberu)'), T('パンを食べる (pan o taberu)'), T('食べるパンを (taberu pan o)')], answer: 1, explanation: T('O pão recebe a ação, leva {を} (o), e o verbo fecha a frase.') },
    { kind: 'match', prompt: T('Ligue o verbo ao sentido.'), pairs: [{ a: '行く (iku)', b: T('ir') }, { a: '来る (kuru)', b: T('vir') }, { a: '見る (miru)', b: T('ver') }, { a: '言う (iu)', b: T('dizer') }], answer: [0, 1, 2, 3], explanation: T('Os quatro estão na forma de dicionário, que termina em som de u.') },
  ],
};
