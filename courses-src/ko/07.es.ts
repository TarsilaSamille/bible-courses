import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('El tono del verbo: tres finales'),
  subtitle: T('가요, 갑니다, 간다'),
  section: T('El verbo'),
  bibleRef: ['JHN.1.1', 'JHN.1.4', 'JHN.14.6'],
  body: C(`En coreano, el final del verbo muestra el tono de la conversación. La misma acción, «ir», puede tener tres finales, según a quién se habla.

## El tono cortés de cada día

Es la terminación que ya conoces: {가요} (gayo), {먹어요} (meogeoyo). Sirve en la tienda, en la calle, con colegas.

## El tono formal

En discursos, noticias, cultos y presentaciones se usa {-습니다} (-seumnida) tras consonante y {-ㅂ니다} (-mnida) tras vocal: {먹습니다} (meokseumnida), {갑니다} (gamnida). La pregunta cambia {다} (da) por {까} (kka): {갑니까?} (gamnikka?).

## El tono de los libros

Periódicos, libros y diarios usan {-다} (-da). En los verbos de acción hay {-ㄴ다} (-nda) tras vocal y {-는다} (-neunda) tras consonante: {간다} (ganda), {먹는다} (meongneunda).

## El verbo «ser»

«Ser» es {이다} (ida) y se une al nombre. En el tono cortés: {책이에요} (chaegieyo) «es un libro», tras consonante, y {친구예요} (chinguyeyo) «es un amigo», tras vocal. En el formal: {책입니다} (chaegimnida). En el de los libros: {책이다} (chaegida).`),
  vocab: [
    V('이다', '이다', 'ser'),
    V('갑니다', '가다', 'va (formal)'),
    V('먹습니다', '먹다', 'come (formal)'),
    V('말하다', '말하다', 'hablar, decir'),
    V('배우다', '배우다', 'aprender'),
    V('길', '길', 'camino'),
    V('진리', '진리', 'verdad'),
    V('생명', '생명', 'vida'),
    V('한국어', '한국어', 'lengua coreana'),
    V('성경', '성경', 'Biblia'),
  ],
  rules: [
    { n: '1', text: T('Cada día: {-아요/-어요}. Formal: {-ㅂ니다/-습니다}. Libros: {-다}.') },
    { n: '2', text: T('{-습니다} tras consonante, {-ㅂ니다} tras vocal.') },
    { n: '3', text: T('«Ser» cortés: {-이에요} tras consonante, {-예요} tras vocal.') },
  ],
  notes: [
    { label: T('El tono de la Biblia antigua'), text: T('La versión KRV, de 1961, usa finales solemnes que no son de la conversación de hoy: {-라} (-ra) y {-니라} (-nira). {빛이라} (bichira) equivale a {빛이다} (bichida), «es la luz». Aprende a reconocerlos, no a hablar así.') },
  ],
  examples: [
    { text: '저는 한국어를 배웁니다.', translit: 'jeoneun hangugeoreul baeumnida.', gloss: T('Yo aprendo coreano.') },
    { text: '이 생명은 사람들의 빛이라', translit: 'i saengmyeongeun saramdeurui bichira', gloss: T('Esta vida es la luz de las personas.') },
    { text: '내가 곧 길이요 진리요 생명이니', translit: 'naega got giriyo jilliyo saengmyeongini', gloss: T('Yo soy el camino, la verdad y la vida.') },
  ],
  tables: [
    { caption: T('Los tres tonos en presente'), head: [T('Verbo'), T('Cada día'), 'Formal', T('Libros')], rows: [['가다 (gada)', '가요 (gayo)', '갑니다 (gamnida)', '간다 (ganda)'], ['먹다 (meokda)', '먹어요 (meogeoyo)', '먹습니다 (meokseumnida)', '먹는다 (meongneunda)'], ['하다 (hada)', '해요 (haeyo)', '합니다 (hamnida)', '한다 (handa)'], ['책이다 (chaegida)', '책이에요 (chaegieyo)', '책입니다 (chaegimnida)', '책이다 (chaegida)']] },
  ],
  exercise: { kind: 'choose', prompt: T('En un discurso formal, «(yo) leo» es:'), options: [T('읽는다'), T('읽습니다'), T('읽어요')], answer: 1, explanation: T('{-습니다} (-seumnida) es el final formal tras consonante. {읽는다} (ingneunda) es de los libros y {읽어요} (ilgeoyo) es de cada día.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe {오다} (oda) «venir» en el tono formal: 친구가 ___. («El amigo viene.»)'), answer: '옵니다', hint: T('La raíz termina en vocal.'), explanation: T('Tras vocal, {ㅂ} (p) entra debajo de la raíz y sigue {니다} (nida): {옵니다} (omnida).') },
    { kind: 'choose', prompt: T('¿Cómo se dice «es un amigo» en el tono de cada día?'), options: [T('친구이에요'), T('친구예요'), T('친구입니다')], answer: 1, explanation: T('{친구} (chingu) termina en vocal y pide {예요} (yeyo). {친구입니다} (chinguimnida) es correcto, pero formal.') },
    { kind: 'match', prompt: T('Une la forma con su tono.'), pairs: [{ a: '가요', b: T('conversación de cada día') }, { a: '갑니다', b: T('discurso formal') }, { a: '간다', b: T('libro o diario') }], answer: [0, 1, 2], explanation: T('La acción es la misma; cambia solo la relación con quien escucha o lee.') },
  ],
};
