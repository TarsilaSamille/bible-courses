import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Tema ou sujeito: {은/는} e {이/가}'),
  subtitle: T('말씀이 계시니라 … 말씀은'),
  section: T('As partículas'),
  bibleRef: ['JHN.1.1', 'JHN.15.5', '1CO.13.4'],
  body: C(`As duas partículas podem cair no mesmo nome. A diferença está no que é novo na frase.

## Apresentar: i, ga

{이/가} (i/ga) apresenta algo novo ou responde a «quem?» e «o quê?»: {누가 왔어요?} (nuga wasseoyo?) «quem veio?», {친구가 왔어요} (chinguga wasseoyo) «foi o amigo que veio». A novidade está no sujeito.

## Falar sobre: eun, neun

{은/는} (eun/neun) toma algo já conhecido e diz alguma coisa sobre ele: {친구는 학생이에요} (chinguneun haksaengieyo) «o meu amigo é estudante». A novidade está no que vem depois.

## João 1.1 mostra as duas

Primeiro, {태초에 말씀이 계시니라} (taechoe malsseumi gyesinira): a Palavra entra em cena com {이}. No fim do versículo, {이 말씀은 곧 하나님이시니라} (i malsseumeun got hananimisinira): ela já é conhecida, e o texto diz quem ela é, com {은}.

## Contraste

{은/는} também opõe duas coisas: {빵은 있지만 물은 없어요} (ppangeun itjiman mureun eopseoyo) «pão há, mas água não».

## Dentro de uma descrição

Na frase que descreve um nome, o sujeito leva {이/가}: {제가 읽는 책} (jega ingneun chaek) «o livro que eu leio».`),
  vocab: [
    V('학생', '학생', 'estudante'),
    V('포도나무', '포도나무', 'videira'),
    V('가지', '가지', 'ramo'),
    V('곧', '곧', 'ou seja; logo'),
    V('오래', '오래', 'por muito tempo'),
    V('온유하다', '온유하다', 'ser manso, bondoso'),
    V('계시다', '계시다', 'estar (com respeito)'),
    V('형제', '형제', 'irmão, irmãos'),
    V('이야기', '이야기', 'história, conversa'),
    V('알다', '알다', 'saber, conhecer'),
  ],
  rules: [
    { n: '1', text: T('{이/가}: o novo está no sujeito.') },
    { n: '2', text: T('{은/는}: o novo está no que se diz depois.') },
    { n: '3', text: T('{은/는} também marca contraste entre duas coisas.') },
  ],
  notes: [
    { label: T('Apresentar-se'), text: T('Ao dizer quem você é, use o tema: {저는 학생이에요} (jeoneun haksaengieyo) «sou estudante». {제가 학생이에요} (jega haksaengieyo) responde a outra pergunta: «quem aqui é o estudante?».') },
  ],
  examples: [
    { text: '태초에 말씀이 계시니라', translit: 'taechoe malsseumi gyesinira', gloss: T('No princípio estava a Palavra.') },
    { text: '이 말씀은 곧 하나님이시니라', translit: 'i malsseumeun got hananimisinira', gloss: T('Esta Palavra era Deus.') },
    { text: '나는 포도나무요 너희는 가지니', translit: 'naneun podonamuyo neohuineun gajini', gloss: T('Eu sou a videira, e vocês são os ramos.') },
  ],
  tables: [
    { caption: T('Quando usar cada uma'), head: [T('Situação'), T('Partícula'), T('Exemplo')], rows: [[T('resposta a «quem?»'), '이/가', '제가 했어요 (jega haesseoyo)'], [T('algo novo em cena'), '이/가', '비가 와요 (biga wayo)'], [T('falar do que já se conhece'), '은/는', '저는 학생이에요 (jeoneun haksaengieyo)'], [T('contraste'), '은/는', '빵은 있지만 물은 없어요 (ppangeun itjiman mureun eopseoyo)'], [T('sujeito dentro de uma descrição'), '이/가', '제가 읽는 책 (jega ingneun chaek)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Alguém pergunta «quem fez isto?». Você responde:'), options: [T('저는 했어요'), T('저를 했어요'), T('제가 했어요')], answer: 2, explanation: T('A resposta a «quem?» é a novidade, e por isso leva {가}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva «água» com a partícula de contraste: 빵은 있지만 ___ 없어요. («Pão há, mas água não.»)'), answer: '물은', hint: T('Use a mesma partícula que está em {빵은} (ppangeun).'), explanation: T('{은} nos dois nomes põe pão e água em contraste.') },
    { kind: 'choose', prompt: T('Em João 1.1, por que {말씀} aparece no fim com {은}?'), options: [T('porque termina em vogal'), T('porque é objeto'), T('porque já foi apresentado')], answer: 2, explanation: T('{말씀} (malsseum) entrou com {이}; depois, já conhecido, vira tema com {은}.') },
    { kind: 'match', prompt: T('Ligue a frase à situação.'), pairs: [{ a: '저는 학생이에요', b: T('você se apresenta') }, { a: '제가 학생이에요', b: T('você responde a «quem é o estudante?»') }, { a: '학생이 와요', b: T('você avisa que alguém chega') }], answer: [0, 1, 2], explanation: T('{는} fala de você; {가} e {이} apontam quem é ou quem vem.') },
  ],
};
