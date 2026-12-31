import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('As primeiras partículas'),
  subtitle: T('은/는, 이/가, 을/를'),
  section: T('As partículas'),
  bibleRef: ['JHN.3.16', 'JHN.8.12'],
  body: C(`Em coreano, uma sílaba colada no fim do nome mostra o papel dele na frase. Essa sílaba se chama partícula.

## Três papéis

{은/는} (eun/neun) marca o tema, aquilo de que se fala. {이/가} (i/ga) marca o sujeito, quem faz ou o que existe. {을/를} (eul/reul) marca o objeto, aquilo que recebe a ação.

## Por que duas formas

A escolha depende só do som final do nome. Depois de consoante: {은}, {이}, {을}. Depois de vogal: {는}, {가}, {를}. Assim, {물이 있어요} (muri isseoyo) «há água», mas {나무가 있어요} (namuga isseoyo) «há uma árvore». O sentido da partícula é o mesmo.

## Tudo junto

A partícula se escreve colada ao nome. {저는 책을 읽어요} (jeoneun chaegeul ilgeoyo) «eu leio um livro» tem duas: {저는} é o tema e {책을} é o objeto.

## Sem artigo e sem gênero

O coreano não tem «o» nem «um», e os nomes não são masculinos nem femininos. {책} (chaek) pode ser «um livro», «o livro» ou até «livros». O contexto decide.`),
  vocab: [
    V('물', '물', 'água'),
    V('사람', '사람', 'pessoa'),
    V('하나님', '하나님', 'Deus'),
    V('저', '저', 'eu (humilde)'),
    V('있어요', '있다', 'há, existe'),
    V('읽어요', '읽다', 'lê'),
    V('좋아요', '좋다', 'é bom'),
    V('집', '집', 'casa'),
    V('말씀', '말씀', 'palavra (respeitoso)'),
    V('사랑', '사랑', 'amor'),
  ],
  rules: [
    { n: '1', text: T('Depois de consoante: {은}, {이}, {을}.') },
    { n: '2', text: T('Depois de vogal: {는}, {가}, {를}.') },
    { n: '3', text: T('A partícula vem depois do nome, sem espaço.') },
  ],
  notes: [
    { label: T('Tema ou sujeito?'), text: T('Nas traduções, {은/는} e {이/가} podem dar a mesma frase. Por enquanto, leia {은/는} como «quanto a…» e {이/가} como quem faz ou o que há.') },
  ],
  examples: [
    { text: '물이 좋아요.', translit: 'muri joayo.', gloss: T('A água é boa.') },
    { text: '하나님이 세상을 이처럼 사랑하사', translit: 'hananimi sesangeul icheoreom saranghasa', gloss: T('Deus amou tanto o mundo.') },
    { text: '나는 세상의 빛이니', translit: 'naneun sesangui bichini', gloss: T('Eu sou a luz do mundo.') },
  ],
  tables: [
    { caption: T('As três partículas'), head: [T('Papel'), T('Depois de consoante'), T('Depois de vogal')], rows: [[T('tema'), '책은 (chaegeun)', '나무는 (namuneun)'], [T('sujeito'), '책이 (chaegi)', '나무가 (namuga)'], [T('objeto'), '책을 (chaegeul)', '나무를 (namureul)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é a forma de sujeito de {친구} (chingu) «amigo»?'), options: [T('친구가'), T('친구이'), T('친구를')], answer: 0, explanation: T('{친구} (chingu) termina em vogal, por isso recebe {가}. {를} marcaria o objeto.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva «pessoa» com a partícula de sujeito: ___ 있어요 («há uma pessoa»).'), answer: '사람이', hint: T('O nome {사람} (saram) termina em consoante.'), explanation: T('Depois de consoante, a partícula de sujeito é {이}: {사람이} (sarami).') },
    { kind: 'choose', prompt: T('Em {저는 책을 읽어요} (jeoneun chaegeul ilgeoyo), qual é o papel de {책을}?'), options: [T('objeto'), T('tema'), T('sujeito')], answer: 0, explanation: T('{을} marca o que recebe a ação: o livro é lido.') },
    { kind: 'match', prompt: T('Ligue o nome à sua forma de objeto.'), pairs: [{ a: '물', b: '물을' }, { a: '바다', b: '바다를' }, { a: '집', b: '집을' }, { a: '나라', b: '나라를' }], answer: [0, 1, 2, 3], explanation: T('{물} (mul) e {집} (jip) terminam em consoante e levam {을}; {바다} (bada) e {나라} (nara) terminam em vogal e levam {를}.') },
  ],
};
