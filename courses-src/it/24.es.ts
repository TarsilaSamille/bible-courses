import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('La negación'),
  subtitle: T('non, mai, più, ancora, neanche'),
  section: T('El adverbio'),
  bibleRef: ['JHN.11.26', 'MRK.4.40', 'REV.21.4'],
  body: C(`{non} va antes del verbo y de los pronombres que lo acompañan: {non lo so} «no lo sé».

## non y una segunda palabra

{non … mai} «nunca», {non … più} «ya no», {non … ancora} «todavía no», {non … niente} «nada», {non … nessuno} «nadie»: {non parlo mai}, {non parlo più}.

## En el tiempo compuesto

{mai}, {più} y {ancora} van en medio: {non ho mai visto}. {nessuno} y {niente}, al final: {non ho visto nessuno}.

## Cuando la palabra negativa abre la frase

Cae {non}: {nessuno viene}, {mai ho visto questo}.

## Ni

{né … né} «ni … ni»: {né oro né argento}. {neanche}, {nemmeno} y {neppure} son «ni siquiera, tampoco»: {neanch’io} «yo tampoco». Con el verbo detrás prescinden de {non}: {neanch’io voglio}.

## No

{no} es la respuesta. {non} acompaña al verbo.`),
  vocab: [
    V('non', 'non', 'no (con verbo)'),
    V('no', 'no', 'no (respuesta)'),
    V('mai', 'mai', 'nunca'),
    V('né', 'né', 'ni'),
    V('neanche', 'neanche', 'ni siquiera, tampoco'),
    V('morire', 'morire', 'morir'),
    V('fede', 'fede', 'fe'),
    V('dolore', 'dolore', 'dolor'),
    V('argento', 'argento', 'plata'),
  ],
  rules: [
    { n: '1', text: T('{non} + pronombre + verbo: {non lo so}.') },
    { n: '2', text: T('{non} + verbo + {mai}, {più}, {ancora}.') },
    { n: '3', text: T('Palabra negativa antes del verbo: sin {non}.') },
  ],
  notes: [
    { label: T('Mai sin non'), text: T('En una pregunta, {mai} solo es «alguna vez»: {sei mai stato a Roma?} «¿has estado alguna vez en Roma?».') },
  ],
  examples: [
    { text: 'e chiunque vive e crede in me, non morirà mai', gloss: T('Y todo el que vive y cree en mí no morirá jamás.') },
    { text: 'Non avete ancora fede?', gloss: T('¿Aún no tenéis fe?') },
    { text: 'e non ci sarà più la morte', gloss: T('Y ya no habrá muerte.') },
  ],
  tables: [
    { caption: T('Pares de negación'), head: [T('Par'), T('Sentido'), T('Ejemplo')], rows: [['non … mai', T('nunca'), 'non dormo mai'], ['non … più', T('ya no'), 'non dormo più'], ['non … ancora', T('todavía no'), 'non dormo ancora'], ['non … nessuno', T('nadie'), 'non vedo nessuno']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Ya no hablo» es:'), options: [T('Non parlo più'), T('Non parlo mai'), T('Non parlo ancora')], answer: 0, explanation: T('{più} cierra lo que antes ocurría. {mai} es «nunca».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Non ho ___ visto Roma» («nunca he visto Roma»).'), answer: 'mai', hint: T('Entre el auxiliar y el participio.'), explanation: T('{non … mai} es «nunca», y {mai} va en medio del tiempo compuesto.') },
    { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('Neanch’io voglio'), T('Neanch’io non voglio'), T('Non neanch’io voglio')], answer: 0, explanation: T('Antes del verbo, {neanche} ya niega solo.') },
    { kind: 'match', prompt: T('Une la frase con su sentido.'), pairs: [{ a: 'non dorme mai', b: T('nunca duerme') }, { a: 'non dorme più', b: T('ya no duerme') }, { a: 'non dorme ancora', b: T('todavía no duerme') }], answer: [0, 1, 2], explanation: T('Solo cambia la segunda palabra, y con ella el sentido.') },
  ],
};
