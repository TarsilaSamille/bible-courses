import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('El orden de la frase: el verbo al final'),
  subtitle: T('저는 집에서 책을 읽어요'),
  section: T('La frase'),
  bibleRef: ['JHN.1.2', 'JHN.11.35'],
  body: C(`El orden común del coreano es sujeto, objeto, verbo. El verbo cierra la frase: {친구가 빵을 먹어요} (chinguga ppangeul meogeoyo), al pie de la letra «amigo pan come».

## Dónde van las otras piezas

El tiempo suele venir pronto; el lugar va antes del objeto: {저는 오늘 집에서 책을 읽어요} (jeoneun oneul jibeseo chaegeul ilgeoyo) «hoy leo un libro en casa». La partícula {에서} (eseo) marca el lugar donde ocurre la acción.

## El adverbio

Palabras como {많이} (mani) «mucho» y {잘} (jal) «bien» van en general justo antes del verbo: {물을 많이 마셔요} (mureul mani masyeoyo) «bebo mucha agua».

## Por qué el orden es flexible

La partícula ya dice el papel de cada nombre. Por eso se pueden cambiar los nombres de lugar para destacar algo: {빵을 친구가 먹어요} (ppangeul chinguga meogeoyo) sigue siendo «el amigo come el pan». Lo que casi no se mueve es el verbo.

## Preguntas

La pregunta mantiene el mismo orden. Solo la voz sube al final: {친구가 빵을 먹어요?} (chinguga ppangeul meogeoyo?).`),
  vocab: [
    V('많이', '많이', 'mucho'),
    V('잘', '잘', 'bien'),
    V('마시다', '마시다', 'beber'),
    V('교회', '교회', 'iglesia'),
    V('학교', '학교', 'escuela'),
    V('아침', '아침', 'mañana'),
    V('눈물', '눈물', 'lágrimas'),
    V('함께', '함께', 'junto'),
    V('매일', '매일', 'todos los días'),
    V('공부하다', '공부하다', 'estudiar'),
  ],
  rules: [
    { n: '1', text: T('Orden común: sujeto, objeto, verbo.') },
    { n: '2', text: T('Tiempo pronto, lugar antes del objeto, adverbio junto al verbo.') },
    { n: '3', text: T('La pregunta no cambia el orden de las palabras.') },
  ],
  notes: [
    { label: T('Lo que ya se sabe puede faltar'), text: T('Si el contexto lo deja claro, el coreano omite el sujeto e incluso el objeto: {읽었어요} (ilgeosseoyo) solo puede ser «lo leí». Una frase completa puede tener solo el verbo.') },
  ],
  examples: [
    { text: '저는 매일 성경을 읽어요.', translit: 'jeoneun maeil seonggyeongeul ilgeoyo.', gloss: T('Leo la Biblia todos los días.') },
    { text: '친구가 학교에서 한국어를 공부해요.', translit: 'chinguga hakgyoeseo hangugeoreul gongbuhaeyo.', gloss: T('El amigo estudia coreano en la escuela.') },
    { text: '예수께서 눈물을 흘리시더라', translit: 'yesukkeseo nunmureul heullisideora', gloss: T('Jesús derramó lágrimas.') },
    { text: '그가 태초에 하나님과 함께 계셨고', translit: 'geuga taechoe hananimgwa hamkke gyesyeotgo', gloss: T('Él estaba con Dios en el principio.') },
  ],
  tables: [
    { caption: T('Una frase pieza por pieza'), head: [T('Pieza'), T('Coreano'), T('Sentido')], rows: [[T('tema'), '저는 (jeoneun)', T('yo')], [T('tiempo'), '아침에 (achime)', T('por la mañana')], [T('lugar'), '집에서 (jibeseo)', T('en casa')], [T('objeto'), '물을 (mureul)', T('agua')], [T('adverbio'), '많이 (mani)', T('mucho')], [T('verbo'), '마셔요 (masyeoyo)', T('bebo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase sigue el orden común del coreano?'), options: [T('저는 물을 마셔요'), T('저는 마셔요 물을'), T('마셔요 물을 저는')], answer: 0, explanation: T('El verbo cierra la frase, después del sujeto y del objeto.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe «casa» con la partícula del lugar de la acción: 저는 ___ 공부해요. («Estudio en casa.»)'), answer: '집에서', hint: T('«Casa» es {집} (jip).'), explanation: T('El lugar donde se hace algo lleva {에서} (eseo), pegado al nombre.') },
    { kind: 'choose', prompt: T('En {빵을 친구가 먹어요} (ppangeul chinguga meogeoyo), ¿quién come?'), options: [T('el amigo'), T('el pan'), T('no se sabe')], answer: 0, explanation: T('{가} marca el sujeto, aunque no venga primero.') },
    { kind: 'match', prompt: T('Une la palabra con su papel en la frase {저는 집에서 책을 읽어요} (jeoneun jibeseo chaegeul ilgeoyo).'), pairs: [{ a: '저는', b: T('tema') }, { a: '집에서', b: T('lugar') }, { a: '책을', b: T('objeto') }, { a: '읽어요', b: T('verbo') }], answer: [0, 1, 2, 3], explanation: T('Las partículas {는}, {에서} y {을} dan el papel de cada nombre.') },
  ],
};
