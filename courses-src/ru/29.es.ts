import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Lectura: Juan 1:1-5, 14'),
  subtitle: T('В начале было Слово'),
  section: T('Lecturas'),
  bibleRef: ['JHN.1.1-5', 'JHN.1.14'],
  body: C(`El comienzo de Juan usa frases cortas y palabras comunes. Es un buen lugar para reunir lo que ya se sabe.

## Versículos 1 y 2

{В начале} es prepositivo de {начало}: indica el tiempo. {было} es neutro porque {Слово} es neutro. {у Бога} «junto a Dios» tiene genitivo tras {у}. En {Слово было Бог}, {Бог} está en nominativo. El versículo 2 retoma {Слово} con {Оно}.

## Versículo 3

{чрез Него} es acusativo, con {чрез} por {через}. {начало быть} es «comenzó a ser»: aquí {начало} es el pasado neutro de {начать} «comenzar», y no el nombre «principio». Los dos se escriben igual y difieren en el acento: {нача́ло} es el nombre, {на́чало} es el verbo.

## Versículos 4 y 5

{была} concuerda con {жизнь}, femenino. {светит} «brilla» está en presente, y {не объяла} en pasado perfectivo: la luz sigue brillando, y las tinieblas no la envolvieron. {его} se refiere a {свет}.

## Versículo 14

{стало плотию}: {стать} con instrumental. {обитало с нами} «habitó con nosotros» es imperfectivo, y {нами} es instrumental tras {с}.`),
  vocab: [
    V('начать', 'начать', 'comenzar'),
    V('светить', 'светить', 'brillar'),
    V('объять', 'объять', 'envolver'),
    V('обитать', 'обитать', 'habitar'),
    V('слава', 'слава', 'gloria'),
    V('благодать', 'благодать', 'gracia'),
    V('человеков', 'человек', 'de los hombres (forma antigua)'),
    V('единородный', 'единородный', 'unigénito'),
  ],
  rules: [
    { n: '1', text: T('El pasado concuerda con el sujeto: {Слово было}, {жизнь была}.') },
    { n: '2', text: T('{у} + genitivo: «junto a». {чрез} + acusativo: «por medio de».') },
    { n: '3', text: T('{стать} pide instrumental: {стало плотию}.') },
  ],
  notes: [
    { label: T('Un genitivo antiguo'), text: T('En el versículo 4, {свет человеков} es «la luz de los hombres»: {человеков} es un genitivo plural antiguo. Hoy se dice {людей}.') },
  ],
  examples: [
    { text: 'В начале было Слово, и Слово было у Бога, и Слово было Бог.', translit: 'V nachale bɨlo Slovo, i Slovo bɨlo u Boga, i Slovo bɨlo Bog.', gloss: T('En el principio era la Palabra, y la Palabra estaba con Dios, y la Palabra era Dios.') },
    { text: 'В Нем была жизнь, и жизнь была свет человеков.', translit: 'V Nem bɨla zhizn’, i zhizn’ bɨla svet chelovekov.', gloss: T('En él estaba la vida, y la vida era la luz de los hombres.') },
    { text: 'И свет во тьме светит, и тьма не объяла его.', translit: 'I svet vo t’me svetit, i t’ma ne ob”yala yego.', gloss: T('Y la luz brilla en las tinieblas, y las tinieblas no la envolvieron.') },
    { text: 'И Слово стало плотию, и обитало с нами', translit: 'I Slovo stalo plotiyu, i obitalo s nami', gloss: T('Y la Palabra se hizo carne y habitó con nosotros.') },
  ],
  tables: [
    { caption: T('Formas del texto'), head: [T('Texto'), T('Forma'), T('Viene de')], rows: [['в начале', T('prepositivo singular'), 'начало'], ['у Бога', T('genitivo singular'), 'Бог'], ['была', T('pasado femenino'), 'быть'], ['во тьме', T('prepositivo singular'), 'тьма'], ['светит', T('presente, «él»'), 'светить'], ['не объяла', T('pasado femenino perfectivo'), 'объять'], ['с нами', T('instrumental plural'), 'мы']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Por qué el texto dice {было Слово}, y no {был}?'), options: [T('{Слово} es plural'), T('el verbo está en futuro'), T('{Слово} es neutro')], answer: 2, explanation: T('El pasado concuerda en género: {-о} para el neutro.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa el versículo 5 con {тьма}: «И свет во ___ светит».'), answer: 'тьме', hint: T('Lugar tras {во}: ¿qué caso?'), explanation: T('{в} o {во} con lugar pide el prepositivo: {-е}.') },
    { kind: 'choose', prompt: T('En {начало быть}, en el versículo 3, {начало} es:'), options: [T('el nombre «principio»'), T('un adjetivo corto'), T('el pasado de {начать}')], answer: 2, explanation: T('Va seguido del infinitivo {быть}: «comenzó a ser».') },
    { kind: 'match', prompt: T('Une el fragmento con el caso del nombre o pronombre.'), pairs: [{ a: 'у Бога', b: T('genitivo') }, { a: 'чрез Него', b: T('acusativo') }, { a: 'во тьме', b: T('prepositivo') }, { a: 'с нами', b: 'instrumental' }], answer: [0, 1, 2, 3], explanation: T('La preposición anuncia el caso: {у}, {чрез}, {во}, {с}.') },
  ],
};
