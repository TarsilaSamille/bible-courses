import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('Decir que no'),
  subtitle: T('안 가요, 못 가요, 가지 마세요'),
  section: T('El verbo'),
  bibleRef: ['ISA.41.10', '1CO.13.4', 'JHN.14.6'],
  body: C(`El coreano separa «no lo hago» de «no puedo», y tiene una forma propia para prohibir.

## El no simple

{안} (an) va justo antes del verbo: {안 가요} (an gayo) «no voy». En los verbos de nombre + {하다} (hada) entra en medio: {공부 안 해요} (gongbu an haeyo) «no estudio».

## No poder

{못} (mot) también va antes del verbo y dice que algo no es posible: {못 가요} (mot gayo) «no puedo ir».

## La forma larga

{-지 않다} (-ji anta) tiene el mismo sentido que {안}, en un tono más de escritura: {가지 않아요} (gaji anayo) «no voy». Con {못}, la forma larga es {-지 못하다} (-ji motada): {가지 못해요} (gaji motaeyo) «no puedo ir».

## No existir, no ser

Lo contrario de {있다} (itda) es {없다} (eopda): {물이 없어요} (muri eopseoyo) «no hay agua». Lo contrario de {이다} (ida) es {아니다} (anida): {책이 아니에요} (chaegi anieyo) «no es un libro».

## Prohibir

{-지 마세요} (-ji maseyo) pide que no se haga algo: {가지 마세요} (gaji maseyo) «no vaya, por favor».`),
  vocab: [
    V('안', '안', 'no'),
    V('못', '못', 'no poder'),
    V('않다', '않다', 'no (forma larga)'),
    V('못하다', '못하다', 'no poder'),
    V('없다', '없다', 'no haber, no tener'),
    V('아니다', '아니다', 'no ser'),
    V('두려워하다', '두려워하다', 'temer'),
    V('자랑하다', '자랑하다', 'jactarse'),
    V('울다', '울다', 'llorar'),
    V('말다', '말다', 'no hacer (en prohibición)'),
  ],
  rules: [
    { n: '1', text: T('{안} niega; {못} dice que no es posible.') },
    { n: '2', text: T('{있다} se niega con {없다}, e {이다} con {아니다}.') },
    { n: '3', text: T('Para prohibir, usa {-지 마세요}, no {안}.') },
  ],
  notes: [
    { label: T('La prohibición en la KRV'), text: T('La Biblia antigua usa {말라} (malla), del mismo verbo {말다} (malda) que está en {마세요} (maseyo): {두려워 말라} (duryeowo malla) «no temas» (Isaías 41.10). Hablando con alguien hoy, sería {두려워하지 마세요} (duryeowohaji maseyo).') },
  ],
  examples: [
    { text: '저는 오늘 학교에 안 가요.', translit: 'jeoneun oneul hakgyoe an gayo.', gloss: T('Hoy no voy a la escuela.') },
    { text: '두려워 말라 내가 너와 함께 함이니라', translit: 'duryeowo malla naega neowa hamkke haminira', gloss: T('No temas, porque yo estoy contigo.') },
    { text: '사랑은 자랑하지 아니하며', translit: 'sarangeun jaranghaji anihamyeo', gloss: T('El amor no se jacta.') },
    { text: '울지 마세요.', translit: 'ulji maseyo.', gloss: T('No llore.') },
  ],
  tables: [
    { caption: T('Cinco maneras de negar'), head: [T('Idea'), T('Forma corta'), T('Forma larga')], rows: [[T('no voy'), '안 가요 (an gayo)', '가지 않아요 (gaji anayo)'], [T('no puedo ir'), '못 가요 (mot gayo)', '가지 못해요 (gaji motaeyo)'], [T('no hay'), '없어요 (eopseoyo)', T('no hay')], [T('no es un libro'), '책이 아니에요 (chaegi anieyo)', T('no hay')], [T('¡no vaya!'), T('no hay'), '가지 마세요 (gaji maseyo)']] },
  ],
  exercise: { kind: 'choose', prompt: T('«No puedo ir» (me es imposible) es:'), options: [T('안 가요'), T('가지 마세요'), T('못 가요')], answer: 2, explanation: T('{못} (mot) dice que no es posible. {안 가요} (an gayo) solo niega, y {가지 마세요} (gaji maseyo) prohíbe.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe lo contrario de {있어요} (isseoyo), en una palabra: 물이 ___. («No hay agua.»)'), answer: '없어요', hint: T('El verbo del diccionario es {없다} (eopda).'), explanation: T('{있다} (itda) tiene un contrario propio, {없다} (eopda), con {-어요} (-eoyo) en el presente.') },
    { kind: 'choose', prompt: T('¿Dónde va {안} (an) en {기도해요} (gidohaeyo) «oro»?'), options: [T('기도해요 안'), T('기도해 안 요'), T('기도 안 해요')], answer: 2, explanation: T('En los verbos de nombre + {하다} (hada), {안} (an) va entre el nombre y {하다} (hada).') },
    { kind: 'match', prompt: T('Une la frase con su sentido.'), pairs: [{ a: '안 먹어요', b: T('no como') }, { a: '못 먹어요', b: T('no puedo comer') }, { a: '먹지 마세요', b: T('no coma') }, { a: '빵이 아니에요', b: T('no es pan') }], answer: [0, 1, 2, 3], explanation: T('Cada negación tiene su uso: negar, decir que es imposible, prohibir y decir que algo no es.') },
  ],
};
