import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Preguntar, pedir, invitar'),
  subtitle: T('-아요?, -세요, -네요, -지요?'),
  section: T('La frase'),
  bibleRef: ['JHN.21.16', '1JN.4.7', 'JHN.13.34'],
  body: C(`El final del verbo también muestra la intención: preguntar, pedir, invitar o reaccionar.

## Preguntar

En el día a día basta subir la voz: {가요?} (gayo?). En el tono formal, usa {까} (kka): {갑니까?} (gamnikka?) «¿va?».

## Pedir con cortesía

{-세요} (-seyo) tras vocal y {-으세요} (-euseyo) tras consonante: {앉으세요} (anjeuseyo) «siéntese, por favor». Es la misma forma de respeto que viene de {-시-} (-si-); el contexto muestra si es petición o descripción.

## Invitar

{-ㅂ시다} (-psida) tras vocal y {-읍시다} (-eupsida) tras consonante quieren decir «vamos a…»: {기도합시다} (gidohapsida) «oremos». Lo usa mucho quien dirige un grupo. Entre conocidos, {가요} (gayo) también puede ser «vamos».

## Reaccionar

{-네요} (-neyo) muestra sorpresa o descubrimiento: {비가 오네요} (biga oneyo) «mira, está lloviendo». {-지요?} (-jiyo?), en el habla {-죠?} (-jyo?), busca acuerdo: {좋지요?} (jochiyo?) «es bueno, ¿verdad?».`),
  vocab: [
    V('앉으세요', '앉다', 'siéntese, por favor'),
    V('오세요', '오다', 'venga, por favor'),
    V('주다', '주다', 'dar'),
    V('서로', '서로', 'unos a otros'),
    V('같이', '같이', 'juntos'),
    V('노래하다', '노래하다', 'cantar'),
    V('질문', '질문', 'pregunta'),
    V('대답하다', '대답하다', 'responder'),
    V('들어오다', '들어오다', 'entrar'),
    V('정말', '정말', 'de verdad'),
  ],
  rules: [
    { n: '1', text: T('Petición: {-세요} o {-으세요}.') },
    { n: '2', text: T('Invitación: {-ㅂ시다} o {-읍시다}.') },
    { n: '3', text: T('Pregunta formal: {다} pasa a {까}.') },
  ],
  notes: [
    { label: T('Un cuidado con {-ㅂ시다}'), text: T('Dicho a una sola persona mayor, {-ㅂ시다} puede sonar poco respetuoso. Es más seguro preguntar: {같이 갈까요?} (gachi galkkayo?) «¿vamos juntos?».') },
  ],
  examples: [
    { text: '네가 나를 사랑하느냐', translit: 'nega nareul saranghaneunya', gloss: T('¿Me amas?') },
    { text: '우리가 서로 사랑하자', translit: 'uriga seoro saranghaja', gloss: T('Amémonos unos a otros.') },
    { text: '서로 사랑하라', translit: 'seoro saranghara', gloss: T('Amaos unos a otros.') },
    { text: '여기 앉으세요.', translit: 'yeogi anjeuseyo.', gloss: T('Siéntese aquí, por favor.') },
  ],
  tables: [
    { caption: T('La misma intención hoy y en la KRV'), head: [T('Intención'), T('Hoy'), T('En la KRV')], rows: [[T('pregunta'), '사랑합니까? (saranghamnikka?)', '사랑하느냐 (saranghaneunya)'], [T('petición, orden'), '사랑하세요 (saranghaseyo)', '사랑하라 (saranghara)'], [T('invitación'), '사랑합시다 (saranghapsida)', '사랑하자 (saranghaja)'], [T('afirmación'), '사랑합니다 (saranghamnida)', '사랑하느니라 (saranghaneunira)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se invita a un grupo a orar?'), options: [T('기도합시다'), T('기도합니다'), T('기도합니까?')], answer: 0, explanation: T('{-ㅂ시다} es «vamos a». Los otros dos son afirmación y pregunta.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe {오다} (oda) «venir» como petición cortés, con {-세요} (-seyo): 교회에 ___. («Venga a la iglesia, por favor.»)'), answer: '오세요', hint: T('La raíz termina en vocal.'), explanation: T('Tras vocal, {-세요} (-seyo) se une directamente a la raíz {오} (o).') },
    { kind: 'choose', prompt: T('Notas ahora que está lloviendo y lo comentas. ¿Qué dices?'), options: [T('비가 오네요'), T('비가 옵시다'), T('비가 오지 마세요')], answer: 0, explanation: T('{-네요} (-neyo) muestra que acabas de notar algo.') },
    { kind: 'match', prompt: T('Une la forma con su intención.'), pairs: [{ a: '읽습니까?', b: T('pregunta') }, { a: '읽으세요', b: T('petición') }, { a: '읽읍시다', b: T('invitación') }, { a: '읽네요', b: T('sorpresa') }], answer: [0, 1, 2, 3], explanation: T('El verbo es el mismo, {읽다} (ikda) «leer»; el final da la intención.') },
  ],
};
