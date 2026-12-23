import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('Pasado, futuro y acción en curso'),
  subtitle: T('갔어요, 갈 거예요, 가고 있어요'),
  section: T('El verbo'),
  bibleRef: ['JHN.19.30', 'JHN.8.32', 'GEN.1.3'],
  body: C(`El tiempo entra entre la raíz y el final. El final de tono sigue igual.

## El pasado

Añade {-았-} (-at-) o {-었-} (-eot-) a la raíz, con la misma elección de vocal del presente: {앉다} (anda) da {앉았어요} (anjasseoyo) «se sentó», {먹다} (meokda) da {먹었어요} (meogeosseoyo) «comió». Cuando hay vocales que se unen: {가다} (gada) da {갔어요} (gasseoyo), {오다} (oda) da {왔어요} (wasseoyo). {하다} (hada) da {했어요} (haesseoyo). Tras la marca de pasado viene siempre {-어요}, nunca {-아요}.

## El futuro

El futuro común añade {-ㄹ 거예요} (-l geoyeyo) tras vocal y {-을 거예요} (-eul geoyeyo) tras consonante: {갈 거예요} (gal geoyeyo) «voy a ir», {먹을 거예요} (meogeul geoyeyo) «voy a comer».

## La acción en curso

{-고 있어요} (-go isseoyo) muestra lo que está pasando: {읽고 있어요} (ilgo isseoyo) «estoy leyendo». El presente simple también puede tener ese sentido.

## Tono formal

Basta cambiar el final: {갔습니다} (gatseumnida), {갈 겁니다} (gal geomnida), {읽고 있습니다} (ilgo itseumnida).`),
  vocab: [
    V('어제', '어제', 'ayer'),
    V('오늘', '오늘', 'hoy'),
    V('내일', '내일', 'mañana'),
    V('지금', '지금', 'ahora'),
    V('갔어요', '가다', 'fue'),
    V('했어요', '하다', 'hizo'),
    V('이루다', '이루다', 'cumplir, realizar'),
    V('만나다', '만나다', 'encontrarse con'),
    V('자다', '자다', 'dormir'),
    V('얻다', '얻다', 'obtener'),
  ],
  rules: [
    { n: '1', text: T('Pasado: {-았어요} o {-었어요}; con {하다}, {했어요}.') },
    { n: '2', text: T('Futuro: {-ㄹ 거예요} tras vocal, {-을 거예요} tras consonante.') },
    { n: '3', text: T('Acción en curso: raíz + {-고 있어요}.') },
  ],
  notes: [
    { label: T('El futuro solemne de la KRV'), text: T('En la Biblia antigua, {-리라} (-rira) suele indicar lo que va a pasar: {하리라} (harira) «hará», {얻으리라} (eodeurira) «obtendrá». El pasado es casi el de hoy: {이루었다} (irueotda) «está cumplido».') },
  ],
  examples: [
    { text: '어제 친구를 만났어요.', translit: 'eoje chingureul mannasseoyo.', gloss: T('Ayer me encontré con un amigo.') },
    { text: '지금 성경을 읽고 있어요.', translit: 'jigeum seonggyeongeul ilgo isseoyo.', gloss: T('Ahora estoy leyendo la Biblia.') },
    { text: '다 이루었다', translit: 'da irueotda', gloss: T('Todo está cumplido.') },
    { text: '진리가 너희를 자유케 하리라', translit: 'jilliga neohuireul jayuke harira', gloss: T('La verdad os hará libres.') },
  ],
  tables: [
    { caption: T('Los tiempos en el tono de cada día'), head: [T('Verbo'), T('Pasado'), T('Presente'), T('Futuro')], rows: [['가다 (gada)', '갔어요 (gasseoyo)', '가요 (gayo)', '갈 거예요 (gal geoyeyo)'], ['먹다 (meokda)', '먹었어요 (meogeosseoyo)', '먹어요 (meogeoyo)', '먹을 거예요 (meogeul geoyeyo)'], ['하다 (hada)', '했어요 (haesseoyo)', '해요 (haeyo)', '할 거예요 (hal geoyeyo)'], ['보다 (boda)', '봤어요 (bwasseoyo)', '봐요 (bwayo)', '볼 거예요 (bol geoyeyo)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el pasado de {읽다} (ikda) «leer»?'), options: [T('읽았어요'), T('읽을 거예요'), T('읽었어요')], answer: 2, explanation: T('La vocal {ㅣ} (i) pide {-었어요} (-eosseoyo). {읽을 거예요} (ilgeul geoyeyo) es futuro.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe {오다} (oda) «venir» en pasado, en el tono de cada día: 어제 친구가 ___. («Ayer vino el amigo.»)'), answer: '왔어요', hint: T('Las dos vocales se unen, como en el presente {와요} (wayo).'), explanation: T('{오} (o) + {-았어요} (-asseoyo) se funde en {왔어요} (wasseoyo).') },
    { kind: 'choose', prompt: T('¿Qué frase va con {내일} (naeil) «mañana»?'), options: [T('만났어요'), T('만나고 있어요'), T('만날 거예요')], answer: 2, explanation: T('{-ㄹ 거예요} marca el futuro: {만날 거예요} (mannal geoyeyo) «voy a encontrarme».') },
    { kind: 'match', prompt: T('Une la forma con su sentido.'), pairs: [{ a: '잤어요', b: T('durmió') }, { a: '자고 있어요', b: T('está durmiendo') }, { a: '잘 거예요', b: T('va a dormir') }], answer: [0, 1, 2], explanation: T('El verbo es {자다} (jada): pasado con {-았-}, acción en curso con {-고 있어요} (-go isseoyo), futuro con {-ㄹ 거예요}.') },
  ],
};
