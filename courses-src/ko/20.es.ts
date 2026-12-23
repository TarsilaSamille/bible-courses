import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Las piezas del verbo en orden'),
  subtitle: T('가 + 시 + 었 + 습니다'),
  section: T('El verbo'),
  bibleRef: ['JHN.3.16', 'JHN.1.2'],
  body: C(`Un verbo coreano largo es una fila de piezas pequeñas, y su orden es fijo.

## La fila

Primero la raíz, después el respeto {-시-} (-si-), después el tiempo {-었-} (-eot-) y por último el final de tono. {가} (ga) + {시} (si) + {었} (eot) + {습니다} (seumnida) se funde en {가셨습니다} (gasyeotseumnida) «fue», dicho con respeto.

## La fusión de si y eo

{시} (si) + {어} (eo) pasa a {셔} (syeo). Por eso aparecen {가셨어요} (gasyeosseoyo), {하셨어요} (hasyeosseoyo), {읽으셨어요} (ilgeusyeosseoyo). Al encontrar {셨} (syeot) en un verbo, piensa: respeto + pasado.

## La pieza -get-

{-겠-} (-get-) va después del respeto y del pasado, antes del final. Muestra intención o suposición: {제가 하겠습니다} (jega hagetseumnida) «yo lo hago, déjemelo a mí».

## Raíces que cambian

Algunos verbos cambian la última letra ante vocal. {듣다} (deutda) «oír» da {들어요} (deureoyo), {돕다} (dopda) «ayudar» da {도와요} (dowayo), {부르다} (bureuda) «llamar» da {불러요} (bulleoyo), {짓다} (jitda) «construir» da {지어요} (jieoyo). Ante consonante vuelven a lo normal: {듣고} (deutgo), {돕고} (dopgo). En cambio, la raíz en {ㄹ} (l) pierde esa letra ante {ㄴ} (n), {ㅂ} (b) y {ㅅ} (s): {열다} (yeolda) «abrir» da {엽니다} (yeomnida), y {알다} (alda) «saber» da {아세요} (aseyo).`),
  vocab: [
    V('가셨습니다', '가다', 'fue (con respeto, formal)'),
    V('주셨습니다', '주다', 'dio (con respeto, formal)'),
    V('보내다', '보내다', 'enviar'),
    V('창조하다', '창조하다', 'crear'),
    V('돕다', '돕다', 'ayudar'),
    V('부르다', '부르다', 'llamar; cantar'),
    V('듣다', '듣다', 'oír'),
    V('짓다', '짓다', 'construir'),
    V('독생자', '독생자', 'hijo unigénito'),
    V('구원하다', '구원하다', 'salvar'),
  ],
  rules: [
    { n: '1', text: T('Orden: raíz + respeto + tiempo + {-겠-} + final.') },
    { n: '2', text: T('{-시-} + {-었-} = {-셨-}.') },
    { n: '3', text: T('Los verbos como {듣다} cambian la última letra solo ante vocal.') },
  ],
  notes: [
    { label: T('Hacer un favor'), text: T('Un verbo en {-아/-어} (-a/-eo) + {주다} (juda) quiere decir «hacer por alguien»: {읽어 주세요} (ilgeo juseyo) «léamelo, por favor». Es la manera más común de pedir un favor.') },
  ],
  examples: [
    { text: '하나님께서 세상을 창조하셨습니다.', translit: 'hananimkkeseo sesangeul changjohasyeotseumnida.', gloss: T('Dios creó el mundo.') },
    { text: '독생자를 주셨으니', translit: 'doksaengjareul jusyeosseuni', gloss: T('Dio a su Hijo unigénito.') },
    { text: '그가 태초에 하나님과 함께 계셨고', translit: 'geuga taechoe hananimgwa hamkke gyesyeotgo', gloss: T('Él estaba con Dios en el principio.') },
  ],
  tables: [
    { caption: T('La fila de piezas'), head: [T('Raíz'), T('Respeto'), T('Pasado'), T('Final'), T('Resultado')], rows: [['가 (ga)', '시 (si)', '었', '습니다 (seumnida)', '가셨습니다 (gasyeotseumnida)'], ['읽 (ik)', '으시 (eusi)', '었', '어요 (eoyo)', '읽으셨어요 (ilgeusyeosseoyo)'], ['하 (ha)', '시 (si)', '었', '다 (da)', '하셨다 (hasyeotda)'], ['가 (ga)', T('no hay'), '았', '어요 (eoyo)', '갔어요 (gasseoyo)']] },
    { caption: T('Raíces que cambian ante vocal'), head: [T('Diccionario'), T('Ante vocal'), T('Ante consonante')], rows: [['듣다 (deutda)', '들어요 (deureoyo)', '듣고 (deutgo)'], ['돕다 (dopda)', '도와요 (dowayo)', '돕고 (dopgo)'], ['부르다 (bureuda)', '불러요 (bulleoyo)', '부르고 (bureugo)'], ['짓다 (jitda)', '지어요 (jieoyo)', '짓고 (jitgo)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué muestra {셨} (syeot) en {오셨어요} (osyeosseoyo)?'), options: [T('solo futuro'), T('negación y pasado'), T('respeto y pasado')], answer: 2, explanation: T('Es la fusión de {시} (si), de respeto, con {었} (eot), de pasado.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe {하다} (hada) «hacer» con respeto y en pasado, en el tono de cada día: 목사님께서 말씀을 ___. («El pastor habló.»)'), answer: '하셨어요', hint: T('Raíz + {시} (si) + pasado + {어요} (eoyo).'), explanation: T('{하} (ha) + {시} (si) + {었어요} (eosseoyo) se funde en {하셨어요} (hasyeosseoyo).') },
    { kind: 'choose', prompt: T('¿Cuál es el presente de cada día de {듣다} (deutda) «oír»?'), options: [T('듣어요'), T('듣아요'), T('들어요')], answer: 2, explanation: T('Ante vocal, la {ㄷ} (d) de este verbo pasa a {ㄹ} (l).') },
    { kind: 'match', prompt: T('Une el verbo con su forma de cada día.'), pairs: [{ a: '돕다', b: '도와요' }, { a: '부르다', b: '불러요' }, { a: '짓다', b: '지어요' }, { a: '주다', b: '줘요' }], answer: [0, 1, 2, 3], explanation: T('Los tres primeros cambian la raíz; en {줘요} (jwoyo) las vocales solo se unen.') },
  ],
};
