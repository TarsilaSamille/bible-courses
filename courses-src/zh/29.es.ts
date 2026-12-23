import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Números grandes: {百} (bǎi), {千} (qiān), {万} (wàn)'),
  subtitle: T('五千 · 十四万四千 · 十分之一'),
  section: T('Números y tiempo'),
  bibleRef: ['GEN.5.5', 'MRK.6.44', 'REV.7.4', 'LUK.18.12'],
  body: C(`Hasta mil, el chino cuenta como nosotros. La diferencia empieza en diez mil.

## Las posiciones

{百} (bǎi) es cien, {千} (qiān) es mil, {万} (wàn) es diez mil. Se pone el número antes de cada posición: {三百} (sānbǎi) «300», {五千} (wǔqiān) «5000», {九百三十} (jiǔbǎi sānshí) «930».

## El grupo de diez mil

El español agrupa de mil en mil; el chino, de diez mil en diez mil. {一万} (yīwàn) es 10 000, {十万} (shíwàn) es 100 000 («diez decenas de millar»), {一百万} (yībǎi wàn) es un millón. En Apocalipsis 7:4, {十四万四千} (shísì wàn sìqiān) es 14 × 10 000 + 4000, es decir, 144 000.

Después de {万} (wàn) viene {亿} (yì), cien millones.

## El cero en medio

Cuando falta una posición en medio, se dice {零} (líng) una vez: {一百零五} (yībǎi líng wǔ) «105», {五千零一十} (wǔqiān líng yīshí) «5010». Compara {一百一十} (yībǎi yīshí) «110», donde no falta ninguna.

## Fracciones

Se dice primero el todo y después la parte: {十分之一} (shí fēn zhī yī) es, al pie de la letra, «de diez partes, una»: un décimo.`),
  vocab: [
    V('百', '百', 'cien (bǎi)'),
    V('千', '千', 'mil (qiān)'),
    V('万', '万', 'diez mil (wàn)'),
    V('亿', '亿', 'cien millones (yì)'),
    V('零', '零', 'cero (líng)'),
    V('分之', '分之', 'divide la fracción (fēn zhī)'),
    V('约', '约', 'cerca de (yuē)'),
    V('共', '共', 'en total (gòng)'),
    V('男人', '男人', 'hombre (nánrén)'),
    V('岁', '岁', 'años de edad (suì)'),
  ],
  rules: [
    { n: '1', text: T('Número + posición: {五千} (wǔqiān) es 5 × 1000.') },
    { n: '2', text: T('Posición vacía en medio: un {零} (líng).') },
    { n: '3', text: T('Fracción: todo + {分之} (fēn zhī) + parte.') },
  ],
  notes: [
    { label: T('Muchos sin cuenta'), text: T('{万} (wàn) también quiere decir «todo tipo de»: en Juan 1:3, {万物} (wànwù) es «todas las cosas», y {万民} (wànmín) es «todos los pueblos».') },
  ],
  examples: [
    { text: '亚当共活了九百三十岁就死了。', translit: 'Yàdāng gòng huó le jiǔbǎi sānshí suì jiù sǐ le.', gloss: T('Adán vivió en total novecientos treinta años y murió.') },
    { text: '吃饼的男人共有五千。', translit: 'Chī bǐng de nánrén gòng yǒu wǔqiān.', gloss: T('Los hombres que comieron los panes eran cinco mil.') },
    { text: '受印的数目有十四万四千。', translit: 'Shòu yìn de shùmù yǒu shísì wàn sìqiān.', gloss: T('El número de los sellados era ciento cuarenta y cuatro mil.') },
    { text: '凡我所得的都捐上十分之一。', translit: 'Fán wǒ suǒ dé de dōu juān shàng shí fēn zhī yī.', gloss: T('De todo lo que gano doy la décima parte.') },
  ],
  tables: [
    { caption: T('Las posiciones'), head: [T('Chino'), 'Pinyin', T('Cifras')], rows: [['一百', 'yībǎi', '100'], ['一千', 'yīqiān', '1000'], ['一万', 'yīwàn', '10 000'], ['十万', 'shíwàn', '100 000'], ['一百万', 'yībǎi wàn', '1 000 000'], ['一亿', 'yīyì', '100 000 000']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué número es {三万} (sānwàn)?'), options: [T('3000'), T('300 000'), T('30 000')], answer: 2, explanation: T('{万} (wàn) vale diez mil, y tres veces diez mil son treinta mil.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa 105: «一百___五».'), answer: ['零', '〇'], hint: T('Falta la posición de las decenas.'), explanation: T('{零} (líng) avisa que la posición de en medio está vacía. Sin él, {一百五} (yībǎi wǔ) se entendería como 150.') },
    { kind: 'choose', prompt: T('{三分之一} (sān fēn zhī yī) es:'), options: [T('tres décimos'), T('tres y uno'), T('un tercio')], answer: 2, explanation: T('Primero el todo, tres partes; después la parte, una.') },
    { kind: 'match', prompt: T('Une el número chino con las cifras.'), pairs: [{ a: '九百三十 (jiǔbǎi sānshí)', b: '930' }, { a: '五千 (wǔqiān)', b: '5000' }, { a: '一万 (yīwàn)', b: '10 000' }, { a: '五千零一十 (wǔqiān líng yīshí)', b: '5010' }], answer: [0, 1, 2, 3], explanation: T('En el último, {零} (líng) ocupa la posición vacía de las centenas.') },
  ],
};
