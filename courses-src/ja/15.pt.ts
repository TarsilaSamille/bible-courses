import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Simples, educado e respeitoso'),
  subtitle: T('言う (iu), 言います (iimasu), おっしゃる (ossharu)'),
  section: T('O verbo'),
  bibleRef: ['JHN.14.5-6', 'JHN.20.15', 'MAT.8.25'],
  body: C(`O japonês mostra no verbo a relação entre as pessoas. Há três caminhos principais.

## Simples

É a forma de dicionário, com {だ} (da) ou o escrito {である} (de aru): {言う} (iu) «dizer». Serve entre amigos, na narrativa e em textos.

## Educado

É a forma em {です} (desu) e {ます} (masu): {言います} (iimasu). Mostra cortesia com quem ouve.

## Respeitoso

Honra a pessoa de quem se fala. Alguns verbos têm uma palavra própria: {おっしゃる} (ossharu) «dizer», {いらっしゃる} (irassharu) «ir, vir, estar», {くださる} (kudasaru) «dar a mim, a nós».

Outro caminho é uma terminação: {言われる} (iwareru), {来られる} (korareru).

## Na Bíblia

Muitas traduções honram Deus e Jesus pelo verbo. Em João 14, Jesus {言われた} (iwareta) e Tomé {言った} (itta): os dois «disseram», mas só o primeiro recebe honra.

## Prefixos de respeito

{お} (o) e {ご} (go) se juntam a palavras: {お名前} (onamae) «seu nome». Para o que é de Deus as Bíblias usam {み} (mi): {み名} (mina) «o Nome».`),
  vocab: [
    V('おっしゃる', 'おっしゃる', 'ossharu, dizer (respeitoso)'),
    V('いらっしゃる', 'いらっしゃる', 'irassharu, ir, vir, estar (respeitoso)'),
    V('くださる', 'くださる', 'kudasaru, dar a mim, a nós (respeitoso)'),
    V('言われた', '言う', 'iwareta, disse (com honra)'),
    V('名前', '名前', 'namae, nome'),
    V('名', '名', 'na, nome (literário)'),
    V('主', '主', 'shu, Senhor'),
    V('助ける', '助ける', 'tasukeru, ajudar, salvar'),
    V('どうぞ', 'どうぞ', 'dōzo, por favor'),
  ],
  rules: [
    { n: '1', text: T('{ます} (masu) é cortesia com quem ouve.') },
    { n: '2', text: T('A forma respeitosa honra quem faz a ação.') },
    { n: '3', text: T('Não se usa forma respeitosa para falar de si mesmo.') },
  ],
  notes: [
    { label: T('Baixar-se para honrar'), text: T('Existe também a forma humilde, para as próprias ações: {申す} (mōsu) «dizer», {いただく} (itadaku) «receber». Quem fala se põe abaixo e assim honra o outro.') },
  ],
  examples: [
    { text: 'トマスはイエスに言った', translit: 'Tomasu wa Iesu ni itta.', gloss: T('Tomé disse a Jesus.') },
    { text: 'イエスは彼に言われた', translit: 'Iesu wa kare ni iwareta.', gloss: T('Jesus lhe disse.') },
    { text: 'どうぞ、おっしゃって下さい', translit: 'Dōzo, osshatte kudasai.', gloss: T('Por favor, diga-me.') },
    { text: '主よ、お助けください', translit: 'Shu yo, otasuke kudasai.', gloss: T('Senhor, salva-nos!') },
  ],
  tables: [
    { caption: T('Três caminhos'), head: [T('Sentido'), T('Simples'), T('Educado'), T('Respeitoso')], rows: [[T('dizer'), '言う (iu)', '言います (iimasu)', 'おっしゃる (ossharu)'], [T('ir, estar'), '行く (iku), いる (iru)', '行きます (ikimasu), います (imasu)', 'いらっしゃる (irassharu)'], [T('comer'), '食べる (taberu)', '食べます (tabemasu)', '召し上がる (meshiagaru)'], [T('dar a mim'), 'くれる (kureru)', 'くれます (kuremasu)', 'くださる (kudasaru)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em João 14:6, por que se lê {イエスは彼に言われた} (Iesu wa kare ni iwareta), e não {言った} (itta)?'), options: [T('para honrar Jesus'), T('porque é futuro'), T('porque é negativo')], answer: 0, explanation: T('{言われた} (iwareta) é passado, com a terminação que mostra respeito por quem fala.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {食べる} (taberu) «comer» na forma educada, afirmativa, em hiragana: ___'), answer: ['たべます', '食べます'], hint: T('É a forma da cortesia com quem ouve.'), explanation: T('{食べる} (taberu) é do grupo 2: cai {る} (ru) e entra {ます} (masu).') },
    { kind: 'choose', prompt: T('Qual é o verbo respeitoso para «dizer»?'), options: [T('おっしゃる (ossharu)'), T('申す (mōsu)'), T('言う (iu)')], answer: 0, explanation: T('{申す} (mōsu) é humilde, para a própria ação; {言う} (iu) é simples.') },
    { kind: 'match', prompt: T('Ligue o verbo simples ao respeitoso.'), pairs: [{ a: '言う (iu)', b: 'おっしゃる (ossharu)' }, { a: '行く (iku)', b: 'いらっしゃる (irassharu)' }, { a: '食べる (taberu)', b: '召し上がる (meshiagaru)' }, { a: 'くれる (kureru)', b: 'くださる (kudasaru)' }], answer: [0, 1, 2, 3], explanation: T('O sentido é o mesmo; muda a honra dada a quem age.') },
  ],
};
