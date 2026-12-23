import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Camino, medio y límites: {로}, {부터}, {까지}'),
  subtitle: T('길로, 떡으로, 지금부터 영원까지'),
  section: T('Las partículas'),
  bibleRef: ['PSA.23.3', 'PSA.121.8', 'MAT.4.4'],
  body: C(`Estas partículas muestran por dónde, con qué, desde dónde y hasta dónde.

## La forma de ro

Tras vocal y tras {ㄹ} (l) se usa {로} (ro); tras las otras consonantes, {으로} (euro): {학교로} (hakgyoro), {길로} (gillo), {집으로} (jibeuro).

## Dirección y camino

{집으로 가요} (jibeuro gayo) «voy hacia casa». Se parece a {집에 가요} (jibe gayo), pero destaca el rumbo. En el Salmo 23.3, {의의 길로} (uiui gillo) es «por el camino de la justicia».

## Medio y materia

{로} muestra también con qué se hace algo: {한국어로 말해요} (hangugeoro malhaeyo) «hablo en coreano», {버스로 가요} (beoseuro gayo) «voy en autobús».

## Desde y hasta

{부터} (buteo) marca el comienzo y {까지} (kkaji) marca el final: {아침부터 밤까지} (achimbuteo bamkkaji) «de la mañana a la noche». Las dos también van solas: {내일까지} (naeilkkaji) «hasta mañana». Cuando se trata de dos lugares, el punto de partida suele llevar {에서} (eseo): {집에서 학교까지} (jibeseo hakgyokkaji) «de casa a la escuela».`),
  vocab: [
    V('로', '로', 'por, con, hacia'),
    V('부터', '부터', 'desde, a partir de'),
    V('까지', '까지', 'hasta'),
    V('밤', '밤', 'noche'),
    V('버스', '버스', 'autobús'),
    V('처음', '처음', 'comienzo'),
    V('끝', '끝', 'fin'),
    V('영원', '영원', 'eternidad'),
    V('지키다', '지키다', 'guardar'),
    V('살다', '살다', 'vivir'),
  ],
  rules: [
    { n: '1', text: T('{로} tras vocal y tras {ㄹ} (l); {으로} tras las otras consonantes.') },
    { n: '2', text: T('{로}: rumbo, camino, medio.') },
    { n: '3', text: T('{부터}: comienzo. {까지}: final. Cada una puede ir sola.') },
  ],
  notes: [
    { label: T('Por medio de Jesús'), text: T('En Juan 14.6, {나로 말미암지 않고는} (naro malmiamji ankoneun) quiere decir «si no es por mí». {로 말미암다} (ro malmiamda) es una expresión de la Biblia antigua: «por medio de, a causa de». Hoy se dice {나를 통해} (nareul tonghae) «por medio de mí».') },
  ],
  examples: [
    { text: '의의 길로 인도하시는도다', translit: 'uiui gillo indohasineundoda', gloss: T('Me guía por el camino de la justicia.') },
    { text: '지금부터 영원까지 지키시리로다', translit: 'jigeumbuteo yeongwonkkaji jikisiriroda', gloss: T('Guardará desde ahora y para siempre.') },
    { text: '사람이 떡으로만 살것이 아니요', translit: 'sarami tteogeuroman salgeosi aniyo', gloss: T('No solo de pan vivirá el hombre.') },
    { text: '우리는 한국어로 기도해요.', translit: 'urineun hangugeoro gidohaeyo.', gloss: T('Nosotros oramos en coreano.') },
  ],
  tables: [
    { caption: T('Usos de las tres partículas'), head: [T('Idea'), T('Partícula'), T('Ejemplo')], rows: [[T('rumbo'), '(으)로', '집으로 (jibeuro)'], [T('camino'), '(으)로', '이 길로 (i gillo)'], [T('medio'), '(으)로', '버스로 (beoseuro)'], [T('comienzo'), '부터', '처음부터 (cheoeumbuteo)'], [T('final'), '까지', '끝까지 (kkeutkkaji)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es la forma correcta con {길} (gil) «camino»?'), options: [T('길으로'), T('길로'), T('길까로')], answer: 1, explanation: T('Tras {ㄹ} (l) se usa {로} (ro), como tras vocal.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe «mañana» (parte del día) con la partícula que marca el comienzo: ___ 밤까지. («De la mañana a la noche.»)'), answer: '아침부터', hint: T('El nombre es {아침} (achim); es una extensión de tiempo.'), explanation: T('{부터} (buteo) marca el comienzo y {까지} (kkaji) marca el final.') },
    { kind: 'choose', prompt: T('En {버스로 가요} (beoseuro gayo), ¿qué muestra {로}?'), options: [T('el punto final'), T('el medio de transporte'), T('el dueño')], answer: 1, explanation: T('{로} con un vehículo dice cómo se va.') },
    { kind: 'match', prompt: T('Une la expresión con su sentido.'), pairs: [{ a: '내일부터', b: T('a partir de mañana') }, { a: '내일까지', b: T('hasta mañana') }, { a: '한국어로', b: T('en coreano') }, { a: '집으로', b: T('hacia casa') }], answer: [0, 1, 2, 3], explanation: T('{부터} (buteo) abre, {까지} (kkaji) cierra y {로} (ro) muestra medio o rumbo.') },
  ],
};
