import { C, T, V } from '../shared.mts';

export default {
  id: 32,
  title: T('Alguien, nadie, todo, nada'),
  subtitle: T('quelqu’un, personne, rien, tout'),
  section: T('Indefinidos y preguntas'),
  bibleRef: ['JHN.1.18', 'LUK.1.37', 'JHN.10.9', 'PSA.23.6'],
  body: C(`Los indefinidos hablan de personas y cosas sin decir exactamente cuáles.

## Alguien y nadie

{quelqu’un} «alguien», {quelque chose} «algo», {personne} «nadie», {rien} «nada».

{personne} y {rien} piden {ne}, antes o después del verbo, y no aceptan {pas}: {personne ne vient} «nadie viene», {je ne vois personne} «no veo a nadie», {il ne dit rien} «él no dice nada».

La Biblia usa también {nul} «nadie»: {nul ne vient}.

## Todo

{tout} concuerda: {tout le peuple} «todo el pueblo», {toute la terre}, {tous les jours} «todos los días», {toutes les nations}. Solo, {tout} es «todo» y {tous} es «todos».

## Cada, varios, ninguno

{chaque} «cada» va en singular: {chaque jour}. {chacun} «cada uno» va sin nombre. {plusieurs} «varios» va en plural. {aucun} «ningún» también pide {ne}: {je ne crains aucun mal}.

## Quienquiera

{quiconque} es «todo el que»: {quiconque demande reçoit}.`),
  vocab: [
    V('quelqu’un', 'quelqu’un', 'alguien'),
    V('quelque chose', 'quelque', 'algo'),
    V('personne', 'personne', 'nadie; persona'),
    V('rien', 'rien', 'nada'),
    V('tout', 'tout', 'todo'),
    V('chacun', 'chacun', 'cada uno'),
    V('aucun', 'aucun', 'ningún'),
    V('nul', 'nul', 'nadie; ningún'),
    V('quiconque', 'quiconque', 'todo el que'),
    V('peuple', 'peuple', 'pueblo'),
    V('recevoir', 'recevoir', 'recibir'),
  ],
  rules: [
    { n: '1', text: T('{personne}, {rien}, {aucun}, {nul} + {ne}, sin {pas}.') },
    { n: '2', text: T('{tout}, {toute}, {tous}, {toutes} concuerdan con el nombre.') },
    { n: '3', text: T('{chaque} + nombre en singular; {chacun} sin nombre.') },
  ],
  notes: [
    { label: T('La s de tous'), text: T('En {tous les jours}, la {s} de {tous} es muda. Cuando {tous} está solo, como en {tous sont venus} «todos vinieron», la {s} se pronuncia.') },
  ],
  examples: [
    { text: 'Personne n’a jamais vu Dieu', gloss: T('Nadie ha visto jamás a Dios.') },
    { text: 'Car rien n’est impossible à Dieu', gloss: T('Porque nada es imposible para Dios.') },
    { text: 'Si quelqu’un entre par moi, il sera sauvé', gloss: T('Si alguien entra por mí, será salvado.') },
    { text: 'Tous les jours de ma vie', gloss: T('Todos los días de mi vida.') },
  ],
  tables: [
    { caption: T('tout y su concordancia'), head: [T('Género'), 'Singular', 'Plural'], rows: [[T('masculino'), 'tout le peuple', 'tous les jours'], [T('femenino'), 'toute la terre', 'toutes les nations']] },
  ],
  exercise: { kind: 'choose', prompt: T('«No veo a nadie» es:'), options: [T('Je ne vois pas personne'), T('Je ne personne vois'), T('Je ne vois personne')], answer: 2, explanation: T('{personne} ya cierra la negación abierta por {ne}; {pas} sobra.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Il prie ___ les jours» («él ora todos los días»).'), answer: 'tous', hint: T('Masculino plural de {tout}.'), explanation: T('{jours} es masculino plural, y {tout} concuerda con él.') },
    { kind: 'choose', prompt: T('«Cada día» es:'), options: [T('chacun jour'), T('chaque jours'), T('chaque jour')], answer: 2, explanation: T('{chaque} acompaña a un nombre en singular; {chacun} va sin nombre.') },
    { kind: 'match', prompt: T('Une los contrarios.'), pairs: [{ a: 'quelqu’un', b: 'personne' }, { a: 'quelque chose', b: 'rien' }, { a: 'toujours', b: 'jamais' }], answer: [0, 1, 2], explanation: T('Las palabras de la derecha niegan y piden {ne} junto al verbo.') },
  ],
};
