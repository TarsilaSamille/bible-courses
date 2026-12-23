import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Leitura: João 1:1-5, 14'),
  subtitle: T('В начале было Слово'),
  section: T('Leituras'),
  bibleRef: ['JHN.1.1-5', 'JHN.1.14'],
  body: C(`O começo de João usa frases curtas e palavras comuns. É um bom lugar para juntar o que já se sabe.

## Versículos 1 e 2

{В начале} é prepositivo de {начало}: indica o tempo. {было} é neutro porque {Слово} é neutro. {у Бога} «junto de Deus» tem genitivo depois de {у}. Em {Слово было Бог}, {Бог} está no nominativo. O versículo 2 retoma {Слово} com {Оно}.

## Versículo 3

{чрез Него} é acusativo, com {чрез} por {через}. {начало быть} é «começou a ser»: aqui {начало} é o passado neutro de {начать} «começar», e não o nome «princípio». Os dois se escrevem igual e diferem no acento: {нача́ло} é o nome, {на́чало} é o verbo.

## Versículos 4 e 5

{была} concorda com {жизнь}, feminino. {светит} «brilha» está no presente, e {не объяла} no passado perfectivo: a luz continua brilhando, e as trevas não a envolveram. {его} refere-se a {свет}.

## Versículo 14

{стало плотию}: {стать} com instrumental. {обитало с нами} «habitou conosco» é imperfectivo, e {нами} é instrumental depois de {с}.`),
  vocab: [
    V('начать', 'начать', 'começar'),
    V('светить', 'светить', 'brilhar'),
    V('объять', 'объять', 'envolver'),
    V('обитать', 'обитать', 'habitar'),
    V('слава', 'слава', 'glória'),
    V('благодать', 'благодать', 'graça'),
    V('человеков', 'человек', 'dos homens (forma antiga)'),
    V('единородный', 'единородный', 'unigênito'),
  ],
  rules: [
    { n: '1', text: T('O passado concorda com o sujeito: {Слово было}, {жизнь была}.') },
    { n: '2', text: T('{у} + genitivo: «junto de». {чрез} + acusativo: «por meio de».') },
    { n: '3', text: T('{стать} pede instrumental: {стало плотию}.') },
  ],
  notes: [
    { label: T('Um genitivo antigo'), text: T('No versículo 4, {свет человеков} é «a luz dos homens»: {человеков} é um genitivo plural antigo. Hoje se diz {людей}.') },
  ],
  examples: [
    { text: 'В начале было Слово, и Слово было у Бога, и Слово было Бог.', translit: 'V nachale bɨlo Slovo, i Slovo bɨlo u Boga, i Slovo bɨlo Bog.', gloss: T('No princípio era a Palavra, e a Palavra estava com Deus, e a Palavra era Deus.') },
    { text: 'В Нем была жизнь, и жизнь была свет человеков.', translit: 'V Nem bɨla zhizn’, i zhizn’ bɨla svet chelovekov.', gloss: T('Nele estava a vida, e a vida era a luz dos homens.') },
    { text: 'И свет во тьме светит, и тьма не объяла его.', translit: 'I svet vo t’me svetit, i t’ma ne ob”yala yego.', gloss: T('E a luz brilha nas trevas, e as trevas não a envolveram.') },
    { text: 'И Слово стало плотию, и обитало с нами', translit: 'I Slovo stalo plotiyu, i obitalo s nami', gloss: T('E a Palavra se tornou carne e habitou conosco.') },
  ],
  tables: [
    { caption: T('Formas do texto'), head: [T('Texto'), T('Forma'), T('Vem de')], rows: [['в начале', T('prepositivo singular'), 'начало'], ['у Бога', T('genitivo singular'), 'Бог'], ['была', T('passado feminino'), 'быть'], ['во тьме', T('prepositivo singular'), 'тьма'], ['светит', T('presente, «ele»'), 'светить'], ['не объяла', T('passado feminino perfectivo'), 'объять'], ['с нами', T('instrumental plural'), 'мы']] },
  ],
  exercise: { kind: 'choose', prompt: T('Por que o texto diz {было Слово}, e não {был}?'), options: [T('{Слово} é plural'), T('o verbo está no futuro'), T('{Слово} é neutro')], answer: 2, explanation: T('O passado concorda em gênero: {-о} para o neutro.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete o versículo 5 com {тьма}: «И свет во ___ светит».'), answer: 'тьме', hint: T('Lugar depois de {во}: que caso?'), explanation: T('{в} ou {во} com lugar pede o prepositivo: {-е}.') },
    { kind: 'choose', prompt: T('Em {начало быть}, no versículo 3, {начало} é:'), options: [T('o nome «princípio»'), T('um adjetivo curto'), T('o passado de {начать}')], answer: 2, explanation: T('Vem seguido do infinitivo {быть}: «começou a ser».') },
    { kind: 'match', prompt: T('Ligue o trecho ao caso do nome ou pronome.'), pairs: [{ a: 'у Бога', b: T('genitivo') }, { a: 'чрез Него', b: T('acusativo') }, { a: 'во тьме', b: T('prepositivo') }, { a: 'с нами', b: 'instrumental' }], answer: [0, 1, 2, 3], explanation: T('A preposição anuncia o caso: {у}, {чрез}, {во}, {с}.') },
  ],
};
