import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Contar con clasificadores'),
  subtitle: T('一个人 · 一本书 · 五个饼'),
  section: T('Números y tiempo'),
  bibleRef: ['MAT.14.17', 'PSA.1.3', 'LUK.15.11'],
  body: C(`Entre el número y el nombre, el chino pone una palabra pequeña, el clasificador. Se parece a «hojas» en «dos hojas de papel», pero en chino casi todo nombre contado pide uno.

## Los números del 1 al 10

{一} (yī), {二} (èr), {三} (sān), {四} (sì), {五} (wǔ), {六} (liù), {七} (qī), {八} (bā), {九} (jiǔ), {十} (shí). Después de diez se suma: {十二} (shí'èr) es doce. Antes de diez se multiplica: {二十} (èrshí) es veinte, {二十三} (èrshísān) es veintitrés.

## El orden

Número + clasificador + nombre: {一个人} (yī gè rén) «una persona», {五个饼} (wǔ gè bǐng) «cinco panes». El nombre no cambia en plural.

## Los más útiles

{个} (gè) es el general y sirve para personas y muchas cosas. {位} (wèi) es para personas, con respeto: {一位先生} (yī wèi xiānsheng) «un señor». {本} (běn) es para libros: {一本书} (yī běn shū). {条} (tiáo) es para cosas largas: {一条鱼} (yī tiáo yú) «un pez», {一条路} (yī tiáo lù) «un camino». {只} (zhī) es para muchos animales: {一只羊} (yī zhī yáng) «una oveja». {棵} (kē) es para plantas: {一棵树} (yī kē shù) «un árbol».

## Dos

Ante un clasificador, «dos» es {两} (liǎng), no {二} (èr): {两个人} (liǎng gè rén) «dos personas».`),
  vocab: [
    V('个', '个', 'clasificador general (gè)'),
    V('位', '位', 'clasificador de personas (respeto) (wèi)'),
    V('本', '本', 'clasificador de libros (běn)'),
    V('条', '条', 'clasificador de cosas largas (tiáo)'),
    V('只', '只', 'clasificador de animales (zhī)'),
    V('棵', '棵', 'clasificador de plantas (kē)'),
    V('两', '两', 'dos (al contar) (liǎng)'),
    V('书', '书', 'libro (shū)'),
    V('饼', '饼', 'pan plano (bǐng)'),
    V('鱼', '鱼', 'pez (yú)'),
    V('羊', '羊', 'oveja (yáng)'),
    V('树', '树', 'árbol (shù)'),
  ],
  rules: [
    { n: '1', text: T('Número + clasificador + nombre.') },
    { n: '2', text: T('El nombre queda igual en singular y plural.') },
    { n: '3', text: T('«Dos» ante clasificador es {两} (liǎng).') },
  ],
  notes: [
    { label: T('En la duda, {个} (gè)'), text: T('Cuando no sepas el clasificador de un nombre, usa {个} (gè). Puede no ser el mejor, pero suele entenderse. Atención también a {只} (zhī): leído zhǐ, en otro tono, es «solo, solamente».') },
  ],
  examples: [
    { text: '我们这里只有五个饼，两条鱼。', translit: 'Wǒmen zhèlǐ zhǐ yǒu wǔ gè bǐng, liǎng tiáo yú.', gloss: T('Aquí solo tenemos cinco panes y dos peces.') },
    { text: '他要像一棵树栽在溪水旁', translit: 'Tā yào xiàng yī kē shù zāi zài xīshuǐ páng', gloss: T('Será como un árbol plantado junto al arroyo.') },
    { text: '一个人有两个儿子。', translit: 'Yī gè rén yǒu liǎng gè érzi.', gloss: T('Un hombre tenía dos hijos.') },
  ],
  tables: [
    { caption: T('Clasificadores'), head: [T('Clasificador'), T('Para'), T('Ejemplo'), T('Sentido')], rows: [['个 (gè)', T('general'), '一个人 (yī gè rén)', T('una persona')], ['本 (běn)', T('libros'), '一本书 (yī běn shū)', T('un libro')], ['条 (tiáo)', T('cosas largas'), '一条鱼 (yī tiáo yú)', T('un pez')], ['只 (zhī)', T('animales'), '一只羊 (yī zhī yáng)', T('una oveja')], ['棵 (kē)', T('plantas'), '一棵树 (yī kē shù)', T('un árbol')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Dos personas» es:'), options: [T('二个人 (èr gè rén)'), T('两人个 (liǎng rén gè)'), T('两个人 (liǎng gè rén)')], answer: 2, explanation: T('Ante clasificador se usa {两} (liǎng), y el clasificador va entre el número y el nombre.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon el clasificador propio de libros: «一___书» («un libro»).'), answer: '本', hint: T('Parece «árbol» con una rayita abajo.'), explanation: T('Los libros se cuentan con {本} (běn).') },
    { kind: 'choose', prompt: T('¿Qué número es {二十三} (èrshísān)?'), options: [T('203'), T('32'), T('23')], answer: 2, explanation: T('Dos dieces más tres: {二十} (èrshí) y {三} (sān).') },
    { kind: 'match', prompt: T('Une el clasificador con el nombre que combina.'), pairs: [{ a: '一位 (yī wèi)', b: '先生 (xiānsheng)' }, { a: '一条 (yī tiáo)', b: '鱼 (yú)' }, { a: '一只 (yī zhī)', b: '羊 (yáng)' }, { a: '一棵 (yī kē)', b: '树 (shù)' }], answer: [0, 1, 2, 3], explanation: T('{位} (wèi) muestra respeto por personas; {条} (tiáo), {只} (zhī) y {棵} (kē) van con peces, ovejas y árboles.') },
  ],
};
