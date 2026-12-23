import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Verbos de movimento'),
  subtitle: T('идти — ходить, нести — носить'),
  section: T('O verbo: presente e aspecto'),
  bibleRef: ['MAT.11.28', 'JHN.5.8', 'PSA.22.2'],
  body: C(`O russo distingue ir a pé de ir de veículo ou montado. E distingue também uma ida só de um ir e vir.

## Uma direção ou muitas

{идти} é ir a pé numa direção, neste momento: {я иду домой} «estou indo para casa». {ходить} é andar, ir e voltar, ir com frequência: {я хожу в храм каждый день} «vou ao templo todos os dias». Os dois são imperfectivos.

O mesmo contraste aparece em {ехать} e {ездить} «ir de veículo», {нести} e {носить} «levar na mão», {вести} e {водить} «conduzir».

## Com prefixo

Um prefixo diz para onde: {при-} chegada, {у-} partida, {в-} ou {во-} entrada, {вы-} saída. Com ele, a família de {идти} vira perfectiva e a de {ходить} dá o par imperfectivo: {прийти}, {приходить} «chegar, vir».

## O passado

{идти} faz {шёл}, {шла}, {шло}, {шли}. Com prefixo: {он пришёл} «ele veio», {она ушла} «ela foi embora», {они вошли} «eles entraram».`),
  vocab: [
    V('ходить', 'ходить', 'andar; ir e voltar'),
    V('ехать', 'ехать', 'ir (de veículo, montado)'),
    V('нести', 'нести', 'levar na mão'),
    V('вести', 'вести', 'conduzir (numa direção)'),
    V('водить', 'водить', 'conduzir (habitualmente)'),
    V('прийти', 'прийти', 'vir, chegar'),
    V('войти', 'войти', 'entrar'),
    V('выйти', 'выйти', 'sair'),
    V('домой', 'домой', 'para casa'),
    V('постель', 'постель', 'leito, cama'),
  ],
  rules: [
    { n: '1', text: T('{идти}: a pé, numa direção. {ходить}: andar, ir e voltar, ir sempre.') },
    { n: '2', text: T('Prefixo + {идти}: perfectivo, com direção: {прийти}, {уйти}, {войти}, {выйти}.') },
    { n: '3', text: T('Passado de {идти}: {шёл}, {шла}, {шло}, {шли}.') },
  ],
  notes: [
    { label: T('Entrar em'), text: T('{войти} pede {в} com acusativo, porque é movimento: {войти в дом} «entrar na casa». A preposição repete a ideia do prefixo.') },
  ],
  examples: [
    { text: 'Придите ко Мне все', translit: 'Pridite ko Mne vse', gloss: T('Vinde a mim todos.') },
    { text: 'встань, возьми постель твою и ходи', translit: 'vstan’, voz’mi postel’ tvoyu i khodi', gloss: T('Levanta-te, toma o teu leito e anda.') },
    { text: 'водит меня к водам тихим', translit: 'vodit menya k vodam tikhim', gloss: T('Conduz-me a águas tranquilas.') },
  ],
  tables: [
    { caption: T('Uma direção e muitas'), head: [T('Uma direção'), T('Muitas, hábito'), T('Sentido')], rows: [['идти', 'ходить', T('ir a pé')], ['ехать', 'ездить', T('ir de veículo')], ['нести', 'носить', T('levar na mão')], ['вести', 'водить', T('conduzir')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Vou ao templo todos os dias (e volto)»:'), options: [T('Я шёл в храм каждый день.'), T('Я хожу в храм каждый день.'), T('Я иду домой.')], answer: 1, explanation: T('Hábito de ir e voltar pede {ходить}. {шёл} é passado, e {домой} é «para casa».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {идти} no presente: «Они сейчас ___ домой» («Eles estão indo para casa agora»).'), answer: 'идут', hint: T('O final é o de {живут}.'), explanation: T('{идти} é da primeira conjugação: {они идут}.') },
    { kind: 'choose', prompt: T('O que diz o prefixo em {он вышел}?'), options: [T('chegada'), T('saída'), T('entrada')], answer: 1, explanation: T('{вы-} é o movimento de dentro para fora; {при-} é chegada e {во-} entrada.') },
    { kind: 'match', prompt: T('Ligue o verbo ao sentido.'), pairs: [{ a: 'идти', b: T('ir a pé') }, { a: 'ехать', b: T('ir de veículo') }, { a: 'нести', b: T('levar na mão') }, { a: 'вести', b: T('conduzir alguém') }], answer: [0, 1, 2, 3], explanation: T('O russo escolhe o verbo conforme o modo de se mover ou de levar.') },
  ],
};
