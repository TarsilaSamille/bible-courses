import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('O perfeito'),
  subtitle: T('I have seen, he had seen'),
  section: T('O verbo'),
  bibleRef: ['JHN.14.9', 'ROM.3.23', '2TI.4.7'],
  body: C(`O perfeito liga um fato passado a outro momento. Forma-se com {have} + particípio.

## O perfeito presente

{I have seen the Lord} «eu vi o Senhor»: o fato é passado, mas importa agora. Não se diz quando. Com {he}, {she} e {it}, usa-se {has}: {he has come} «ele veio».

Se há um momento terminado, como {yesterday} «ontem», usa-se o passado simples: {I saw him yesterday}.

O português diz «vi» nos dois casos. E cuidado: {I have seen} não é «tenho visto», que em português indica repetição.

## Algo que continua

Com {for} «há, durante» ou {since} «desde», o perfeito diz que algo ainda dura: {I have lived here for ten years} «moro aqui há dez anos». O português usa o presente; o inglês, não.

## O perfeito passado

{had} + particípio fala do que aconteceu antes de outro fato passado: {when he came, they had gone} «quando ele chegou, eles já tinham ido».

## been e gone

{he has gone to Rome}: foi e está lá. {he has been to Rome}: foi e voltou.`),
  vocab: [
    V('seen', 'see', 'visto'),
    V('gone', 'go', 'ido'),
    V('been', 'be', 'sido, estado'),
    V('kept', 'keep', 'guardado'),
    V('fought', 'fight', 'combatido'),
    V('since', 'since', 'desde'),
    V('for', 'for', 'há, durante'),
    V('yesterday', 'yesterday', 'ontem'),
    V('sin', 'sin', 'pecar'),
    V('faith', 'faith', 'fé'),
  ],
  rules: [
    { n: '1', text: T('Perfeito: {have} ou {has} + particípio.') },
    { n: '2', text: T('Momento terminado ({yesterday}) pede passado simples.') },
    { n: '3', text: T('{for} + duração, {since} + ponto de partida.') },
  ],
  notes: [
    { label: T('is risen, is come'), text: T('Na KJV, verbos de movimento ou mudança podem usar {be} no perfeito: {The Lord is risen}. Hoje se diz {has risen}. O sentido é «ressuscitou».') },
  ],
  examples: [
    { text: 'he that hath seen me hath seen the Father', gloss: T('Quem me viu, viu o Pai.') },
    { text: 'For all have sinned', gloss: T('Porque todos pecaram.') },
    { text: 'I have finished my course, I have kept the faith', gloss: T('Terminei a minha carreira, guardei a fé.') },
    { text: 'She had prayed before they came.', gloss: T('Ela tinha orado antes de eles chegarem.') },
  ],
  tables: [
    { caption: T('Passado, perfeito e perfeito passado'), head: [T('Tempo'), T('Forma'), T('Quando')], rows: [[T('passado simples'), 'I saw', T('momento terminado')], [T('perfeito presente'), 'I have seen', T('passado que importa agora')], [T('perfeito passado'), 'I had seen', T('antes de outro passado')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('I have seen him yesterday.'), T('I have saw him yesterday.'), T('I saw him yesterday.')], answer: 2, explanation: T('{yesterday} é um momento terminado e pede o passado simples.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {see}: «I have ___ the light» («Eu vi a luz»).'), answer: 'seen', hint: T('Depois de {have} vem o particípio.'), explanation: T('{saw} é o passado simples; o particípio que acompanha {have} é {seen}.') },
    { kind: 'choose', prompt: T('{He has gone to Rome} significa que ele:'), options: [T('foi e já voltou'), T('irá um dia'), T('foi e está lá')], answer: 2, explanation: T('{gone} diz que a pessoa partiu; para quem voltou, usa-se {been}.') },
    { kind: 'match', prompt: T('Ligue o começo ao fim.'), pairs: [{ a: 'He has lived here', b: 'since last year' }, { a: 'He moved here', b: 'in 2010' }, { a: 'He had lived there', b: 'before he moved here' }], answer: [0, 1, 2], explanation: T('{since} acompanha o que ainda dura, {in 2010} é momento terminado, e {had} fala do que veio antes.') },
  ],
};
