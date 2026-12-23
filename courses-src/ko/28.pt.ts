import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Caminho, meio e limites: {로}, {부터}, {까지}'),
  subtitle: T('길로, 떡으로, 지금부터 영원까지'),
  section: T('As partículas'),
  bibleRef: ['PSA.23.3', 'PSA.121.8', 'MAT.4.4'],
  body: C(`Estas partículas mostram por onde, com quê, desde onde e até onde.

## A forma de ro

Depois de vogal e de {ㄹ} (l) usa-se {로} (ro); depois das outras consoantes, {으로} (euro): {학교로} (hakgyoro), {길로} (gillo), {집으로} (jibeuro).

## Direção e caminho

{집으로 가요} (jibeuro gayo) «vou em direção à casa». É parecido com {집에 가요} (jibe gayo), mas destaca o rumo. No Salmo 23.3, {의의 길로} (uiui gillo) é «pelo caminho da justiça».

## Meio e matéria

{로} mostra também com que se faz algo: {한국어로 말해요} (hangugeoro malhaeyo) «falo em coreano», {버스로 가요} (beoseuro gayo) «vou de ônibus».

## Desde e até

{부터} (buteo) marca o começo e {까지} (kkaji) marca o fim: {아침부터 밤까지} (achimbuteo bamkkaji) «da manhã até a noite». As duas também andam sozinhas: {내일까지} (naeilkkaji) «até amanhã». Quando se trata de dois lugares, o ponto de partida costuma levar {에서} (eseo): {집에서 학교까지} (jibeseo hakgyokkaji) «de casa até a escola».`),
  vocab: [
    V('로', '로', 'por, com, para (rumo)'),
    V('부터', '부터', 'desde, a partir de'),
    V('까지', '까지', 'até'),
    V('밤', '밤', 'noite'),
    V('버스', '버스', 'ônibus'),
    V('처음', '처음', 'começo'),
    V('끝', '끝', 'fim'),
    V('영원', '영원', 'eternidade'),
    V('지키다', '지키다', 'guardar'),
    V('살다', '살다', 'viver, morar'),
  ],
  rules: [
    { n: '1', text: T('{로} depois de vogal e de {ㄹ} (l); {으로} depois das outras consoantes.') },
    { n: '2', text: T('{로}: rumo, caminho, meio.') },
    { n: '3', text: T('{부터}: começo. {까지}: fim. Cada uma pode vir sozinha.') },
  ],
  notes: [
    { label: T('Por meio de Jesus'), text: T('Em João 14.6, {나로 말미암지 않고는} (naro malmiamji ankoneun) quer dizer «a não ser por mim». {로 말미암다} (ro malmiamda) é uma expressão da Bíblia antiga: «por meio de, por causa de». Hoje se diz {나를 통해} (nareul tonghae) «por meio de mim».') },
  ],
  examples: [
    { text: '의의 길로 인도하시는도다', translit: 'uiui gillo indohasineundoda', gloss: T('Guia-me pelo caminho da justiça.') },
    { text: '지금부터 영원까지 지키시리로다', translit: 'jigeumbuteo yeongwonkkaji jikisiriroda', gloss: T('Guardará desde agora e para sempre.') },
    { text: '사람이 떡으로만 살것이 아니요', translit: 'sarami tteogeuroman salgeosi aniyo', gloss: T('O homem não viverá só de pão.') },
    { text: '우리는 한국어로 기도해요.', translit: 'urineun hangugeoro gidohaeyo.', gloss: T('Nós oramos em coreano.') },
  ],
  tables: [
    { caption: T('Usos das três partículas'), head: [T('Ideia'), T('Partícula'), T('Exemplo')], rows: [[T('rumo'), '(으)로', '집으로 (jibeuro)'], [T('caminho'), '(으)로', '이 길로 (i gillo)'], [T('meio'), '(으)로', '버스로 (beoseuro)'], [T('começo'), '부터', '처음부터 (cheoeumbuteo)'], [T('fim'), '까지', '끝까지 (kkeutkkaji)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é a forma certa com {길} (gil) «caminho»?'), options: [T('길으로'), T('길로'), T('길까로')], answer: 1, explanation: T('Depois de {ㄹ} (l) usa-se {로} (ro), como depois de vogal.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva «manhã» com a partícula que marca o começo: ___ 밤까지. («Da manhã até a noite.»)'), answer: '아침부터', hint: T('O nome é {아침} (achim); é uma extensão de tempo.'), explanation: T('{부터} (buteo) marca o começo e {까지} (kkaji) marca o fim.') },
    { kind: 'choose', prompt: T('Em {버스로 가요} (beoseuro gayo), o que {로} mostra?'), options: [T('o ponto final'), T('o meio de transporte'), T('o dono')], answer: 1, explanation: T('{로} com um veículo diz como se vai.') },
    { kind: 'match', prompt: T('Ligue a expressão ao sentido.'), pairs: [{ a: '내일부터', b: T('a partir de amanhã') }, { a: '내일까지', b: T('até amanhã') }, { a: '한국어로', b: T('em coreano') }, { a: '집으로', b: T('em direção à casa') }], answer: [0, 1, 2, 3], explanation: T('{부터} (buteo) abre, {까지} (kkaji) fecha e {로} (ro) mostra meio ou rumo.') },
  ],
};
