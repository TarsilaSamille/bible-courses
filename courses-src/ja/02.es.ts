import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('Qué es un kanji'),
  subtitle: T('木 (ki), 林 (hayashi), 森 (mori)'),
  section: T('Kanji'),
  bibleRef: ['MAT.5.14', 'GEN.1.2'],
  body: C(`Un {kanji} es un dibujo que guarda un sentido. La lectura, es decir, el sonido, se aprende junto con cada palabra.

## Dibujos simples

Algunos nacieron de figuras: {山} (yama) «monte», {木} (ki) «árbol», {口} (kuchi) «boca», {日} (hi) «sol, día».

## Dibujos sumados

Dos árboles hacen {林} (hayashi) «arboleda»; tres hacen {森} (mori) «bosque».

## Pistas dentro del kanji

Muchos kanji tienen una parte que da el tema y otra que recuerda un sonido. Las tres gotas {氵} hablan de agua, como en {海} (umi) «mar». La parte {言} habla de palabra, como en {話す} (hanasu) «hablar». La pista ayuda, pero no garantiza el sentido.

## Kanji con cola

En los verbos, el final de la palabra va en {hiragana}: {信じる} (shinjiru) «creer». Esa cola es la que cambia cuando el verbo cambia.

## Letritas arriba

Muchas Biblias ponen la lectura en {hiragana} pequeño junto al kanji. Esa ayuda se llama {ふりがな} (furigana).`),
  vocab: [
    V('山', '山', 'yama, monte'),
    V('木', '木', 'ki, árbol'),
    V('林', '林', 'hayashi, arboleda'),
    V('口', '口', 'kuchi, boca'),
    V('日', '日', 'hi, sol, día'),
    V('海', '海', 'umi, mar'),
    V('水', '水', 'mizu, agua'),
    V('町', '町', 'machi, ciudad'),
    V('話す', '話す', 'hanasu, hablar'),
    V('信じる', '信じる', 'shinjiru, creer'),
  ],
  rules: [
    { n: '1', text: T('El kanji da el sentido; la lectura se aprende con la palabra.') },
    { n: '2', text: T('Una parte del kanji puede indicar el tema: {氵} es agua.') },
    { n: '3', text: T('La cola en {hiragana} muestra la terminación del verbo.') },
  ],
  notes: [
    { label: T('Cuántos son'), text: T('La lista oficial de uso común tiene 2136 kanji. Empieza por los que más se repiten en tu texto: {神} (kami) «Dios», {人} (hito) «persona», {言う} (iu) «decir».') },
  ],
  examples: [
    { text: '山の上にある町', translit: 'Yama no ue ni aru machi.', gloss: T('Una ciudad que está sobre un monte.') },
    { text: '水のおもて', translit: 'Mizu no omote.', gloss: T('La superficie del agua.') },
    { text: '木、林、森', translit: 'ki, hayashi, mori.', gloss: T('Árbol, arboleda, bosque.') },
  ],
  tables: [
    { caption: T('Partes que dan el tema'), head: [T('Parte'), T('Tema'), T('Ejemplo')], rows: [['氵', T('agua'), T('海 (umi) mar')], ['言', T('palabra'), T('話す (hanasu) hablar')], ['木', T('árbol'), T('林 (hayashi) arboleda')], ['亻', T('persona'), T('信じる (shinjiru) creer')]] },
  ],
  exercise: { kind: 'choose', prompt: T('La parte {氵}, a la izquierda de {海} (umi), ¿qué tema indica?'), options: [T('árbol'), T('palabra'), T('agua')], answer: 2, explanation: T('Las tres gotas aparecen en kanji ligados al agua.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe el kanji de «arboleda», que se lee hayashi: ___'), answer: ['林', 'はやし'], hint: T('Un solo kanji: el mismo dibujo aparece dos veces.'), explanation: T('{林} (hayashi) junta dos árboles, {木} (ki).') },
    { kind: 'choose', prompt: T('En {信じる} (shinjiru), ¿qué parte cambia cuando el verbo cambia?'), options: [T('el kanji'), T('ninguna'), T('el final en hiragana')], answer: 2, explanation: T('El kanji queda fijo y guarda el sentido; la cola lleva la terminación.') },
    { kind: 'match', prompt: T('Une el kanji con su sentido.'), pairs: [{ a: '山 (yama)', b: T('monte') }, { a: '口 (kuchi)', b: T('boca') }, { a: '海 (umi)', b: T('mar') }, { a: '日 (hi)', b: T('sol, día') }], answer: [0, 1, 2, 3], explanation: T('{山}, {口} y {日} nacieron de figuras; {海} lleva la parte del agua.') },
  ],
};
