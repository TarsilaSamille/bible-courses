import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Também, e, só, cada: {도}, {과/와}, {만}, {마다}'),
  subtitle: T('너희도, 하늘과 땅, 자마다'),
  section: T('As partículas'),
  bibleRef: ['JHN.13.34', 'REV.22.13', 'JHN.3.16'],
  body: C(`Algumas partículas não dizem se o nome é sujeito ou objeto. Elas somam, juntam ou limitam.

## Também

{도} (do) quer dizer «também» e toma o lugar de {은/는}, {이/가} e {을/를}: {저도 가요} (jeodo gayo) «eu também vou». Com as outras partículas, ela se soma: {집에서도} (jibeseodo) «em casa também».

## E, entre dois nomes

{과} (gwa) vem depois de consoante e {와} (wa) depois de vogal: {하늘과 땅} (haneulgwa ttang) «céu e terra», {친구와 저} (chinguwa jeo) «o amigo e eu». Repare que aqui a forma com consoante segue uma consoante. Na fala usa-se muito {하고} (hago), igual para todos: {빵하고 물} (ppanghago mul) «pão e água». A mesma partícula quer dizer «com»: {친구와 가요} (chinguwa gayo) «vou com o amigo».

## Só

{만} (man) limita: {물만 마셔요} (mulman masyeoyo) «bebo só água».

## Cada

{마다} (mada) quer dizer «cada, todo»: {날마다} (nalmada) «todo dia», {사람마다} (sarammada) «cada pessoa».

## Só com nomes

{과/와} une nomes. Para unir verbos, continue usando {-고} (-go): {먹고 마셔요} (meokgo masyeoyo) «come e bebe».`),
  vocab: [
    V('도', '도', 'também'),
    V('과', '과', 'e, com (depois de consoante)'),
    V('와', '와', 'e, com (depois de vogal)'),
    V('하고', '하고', 'e, com (na fala)'),
    V('만', '만', 'só'),
    V('마다', '마다', 'cada'),
    V('날', '날', 'dia'),
    V('시작', '시작', 'começo'),
    V('나중', '나중', 'depois, o último'),
    V('은혜', '은혜', 'graça'),
  ],
  rules: [
    { n: '1', text: T('{도} substitui {은/는}, {이/가}, {을/를} e se soma às outras.') },
    { n: '2', text: T('{과} depois de consoante, {와} depois de vogal, entre nomes.') },
    { n: '3', text: T('{만} limita; {마다} distribui.') },
  ],
  notes: [
    { label: T('Ordem quando há duas partículas'), text: T('As partículas de lugar e meio vêm antes de {도} (do) e {만} (man): {땅에서도} (ttangeseodo) «também na terra» (Mateus 6.10), {떡으로만} (tteogeuroman) «só de pão» (Mateus 4.4).') },
  ],
  examples: [
    { text: '너희도 서로 사랑하라', translit: 'neohuido seoro saranghara', gloss: T('Amai-vos também vós uns aos outros.') },
    { text: '처음과 나중이요 시작과 끝이라', translit: 'cheoeumgwa najungiyo sijakgwa kkeuchira', gloss: T('Sou o primeiro e o último, o começo e o fim.') },
    { text: '저를 믿는 자마다', translit: 'jeoreul minneun jamada', gloss: T('Todo aquele que nele crê.') },
    { text: '저도 날마다 성경을 읽어요.', translit: 'jeodo nalmada seonggyeongeul ilgeoyo.', gloss: T('Eu também leio a Bíblia todos os dias.') },
  ],
  tables: [
    { caption: T('As partículas que somam e limitam'), head: [T('Partícula'), T('Sentido'), T('Depois de consoante'), T('Depois de vogal')], rows: [['도 (do)', T('também'), '물도 (muldo)', '저도 (jeodo)'], ['과/와', T('e, com'), '물과 (mulgwa)', '친구와 (chinguwa)'], ['하고 (hago)', T('e, com'), '물하고 (mulhago)', '친구하고 (chinguhago)'], ['만 (man)', T('só'), '물만 (mulman)', '저만 (jeoman)'], ['마다 (mada)', T('cada'), '날마다 (nalmada)', '나라마다 (naramada)']] },
  ],
  exercise: { kind: 'choose', prompt: T('«O amigo e eu» na escrita é:'), options: [T('친구과 저'), T('친구고 저'), T('친구와 저')], answer: 2, explanation: T('{친구} (chingu) termina em vogal e pede {와} (wa). {-고} (-go) une verbos.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva o «eu» humilde com a partícula que quer dizer «também»: ___ 가요. («Eu também vou.»)'), answer: '저도', hint: T('A partícula toma o lugar de {는} (neun).'), explanation: T('{도} (do) substitui a partícula de tema: {저는} (jeoneun) passa a {저도} (jeodo).') },
    { kind: 'choose', prompt: T('O que quer dizer {물만 마셔요} (mulman masyeoyo)?'), options: [T('bebe água também'), T('bebe água todo dia'), T('bebe só água')], answer: 2, explanation: T('{만} (man) exclui as outras bebidas.') },
    { kind: 'match', prompt: T('Ligue a expressão ao sentido.'), pairs: [{ a: '친구도', b: T('o amigo também') }, { a: '친구만', b: T('só o amigo') }, { a: '친구와', b: T('com o amigo') }, { a: '친구마다', b: T('cada amigo') }], answer: [0, 1, 2, 3], explanation: T('O nome não muda; a partícula soma, limita, junta ou distribui.') },
  ],
};
