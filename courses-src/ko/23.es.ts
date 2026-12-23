import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Cosa, tiempo y posibilidad: nombres que dependen de otros'),
  subtitle: T('것, 수, 때, 번'),
  section: T('El nombre'),
  bibleRef: ['PHP.4.13', 'ROM.5.8', '1CO.13.7'],
  body: C(`Algunos nombres cortos no van solos. Necesitan un verbo o un número delante y juntos forman expresiones muy útiles.

## geot: cosa, acto

Tras un verbo con {-는} (-neun), {것} (geot) hace un nombre de la acción: {읽는 것} (ingneun geot) «leer», {노래하는 것} (noraehaneun geot) «cantar». En el habla pasa muchas veces a {거} (geo).

## su: posibilidad

{-ㄹ 수 있다} (-l su itda), o {-을 수 있다} (-eul su itda) tras consonante, quiere decir «poder»: {할 수 있어요} (hal su isseoyo) «puedo hacerlo». Para «no poder», cambia a {없다} (eopda): {할 수 없어요} (hal su eopseoyo).

## ttae: momento

{-ㄹ 때} (-l ttae) o {-을 때} (-eul ttae) quiere decir «cuando»: {기도할 때} (gidohal ttae) «cuando oro». También se une a {그} (geu): {그때} (geuttae) «en aquel momento».

## ttaemun: causa

{때문에} (ttaemune) tras un nombre quiere decir «a causa de»: {비 때문에} (bi ttaemune) «a causa de la lluvia».

## Más contadores

{번} (beon) cuenta veces: {세 번} (se beon) «tres veces». {잔} (jan) cuenta vasos y tazas: {물 한 잔} (mul han jan) «un vaso de agua».`),
  vocab: [
    V('것', '것', 'cosa, acto de'),
    V('수', '수', 'posibilidad'),
    V('때', '때', 'momento'),
    V('때문', '때문', 'causa'),
    V('번', '번', 'vez'),
    V('잔', '잔', 'vaso, taza'),
    V('모든', '모든', 'todo, todos'),
    V('죄인', '죄인', 'pecador'),
    V('아직', '아직', 'todavía'),
    V('바라다', '바라다', 'esperar, desear'),
  ],
  rules: [
    { n: '1', text: T('{-는} + {것}: la acción se hace nombre.') },
    { n: '2', text: T('{-(으)ㄹ} + {수} + {있다/없다}: poder, no poder.') },
    { n: '3', text: T('{-(으)ㄹ} + {때}: cuando. Nombre + {때문에}: a causa de.') },
  ],
  notes: [
    { label: T('Dos maneras de «no poder»'), text: T('{못 가요} (mot gayo) y {갈 수 없어요} (gal su eopseoyo) quieren decir casi lo mismo. La primera es más corta y común en el habla; la segunda destaca que no hay posibilidad.') },
  ],
  examples: [
    { text: '내가 모든 것을 할 수 있느니라', translit: 'naega modeun geoseul hal su inneunira', gloss: T('Todo lo puedo.') },
    { text: '우리가 아직 죄인 되었을 때에', translit: 'uriga ajik joein doeeosseul ttaee', gloss: T('Cuando todavía éramos pecadores.') },
    { text: '모든 것을 참으며 모든 것을 믿으며', translit: 'modeun geoseul chameumyeo modeun geoseul mideumyeo', gloss: T('Todo lo soporta, todo lo cree.') },
    { text: '성경을 세 번 읽었어요.', translit: 'seonggyeongeul se beon ilgeosseoyo.', gloss: T('He leído la Biblia tres veces.') },
  ],
  tables: [
    { caption: T('Expresiones con nombres dependientes'), head: [T('Sentido'), T('Con {가다}'), T('Con {먹다}')], rows: [[T('el acto de'), '가는 것 (ganeun geot)', '먹는 것 (meongneun geot)'], [T('poder'), '갈 수 있다 (gal su itda)', '먹을 수 있다 (meogeul su itda)'], [T('no poder'), '갈 수 없다 (gal su eopda)', '먹을 수 없다 (meogeul su eopda)'], [T('cuando'), '갈 때 (gal ttae)', '먹을 때 (meogeul ttae)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «cuando leo»?'), options: [T('읽는 것'), T('읽을 수'), T('읽을 때')], answer: 2, explanation: T('{때} (ttae) es el momento; {읽을} (ilgeul) es {읽다} (ikda) con {-을} (-eul).') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con una sílaba, en hangul: 저는 할 ___ 있어요. («Puedo hacerlo.»)'), answer: '수', hint: T('Es el nombre que quiere decir «posibilidad».'), explanation: T('{-ㄹ 수 있다} (-l su itda) es «poder», al pie de la letra «hay posibilidad de».') },
    { kind: 'choose', prompt: T('¿Qué quiere decir {친구 때문에} (chingu ttaemune)?'), options: [T('cuando viene el amigo'), T('para el amigo'), T('a causa del amigo')], answer: 2, explanation: T('{때문에} (ttaemune) tras un nombre da la causa.') },
    { kind: 'match', prompt: T('Une la expresión con su sentido.'), pairs: [{ a: '두 번', b: T('dos veces') }, { a: '두 잔', b: T('dos vasos') }, { a: '두 권', b: T('dos libros') }, { a: '두 명', b: T('dos personas') }], answer: [0, 1, 2, 3], explanation: T('El número es el mismo; el contador dice qué se cuenta.') },
  ],
};
