import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Ordem, desejo e finalidade'),
  subtitle: T('слушай! да будет! чтобы вы имели'),
  section: T('O verbo: tempo, modo e negação'),
  bibleRef: ['MRK.12.29', 'MAT.6.10', 'JHN.16.33', 'EXO.20.13'],
  body: C(`Para mandar, desejar e dizer para quê, o russo tem três recursos simples.

## A ordem

Parte-se da forma de «eles», no presente ou no futuro perfectivo, e tira-se o final. Depois de vogal se põe {-й}: {читают}, {читай!} «lê!». Depois de consoante se põe {-и}, ou {-ь} quando a forma de «eu» não tem acento no final: {говорят}, {говори!} «fala!»; {приготовят}, {приготовь!} «prepara!».

Para várias pessoas, ou por respeito, junta-se {-те}: {читайте!}, {говорите!}. {будь!} «sê!» segue a regra; {дай!} «dá!» é irregular. Depois de duas consoantes fica {-и}: {помни!} «lembra-te!».

## A proibição

Um mandamento negativo costuma usar o imperfectivo: {не убивай} «não mates», {не бойся} «não temas».

## O desejo

{пусть} mais o verbo na terceira pessoa é «que ele faça»: {пусть он читает} «que ele leia». Na Bíblia e na oração aparece {да}: {да будет свет} «haja luz».

## A finalidade

{чтобы} é «para, para que». Com o mesmo sujeito leva infinitivo: {я пришёл, чтобы читать} «vim para ler». Com outro sujeito leva a forma do passado: {я хочу, чтобы ты читал} «quero que leias».`),
  vocab: [
    V('слушать', 'слушать', 'escutar'),
    V('пусть', 'пусть', 'que (desejo)'),
    V('да', 'да', 'que (desejo solene); sim'),
    V('чтобы', 'чтобы', 'para, para que'),
    V('воля', 'воля', 'vontade'),
    V('единый', 'единый', 'único, uno'),
    V('убивать', 'убивать', 'matar'),
    V('будь', 'быть', 'sê!'),
    V('дай', 'дать', 'dá!'),
    V('имели', 'иметь', 'tivésseis; tinham'),
  ],
  rules: [
    { n: '1', text: T('Várias pessoas ou respeito: imperativo + {-те}.') },
    { n: '2', text: T('Desejo: {пусть} ou {да} + terceira pessoa.') },
    { n: '3', text: T('{чтобы} + infinitivo com o mesmo sujeito; {чтобы} + passado com outro.') },
  ],
  notes: [
    { label: T('O pedido e o aspecto'), text: T('Um pedido de ato único costuma ir no perfectivo: {дай мне хлеб} «dá-me pão». Uma ordem que vale para muitas vezes vai no imperfectivo: {читай каждый день} «lê todos os dias».') },
  ],
  examples: [
    { text: 'слушай, Израиль! Господь Бог наш есть Господь единый', translit: 'slushay, Izrail’! Gospod’ Bog nash yest’ Gospod’ yedinɨy', gloss: T('Escuta, Israel! O Senhor nosso Deus é o único Senhor.') },
    { text: 'да будет воля Твоя', translit: 'da budet volya Tvoya', gloss: T('Seja feita a tua vontade.') },
    { text: 'чтобы вы имели во Мне мир', translit: 'chtobɨ vɨ imeli vo Mne mir', gloss: T('Para que em mim tenhais paz.') },
    { text: 'Не убивай.', translit: 'Ne ubivay.', gloss: T('Não mates.') },
  ],
  tables: [
    { caption: T('O imperativo'), head: [T('Infinitivo'), T('Eles'), T('Tu'), T('Vós')], rows: [['читать', 'читают', 'читай', 'читайте'], ['говорить', 'говорят', 'говори', 'говорите'], ['любить', 'любят', 'люби', 'любите'], ['приготовить', 'приготовят', 'приготовь', 'приготовьте'], ['дать', 'дадут', 'дай', 'дайте'], ['быть', 'будут', 'будь', 'будьте']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Quero que ele leia» é:'), options: [T('Я хочу, чтобы он читал.'), T('Я хочу, чтобы он читает.'), T('Я хочу, чтобы он читать.')], answer: 0, explanation: T('Com outro sujeito, {чтобы} pede a forma do passado.') },
  exercises: [
    { kind: 'fill', prompt: T('Dirija a várias pessoas a ordem {слушай!}: ___'), answer: 'слушайте', hint: T('Compare {читай} e {читайте}.'), explanation: T('O plural do imperativo se faz com {-те}.') },
    { kind: 'choose', prompt: T('O que exprime {да} em {да будет свет}?'), options: [T('um desejo ou decreto'), T('uma pergunta'), T('uma negação')], answer: 0, explanation: T('Com a terceira pessoa, este {да} é solene: «haja luz».') },
    { kind: 'match', prompt: T('Ligue o infinitivo ao imperativo.'), pairs: [{ a: 'дать', b: 'дай' }, { a: 'быть', b: 'будь' }, { a: 'любить', b: 'люби' }, { a: 'читать', b: 'читай' }], answer: [0, 1, 2, 3], explanation: T('{дай} é irregular; os outros saem da forma de «eles».') },
  ],
};
