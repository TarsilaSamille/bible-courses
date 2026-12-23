import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Verbos em -ся'),
  subtitle: T('молиться, бояться, родиться'),
  section: T('O verbo: prefixos e formas derivadas'),
  bibleRef: ['1TH.5.16-17', 'LUK.2.11', 'MAT.6.9'],
  body: C(`Muitos verbos russos levam no fim a partícula {-ся}. Ela nasceu de uma forma antiga de «a si mesmo».

## A forma

{-ся} vem depois de todos os outros finais. Depois de consoante é {-ся}; depois de vogal é {-сь}: {он молится} «ele ora», {я молюсь} «eu oro», {он родился} «ele nasceu», {она родилась} «ela nasceu».

## Os sentidos

Ação sobre si mesmo: {мыться} «lavar-se». Ação recíproca: {встречаться} «encontrar-se». Mudança que acontece ou ação sofrida: {открыть} «abrir», {открыться} «abrir-se, ser aberto».

Alguns verbos só existem com {-ся}: {бояться} «temer», {надеяться} «ter esperança», {смеяться} «rir».

## Sem objeto direto

Um verbo em {-ся} em geral não tem objeto no acusativo. O complemento vai noutro caso ou com preposição: {бояться зла}, com genitivo; {молиться Богу} «orar a Deus», com dativo; {надеяться на Бога} «esperar em Deus», em que {на} pede acusativo.`),
  vocab: [
    V('молиться', 'молиться', 'orar'),
    V('радоваться', 'радоваться', 'alegrar-se'),
    V('родиться', 'родиться', 'nascer'),
    V('надеяться', 'надеяться', 'ter esperança, confiar'),
    V('открыться', 'открыться', 'abrir-se'),
    V('святиться', 'святиться', 'ser santificado'),
    V('спаситель', 'спаситель', 'salvador'),
    V('город', 'город', 'cidade'),
    V('ныне', 'ныне', 'hoje, agora (antigo)'),
    V('всегда', 'всегда', 'sempre'),
  ],
  rules: [
    { n: '1', text: T('{-ся} depois de consoante, {-сь} depois de vogal; os particípios guardam {-ся} em todas as formas.') },
    { n: '2', text: T('Os finais do verbo ficam antes de {-ся}.') },
    { n: '3', text: T('{молиться} pede dativo, {бояться} pede genitivo.') },
  ],
  notes: [
    { label: T('O som de {-тся}'), text: T('{молится} «ele ora» e {молиться} «orar» diferem só no {ь} e no acento: {мо́лится}, {моли́ться}. Nos dois o final soa «tsa», com ts longo.') },
  ],
  examples: [
    { text: 'Всегда радуйтесь. Непрестанно молитесь.', translit: 'Vsegda raduytes’. Neprestanno molites’.', gloss: T('Alegrai-vos sempre. Orai sem cessar.') },
    { text: 'ныне родился вам в городе Давидовом Спаситель', translit: 'nɨne rodilsya vam v gorode Davidovom Spasitel’', gloss: T('Hoje vos nasceu na cidade de Davi um Salvador.') },
    { text: 'да святится имя Твое', translit: 'da svyatitsya imya Tvoye', gloss: T('Santificado seja o teu nome.') },
  ],
  tables: [
    { caption: T('молиться e бояться no presente'), head: [T('Pessoa'), 'молиться', 'бояться'], rows: [['я', 'молюсь', 'боюсь'], ['ты', 'молишься', 'боишься'], ['он, она', 'молится', 'боится'], ['мы', 'молимся', 'боимся'], ['вы', 'молитесь', 'боитесь'], ['они', 'молятся', 'боятся']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Eu oro» é:'), options: [T('я молюся'), T('я молюсь'), T('я молится')], answer: 1, explanation: T('{молю} termina em vogal, por isso {-сь}. {молится} é «ele ora».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {родиться} no passado: «Она ___ в городе» («Ela nasceu na cidade»).'), answer: 'родилась', hint: T('Feminino, e o final é uma vogal.'), explanation: T('Passado feminino {-ла} mais {-сь} depois de vogal.') },
    { kind: 'choose', prompt: T('Qual complemento está certo?'), options: [T('молиться Бога'), T('молиться Богу'), T('молиться Богом')], answer: 1, explanation: T('{молиться} pede o dativo, a pessoa a quem se ora.') },
    { kind: 'match', prompt: T('Ligue o verbo ao sentido.'), pairs: [{ a: 'бояться', b: T('temer') }, { a: 'радоваться', b: T('alegrar-se') }, { a: 'надеяться', b: T('ter esperança') }, { a: 'родиться', b: T('nascer') }], answer: [0, 1, 2, 3], explanation: T('Todos levam {-ся}, mesmo quando a tradução não tem «se».') },
  ],
};
