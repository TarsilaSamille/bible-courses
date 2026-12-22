import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Discurso indirecto'),
  subtitle: T('disse che sarebbe venuto'),
  section: T('La frase y el nombre'),
  bibleRef: ['LUK.15.18-20'],
  body: C(`Contar lo que alguien dijo cambia los tiempos, cuando el verbo de decir está en pasado.

## Si «dice» está en presente

No cambia nada: {dice che viene} «dice que viene».

## Si está en pasado

El presente pasa a {imperfetto}: «{vengo}» → {disse che veniva}. El pasado pasa a {trapassato}, con {avevo} o {ero}: «{ho peccato}» → {disse che aveva peccato}. El futuro pasa a {condizionale} compuesto: «{verrò}» → {disse che sarebbe venuto}.

El español dice «dijo que vendría», con una palabra. El italiano usa dos: {sarebbe venuto}.

## Órdenes

Se usa {di} + infinitivo: {gli disse di venire} «le dijo que viniera».

## Preguntas

Con {se}: {chiese se era vero} «preguntó si era verdad». Las otras guardan su palabra: {dove}, {chi}, {perché}.

## Las otras palabras

{io} pasa a {lui} o {lei}, {oggi} pasa a {quel giorno}, {domani} pasa a {il giorno dopo}.`),
  vocab: [
    V('disse', 'dire', 'dijo'),
    V('chiese', 'chiedere', 'preguntó, pidió'),
    V('rispondere', 'rispondere', 'responder'),
    V('peccare', 'peccare', 'pecar'),
    V('contro', 'contro', 'contra'),
    V('oggi', 'oggi', 'hoy'),
    V('giorno', 'giorno', 'día'),
    V('dopo', 'dopo', 'después'),
    V('degno', 'degno', 'digno'),
    V('tornare', 'tornare', 'volver'),
  ],
  rules: [
    { n: '1', text: T('Presente → {imperfetto}; pasado → {trapassato}.') },
    { n: '2', text: T('Futuro → {condizionale} compuesto: {sarebbe venuto}, {avrebbe detto}.') },
    { n: '3', text: T('Orden → {di} + infinitivo.') },
  ],
  notes: [
    { label: T('El trapassato'), text: T('Es el pasado del pasado: {avevo parlato} «yo había hablado», {era venuto} «él había venido». El auxiliar va en {imperfetto}.') },
  ],
  examples: [
    { text: 'Io mi alzerò e andrò da mio padre', gloss: T('Me levantaré e iré a mi padre.') },
    { text: 'Disse che sarebbe andato da suo padre.', gloss: T('Dijo que iría a su padre.') },
    { text: 'padre, ho peccato contro il cielo e contro di te', gloss: T('Padre, he pecado contra el cielo y contra ti.') },
  ],
  tables: [
    { caption: T('De directo a indirecto'), head: [T('Él dijo…'), 'Disse che…'], rows: [['«Vengo»', 'veniva'], ['«Sono venuto»', 'era venuto'], ['«Verrò»', 'sarebbe venuto'], ['«Vieni!»', 'di venire']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Verrò» después de {disse che} queda:'), options: [T('sarebbe venuto'), T('è venuto'), T('venne')], answer: 0, explanation: T('El futuro visto desde el pasado es {condizionale} compuesto.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Gesù disse a Pietro ___ seguirlo» («Jesús dijo a Pedro que lo siguiera»).'), answer: 'di', hint: T('Orden contada, con infinitivo.'), explanation: T('La orden indirecta usa {di} + infinitivo.') },
    { kind: 'choose', prompt: T('En {chiese se era vero}, {se} es:'), options: [T('«si», de pregunta'), T('«se», reflexivo'), T('«sí»')], answer: 0, explanation: T('Tras {chiedere}, {se} trae la pregunta de sí o no.') },
    { kind: 'match', prompt: T('Une lo dicho con lo contado.'), pairs: [{ a: 'ho peccato', b: 'aveva peccato' }, { a: 'pecco', b: 'peccava' }, { a: 'peccherò', b: 'avrebbe peccato' }], answer: [0, 1, 2], explanation: T('Cada tiempo da un paso atrás.') },
  ],
};
