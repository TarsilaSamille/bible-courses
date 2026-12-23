import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('Leitura: dois trechos dos Salmos'),
  subtitle: T('주의 말씀은 내 발에 등이요'),
  section: T('Leituras'),
  bibleRef: ['PSA.119.105', 'PSA.121.1-2'],
  body: C(`Leia devagar, procurando primeiro as partículas e depois o verbo no fim.

## Salmo 119.105

{주의 말씀은 내 발에 등이요 내 길에 빛이니이다} (juui malsseumeun nae bare deungiyo nae gire bichiniida). O tema é {주의 말씀은} «a palavra do Senhor»: {의} (ui) liga o dono à coisa. Depois vêm duas metades iguais. {내 발에} é «para os meus pés» e {내 길에} é «no meu caminho». Cada metade fecha com «ser»: {등이요} «é lâmpada, e» e {빛이니이다} «é luz».

## Salmo 121.1

{내가 산을 향하여 눈을 들리라} (naega saneul hyanghayeo nuneul deullira) «levantarei os olhos para os montes». {내가} é o sujeito, {눈을} é o objeto e {들리라} é {들다} (deulda) «levantar» com o futuro solene {-리라} (-rira). Depois vem a pergunta: {나의 도움이 어디서 올꼬} (naui doumi eodiseo olkko) «de onde virá o meu socorro?». {나의} é a forma longa de {내} (nae) «meu».

## Salmo 121.2

{나의 도움이 천지를 지으신 여호와에게서로다} (naui doumi cheonjireul jieusin yeohowaegeseoroda). {천지를 지으신} «que fez o céu e a terra» vem antes de {여호와} (yeohowa) «Jeová» e o descreve. {에게서} (egeseo) quer dizer «de», falando de alguém.`),
  vocab: [
    V('주', '주', 'Senhor'),
    V('여호와', '여호와', 'Jeová'),
    V('발', '발', 'pé'),
    V('등', '등', 'lâmpada'),
    V('눈', '눈', 'olho'),
    V('들다', '들다', 'levantar'),
    V('도움', '도움', 'ajuda, socorro'),
    V('천지', '천지', 'céu e terra'),
    V('어디', '어디', 'onde'),
    V('짓다', '짓다', 'fazer, construir'),
  ],
  rules: [
    { n: '1', text: T('{의} liga o dono à coisa: {주의 말씀}.') },
    { n: '2', text: T('{나의} é a forma longa de {내}.') },
    { n: '3', text: T('Quem descreve vem antes de quem é descrito.') },
  ],
  notes: [
    { label: T('Finais solenes deste texto'), text: T('{-니이다} (-niida) é um final antigo e muito respeitoso, usado aqui ao falar com Deus. {-로다} (-roda) afirma com emoção. {-ㄹ꼬} (-lkko) faz uma pergunta para si mesmo. Hoje se diria {빛입니다} (bichimnida) «é luz».') },
  ],
  examples: [
    { text: '주의 말씀은 내 발에 등이요', translit: 'juui malsseumeun nae bare deungiyo', gloss: T('A palavra do Senhor é lâmpada para os meus pés.') },
    { text: '내가 산을 향하여 눈을 들리라', translit: 'naega saneul hyanghayeo nuneul deullira', gloss: T('Levantarei os olhos para os montes.') },
    { text: '나의 도움이 어디서 올꼬', translit: 'naui doumi eodiseo olkko', gloss: T('De onde virá o meu socorro?') },
  ],
  tables: [
    { caption: T('O Salmo 119.105 em partes'), head: [T('Texto'), T('Análise'), T('Sentido')], rows: [['주의 (juui)', T('dono + {의}'), T('do Senhor')], ['말씀은 (malsseumeun)', T('nome + tema'), T('a palavra')], ['내 발에 (nae bare)', T('«meu» + nome + {에}'), T('para os meus pés')], ['등이요 (deungiyo)', T('nome + «ser» + «e»'), T('é lâmpada, e')], ['내 길에 (nae gire)', T('«meu» + nome + {에}'), T('no meu caminho')], ['빛이니이다 (bichiniida)', T('nome + «ser» solene'), T('é luz')]] },
  ],
  exercise: { kind: 'choose', prompt: T('No Salmo 119.105, qual é o tema da frase?'), options: [T('내 발'), T('내 길'), T('주의 말씀')], answer: 2, explanation: T('{은} marca {주의 말씀} (juui malsseum) como tema; os outros dois levam {에} (e).') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva «olho» com a partícula de objeto, como no Salmo 121.1: ___ 들리라.'), answer: '눈을', hint: T('O nome termina em {ㄴ} (n).'), explanation: T('Depois de consoante, o objeto leva {을}: {눈을} (nuneul).') },
    { kind: 'choose', prompt: T('Em {천지를 지으신 여호와} (cheonjireul jieusin yeohowa), o que faz {천지를 지으신}?'), options: [T('é o sujeito da frase'), T('faz uma pergunta'), T('descreve Jeová')], answer: 2, explanation: T('É uma descrição, «que fez o céu e a terra», posta antes do nome.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: '발', b: T('pé') }, { a: '눈', b: T('olho') }, { a: '길', b: T('caminho') }, { a: '도움', b: T('ajuda') }], answer: [0, 1, 2, 3], explanation: T('Todas estão nos dois salmos lidos.') },
  ],
};
