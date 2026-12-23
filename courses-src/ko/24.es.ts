import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('Las Biblias en coreano'),
  subtitle: T('개역한글, 개역개정, 새번역'),
  section: T('Lecturas'),
  bibleRef: ['JHN.11.25', 'JHN.1.5'],
  body: C(`El lector coreano encuentra varias traducciones, y cada una habla en un tono.

## Del comienzo a 1961

El primer Nuevo Testamento completo en coreano salió en 1887, hecho por John Ross con colaboradores coreanos. La Biblia entera salió en 1911. Tras varias revisiones se llegó al {개역한글} (gaeyeokhangeul) de 1961, la KRV.

## Las más recientes

El {개역개정} (gaeyeokgaejeong), de 1998, actualiza palabras de la KRV y mantiene el tono solemne; se usa mucho en las iglesias protestantes. El {새번역} (saebeonyeok) usa una lengua más cercana a la actual. El {공동번역} (gongdongbeonyeok), de 1977, fue preparado por católicos y protestantes juntos.

## El nombre de Dios

Los protestantes dicen {하나님} (hananim); los católicos dicen {하느님} (haneunim). Las dos formas suelen relacionarse con {하늘} (haneul) «cielo», con el respeto de {님} (nim). Muchos protestantes oyen también {하나} (hana) «uno» en la primera.

## Palabras antiguas de la KRV

{가라사대} (garasadae) introduce el habla de Jesús o de Dios, y hoy se diría {말씀하셨다} (malsseumhasyeotda) «dijo». {가로되} (garodoe) hace lo mismo, en general para las demás personas.`),
  vocab: [
    V('번역', '번역', 'traducción'),
    V('구약', '구약', 'Antiguo Testamento'),
    V('신약', '신약', 'Nuevo Testamento'),
    V('장', '장', 'capítulo'),
    V('절', '절', 'versículo'),
    V('하느님', '하느님', 'Dios (uso católico)'),
    V('말씀하시다', '말씀하시다', 'decir (con respeto)'),
    V('어둠', '어둠', 'tinieblas'),
    V('부활', '부활', 'resurrección'),
    V('복음', '복음', 'evangelio'),
  ],
  rules: [
    { n: '1', text: T('{개역한글} es de 1961; {개역개정} es de 1998 y guarda el tono solemne.') },
    { n: '2', text: T('{하나님} es el uso protestante; {하느님}, el católico.') },
    { n: '3', text: T('{가라사대} y {가로되} anuncian que alguien habla.') },
  ],
  notes: [
    { label: T('Cómo se cita un versículo'), text: T('Capítulo es {장} (jang) y versículo es {절} (jeol), con los números de la serie china: Juan 3.16 se lee {요한복음 삼 장 십육 절} (yohanbogeum sam jang simnyuk jeol). En los Salmos se usa {편} (pyeon) en lugar de {장} (jang): {시편 이십삼 편} (sipyeon isipsam pyeon).') },
  ],
  examples: [
    { text: '예수께서 가라사대 나는 부활이요 생명이니', translit: 'yesukkeseo garasadae naneun buhwariyo saengmyeongini', gloss: T('Jesús dijo: Yo soy la resurrección y la vida.') },
    { text: '빛이 어두움에 비취되', translit: 'bichi eoduume bichwidoe', gloss: T('La luz brilla en las tinieblas.') },
    { text: '예수님께서 말씀하셨어요.', translit: 'yesunimkkeseo malsseumhasyeosseoyo.', gloss: T('Jesús dijo.') },
  ],
  tables: [
    { caption: T('Palabras de la KRV y de hoy'), head: ['KRV', T('Hoy'), T('Sentido')], rows: [['가라사대 (garasadae)', '말씀하셨다 (malsseumhasyeotda)', T('dijo')], ['저희 (jeohui)', '그들 (geudeul)', T('ellos')], ['어두움 (eoduum)', '어둠 (eodum)', T('tinieblas')], ['독생자 (doksaengja)', '외아들 (oeadeul)', T('hijo único')], ['사랑하라 (saranghara)', '사랑하세요 (saranghaseyo)', T('ame')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué traducción fue preparada por católicos y protestantes juntos?'), options: [T('공동번역'), T('개역한글'), T('개역개정')], answer: 0, explanation: T('{공동} (gongdong) quiere decir «conjunto»: es la traducción conjunta de 1977.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe en hangul la palabra que los católicos coreanos usan para «Dios»: ___'), answer: '하느님', hint: T('Compara con {하늘} (haneul) «cielo».'), explanation: T('Los católicos dicen {하느님} (haneunim), y los protestantes, {하나님} (hananim).') },
    { kind: 'choose', prompt: T('En la KRV, ¿para qué sirve {가라사대} (garasadae)?'), options: [T('introducir un habla'), T('hacer una pregunta'), T('negar una acción')], answer: 0, explanation: T('Va justo antes de las palabras de Jesús o de Dios.') },
    { kind: 'match', prompt: T('Une la palabra de la KRV con la de hoy.'), pairs: [{ a: '저희', b: '그들' }, { a: '어두움', b: '어둠' }, { a: '독생자', b: '외아들' }, { a: '가라사대', b: '말씀하셨다' }], answer: [0, 1, 2, 3], explanation: T('El sentido es el mismo; la forma de la derecha es la que se usa hoy.') },
  ],
};
