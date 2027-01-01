import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Lugar: {在} (zài), {从} (cóng) e {里} (lǐ)'),
  subtitle: T('在世界 · 在山上 · 从天上'),
  section: T('A frase'),
  bibleRef: ['JHN.1.5', 'JHN.1.10', 'JHN.1.14', 'MAT.6.9'],
  body: C(`{在} (zài) diz onde alguém ou algo está. Pode ser o verbo da frase ou uma preposição.

## Como verbo

{他在世界} (tā zài shìjiè) «ele estava no mundo» (João 1.10; hoje se diz {在世界上} (zài shìjiè shàng)). É o nosso «estar em», numa palavra só; não se junta {是} (shì).

## Antes de outro verbo

O lugar da ação vem antes do verbo: {他在家吃饭} (tā zài jiā chī fàn) «ele come em casa».

## Depois de alguns verbos

Com verbos de posição, como «morar» e «sentar», {在} (zài) pode vir depois, e mostra onde se fica: {住在我们中间} (zhù zài wǒmen zhōngjiān) «morou entre nós», {坐在地上} (zuò zài dìshàng) «sentado no chão».

## Dentro, em cima, no meio

O nome recebe no fim uma palavra que diz a parte: {里} (lǐ) «dentro», {上} (shàng) «em cima», {下} (xià) «embaixo», {中} (zhōng) «no meio», {前} (qián) «diante», {外} (wài) «fora». {在黑暗里} (zài hēi'àn lǐ) «nas trevas»; {在山上} (zài shānshàng) «no monte». A preposição vem antes e essa palavra vem depois: o nome fica no meio.

## De onde

{从} (cóng) é «de, desde»: {他从山上来} (tā cóng shānshàng lái) «ele vem do monte».`),
  vocab: [
    V('在', '在', 'estar em; em (zài)'),
    V('从', '从', 'de, desde (cóng)'),
    V('里', '里', 'dentro (lǐ)'),
    V('上', '上', 'em cima (shàng)'),
    V('下', '下', 'embaixo (xià)'),
    V('中', '中', 'no meio (zhōng)'),
    V('前', '前', 'diante; antes (qián)'),
    V('外', '外', 'fora (wài)'),
    V('中间', '中间', 'entre, no meio (zhōngjiān)'),
    V('坐', '坐', 'sentar (zuò)'),
    V('天上', '天上', 'no céu (tiānshàng)'),
    V('父', '父', 'pai (fù)'),
  ],
  rules: [
    { n: '1', text: T('Lugar da ação: {在} (zài) + lugar + verbo.') },
    { n: '2', text: T('{在} (zài) + nome + {里} (lǐ), {上} (shàng), {中} (zhōng)…: o nome fica no meio.') },
    { n: '3', text: T('{从} (cóng) + lugar + {来} (lái): vir de um lugar.') },
  ],
  notes: [
    { label: T('Nomes de cidade'), text: T('Com nomes próprios de lugar não se usa {里} (lǐ): basta {在} (zài) e o nome da cidade ou do país.') },
  ],
  examples: [
    { text: '光照在黑暗里', translit: 'Guāng zhào zài hēi\'àn lǐ', gloss: T('A luz brilha nas trevas.') },
    { text: '他在世界，世界也是借着他造的', translit: 'Tā zài shìjiè, shìjiè yě shì jièzhe tā zào de', gloss: T('Ele estava no mundo, e o mundo foi feito por meio dele.') },
    { text: '道成了肉身，住在我们中间', translit: 'Dào chéng le ròushēn, zhù zài wǒmen zhōngjiān', gloss: T('A Palavra se fez carne e morou entre nós.') },
    { text: '我们在天上的父', translit: 'Wǒmen zài tiānshàng de Fù', gloss: T('Pai nosso que estás no céu') },
  ],
  tables: [
    { caption: T('O nome no meio'), head: [T('Preposição'), T('Nome'), T('Parte'), T('Sentido')], rows: [['在 (zài)', '黑暗 (hēi\'àn)', '里 (lǐ)', T('nas trevas')], ['在 (zài)', '山 (shān)', '上 (shàng)', T('no monte')], ['在 (zài)', '树 (shù)', '下 (xià)', T('debaixo da árvore')], ['在 (zài)', '门 (mén)', '外 (wài)', T('do lado de fora da porta')], ['从 (cóng)', '天 (tiān)', '上 (shàng)', T('do céu')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Ele come em casa» é:'), options: [T('他在家吃饭 (tā zài jiā chī fàn)'), T('他吃饭在家 (tā chī fàn zài jiā)'), T('在他家饭吃 (zài tā jiā fàn chī)')], answer: 0, explanation: T('O lugar da ação vem antes do verbo.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete João 1.5: «光照___黑暗里» («a luz brilha nas trevas»).'), answer: '在', hint: T('A palavra que indica onde.'), explanation: T('{在} (zài) e {里} (lǐ) cercam o nome: em… dentro.') },
    { kind: 'choose', prompt: T('O que faz {上} (shàng) em {在山上} (zài shānshàng)?'), options: [T('diz em que parte do lugar'), T('nega a frase'), T('marca o plural de 山 (shān)')], answer: 0, explanation: T('{上} (shàng) quer dizer «em cima» e vem depois do nome do lugar.') },
    { kind: 'match', prompt: T('Ligue a expressão ao sentido.'), pairs: [{ a: '在黑暗里 (zài hēi\'àn lǐ)', b: T('nas trevas') }, { a: '在天上 (zài tiānshàng)', b: T('no céu') }, { a: '从天上 (cóng tiānshàng)', b: T('do céu') }, { a: '在我们中间 (zài wǒmen zhōngjiān)', b: T('entre nós') }], answer: [0, 1, 2, 3], explanation: T('{在} (zài) é ficar em um lugar; {从} (cóng) é o ponto de partida.') },
  ],
};
