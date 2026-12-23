import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Los verbos esenciales en presente'),
  subtitle: T('가요, 와요, 먹어요, 해요'),
  section: T('El verbo'),
  bibleRef: ['JHN.1.39'],
  body: C(`En el diccionario, el verbo termina en {-다} (-da): {가다} (gada) «ir», {먹다} (meokda) «comer». Si quitas {-다}, queda la raíz, la parte que recibe las terminaciones.

## El presente cortés

En la conversación, la terminación más útil es {-아요} (-ayo) o {-어요} (-eoyo). Si la última vocal de la raíz es {ㅏ} (a) o {ㅗ} (o), usa {-아요}: {앉다} (anda) «sentarse» da {앉아요} (anjayo). Con las otras vocales, usa {-어요}: {먹다} da {먹어요} (meogeoyo).

## Vocales que se unen

En estos verbos, sin consonante final, la raíz se funde con la terminación: {가다} da {가요} (gayo), {오다} (oda) «venir» da {와요} (wayo), {보다} (boda) «ver» da {봐요} (bwayo).

## El verbo hacer

{하다} (hada) «hacer» da {해요} (haeyo). Muchos verbos son un nombre + {하다}: {사랑하다} (saranghada) «amar», {기도하다} (gidohada) «orar».

## Una forma para todos

El verbo no cambia según la persona. {가요} puede ser «voy», «vas» o «van». La misma forma, con la voz subiendo al final, hace la pregunta: {가요?}.`),
  vocab: [
    V('가다', '가다', 'ir'),
    V('오다', '오다', 'venir'),
    V('보다', '보다', 'ver'),
    V('먹다', '먹다', 'comer'),
    V('하다', '하다', 'hacer'),
    V('있다', '있다', 'existir, estar, tener'),
    V('읽다', '읽다', 'leer'),
    V('앉다', '앉다', 'sentarse'),
    V('사랑하다', '사랑하다', 'amar'),
    V('기도하다', '기도하다', 'orar'),
    V('믿다', '믿다', 'creer'),
  ],
  rules: [
    { n: '1', text: T('Raíz con {ㅏ} (a) u {ㅗ} (o): {-아요}. Con otra vocal: {-어요}.') },
    { n: '2', text: T('{하다} da {해요}, también en los verbos compuestos.') },
    { n: '3', text: T('El verbo es el mismo para todas las personas.') },
  ],
  notes: [
    { label: T('{있다} tiene varios sentidos'), text: T('{책이 있어요} (chaegi isseoyo) puede ser «hay un libro» o «tengo un libro». El coreano expresa la posesión como existencia: para mí, un libro existe.') },
  ],
  examples: [
    { text: '저는 바다를 봐요.', translit: 'jeoneun badareul bwayo.', gloss: T('Yo veo el mar.') },
    { text: '친구가 빵을 먹어요.', translit: 'chinguga ppangeul meogeoyo.', gloss: T('El amigo come pan.') },
    { text: '와 보라', translit: 'wa bora', gloss: T('Venid y ved.') },
    { text: '우리는 하나님을 사랑해요.', translit: 'urineun hananimeul saranghaeyo.', gloss: T('Nosotros amamos a Dios.') },
  ],
  tables: [
    { caption: T('Del diccionario a la conversación'), head: [T('Diccionario'), T('Presente cortés'), T('Sentido')], rows: [['가다 (gada)', '가요 (gayo)', T('ir')], ['오다 (oda)', '와요 (wayo)', T('venir')], ['보다 (boda)', '봐요 (bwayo)', T('ver')], ['앉다 (anda)', '앉아요 (anjayo)', T('sentarse')], ['먹다 (meokda)', '먹어요 (meogeoyo)', T('comer')], ['읽다 (ikda)', '읽어요 (ilgeoyo)', T('leer')], ['하다 (hada)', '해요 (haeyo)', T('hacer')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el presente cortés de {오다} (oda) «venir»?'), options: [T('와요'), T('오요'), T('오어요')], answer: 0, explanation: T('La {ㅗ} (o) pide {-아요} (-ayo), y las dos vocales se unen: {와요} (wayo).') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {믿다} (mitda) «creer» en el presente cortés, con {-아요} (-ayo) o {-어요} (-eoyo): 저는 하나님을 ___.'), answer: '믿어요', hint: T('La vocal de la raíz es {ㅣ} (i).'), explanation: T('{ㅣ} (i) no es {ㅏ} (a) ni {ㅗ} (o), por eso la terminación es {-어요} (-eoyo): {믿어요} (mideoyo).') },
    { kind: 'choose', prompt: T('¿Qué cambia en {가요} (gayo) cuando el sujeto pasa de «yo» a «ellos»?'), options: [T('nada'), T('la terminación'), T('la raíz')], answer: 0, explanation: T('El verbo coreano no concuerda con la persona.') },
    { kind: 'match', prompt: T('Une el verbo del diccionario con su presente cortés.'), pairs: [{ a: '보다', b: '봐요' }, { a: '하다', b: '해요' }, { a: '읽다', b: '읽어요' }, { a: '가다', b: '가요' }], answer: [0, 1, 2, 3], explanation: T('{보다} (boda) y {가다} (gada) se funden con {-아요} (-ayo), {읽다} (ikda) recibe {-어요} (-eoyo) y {하다} (hada) tiene forma propia.') },
  ],
};
