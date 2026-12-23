import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('Verbos en pareja: abrir y abrirse'),
  subtitle: T('出す (dasu), 出る (deru)'),
  section: T('El verbo'),
  bibleRef: ['LUK.15.24', 'JHN.11.43', 'MAT.8.25'],
  body: C(`Muchos verbos japoneses vienen en parejas parecidas. Uno necesita objeto, es decir, algo que recibe la acción. El otro cuenta lo que ocurre solo.

## Con objeto

Alguien hace algo a una cosa, marcada con {を} (o): {戸を開ける} (to o akeru) «abrir la puerta».

## Sin objeto

La propia cosa es el centro y lleva {が} (ga): {戸が開く} (to ga aku) «la puerta se abre». En español muchas veces usamos el mismo verbo con «se»; en japonés el verbo es otro.

## Otras parejas

{出す} (dasu) «sacar» y {出る} (deru) «salir». {入れる} (ireru) «meter» y {入る} (hairu) «entrar». {始める} (hajimeru) «empezar algo» y {始まる} (hajimaru) «tener comienzo». {起こす} (okosu) «despertar a alguien» y {起きる} (okiru) «levantarse».

## Una pista

Si el verbo termina en {す} (su), casi siempre pide objeto.

## {を} (o) con camino

Con verbos de movimiento, {を} marca el lugar por donde se pasa o de donde se sale: {道を歩く} (michi o aruku) «andar por el camino». Ahí no hay cosa que reciba la acción.`),
  vocab: [
    V('戸', '戸', 'to, puerta'),
    V('開ける', '開ける', 'akeru, abrir algo'),
    V('開く', '開く', 'aku, abrirse'),
    V('出す', '出す', 'dasu, sacar'),
    V('出る', '出る', 'deru, salir'),
    V('始める', '始める', 'hajimeru, empezar algo'),
    V('始まる', '始まる', 'hajimaru, tener comienzo'),
    V('起こす', '起こす', 'okosu, despertar a alguien'),
    V('起きる', '起きる', 'okiru, levantarse, despertarse'),
    V('歩く', '歩く', 'aruku, andar'),
  ],
  rules: [
    { n: '1', text: T('Con objeto: cosa + {を} (o) + verbo.') },
    { n: '2', text: T('Sin objeto: cosa + {が} (ga) + el otro verbo de la pareja.') },
    { n: '3', text: T('Verbo en {す} (su): casi siempre con objeto.') },
  ],
  notes: [
    { label: T('Tres maneras de «ver»'), text: T('{見る} (miru) es «ver, mirar» y lleva {を} (o). {見える} (mieru) es «ser visible, poder ver»: {山が見える} (yama ga mieru) «se ve el monte». {見せる} (miseru) es «mostrar».') },
  ],
  examples: [
    { text: '祝宴がはじまった', translit: 'Shukuen ga hajimatta.', gloss: T('El banquete empezó.') },
    { text: 'ラザロよ、出てきなさい', translit: 'Razaro yo, dete kinasai.', gloss: T('¡Lázaro, sal fuera!') },
    { text: 'イエスを起し', translit: 'Iesu o okoshi.', gloss: T('Despertaron a Jesús.') },
    { text: '戸を開ける。戸が開く。', translit: 'To o akeru. To ga aku.', gloss: T('Alguien abre la puerta. La puerta se abre.') },
  ],
  tables: [
    { caption: T('Parejas de verbos'), head: [T('Con を (o)'), T('Sentido'), T('Con が (ga)'), T('Sentido')], rows: [['開ける (akeru)', T('abrir algo'), '開く (aku)', T('abrirse')], ['出す (dasu)', T('sacar'), '出る (deru)', T('salir')], ['入れる (ireru)', T('meter'), '入る (hairu)', T('entrar')], ['始める (hajimeru)', T('empezar algo'), '始まる (hajimaru)', T('tener comienzo')], ['起こす (okosu)', T('despertar a alguien'), '起きる (okiru)', T('levantarse')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «el niño sale»?'), options: [T('子供を出す (kodomo o dasu)'), T('子供が出す (kodomo ga dasu)'), T('子供が出る (kodomo ga deru)')], answer: 2, explanation: T('El niño hace el movimiento y nada recibe la acción: {出る} (deru) con {が} (ga).') },
  exercises: [
    { kind: 'fill', prompt: T('«Sacar el agua»: {水} (mizu) ___ {出す} (dasu). Una letra de hiragana.'), answer: 'を', hint: T('El verbo termina en {す} (su).'), explanation: T('{出す} (dasu) pide objeto, y el objeto lleva {を} (o).') },
    { kind: 'choose', prompt: T('¿Cómo se dice «el banquete empezó»? {祝宴} (shukuen) es «banquete».'), options: [T('祝宴が始めた (shukuen ga hajimeta)'), T('祝宴を始まった (shukuen o hajimatta)'), T('祝宴が始まった (shukuen ga hajimatta)')], answer: 2, explanation: T('El banquete tiene comienzo por sí solo: {始まる} (hajimaru) con {が} (ga).') },
    { kind: 'match', prompt: T('Une el verbo con su sentido.'), pairs: [{ a: '開ける (akeru)', b: T('abrir algo') }, { a: '開く (aku)', b: T('abrirse') }, { a: '入れる (ireru)', b: T('meter') }, { a: '入る (hairu)', b: T('entrar') }], answer: [0, 1, 2, 3], explanation: T('En cada pareja, el primero pide objeto con {を} (o).') },
  ],
};
