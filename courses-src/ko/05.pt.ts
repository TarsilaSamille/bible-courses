import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Eu, você, nós'),
  subtitle: T('나, 저, 너, 우리'),
  section: T('Os pronomes'),
  bibleRef: ['MAT.5.8', 'MAT.5.14', 'PSA.100.3'],
  body: C(`O pronome coreano mostra a relação entre quem fala e quem ouve. Por isso há mais de um «eu».

## Dois «eu»

{나} (na) é o «eu» comum, com amigos, com crianças e na escrita. {저} (jeo) é o «eu» humilde, usado com desconhecidos, com pessoas mais velhas e no trabalho. Quem está começando deve preferir {저}.

## Formas com partícula

Com a partícula de sujeito, as duas mudam: {나} dá {내가} (naega) e {저} dá {제가} (jega). «Meu» é {내} (nae) ou, com humildade, {제} (je): {제 이름} (je ireum) «meu nome».

## Falar com o outro

{너} (neo) é «você» só para amigos e para gente mais nova. Com os demais, o coreano costuma usar o nome ou o título: {선생님} (seonsaengnim) «professor», mesmo falando com ele. {당신} (dangsin) existe, mas entre estranhos pode soar rude.

## Nós e ele

{우리} (uri) é «nós» e também «nosso»: {우리 집} (uri jip) «nossa casa». Muitos dizem {우리} onde em português se diria «meu». {그} (geu) «ele» e {그녀} (geunyeo) «ela» são mais da escrita que da fala.`),
  vocab: [
    V('나', '나', 'eu (comum)'),
    V('저', '저', 'eu (humilde)'),
    V('너', '너', 'você (íntimo)'),
    V('너희', '너희', 'vocês (íntimo)'),
    V('우리', '우리', 'nós, nosso'),
    V('내', '내', 'meu (comum)'),
    V('제', '제', 'meu (humilde)'),
    V('그', '그', 'ele; aquele'),
    V('당신', '당신', 'você (uso restrito)'),
    V('선생님', '선생님', 'professor'),
  ],
  rules: [
    { n: '1', text: T('{나} é o «eu» comum; {저} é o «eu» humilde.') },
    { n: '2', text: T('Com a partícula de sujeito: {내가} e {제가}.') },
    { n: '3', text: T('Para falar com alguém com respeito, use o título ou o nome.') },
  ],
  notes: [
    { label: T('{저} na Bíblia antiga'), text: T('Na versão KRV, {저} (jeo) e {저희} (jeohui) muitas vezes querem dizer «ele» e «eles», um uso antigo: {저희가 하나님을 볼 것임이요} (jeohuiga hananimeul bol geosimiyo) é «eles verão a Deus» (Mateus 5.8). Hoje {저희} é o «nós» humilde.') },
  ],
  examples: [
    { text: '저는 물이 좋아요.', translit: 'jeoneun muri joayo.', gloss: T('Eu gosto de água.') },
    { text: '너희는 세상의 빛이라', translit: 'neohuineun sesangui bichira', gloss: T('Vocês são a luz do mundo.') },
    { text: '우리는 그의 것이니', translit: 'urineun geuui geosini', gloss: T('Nós somos dele.') },
  ],
  tables: [
    { caption: T('Os pronomes e suas formas'), head: [T('Pronome'), T('Tema'), T('Sujeito'), T('Posse')], rows: [['나 (na)', '나는 (naneun)', '내가 (naega)', '내 (nae)'], ['저 (jeo)', '저는 (jeoneun)', '제가 (jega)', '제 (je)'], ['너 (neo)', '너는 (neoneun)', '네가 (nega)', '네 (ne)'], ['우리 (uri)', '우리는 (urineun)', '우리가 (uriga)', '우리 (uri)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Com um desconhecido mais velho, qual «eu» você usa?'), options: [T('나'), T('너'), T('저')], answer: 2, explanation: T('{저} (jeo) é o «eu» humilde. {나} (na) é para quem é próximo, e {너} (neo) quer dizer «você».') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva o «eu» humilde já com a partícula de sujeito: ___ 읽어요 («eu leio»).'), answer: '제가', hint: T('O pronome muda de vogal antes de {가} (ga).'), explanation: T('{저} (jeo) não fica igual antes de {가} (ga): a forma é {제가} (jega).') },
    { kind: 'choose', prompt: T('O que significa {우리 집} (uri jip)?'), options: [T('a casa dele'), T('a casa deles'), T('nossa casa')], answer: 2, explanation: T('{우리} (uri) é «nós» e, antes de um nome, «nosso».') },
    { kind: 'match', prompt: T('Ligue o pronome ao sentido de hoje.'), pairs: [{ a: '저', b: T('eu, com humildade') }, { a: '너', b: T('você, íntimo') }, { a: '우리', b: T('nós') }, { a: '그', b: T('ele') }], answer: [0, 1, 2, 3], explanation: T('Na Bíblia antiga, {저} (jeo) pode ser «ele»; hoje é o «eu» humilde.') },
  ],
};
