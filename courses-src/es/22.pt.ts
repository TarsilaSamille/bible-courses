import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('As preposições e o a de pessoa'),
  subtitle: T('en la casa, con Dios, amo a Dios'),
  section: T('As preposições'),
  bibleRef: ['MAT.22.37', 'JHN.10.14-15', 'JHN.20.15', 'PSA.23.4'],
  body: C(`A preposição liga duas palavras. As mais comuns: {a}, {de}, {en}, {con} «com», {sin} «sem», {entre}, {sobre}, {hasta} «até», {desde} «desde», {hacia} «em direção a», {contra}, {bajo} «sob».

## en e a

{en} mostra onde algo está: {en la casa}, {en la mesa} «na mesa, sobre a mesa». {a} mostra para onde se vai: {voy a la ciudad} «vou à cidade». «Chegar em» é {llegar a}.

## O a de pessoa

Quando a ação recai sobre uma pessoa determinada, põe-se {a} antes dela: {amo a mi madre} «amo minha mãe», {veo a Pedro} «vejo Pedro». Com coisas, não: {veo la casa}. O português faz isso só em casos como «amar a Deus».

## Quando não se usa

Com {tener} e {hay} é comum não usar: {tengo dos hijos} «tenho dois filhos». Também quando a pessoa não é determinada: {busco un médico} «procuro um médico», qualquer um.

## Comigo, contigo

{con} + {mí} dá {conmigo}, e {con} + {ti} dá {contigo}. Também existe {consigo}, «consigo». Os demais ficam separados: {con él}, {con nosotros}.`),
  vocab: [
    V('con', 'con', 'com'),
    V('sin', 'sin', 'sem'),
    V('hasta', 'hasta', 'até'),
    V('desde', 'desde', 'desde'),
    V('hacia', 'hacia', 'em direção a'),
    V('bajo', 'bajo', 'sob'),
    V('entre', 'entre', 'entre'),
    V('mesa', 'mesa', 'mesa'),
    V('madre', 'madre', 'mãe'),
    V('médico', 'médico', 'médico'),
  ],
  rules: [
    { n: '1', text: T('Pessoa determinada que recebe a ação: {a}.') },
    { n: '2', text: T('Lugar: {en}. Destino: {a}.') },
    { n: '3', text: T('{conmigo}, {contigo}: uma palavra só.') },
  ],
  notes: [
    { label: T('Coisa ou pessoa'), text: T('Em João 10:14-15 se lê {conozco mis ovejas}, sem {a}, e {conozco al Padre}, com {a}. Com animais e grupos o uso varia; com uma pessoa determinada, põe-se.') },
  ],
  examples: [
    { text: 'Amarás al Señor tu Dios con todo tu corazón', gloss: T('Amarás o Senhor teu Deus com todo o teu coração.') },
    { text: '¿A quién buscas?', gloss: T('A quem procuras?') },
    { text: 'porque tú estarás conmigo', gloss: T('Porque tu estarás comigo.') },
  ],
  tables: [
    { caption: T('Com a e sem a'), head: [T('Com {a}'), T('Sem {a}')], rows: [['veo a María', 'veo la barca'], ['amo a mi hijo', 'amo la verdad'], ['llamo al médico', 'busco un médico'], ['conozco al Padre', 'tengo un padre']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('Veo Pedro en el templo'), T('Veo a Pedro en el templo'), T('Veo en Pedro a el templo')], answer: 1, explanation: T('Pedro é uma pessoa determinada que recebe a ação, por isso {a}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Ven ___» («Vem comigo»).'), answer: 'conmigo', hint: T('Uma palavra só.'), explanation: T('{con} + {mí} se escreve {conmigo}.') },
    { kind: 'choose', prompt: T('Em qual frase NÃO se põe {a} no lugar da lacuna?'), options: [T('Amo ___ mi hermano'), T('Leo ___ un libro'), T('Llamo ___ María')], answer: 1, explanation: T('{un libro} é coisa. As outras duas têm pessoas determinadas.') },
    { kind: 'match', prompt: T('Ligue os contrários.'), pairs: [{ a: 'con', b: 'sin' }, { a: 'desde', b: 'hasta' }, { a: 'bajo', b: 'sobre' }], answer: [0, 1, 2], explanation: T('O primeiro par opõe companhia e falta; o segundo, começo e limite; o terceiro, embaixo e em cima.') },
  ],
};
