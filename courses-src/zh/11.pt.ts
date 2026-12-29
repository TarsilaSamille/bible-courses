import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('{了} (le), {过} (guo) e {着} (zhe)'),
  subtitle: T('耶稣哭了。'),
  section: T('O verbo'),
  bibleRef: ['JHN.11.35', 'MAT.4.17', 'MAT.12.3'],
  body: C(`O verbo chinês não tem passado nem futuro. O que ele mostra, com palavrinhas de tom neutro, é como a ação se apresenta: acabada, vivida ou em curso.

## {了} (le) depois do verbo: ação completa

{他吃了饼} (tā chī le bǐng) «ele comeu o pão». A ação é vista inteira. Muitas vezes isso cai no passado, mas não sempre: em {明天我吃了饭就去} (míngtiān wǒ chī le fàn jiù qù), «amanhã, depois de comer, eu vou», a refeição ainda não aconteceu.

## {了} (le) no fim da frase: algo mudou

{天国近了} (tiānguó jìn le) «o reino dos céus se aproximou»: antes não estava perto, agora está. {他病了} (tā bìng le) «ele ficou doente».

## {过} (guo): já aconteceu alguma vez

{我念过这本书} (wǒ niàn guo zhè běn shū) «já li este livro». Fala de experiência.

## {着} (zhe): a situação continua

{他们跟着我} (tāmen gēnzhe wǒ) «eles me seguem, vão me seguindo». A ação ou o estado dura.

## Com {没有} (méiyǒu)

{没} (méi) e {没有} (méiyǒu) dispensam o {了} (le) da ação completa: {他没吃} (tā méi chī) «ele não comeu». Já {过} (guo) fica: {他没念过} (tā méi niàn guo) «ele nunca leu».`),
  vocab: [
    V('了', '了', 'ação completa; mudança (le)'),
    V('过', '过', 'experiência (guo)'),
    V('着', '着', 'continuidade (zhe)'),
    V('哭', '哭', 'chorar (kū)'),
    V('念', '念', 'ler em voz alta, ler (niàn)'),
    V('近', '近', 'perto (jìn)'),
    V('天国', '天国', 'reino dos céus (tiānguó)'),
    V('明天', '明天', 'amanhã (míngtiān)'),
    V('跟', '跟', 'seguir (gēn)'),
    V('病', '病', 'adoecer; doença (bìng)'),
    V('已经', '已经', 'já (yǐjīng)'),
  ],
  rules: [
    { n: '1', text: T('Verbo + {了} (le): a ação é vista como completa.') },
    { n: '2', text: T('Frase + {了} (le): a situação mudou.') },
    { n: '3', text: T('Para negar o fato: {没} (méi) + verbo, sem {了} (le).') },
  ],
  notes: [
    { label: T('{了} (le) não é obrigatório'), text: T('Um fato passado pode vir sem {了} (le). {神爱世人} (Shén ài shìrén) em João 3.16 fala de algo já feito, e nenhuma palavrinha aparece.') },
  ],
  examples: [
    { text: '耶稣哭了。', translit: 'Yēsū kū le.', gloss: T('Jesus chorou.') },
    { text: '天国近了，你们应当悔改！', translit: 'Tiānguó jìn le, nǐmen yīngdāng huǐgǎi!', gloss: T('O reino dos céus está perto; arrependei-vos!') },
    { text: '你们没有念过吗？', translit: 'Nǐmen méiyǒu niàn guo ma?', gloss: T('Vós nunca lestes?') },
    { text: '他们也跟着我。', translit: 'Tāmen yě gēnzhe wǒ.', gloss: T('Eles também me seguem.') },
  ],
  tables: [
    { caption: T('As três palavrinhas'), head: [T('Palavra'), T('Mostra'), T('Exemplo'), T('Sentido')], rows: [['了 (le)', T('ação completa'), '他吃了饼 (tā chī le bǐng)', T('ele comeu o pão')], ['过 (guo)', T('experiência'), '他念过这本书 (tā niàn guo zhè běn shū)', T('ele já leu este livro')], ['着 (zhe)', T('continuidade'), '他跟着我 (tā gēnzhe wǒ)', T('ele me segue')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Ele não comeu» é:'), options: [T('他没吃了 (tā méi chī le)'), T('他吃了 (tā chī le)'), T('他没吃 (tā méi chī)')], answer: 2, explanation: T('Com {没} (méi) o fato não aconteceu, e por isso não cabe o {了} (le) de ação completa.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete João 11.35: «耶稣哭___。» («Jesus chorou.»)'), answer: '了', hint: T('A ação é vista como completa.'), explanation: T('{了} (le) apresenta o choro como um fato inteiro.') },
    { kind: 'choose', prompt: T('O que {了} (le) mostra em {天国近了} (tiānguó jìn le)?'), options: [T('que a frase é uma pergunta'), T('que o sujeito está no plural'), T('que a situação mudou')], answer: 2, explanation: T('No fim da frase, {了} (le) indica uma situação nova: agora está perto.') },
    { kind: 'match', prompt: T('Ligue a forma ao sentido.'), pairs: [{ a: '吃了 (chī le)', b: T('comeu') }, { a: '吃过 (chī guo)', b: T('já comeu alguma vez') }, { a: '没吃 (méi chī)', b: T('não comeu') }, { a: '不吃 (bù chī)', b: T('não quer comer') }], answer: [0, 1, 2, 3], explanation: T('{了} (le) e {过} (guo) vêm depois do verbo; as negações vêm antes.') },
  ],
};
