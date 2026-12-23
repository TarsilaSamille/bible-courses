import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Los caracteres'),
  subtitle: T('人 · 口 · 日 · 木 · 明'),
  section: T('Escritura y sonidos'),
  bibleRef: ['JHN.1.4', 'MAT.5.14'],
  body: C(`El chino se escribe con caracteres. En general, cada carácter vale una sílaba y tiene un sentido: {人} (rén) «persona», {口} (kǒu) «boca», {日} (rì) «sol, día», {木} (mù) «árbol, madera». El dibujo no dice con exactitud cómo se lee, y por eso cada carácter se aprende junto con su sonido.

## Los trazos

Un trazo es una línea hecha sin levantar el lápiz. {人} (rén) tiene dos trazos y {木} (mù) tiene cuatro. {口} (kǒu) tiene tres: el lado de arriba y el lado derecho son un solo trazo, doblado.

Se escribe de arriba abajo y de izquierda a derecha. Cuando dos líneas se cruzan, la horizontal suele ir primero, como en {十} (shí) «diez».

## Las partes

Muchos caracteres están hechos de otros. {明} (míng) «claro» une {日} (rì) y {月} (yuè) «luna». {休} (xiū) «descansar» une {木} (mù) y {亻}, la forma estrecha de {人} (rén).

## Sentido y sonido

En gran parte de los caracteres, un lado sugiere el sentido y el otro sugiere el sonido. En {妈} (mā) «madre», {女} (nǚ) «mujer» da el sentido y {马} (mǎ) «caballo» presta solo el sonido. La parte por la que el diccionario clasifica el carácter se llama radical: en {妈} (mā) es {女} (nǚ).`),
  vocab: [
    V('人', '人', 'persona (rén)'),
    V('口', '口', 'boca (kǒu)'),
    V('日', '日', 'sol, día (rì)'),
    V('月', '月', 'luna, mes (yuè)'),
    V('木', '木', 'árbol, madera (mù)'),
    V('水', '水', 'agua (shuǐ)'),
    V('火', '火', 'fuego (huǒ)'),
    V('山', '山', 'monte (shān)'),
    V('女', '女', 'mujer, femenino (nǚ)'),
    V('明', '明', 'claro, brillante (míng)'),
  ],
  rules: [
    { n: '1', text: T('En general, un carácter vale una sílaba.') },
    { n: '2', text: T('Orden de los trazos: de arriba abajo, de izquierda a derecha.') },
    { n: '3', text: T('El radical es la parte que clasifica el carácter en el diccionario.') },
  ],
  notes: [
    { label: T('Simplificado y tradicional'), text: T('Algunos caracteres tienen dos formas. «Puerta» es {门} (mén) en la escritura simplificada, usada en China continental, y {門} (mén) en la tradicional, usada en Taiwán y Hong Kong. El sonido y el sentido son los mismos.') },
  ],
  examples: [
    { text: '这生命就是人的光', translit: 'Zhè shēngmìng jiù shì rén de guāng', gloss: T('Esta vida es la luz de las personas.') },
    { text: '你们是世上的光。', translit: 'Nǐmen shì shìshàng de guāng.', gloss: T('Vosotros sois la luz del mundo.') },
    { text: '山 · 水 · 火', translit: 'shān · shuǐ · huǒ', gloss: T('monte, agua, fuego') },
  ],
  tables: [
    { caption: T('Caracteres hechos de partes'), head: [T('Carácter'), T('Partes'), 'Pinyin', T('Sentido')], rows: [['明', '日 + 月', 'míng', T('claro')], ['休', '亻 + 木', 'xiū', T('descansar')], ['林', '木 + 木', 'lín', T('bosque')], ['好', '女 + 子', 'hǎo', T('bueno')], ['妈', '女 + 马', 'mā', T('madre')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En {妈} (mā), ¿qué parte sugiere el sonido?'), options: [T('女 (nǚ)'), T('马 (mǎ)'), T('口 (kǒu)')], answer: 1, explanation: T('{马} (mǎ) se lee casi como {妈} (mā); {女} (nǚ) da el sentido, porque una madre es mujer.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe en chino el carácter que significa «bueno»: ___'), answer: '好', hint: T('Tiene dos partes; la de la izquierda es «mujer».'), explanation: T('{好} (hǎo) está hecho de {女} (nǚ) y {子} (zǐ).') },
    { kind: 'choose', prompt: T('{日} (rì) es {口} (kǒu) con una línea horizontal más en el medio. ¿Cuántos trazos tiene?'), options: [T('3'), T('4'), T('5')], answer: 1, explanation: T('{口} (kǒu) tiene tres trazos, porque la esquina superior derecha se hace sin levantar el lápiz. Con uno más, son cuatro.') },
    { kind: 'match', prompt: T('Une el carácter con su sentido.'), pairs: [{ a: '山', b: T('monte') }, { a: '水', b: T('agua') }, { a: '火', b: T('fuego') }, { a: '口', b: T('boca') }], answer: [0, 1, 2, 3], explanation: T('Estos cuatro aparecen también como parte de muchos otros caracteres.') },
  ],
};
