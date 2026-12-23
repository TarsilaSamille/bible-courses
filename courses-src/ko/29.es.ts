import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('También, y, solo, cada: {도}, {과/와}, {만}, {마다}'),
  subtitle: T('너희도, 하늘과 땅, 자마다'),
  section: T('Las partículas'),
  bibleRef: ['JHN.13.34', 'REV.22.13', 'JHN.3.16'],
  body: C(`Algunas partículas no dicen si el nombre es sujeto u objeto. Suman, juntan o limitan.

## También

{도} (do) quiere decir «también» y ocupa el lugar de {은/는}, {이/가} y {을/를}: {저도 가요} (jeodo gayo) «yo también voy». Con las otras partículas se suma: {집에서도} (jibeseodo) «en casa también».

## Y, entre dos nombres

{과} (gwa) va tras consonante y {와} (wa) tras vocal: {하늘과 땅} (haneulgwa ttang) «cielo y tierra», {친구와 저} (chinguwa jeo) «el amigo y yo». Fíjate en que aquí la forma con consonante sigue a una consonante. En el habla se usa mucho {하고} (hago), igual para todos: {빵하고 물} (ppanghago mul) «pan y agua». La misma partícula quiere decir «con»: {친구와 가요} (chinguwa gayo) «voy con el amigo».

## Solo

{만} (man) limita: {물만 마셔요} (mulman masyeoyo) «bebo solo agua».

## Cada

{마다} (mada) quiere decir «cada, todo»: {날마다} (nalmada) «todos los días», {사람마다} (sarammada) «cada persona».

## Solo con nombres

{과/와} une nombres. Para unir verbos, sigue usando {-고} (-go): {먹고 마셔요} (meokgo masyeoyo) «come y bebe».`),
  vocab: [
    V('도', '도', 'también'),
    V('과', '과', 'y, con (tras consonante)'),
    V('와', '와', 'y, con (tras vocal)'),
    V('하고', '하고', 'y, con (en el habla)'),
    V('만', '만', 'solo'),
    V('마다', '마다', 'cada'),
    V('날', '날', 'día'),
    V('시작', '시작', 'comienzo'),
    V('나중', '나중', 'después, lo último'),
    V('은혜', '은혜', 'gracia'),
  ],
  rules: [
    { n: '1', text: T('{도} sustituye a {은/는}, {이/가}, {을/를} y se suma a las otras.') },
    { n: '2', text: T('{과} tras consonante, {와} tras vocal, entre nombres.') },
    { n: '3', text: T('{만} limita; {마다} distribuye.') },
  ],
  notes: [
    { label: T('El orden cuando hay dos partículas'), text: T('Las partículas de lugar y medio van antes de {도} (do) y {만} (man): {땅에서도} (ttangeseodo) «también en la tierra» (Mateo 6.10), {떡으로만} (tteogeuroman) «solo de pan» (Mateo 4.4).') },
  ],
  examples: [
    { text: '너희도 서로 사랑하라', translit: 'neohuido seoro saranghara', gloss: T('Amaos también vosotros unos a otros.') },
    { text: '처음과 나중이요 시작과 끝이라', translit: 'cheoeumgwa najungiyo sijakgwa kkeuchira', gloss: T('Soy el primero y el último, el comienzo y el fin.') },
    { text: '저를 믿는 자마다', translit: 'jeoreul minneun jamada', gloss: T('Todo aquel que cree en él.') },
    { text: '저도 날마다 성경을 읽어요.', translit: 'jeodo nalmada seonggyeongeul ilgeoyo.', gloss: T('Yo también leo la Biblia todos los días.') },
  ],
  tables: [
    { caption: T('Las partículas que suman y limitan'), head: [T('Partícula'), T('Sentido'), T('Tras consonante'), T('Tras vocal')], rows: [['도 (do)', T('también'), '물도 (muldo)', '저도 (jeodo)'], ['과/와', T('y, con'), '물과 (mulgwa)', '친구와 (chinguwa)'], ['하고 (hago)', T('y, con'), '물하고 (mulhago)', '친구하고 (chinguhago)'], ['만 (man)', T('solo'), '물만 (mulman)', '저만 (jeoman)'], ['마다 (mada)', T('cada'), '날마다 (nalmada)', '나라마다 (naramada)']] },
  ],
  exercise: { kind: 'choose', prompt: T('«El amigo y yo», en la escritura, es:'), options: [T('친구과 저'), T('친구고 저'), T('친구와 저')], answer: 2, explanation: T('{친구} (chingu) termina en vocal y pide {와} (wa). {-고} (-go) une verbos.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe el «yo» humilde con la partícula que quiere decir «también»: ___ 가요. («Yo también voy.»)'), answer: '저도', hint: T('La partícula ocupa el lugar de {는} (neun).'), explanation: T('{도} (do) sustituye a la partícula de tema: {저는} (jeoneun) pasa a {저도} (jeodo).') },
    { kind: 'choose', prompt: T('¿Qué quiere decir {물만 마셔요} (mulman masyeoyo)?'), options: [T('bebe agua también'), T('bebe agua cada día'), T('bebe solo agua')], answer: 2, explanation: T('{만} (man) excluye las otras bebidas.') },
    { kind: 'match', prompt: T('Une la expresión con su sentido.'), pairs: [{ a: '친구도', b: T('el amigo también') }, { a: '친구만', b: T('solo el amigo') }, { a: '친구와', b: T('con el amigo') }, { a: '친구마다', b: T('cada amigo') }], answer: [0, 1, 2, 3], explanation: T('El nombre no cambia; la partícula suma, limita, junta o distribuye.') },
  ],
};
