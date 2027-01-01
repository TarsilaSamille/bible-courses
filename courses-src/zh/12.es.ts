import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Lugar: {在} (zài), {从} (cóng) y {里} (lǐ)'),
  subtitle: T('在世界 · 在山上 · 从天上'),
  section: T('La frase'),
  bibleRef: ['JHN.1.5', 'JHN.1.10', 'JHN.1.14', 'MAT.6.9'],
  body: C(`{在} (zài) dice dónde está alguien o algo. Puede ser el verbo de la frase o una preposición.

## Como verbo

{他在世界} (tā zài shìjiè) «él estaba en el mundo» (Juan 1:10; hoy se dice {在世界上} (zài shìjiè shàng)). Es nuestro «estar en», en una sola palabra; no se añade {是} (shì).

## Antes de otro verbo

El lugar de la acción va antes del verbo: {他在家吃饭} (tā zài jiā chī fàn) «él come en casa».

## Después de algunos verbos

Con verbos de posición, como «vivir» y «sentarse», {在} (zài) puede ir después, y muestra dónde se queda uno: {住在我们中间} (zhù zài wǒmen zhōngjiān) «habitó entre nosotros», {坐在地上} (zuò zài dìshàng) «sentado en el suelo».

## Dentro, encima, en medio

El nombre recibe al final una palabra que dice la parte: {里} (lǐ) «dentro», {上} (shàng) «encima», {下} (xià) «debajo», {中} (zhōng) «en medio», {前} (qián) «delante», {外} (wài) «fuera». {在黑暗里} (zài hēi'àn lǐ) «en las tinieblas»; {在山上} (zài shānshàng) «en el monte». La preposición va antes y esa palabra va después: el nombre queda en medio.

## De dónde

{从} (cóng) es «de, desde»: {他从山上来} (tā cóng shānshàng lái) «él viene del monte».`),
  vocab: [
    V('在', '在', 'estar en; en (zài)'),
    V('从', '从', 'de, desde (cóng)'),
    V('里', '里', 'dentro (lǐ)'),
    V('上', '上', 'encima (shàng)'),
    V('下', '下', 'debajo (xià)'),
    V('中', '中', 'en medio (zhōng)'),
    V('前', '前', 'delante; antes (qián)'),
    V('外', '外', 'fuera (wài)'),
    V('中间', '中间', 'entre, en medio (zhōngjiān)'),
    V('坐', '坐', 'sentarse (zuò)'),
    V('天上', '天上', 'en el cielo (tiānshàng)'),
    V('父', '父', 'padre (fù)'),
  ],
  rules: [
    { n: '1', text: T('Lugar de la acción: {在} (zài) + lugar + verbo.') },
    { n: '2', text: T('{在} (zài) + nombre + {里} (lǐ), {上} (shàng), {中} (zhōng)…: el nombre queda en medio.') },
    { n: '3', text: T('{从} (cóng) + lugar + {来} (lái): venir de un lugar.') },
  ],
  notes: [
    { label: T('Nombres de ciudad'), text: T('Con nombres propios de lugar no se usa {里} (lǐ): basta {在} (zài) y el nombre de la ciudad o del país.') },
  ],
  examples: [
    { text: '光照在黑暗里', translit: 'Guāng zhào zài hēi\'àn lǐ', gloss: T('La luz brilla en las tinieblas.') },
    { text: '他在世界，世界也是借着他造的', translit: 'Tā zài shìjiè, shìjiè yě shì jièzhe tā zào de', gloss: T('Él estaba en el mundo, y el mundo fue hecho por medio de él.') },
    { text: '道成了肉身，住在我们中间', translit: 'Dào chéng le ròushēn, zhù zài wǒmen zhōngjiān', gloss: T('La Palabra se hizo carne y habitó entre nosotros.') },
    { text: '我们在天上的父', translit: 'Wǒmen zài tiānshàng de Fù', gloss: T('Padre nuestro que estás en el cielo') },
  ],
  tables: [
    { caption: T('El nombre en medio'), head: [T('Preposición'), T('Nombre'), T('Parte'), T('Sentido')], rows: [['在 (zài)', '黑暗 (hēi\'àn)', '里 (lǐ)', T('en las tinieblas')], ['在 (zài)', '山 (shān)', '上 (shàng)', T('en el monte')], ['在 (zài)', '树 (shù)', '下 (xià)', T('debajo del árbol')], ['在 (zài)', '门 (mén)', '外 (wài)', T('fuera de la puerta')], ['从 (cóng)', '天 (tiān)', '上 (shàng)', T('del cielo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Él come en casa» es:'), options: [T('他在家吃饭 (tā zài jiā chī fàn)'), T('他吃饭在家 (tā chī fàn zài jiā)'), T('在他家饭吃 (zài tā jiā fàn chī)')], answer: 0, explanation: T('El lugar de la acción va antes del verbo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa Juan 1:5: «光照___黑暗里» («la luz brilla en las tinieblas»).'), answer: '在', hint: T('La palabra que indica dónde.'), explanation: T('{在} (zài) y {里} (lǐ) rodean el nombre: en… dentro.') },
    { kind: 'choose', prompt: T('¿Qué hace {上} (shàng) en {在山上} (zài shānshàng)?'), options: [T('dice en qué parte del lugar'), T('niega la frase'), T('marca el plural de 山 (shān)')], answer: 0, explanation: T('{上} (shàng) quiere decir «encima» y va después del nombre del lugar.') },
    { kind: 'match', prompt: T('Une la expresión con su sentido.'), pairs: [{ a: '在黑暗里 (zài hēi\'àn lǐ)', b: T('en las tinieblas') }, { a: '在天上 (zài tiānshàng)', b: T('en el cielo') }, { a: '从天上 (cóng tiānshàng)', b: T('del cielo') }, { a: '在我们中间 (zài wǒmen zhōngjiān)', b: T('entre nosotros') }], answer: [0, 1, 2, 3], explanation: T('{在} (zài) es quedarse en un lugar; {从} (cóng) es el punto de partida.') },
  ],
};
