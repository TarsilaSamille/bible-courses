import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('Unir frases: y, pero, porque, si'),
  subtitle: T('-고, -지만, -아서, -(으)면'),
  section: T('La frase'),
  bibleRef: ['JHN.8.31', 'REV.3.20', '1CO.13.4'],
  body: C(`En español, «y», «pero» y «si» son palabras sueltas. En coreano, esas ideas suelen ser terminaciones del primer verbo.

## Y, pero

{-고} (-go) suma dos acciones: {책을 읽고 기도해요} (chaegeul ilgo gidohaeyo) «leo un libro y oro». {-지만} (-jiman) opone: {작지만 좋아요} (jakjiman joayo) «es pequeño, pero es bueno».

## Porque

{-아서} (-aseo) o {-어서} (-eoseo) da la causa, con la misma elección de vocal del presente; {하다} (hada) da {해서} (haeseo): {물이 없어서 못 마셔요} (muri eopseoseo mot masyeoyo) «como no hay agua, no puedo beber». El verbo que va delante no recibe marca de pasado: {비가 와서 안 갔어요} (biga waseo an gasseoyo) «no fui porque llovió».

## Si

{-면} (-myeon) va tras vocal y tras {ㄹ} (l); {-으면} (-eumyeon), tras las otras consonantes: {가면} (gamyeon) «si voy», {먹으면} (meogeumyeon) «si como».

## Quién muestra el tiempo y el tono

El primer verbo queda abierto y el último lo cierra todo. En el último se ven el tono y, muchas veces, el tiempo de toda la frase: {먹고 갔어요} (meokgo gasseoyo) «comió y se fue».`),
  vocab: [
    V('그리고', '그리고', 'y'),
    V('하지만', '하지만', 'pero, sin embargo'),
    V('그래서', '그래서', 'por eso'),
    V('비', '비', 'lluvia'),
    V('작다', '작다', 'ser pequeño'),
    V('없다', '없다', 'no haber'),
    V('열다', '열다', 'abrir'),
    V('문', '문', 'puerta'),
    V('듣다', '듣다', 'oír, escuchar'),
    V('참다', '참다', 'soportar, tener paciencia'),
  ],
  rules: [
    { n: '1', text: T('{-고} suma, {-지만} opone, {-아서/-어서} da la causa, {-(으)면} da la condición.') },
    { n: '2', text: T('Ante {-아서/-어서} no se pone la marca de pasado.') },
    { n: '3', text: T('El último verbo cierra la frase y da el tono.') },
  ],
  notes: [
    { label: T('Unir dos frases separadas'), text: T('También hay palabras sueltas, al comienzo de la segunda frase: {그리고} (geurigo) «y», {하지만} (hajiman) «pero», {그래서} (geuraeseo) «por eso». {비가 와요. 그래서 안 가요.} (biga wayo. geuraeseo an gayo.) «Está lloviendo. Por eso no voy.»') },
  ],
  examples: [
    { text: '빵을 먹고 물을 마셨어요.', translit: 'ppangeul meokgo mureul masyeosseoyo.', gloss: T('Comí pan y bebí agua.') },
    { text: '너희가 내 말에 거하면', translit: 'neohuiga nae mare geohamyeon', gloss: T('Si permanecéis en mi palabra.') },
    { text: '내 음성을 듣고 문을 열면', translit: 'nae eumseongeul deutgo muneul yeolmyeon', gloss: T('Si oye mi voz y abre la puerta.') },
    { text: '사랑은 오래 참고', translit: 'sarangeun orae chamgo', gloss: T('El amor soporta mucho tiempo.') },
  ],
  tables: [
    { caption: T('Las terminaciones de enlace'), head: [T('Idea'), T('Terminación'), T('Con {먹다}'), T('Con {가다}')], rows: [[T('y'), '-고 (-go)', '먹고 (meokgo)', '가고 (gago)'], [T('pero'), '-지만 (-jiman)', '먹지만 (meokjiman)', '가지만 (gajiman)'], [T('porque'), '-아서/-어서 (-aseo/-eoseo)', '먹어서 (meogeoseo)', '가서 (gaseo)'], [T('si'), '-면/-으면 (-myeon/-eumyeon)', '먹으면 (meogeumyeon)', '가면 (gamyeon)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué terminación quiere decir «si»?'), options: [T('-지만'), T('-(으)면'), T('-고')], answer: 1, explanation: T('{-면} (-myeon) y {-으면} (-eumyeon) dan la condición; {-지만} (-jiman) es «pero» y {-고} (-go) es «y».') },
  exercises: [
    { kind: 'fill', prompt: T('Une {읽다} (ikda) «leer» a la terminación que quiere decir «y»: 성경을 ___ 기도해요. («Leo la Biblia y oro.»)'), answer: '읽고', hint: T('Quita {-다} (-da) y añade la terminación a la raíz, sin nada más.'), explanation: T('{-고} (-go) se une directamente a la raíz: {읽고} (ilgo).') },
    { kind: 'choose', prompt: T('¿Cómo se dice «no fui porque llovió»?'), options: [T('비가 왔어서 안 갔어요'), T('비가 와서 안 갔어요'), T('비가 오지만 안 갔어요')], answer: 1, explanation: T('Ante {-아서} (-aseo) no va marca de pasado; solo el último verbo muestra el tiempo.') },
    { kind: 'match', prompt: T('Une la forma con su sentido.'), pairs: [{ a: '가고', b: T('va y…') }, { a: '가지만', b: T('va, pero…') }, { a: '가서', b: T('porque va…') }, { a: '가면', b: T('si va…') }], answer: [0, 1, 2, 3], explanation: T('La raíz {가} (ga) no cambia; la terminación dice cómo sigue la frase.') },
  ],
};
