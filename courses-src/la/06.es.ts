import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Las cuatro conjugaciones'),
  subtitle: T('amo, amabam, amabo; amaturus sum'),
  section: T('Los tiempos del verbo y los modos'),
  bibleRef: ['JHN.14.16', 'JHN.14.26', 'REV.1.8'],
  body: C(`Los verbos latinos se dividen en cuatro familias, las conjugaciones. El infinitivo muestra cuál: {amare} «amar», {habere} «tener», {mittere} «enviar», {audire} «oír». La segunda y la tercera se escriben igual en el infinitivo, pero «yo» las separa: {habeo} tiene {-eo}, {mitto} no.

## El imperfecto

Es el pasado que duraba o se repetía. Tiene {-ba-}: {amabam} «amaba», {habebam}, {mittebam}, {audiebam}.

## El futuro en -bo

La primera y la segunda conjugación usan {-bo}, {-bis}, {-bit}: {amabo} «amaré», {habebit} «tendrá».

## El futuro en -am, -es

La tercera y la cuarta usan {-am}, {-es}, {-et}: {mittam} «enviaré», {mittet} «enviará», {audiet} «oirá». Cuidado: {mittit} es «envía», y {mittet} es «enviará».

## Estar por hacer

La forma en {-urus} con {sum} habla de lo que está por suceder: {amaturus sum} «estoy por amar», {venturus est} «ha de venir». Concuerda con el sujeto: {Maria ventura est}.`),
  vocab: [
    V('amo', 'amo', 'amar (inf. amare)'),
    V('laudo', 'laudo', 'alabar (inf. laudare)'),
    V('voco', 'voco', 'llamar (inf. vocare)'),
    V('rogo', 'rogo', 'pedir, rogar (inf. rogare)'),
    V('timeo', 'timeo', 'temer (inf. timere)'),
    V('mitto', 'mitto', 'enviar (inf. mittere)'),
    V('credo', 'credo', 'creer (inf. credere)'),
    V('audio', 'audio', 'oír (inf. audire)'),
    V('venturus', 'venio', 'que ha de venir'),
    V('manifesto', 'manifesto', 'manifestar (inf. manifestare)'),
  ],
  rules: [
    { n: '1', text: T('Imperfecto: {-bam}, {-bas}, {-bat}, {-bamus}, {-batis}, {-bant}.') },
    { n: '2', text: T('Futuro de la 1.ª y 2.ª: {-bo}, {-bis}, {-bit}.') },
    { n: '3', text: T('Futuro de la 3.ª y 4.ª: {-am}, {-es}, {-et}.') },
  ],
  notes: [
    { label: T('Verbos como facio'), text: T('{facio} tiene {-io} en «yo», pero el infinitivo es {facere}. Es de la tercera conjugación, con una {i} más en algunas formas: {faciunt}, {faciebam}, {faciet}.') },
  ],
  examples: [
    { text: 'et ego rogabo Patrem', gloss: T('Y yo rogaré al Padre.') },
    { text: 'ille vos docebit omnia', gloss: T('Él os enseñará todas las cosas.') },
    { text: 'qui est, et qui erat, et qui venturus est', gloss: T('Que es, y que era, y que ha de venir.') },
  ],
  tables: [
    { caption: T('El presente'), head: [T('Persona'), 'amare', 'habere', 'mittere', 'audire'], rows: [[T('yo'), 'amo', 'habeo', 'mitto', 'audio'], [T('tú'), 'amas', 'habes', 'mittis', 'audis'], [T('él, ella'), 'amat', 'habet', 'mittit', 'audit'], [T('nosotros'), 'amamus', 'habemus', 'mittimus', 'audimus'], [T('vosotros'), 'amatis', 'habetis', 'mittitis', 'auditis'], [T('ellos, ellas'), 'amant', 'habent', 'mittunt', 'audiunt']] },
    { caption: T('El futuro'), head: [T('Persona'), 'amare', 'habere', 'mittere', 'audire'], rows: [[T('yo'), 'amabo', 'habebo', 'mittam', 'audiam'], [T('tú'), 'amabis', 'habebis', 'mittes', 'audies'], [T('él, ella'), 'amabit', 'habebit', 'mittet', 'audiet'], [T('nosotros'), 'amabimus', 'habebimus', 'mittemus', 'audiemus'], [T('vosotros'), 'amabitis', 'habebitis', 'mittetis', 'audietis'], [T('ellos, ellas'), 'amabunt', 'habebunt', 'mittent', 'audient']] },
  ],
  exercise: { kind: 'choose', prompt: T('{mittet} es:'), options: [T('enviará'), T('envía'), T('enviaba')], answer: 0, explanation: T('En la tercera conjugación, {-et} es futuro. El presente es {mittit}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Dominum semper ___» («siempre alabaré al Señor»; usa {laudo}).'), answer: 'laudabo', hint: T('Futuro de un verbo en -are, primera persona.'), explanation: T('La primera conjugación hace el futuro con {-bo}.') },
    { kind: 'choose', prompt: T('«Oíamos» es:'), options: [T('audiebamus'), T('audiemus'), T('audimus')], answer: 0, explanation: T('{-ba-} es la marca del imperfecto. {audiemus} es «oiremos».') },
    { kind: 'match', prompt: T('Une el latín con su sentido.'), pairs: [{ a: 'amas', b: T('amas (ahora)') }, { a: 'amabas', b: T('amabas') }, { a: 'amabis', b: T('amarás') }, { a: 'amaturus es', b: T('estás por amar') }], answer: [0, 1, 2, 3], explanation: T('{-ba-} es pasado, {-bi-} es futuro, y {-urus} con {sum} habla de lo que está por suceder.') },
  ],
};
