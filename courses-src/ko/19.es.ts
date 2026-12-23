import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Lo que describe va antes del nombre'),
  subtitle: T('큰 산, 읽는 사람, 친구의 책'),
  section: T('La frase'),
  bibleRef: ['JHN.11.25', 'REV.21.1', 'PSA.1.1'],
  body: C(`Todo lo que describe un nombre va a su izquierda: el adjetivo, el dueño e incluso una frase entera.

## Adjetivo + nombre

El adjetivo recibe {-ㄴ} (-n) tras vocal y {-은} (-eun) tras consonante: {크다} (keuda) da {큰 산} (keun san) «monte grande», {작다} (jakda) da {작은 집} (jageun jip) «casa pequeña».

## El dueño

{의} (ui) une al dueño con la cosa: {친구의 책} (chinguui chaek) «el libro del amigo». En ese uso muchos leen {의} como «e». En el habla puede desaparecer: {친구 책} (chingu chaek).

## Una frase antes del nombre

El español dice «la persona que lee»; el coreano dice «lee-persona», sin palabra para «que». El final del verbo muestra el tiempo: {-는} (-neun) para lo que pasa ahora, {읽는 사람} (ingneun saram) «la persona que lee»; {-ㄴ} (-n) o {-은} (-eun) para lo que ya pasó, {읽은 책} (ilgeun chaek) «el libro que leí»; {-ㄹ} (-l) o {-을} (-eul) para lo que va a pasar, {읽을 책} (ilgeul chaek) «el libro que voy a leer».

## Apilar

Las piezas se suman y el nombre queda al final: {제가 읽는 이 작은 책} (jega ingneun i jageun chaek) «este libro pequeño que leo».`),
  vocab: [
    V('큰', '크다', 'grande (ante nombre)'),
    V('작은', '작다', 'pequeño (ante nombre)'),
    V('좋은', '좋다', 'bueno (ante nombre)'),
    V('새', '새', 'nuevo'),
    V('복', '복', 'bendición, dicha'),
    V('자', '자', 'el que, persona (literario)'),
    V('목자', '목자', 'pastor de ovejas'),
    V('양', '양', 'oveja'),
    V('선하다', '선하다', 'ser bueno, bondadoso'),
    V('죽다', '죽다', 'morir'),
  ],
  rules: [
    { n: '1', text: T('Adjetivo ante nombre: {-ㄴ} tras vocal, {-은} tras consonante.') },
    { n: '2', text: T('Verbo de acción ante nombre: {-는} ahora, {-(으)ㄴ} ya hecho, {-(으)ㄹ} por hacer.') },
    { n: '3', text: T('El nombre descrito queda al final.') },
  ],
  notes: [
    { label: T('Dos casos aparte'), text: T('{새} (sae) «nuevo» ya es una forma lista y no cambia: {새 책} (sae chaek) «libro nuevo». {있다} (itda) y {없다} (eopda) llevan {-는} (-neun): {복 있는 사람} (bok inneun saram) «persona dichosa», al pie de la letra «persona en quien hay bendición».') },
  ],
  examples: [
    { text: '나를 믿는 자는 죽어도 살겠고', translit: 'nareul minneun janeun jugeodo salgetgo', gloss: T('El que cree en mí vivirá, aunque muera.') },
    { text: '새 하늘과 새 땅을 보니', translit: 'sae haneulgwa sae ttangeul boni', gloss: T('Vi un cielo nuevo y una tierra nueva.') },
    { text: '복 있는 사람은', translit: 'bok inneun sarameun', gloss: T('La persona dichosa.') },
    { text: '이것은 제가 어제 읽은 책이에요.', translit: 'igeoseun jega eoje ilgeun chaegieyo.', gloss: T('Este es el libro que leí ayer.') },
  ],
  tables: [
    { caption: T('Antes del nombre'), head: [T('Diccionario'), T('Final'), T('Ejemplo'), T('Sentido')], rows: [['크다 (keuda)', '-ㄴ', '큰 산 (keun san)', T('monte grande')], ['좋다 (jota)', '-은', '좋은 책 (joeun chaek)', T('libro bueno')], ['가다 (gada)', '-는', '가는 사람 (ganeun saram)', T('persona que va')], ['가다 (gada)', '-ㄴ', '간 사람 (gan saram)', T('persona que fue')], ['가다 (gada)', '-ㄹ', '갈 사람 (gal saram)', T('persona que irá')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «libro bueno»?'), options: [T('책 좋은'), T('좋은 책'), T('좋다 책')], answer: 1, explanation: T('El adjetivo va antes del nombre y recibe {-은} (-eun) tras consonante.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe {작다} (jakda) «ser pequeño» en la forma usada antes del nombre: ___ 집 («casa pequeña»).'), answer: '작은', hint: T('La raíz termina en consonante.'), explanation: T('Tras consonante, el adjetivo lleva {-은} (-eun): {작은} (jageun).') },
    { kind: 'choose', prompt: T('¿Qué es {읽을 책} (ilgeul chaek)?'), options: [T('el libro que he leído'), T('el libro que voy a leer'), T('la persona que lee')], answer: 1, explanation: T('{-을} (-eul) ante el nombre señala algo que aún va a pasar.') },
    { kind: 'match', prompt: T('Une la expresión con su sentido.'), pairs: [{ a: '오는 사람', b: T('persona que viene') }, { a: '온 사람', b: T('persona que vino') }, { a: '올 사람', b: T('persona que vendrá') }], answer: [0, 1, 2], explanation: T('El verbo es {오다} (oda) «venir»; {-는} (-neun), {-ㄴ} y {-ㄹ} muestran el tiempo.') },
  ],
};
