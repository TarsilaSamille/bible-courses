import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('Imperfetto y passato prossimo'),
  subtitle: T('parlava, ha parlato'),
  section: T('Los tiempos del verbo'),
  bibleRef: ['1CO.13.11', 'MRK.4.38'],
  body: C(`El {imperfetto} es nuestro imperfecto: «hablaba, estaba hablando, solía hablar».

## La forma

Es el tiempo más regular. Se quita {-re} y se pone {-vo}, {-vi}, {-va}, {-vamo}, {-vate}, {-vano}: {parlavo}, {leggevo}, {dormivo}. Hay pocos irregulares: {ero} «era», {facevo} «hacía», {dicevo} «decía».

## Cuál de los dos

{passato prossimo}: la acción ocurrió y acabó. {imperfetto}: era el escenario, un hábito o algo en curso. {Quando ero bambino, parlavo da bambino}: no es un día, es una etapa.

## Los dos juntos

Uno sirve de fondo, el otro interrumpe: {dormivo quando è arrivato} «yo dormía cuando él llegó». En el pasado, {mentre} «mientras» pide el {imperfetto}.

## stare + gerundio

Para subrayar que estaba ocurriendo: {stava dormendo} «estaba durmiendo».`),
  vocab: [
    V('bambino', 'bambino', 'niño'),
    V('pensare', 'pensare', 'pensar'),
    V('ragionare', 'ragionare', 'razonar'),
    V('mentre', 'mentre', 'mientras'),
    V('quando', 'quando', 'cuando'),
    V('arrivare', 'arrivare', 'llegar'),
    V('piovere', 'piovere', 'llover'),
    V('sempre', 'sempre', 'siempre'),
    V('stare', 'stare', 'estar'),
  ],
  rules: [
    { n: '1', text: T('Hecho acabado: {passato prossimo}. Escenario o hábito: {imperfetto}.') },
    { n: '2', text: T('En el pasado: {mentre} + {imperfetto}.') },
    { n: '3', text: T('{stavo}, {stavi}, {stava} + gerundio = acción en curso en el pasado.') },
  ],
  notes: [
    { label: T('La lluvia no tiene «yo»'), text: T('Los verbos del tiempo solo tienen tercera persona: {piove} «llueve», {pioveva} «llovía», {nevica} «nieva».') },
  ],
  examples: [
    { text: 'Quando ero bambino, parlavo da bambino', gloss: T('Cuando yo era niño, hablaba como niño.') },
    { text: 'Egli stava dormendo sul guanciale a poppa', gloss: T('Él estaba durmiendo sobre el cabezal, en la popa.') },
    { text: 'Mentre pregavo, è arrivato mio fratello.', gloss: T('Mientras yo oraba, llegó mi hermano.') },
  ],
  tables: [
    { caption: T('El imperfetto'), head: [T('Persona'), 'parlare', 'essere', 'fare'], rows: [['io', 'parlavo', 'ero', 'facevo'], ['tu', 'parlavi', 'eri', 'facevi'], ['lui, lei', 'parlava', 'era', 'faceva'], ['noi', 'parlavamo', 'eravamo', 'facevamo'], ['voi', 'parlavate', 'eravate', 'facevate'], ['loro', 'parlavano', 'erano', 'facevano']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Todos los días él oraba» es:'), options: [T('Ogni giorno pregava'), T('Ogni giorno prega'), T('Ogni giorno pregherà')], answer: 0, explanation: T('Un hábito en el pasado pide {imperfetto}. {prega} es presente.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Mentre noi ___, pioveva» (leggere).'), answer: 'leggevamo', hint: T('«Nosotros», después de «mientras».'), explanation: T('{mentre} pide {imperfetto}: {legge-} + {-vamo}.') },
    { kind: 'choose', prompt: T('En {dormivo quando è arrivato}, ¿qué acción es el fondo?'), options: [T('dormivo'), T('è arrivato'), T('ninguna')], answer: 0, explanation: T('El {imperfetto} pinta el escenario; el {passato prossimo} trae lo que ocurrió.') },
    { kind: 'match', prompt: T('Une el presente con el imperfetto.'), pairs: [{ a: 'sono (io)', b: 'ero' }, { a: 'faccio', b: 'facevo' }, { a: 'dico', b: 'dicevo' }, { a: 'penso', b: 'pensavo' }], answer: [0, 1, 2, 3], explanation: T('{facevo} y {dicevo} usan la raíz antigua de {fare} y {dire}.') },
  ],
};
