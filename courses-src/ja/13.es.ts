import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('Las dos lecturas del kanji'),
  subtitle: T('国 (kuni), 天国 (tengoku)'),
  section: T('Kanji'),
  bibleRef: ['MAT.5.3', 'MAT.6.10', 'GEN.1.1'],
  body: C(`El mismo kanji puede tener más de una lectura. Quien decide es la palabra en que está.

## De dónde vienen

Los kanji vinieron de China con su sonido, adaptado a la boca japonesa. Esa es la lectura {音} (on). El japonés ya tenía sus propias palabras y unió cada una al kanji del mismo sentido. Esa es la lectura {訓} (kun).

## Solo, en general kun

{国} (kuni) «país, reino», {水} (mizu) «agua», {人} (hito) «persona». Los verbos con cola en hiragana también usan kun, en general: {食べる} (taberu) «comer». Pero {信じる} (shinjiru) «creer» y {愛する} (aisuru) «amar» tienen lectura on.

## Juntos, en general on

Dos kanji pegados suelen tener lectura on: {天国} (tengoku) «reino de los cielos, paraíso», {聖書} (seisho) «Biblia», {食物} (shokumotsu) «alimento».

## Hay excepciones

{羊飼} (hitsujikai) «pastor» junta dos lecturas kun. {天} (ten) «cielo» aparece solo con lectura on.

## Cómo aprender

Memoriza palabras, no listas de lecturas. Después de {天国} (tengoku) y {国} (kuni), ya conoces las dos voces del mismo kanji. Al comienzo de otra palabra suena koku, como en {国民} (kokumin) «pueblo de un país».`),
  vocab: [
    V('国', '国', 'kuni, país, reino'),
    V('天国', '天国', 'tengoku, reino de los cielos'),
    V('聖書', '聖書', 'seisho, Biblia'),
    V('聖霊', '聖霊', 'seirei, Espíritu Santo'),
    V('福音', '福音', 'fukuin, evangelio'),
    V('食物', '食物', 'shokumotsu, alimento'),
    V('羊飼い', '羊飼い', 'hitsujikai, pastor'),
    V('御国', '御国', 'mikuni, el reino (de Dios)'),
    V('国民', '国民', 'kokumin, pueblo, nación'),
  ],
  rules: [
    { n: '1', text: T('Lectura on: sonido venido del chino, común en palabras de dos kanji.') },
    { n: '2', text: T('Lectura kun: palabra japonesa, común en el kanji solo y en los verbos.') },
    { n: '3', text: T('La palabra decide la lectura.') },
  ],
  notes: [
    { label: T('En el diccionario'), text: T('Los diccionarios de kanji suelen mostrar la lectura on en katakana, {コク} (koku), y la kun en hiragana, {くに} (kuni).') },
  ],
  examples: [
    { text: '天国は彼らのものである', translit: 'Tengoku wa karera no mono de aru.', gloss: T('El reino de los cielos es de ellos.') },
    { text: '御国がきますように', translit: 'Mikuni ga kimasu yō ni.', gloss: T('Que venga tu reino.') },
    { text: '国、天国、国民', translit: 'kuni, tengoku, kokumin', gloss: T('País, reino de los cielos, pueblo de un país.') },
  ],
  tables: [
    { caption: T('Un kanji, dos lecturas'), head: ['Kanji', 'kun', 'on'], rows: [[T('人 persona'), '人 (hito)', '三人 (sannin)'], [T('山 monte'), '山 (yama)', '火山 (kazan)'], [T('水 agua'), '水 (mizu)', '水曜日 (suiyōbi)'], [T('国 país'), '国 (kuni)', '天国 (tengoku)'], [T('食 comer'), '食べる (taberu)', '食物 (shokumotsu)']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {天国} (tengoku), ¿cómo se lee {国}?'), options: [T('kuni'), T('goku'), T('ten')], answer: 1, explanation: T('En esta palabra de dos kanji vale la lectura on, koku, que aquí se vuelve goku.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe en hiragana la lectura de {人} solo, «persona»: ___'), answer: 'ひと', hint: T('Es la lectura kun, de dos letras.'), explanation: T('Solo, {人} se lee hito. Las lecturas nin y jin aparecen en palabras compuestas.') },
    { kind: 'choose', prompt: T('¿De qué lengua viene la lectura on?'), options: [T('del portugués'), T('del chino'), T('del hebreo')], answer: 1, explanation: T('Los kanji llegaron de China con su sonido, adaptado al japonés.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: '聖書 (seisho)', b: T('Biblia') }, { a: '聖霊 (seirei)', b: T('Espíritu Santo') }, { a: '福音 (fukuin)', b: T('evangelio') }, { a: '天国 (tengoku)', b: T('reino de los cielos') }], answer: [0, 1, 2, 3], explanation: T('Las cuatro tienen lectura on. {聖} (sei) quiere decir «santo» y aparece en las dos primeras.') },
  ],
};
