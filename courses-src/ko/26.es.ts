import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Tema o sujeto: {은/는} e {이/가}'),
  subtitle: T('말씀이 계시니라 … 말씀은'),
  section: T('Las partículas'),
  bibleRef: ['JHN.1.1', 'JHN.15.5', '1CO.13.4'],
  body: C(`Las dos partículas pueden caer en el mismo nombre. La diferencia está en lo que es nuevo en la frase.

## Presentar: i, ga

{이/가} (i/ga) presenta algo nuevo o responde a «¿quién?» y «¿qué?»: {누가 왔어요?} (nuga wasseoyo?) «¿quién vino?», {친구가 왔어요} (chinguga wasseoyo) «fue el amigo quien vino». La novedad está en el sujeto.

## Hablar sobre: eun, neun

{은/는} (eun/neun) toma algo ya conocido y dice algo sobre ello: {친구는 학생이에요} (chinguneun haksaengieyo) «mi amigo es estudiante». La novedad está en lo que sigue.

## Juan 1.1 muestra las dos

Primero, {태초에 말씀이 계시니라} (taechoe malsseumi gyesinira): la Palabra entra en escena con {이}. Al final del versículo, {이 말씀은 곧 하나님이시니라} (i malsseumeun got hananimisinira): ya es conocida, y el texto dice quién es, con {은}.

## Contraste

{은/는} también opone dos cosas: {빵은 있지만 물은 없어요} (ppangeun itjiman mureun eopseoyo) «pan hay, pero agua no».

## Dentro de una descripción

En la frase que describe un nombre, el sujeto lleva {이/가}: {제가 읽는 책} (jega ingneun chaek) «el libro que leo».`),
  vocab: [
    V('학생', '학생', 'estudiante'),
    V('포도나무', '포도나무', 'vid'),
    V('가지', '가지', 'rama'),
    V('곧', '곧', 'es decir; pronto'),
    V('오래', '오래', 'mucho tiempo'),
    V('온유하다', '온유하다', 'ser manso, bondadoso'),
    V('계시다', '계시다', 'estar (con respeto)'),
    V('형제', '형제', 'hermano, hermanos'),
    V('이야기', '이야기', 'historia, conversación'),
    V('알다', '알다', 'saber, conocer'),
  ],
  rules: [
    { n: '1', text: T('{이/가}: lo nuevo está en el sujeto.') },
    { n: '2', text: T('{은/는}: lo nuevo está en lo que se dice después.') },
    { n: '3', text: T('{은/는} también marca contraste entre dos cosas.') },
  ],
  notes: [
    { label: T('Presentarse'), text: T('Al decir quién eres, usa el tema: {저는 학생이에요} (jeoneun haksaengieyo) «soy estudiante». {제가 학생이에요} (jega haksaengieyo) responde a otra pregunta: «¿quién de aquí es el estudiante?».') },
  ],
  examples: [
    { text: '태초에 말씀이 계시니라', translit: 'taechoe malsseumi gyesinira', gloss: T('En el principio estaba la Palabra.') },
    { text: '이 말씀은 곧 하나님이시니라', translit: 'i malsseumeun got hananimisinira', gloss: T('Esta Palabra era Dios.') },
    { text: '나는 포도나무요 너희는 가지니', translit: 'naneun podonamuyo neohuineun gajini', gloss: T('Yo soy la vid, y vosotros sois las ramas.') },
  ],
  tables: [
    { caption: T('Cuándo usar cada una'), head: [T('Situación'), T('Partícula'), T('Ejemplo')], rows: [[T('respuesta a «¿quién?»'), '이/가', '제가 했어요 (jega haesseoyo)'], [T('algo nuevo en escena'), '이/가', '비가 와요 (biga wayo)'], [T('hablar de lo ya conocido'), '은/는', '저는 학생이에요 (jeoneun haksaengieyo)'], [T('contraste'), '은/는', '빵은 있지만 물은 없어요 (ppangeun itjiman mureun eopseoyo)'], [T('sujeto dentro de una descripción'), '이/가', '제가 읽는 책 (jega ingneun chaek)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Alguien pregunta «¿quién hizo esto?». Respondes:'), options: [T('저는 했어요'), T('저를 했어요'), T('제가 했어요')], answer: 2, explanation: T('La respuesta a «¿quién?» es la novedad, por eso lleva {가}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe «agua» con la partícula de contraste: 빵은 있지만 ___ 없어요. («Pan hay, pero agua no.»)'), answer: '물은', hint: T('Usa la misma partícula que está en {빵은} (ppangeun).'), explanation: T('{은} en los dos nombres pone pan y agua en contraste.') },
    { kind: 'choose', prompt: T('En Juan 1.1, ¿por qué {말씀} aparece al final con {은}?'), options: [T('porque termina en vocal'), T('porque es objeto'), T('porque ya fue presentado')], answer: 2, explanation: T('{말씀} (malsseum) entró con {이}; después, ya conocido, pasa a tema con {은}.') },
    { kind: 'match', prompt: T('Une la frase con la situación.'), pairs: [{ a: '저는 학생이에요', b: T('te presentas') }, { a: '제가 학생이에요', b: T('respondes a «¿quién es el estudiante?»') }, { a: '학생이 와요', b: T('avisas que alguien llega') }], answer: [0, 1, 2], explanation: T('{는} habla de ti; {가} e {이} señalan quién es o quién viene.') },
  ],
};
