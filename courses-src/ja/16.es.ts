import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Unir acciones con て (te)'),
  subtitle: T('立って (tatte), 行って (itte), 食べて (tabete)'),
  section: T('El verbo'),
  bibleRef: ['JHN.5.8', 'LUK.15.18', 'REV.3.20'],
  body: C(`En una cadena de acciones, solo el último verbo lleva el tiempo de la frase. Los anteriores quedan en la forma en {て} (te), que quiere decir más o menos «y».

## Cómo se hace

Toma el pasado y cambia {た} (ta) por {て} (te), o {だ} (da) por {で} (de): {来た} (kita) da {来て} (kite), {読んだ} (yonda) da {読んで} (yonde), {行った} (itta) da {行って} (itte).

## Una acción después de otra

{起きて歩く} (okite aruku) «levantarse y andar». El orden de los verbos sigue el orden de los hechos.

## Pedir

{て} (te) con {ください} (kudasai) es una petición: {待ってください} (matte kudasai) «espera, por favor».

## Estar haciendo

{て} (te) con {いる} (iru) muestra una acción en curso o un estado: {待っている} (matte iru) «está esperando».

## La manera literaria

Los textos escritos unen acciones también con la base de {ます} (masu), sin {ます}: {取りあげ} (toriage) «toma y…», de {取りあげる} (toriageru). Juan 5:8 usa las dos maneras en la misma frase.`),
  vocab: [
    V('立つ', '立つ', 'tatsu, ponerse de pie'),
    V('取る', '取る', 'toru, tomar'),
    V('床', '床', 'toko, lecho, camilla'),
    V('たたく', 'たたく', 'tataku, llamar, golpear'),
    V('外', '外', 'soto, fuera'),
    V('所', '所', 'tokoro, lugar'),
    V('ください', 'ください', 'kudasai, por favor, dame'),
    V('そして', 'そして', 'soshite, y, y entonces'),
  ],
  rules: [
    { n: '1', text: T('{た} (ta) pasa a {て} (te); {だ} (da) pasa a {で} (de).') },
    { n: '2', text: T('Petición: {て} (te) + {ください} (kudasai).') },
    { n: '3', text: T('Acción en curso o estado: {て} (te) + {いる} (iru).') },
  ],
  notes: [
    { label: T('La orden con {なさい} (nasai)'), text: T('{なさい} (nasai) se une a la base de {ます} (masu): {歩きます} (arukimasu) da {歩きなさい} (arukinasai) «¡anda!». Es la orden de quien tiene autoridad, como padres y maestros.') },
  ],
  examples: [
    { text: '起きて、あなたの床を取りあげ、そして歩きなさい', translit: 'Okite, anata no toko o toriage, soshite arukinasai.', gloss: T('Levántate, toma tu lecho y anda.') },
    { text: '立って、父のところへ帰って', translit: 'Tatte, chichi no tokoro e kaette.', gloss: T('Me levantaré, volveré a mi padre y…') },
    { text: 'わたしは戸の外に立って、たたいている', translit: 'Watashi wa to no soto ni tatte, tataite iru.', gloss: T('Estoy de pie fuera de la puerta y llamo.') },
  ],
  tables: [
    { caption: T('Del diccionario a て (te)'), head: [T('Diccionario'), T('Pasado'), T('Forma en て (te)')], rows: [['言う (iu)', '言った (itta)', '言って (itte)'], ['読む (yomu)', '読んだ (yonda)', '読んで (yonde)'], ['書く (kaku)', '書いた (kaita)', '書いて (kaite)'], ['話す (hanasu)', '話した (hanashita)', '話して (hanashite)'], ['見る (miru)', '見た (mita)', '見て (mite)'], ['する (suru)', 'した (shita)', 'して (shite)'], ['来る (kuru)', '来た (kita)', '来て (kite)']] },
  ],
  exercise: { kind: 'choose', prompt: T('La forma en {て} (te) de {飲む} (nomu) «beber» es:'), options: [T('飲って (notte)'), T('飲んで (nonde)'), T('飲むて (nomute)')], answer: 1, explanation: T('El pasado es {飲んだ} (nonda); {だ} (da) pasa a {で} (de).') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {行く} (iku) «ir» en la forma que une acciones, en hiragana: ___'), answer: ['いって', '行って'], hint: T('Parte del pasado, que es irregular.'), explanation: T('El pasado es {行った} (itta), y {た} (ta) pasa a {て} (te).') },
    { kind: 'choose', prompt: T('{起きて歩く} (okite aruku) quiere decir:'), options: [T('andar y después levantarse'), T('levantarse y después andar'), T('levantarse sin andar')], answer: 1, explanation: T('Los verbos unidos por {て} (te) siguen el orden de los hechos.') },
    { kind: 'match', prompt: T('Une la forma con su sentido.'), pairs: [{ a: '待ってください (matte kudasai)', b: T('espera, por favor') }, { a: '待っている (matte iru)', b: T('está esperando') }, { a: '待った (matta)', b: T('esperó') }, { a: '待たない (matanai)', b: T('no espera') }], answer: [0, 1, 2, 3], explanation: T('Todo sale del mismo verbo, {待つ} (matsu) «esperar».') },
  ],
};
