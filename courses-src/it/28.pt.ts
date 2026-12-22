import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Leitura: Romanos 12:1-2'),
  subtitle: T('Vi esorto dunque, fratelli'),
  section: T('Leituras e revisão'),
  bibleRef: ['ROM.12.1-2', 'ROM.8.31'],
  body: C(`Paulo passa do ensino ao pedido. O texto junta pronomes, ordens e {congiuntivo}.

## Versículo 1

{Vi esorto dunque}: {vi} «vos» antes do verbo, {dunque} «portanto» porque o pedido vem do que ele já disse. {a presentare i vostri corpi} «a apresentar os vossos corpos»: {esortare a} + infinitivo. {gradito a Dio} «agradável a Deus».

## Versículo 2

{Non conformatevi} é proibição com «vós»: {non} + presente, e o pronome colado no fim. {ma siate trasformati} «mas sede transformados»: {siate} é a ordem de {essere} com «vós», e o conjunto é passiva. A mudança é recebida.

{mediante il rinnovamento} «pela renovação». {affinché conosciate} «para que conheçais»: {affinché} com {congiuntivo}. {quale sia la volontà} «qual é a vontade»: a pergunta indireta também usa {congiuntivo}.`),
  vocab: [
    V('esortare', 'esortare', 'exortar, rogar'),
    V('corpo', 'corpo', 'corpo'),
    V('sacrificio', 'sacrificio', 'sacrifício'),
    V('vivente', 'vivente', 'vivo'),
    V('gradito', 'gradito', 'agradável'),
    V('culto', 'culto', 'culto'),
    V('conformare', 'conformare', 'conformar'),
    V('trasformare', 'trasformare', 'transformar'),
    V('rinnovamento', 'rinnovamento', 'renovação'),
    V('mente', 'mente', 'mente'),
  ],
  rules: [
    { n: '1', text: T('{esortare a} + infinitivo.') },
    { n: '2', text: T('{siate} + particípio = ordem passiva.') },
    { n: '3', text: T('Pergunta indireta em texto cuidado: {congiuntivo}.') },
  ],
  notes: [
    { label: T('Mente e -mente'), text: T('{la mente} é um nome feminino, «a mente». Foi dele que nasceu o final {-mente} dos advérbios.') },
  ],
  examples: [
    { text: 'Non conformatevi a questo mondo', gloss: T('Não vos conformeis com este mundo.') },
    { text: 'ma siate trasformati mediante il rinnovamento della vostra mente', gloss: T('Mas sede transformados pela renovação da vossa mente.') },
    { text: 'Se Dio è per noi chi sarà contro di noi?', gloss: T('Se Deus é por nós, quem será contra nós?') },
  ],
  tables: [
    { caption: T('Os verbos do texto'), head: [T('Forma'), T('O que é')], rows: [['vi esorto', T('presente com pronome')], ['non conformatevi', T('proibição com «vós»')], ['siate trasformati', T('ordem passiva')], ['affinché conosciate', T('finalidade, congiuntivo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{siate trasformati} mostra que a mudança:'), options: [T('já acabou'), T('é recebida'), T('é proibida')], answer: 1, explanation: T('É passiva: outro transforma, e a pessoa se deixa transformar.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Vi esorto ___ presentare i vostri corpi».'), answer: 'a', hint: T('Preposição de uma letra.'), explanation: T('{esortare} pede {a} antes do infinitivo.') },
    { kind: 'choose', prompt: T('{dunque} liga o pedido:'), options: [T('a uma condição'), T('ao que veio antes'), T('a um contraste')], answer: 1, explanation: T('«Portanto» tira a consequência do que já foi dito.') },
    { kind: 'match', prompt: T('Ligue o italiano ao sentido.'), pairs: [{ a: 'corpi', b: T('corpos') }, { a: 'gradito', b: T('agradável') }, { a: 'mediante', b: T('por meio de') }, { a: 'rinnovamento', b: T('renovação') }], answer: [0, 1, 2, 3], explanation: T('{rinnovamento} vem de {nuovo} «novo».') },
  ],
};
