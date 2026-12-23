import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Falar de quem se respeita'),
  subtitle: T('-시-, 께서, 계시다, 말씀'),
  section: T('A frase'),
  bibleRef: ['JHN.1.1', 'JHN.11.25', 'PSA.23.1'],
  body: C(`O tom do final mostra respeito a quem ouve. Outra marca, {-시-} (-si-), mostra respeito à pessoa de quem se fala.

## A sílaba -si-

{-시-} vem depois de vogal e {-으시-} (-eusi-) depois de consoante, logo após o radical. Com {-어요} (-eoyo) dá {-세요} (-seyo): {아버지가 가세요} (abeojiga gaseyo) «meu pai vai». No tom formal: {가십니다} (gasimnida). Ela não se usa para falar de si mesmo.

## Partícula de respeito

{께서} (kkeseo) substitui {이/가} para pessoas muito respeitadas: {하나님께서 사랑하십니다} (hananimkkeseo saranghasimnida) «Deus ama».

## Verbos que trocam de palavra

{있다} (itda) «estar» vira {계시다} (gyesida). {먹다} (meokda) vira {드시다} (deusida). {자다} (jada) vira {주무시다} (jumusida). Aqui não basta acrescentar uma sílaba.

## Nomes de respeito

{님} (nim) se junta a títulos: {목사님} (moksanim) «pastor», {선생님} (seonsaengnim) «professor». Alguns nomes têm forma própria: {말} (mal) «palavra» vira {말씀} (malsseum), e {이름} (ireum) «nome» vira {성함} (seongham).`),
  vocab: [
    V('계시다', '계시다', 'estar (com respeito)'),
    V('드시다', '드시다', 'comer (com respeito)'),
    V('주무시다', '주무시다', 'dormir (com respeito)'),
    V('말씀', '말씀', 'palavra (com respeito)'),
    V('목사님', '목사님', 'pastor'),
    V('예수님', '예수님', 'Jesus (com respeito)'),
    V('주님', '주님', 'o Senhor'),
    V('할머니', '할머니', 'avó'),
    V('할아버지', '할아버지', 'avô'),
    V('성함', '성함', 'nome (com respeito)'),
  ],
  rules: [
    { n: '1', text: T('{-시-} depois de vogal, {-으시-} depois de consoante; com {-어요}, vira {-세요}.') },
    { n: '2', text: T('{께서} é a partícula de sujeito com respeito.') },
    { n: '3', text: T('Não use {-시-} nem {님} para si mesmo.') },
  ],
  notes: [
    { label: T('Cristo e Deus na KRV'), text: T('A Bíblia antiga usa {예수께서} (yesukkeseo), com {께서} (kkeseo), mas sem {님} (nim). Hoje, na igreja, diz-se {예수님} (yesunim). Em {계시니라} (gyesinira) «estava» e {하나님이시니라} (hananimisinira) «era Deus», de João 1.1, você já reconhece {계시다} (gyesida) e {-시-} (-si-).') },
  ],
  examples: [
    { text: '할머니께서 집에 계세요.', translit: 'halmeonikkeseo jibe gyeseyo.', gloss: T('A avó está em casa.') },
    { text: '목사님께서 말씀하십니다.', translit: 'moksanimkkeseo malsseumhasimnida.', gloss: T('O pastor fala.') },
    { text: '태초에 말씀이 계시니라', translit: 'taechoe malsseumi gyesinira', gloss: T('No princípio estava a Palavra.') },
    { text: '예수께서 가라사대 나는 부활이요 생명이니', translit: 'yesukkeseo garasadae naneun buhwariyo saengmyeongini', gloss: T('Jesus disse: Eu sou a ressurreição e a vida.') },
  ],
  tables: [
    { caption: T('Formas comuns e de respeito'), head: [T('Sentido'), T('Comum'), T('Com respeito')], rows: [[T('vai'), '가요 (gayo)', '가세요 (gaseyo)'], [T('lê'), '읽어요 (ilgeoyo)', '읽으세요 (ilgeuseyo)'], [T('está'), '있어요 (isseoyo)', '계세요 (gyeseyo)'], [T('come'), '먹어요 (meogeoyo)', '드세요 (deuseyo)'], [T('dorme'), '자요 (jayo)', '주무세요 (jumuseyo)']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Meu pai lê» com respeito é:'), options: [T('아버지께서 읽으세요'), T('아버지께서 읽어요'), T('아버지께서 읽세요')], answer: 0, explanation: T('O respeito aparece no verbo com {-으세요} (-euseyo) depois de consoante.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva a forma de respeito de {자요} (jayo): 할아버지께서 ___. («O avô dorme.»)'), answer: '주무세요', hint: T('O verbo do dicionário é {주무시다} (jumusida).'), explanation: T('{자다} (jada) troca de palavra: {주무시다} (jumusida) com {-어요} (-eoyo) dá {주무세요} (jumuseyo).') },
    { kind: 'choose', prompt: T('De quem você não deve falar com {-시-} (-si-)?'), options: [T('de você mesmo'), T('do seu avô'), T('do pastor')], answer: 0, explanation: T('{-시-} (-si-) honra a outra pessoa; usá-lo para si mesmo soa errado.') },
    { kind: 'match', prompt: T('Ligue a palavra comum à de respeito.'), pairs: [{ a: '있다', b: '계시다' }, { a: '먹다', b: '드시다' }, { a: '말', b: '말씀' }, { a: '이름', b: '성함' }], answer: [0, 1, 2, 3], explanation: T('Algumas palavras mudam inteiras quando se fala com respeito.') },
  ],
};
