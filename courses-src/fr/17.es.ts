import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('El pasado de la Biblia: passé simple'),
  subtitle: T('il dit, il fut, il vint, ils virent'),
  section: T('Los verbos'),
  bibleRef: ['GEN.1.3', 'JHN.11.35', 'JHN.1.6', 'LUK.15.20'],
  body: C(`En la Biblia Segond, la narración usa un pasado de una sola palabra. Hoy vive casi solo en la escritura. Basta con saber reconocerlo.

## Verbos en -er

{il parla} «él habló», {ils parlèrent} «ellos hablaron». Con «yo», {je parlai}. Los finales más frecuentes son {-a} y {-èrent}.

## Los otros

Muchos tienen {-it} y {-irent}: {il finit}, {ils finirent}; {il fit} «hizo», {il vit} «vio», {il prit} «tomó». Otros tienen {-ut} y {-urent}: {il fut} «fue», {il eut} «tuvo», {il put} «pudo». {venir} hace {il vint}, {ils vinrent}.

## El mismo sentido que en la conversación

{Jésus pleura} sería al hablar {Jésus a pleuré}: «Jesús lloró». Los dos cuentan un hecho terminado.

## Formas de doble lectura

{il dit} es igual en presente y en {passé simple}: el contexto decide. {il finit} también. {il vit} puede ser «vio», de {voir}, o «vive», de {vivre}.`),
  vocab: [
    V('pleurer', 'pleurer', 'llorar'),
    V('créer', 'créer', 'crear'),
    V('vivre', 'vivre', 'vivir'),
    V('prendre', 'prendre', 'tomar'),
    V('courir', 'courir', 'correr'),
    V('répondre', 'répondre', 'responder'),
    V('se lever', 'lever', 'levantarse'),
    V('compassion', 'compassion', 'compasión'),
    V('ému', 'ému', 'conmovido'),
    V('envoyer', 'envoyer', 'enviar'),
  ],
  rules: [
    { n: '1', text: T('{-er}: {-a} para «él», {-èrent} para «ellos».') },
    { n: '2', text: T('Otros verbos: {-it}, {-irent} o {-ut}, {-urent}.') },
    { n: '3', text: T('Al hablar, {passé composé}; en la narración escrita, {passé simple}.') },
  ],
  notes: [
    { label: T('Dos maneras en la misma página'), text: T('En la Segond, el narrador dice {il se leva} «se levantó», pero los personajes, cuando hablan, dicen {j’ai péché} «he pecado».') },
  ],
  examples: [
    { text: 'Dieu dit: Que la lumière soit! Et la lumière fut.', gloss: T('Dios dijo: ¡Que haya luz! Y hubo luz.') },
    { text: 'Jésus pleura.', gloss: T('Jesús lloró.') },
    { text: 'Il y eut un homme envoyé de Dieu', gloss: T('Hubo un hombre enviado por Dios.') },
    { text: 'son père le vit et fut ému de compassion', gloss: T('Su padre lo vio y se conmovió de compasión.') },
  ],
  tables: [
    { caption: T('Passé simple'), head: [T('Verbo'), 'il, elle', 'ils, elles', T('Sentido, «él»')], rows: [['parler', 'parla', 'parlèrent', T('habló')], ['être', 'fut', 'furent', T('fue')], ['avoir', 'eut', 'eurent', T('tuvo')], ['faire', 'fit', 'firent', T('hizo')], ['voir', 'vit', 'virent', T('vio')], ['dire', 'dit', 'dirent', T('dijo')], ['venir', 'vint', 'vinrent', T('vino')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿De qué verbo viene {fut}?'), options: [T('faire'), T('avoir'), T('être')], answer: 2, explanation: T('{il fut} es «fue». De {faire} es {fit}, de {avoir} es {eut}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con el {passé simple}: «Dieu ___ les cieux et la terre» (créer).'), answer: 'créa', hint: T('«Él», verbo en -er.'), explanation: T('En los verbos en {-er}, «él» termina en {-a}.') },
    { kind: 'choose', prompt: T('En la conversación, {Jésus pleura} sería:'), options: [T('Jésus pleurait'), T('Jésus va pleurer'), T('Jésus a pleuré')], answer: 2, explanation: T('Al hablar, un hecho terminado se cuenta con el {passé composé}.') },
    { kind: 'match', prompt: T('Une la forma con el infinitivo.'), pairs: [{ a: 'vint', b: 'venir' }, { a: 'virent', b: 'voir' }, { a: 'fit', b: 'faire' }, { a: 'eut', b: 'avoir' }], answer: [0, 1, 2, 3], explanation: T('Son de las formas de narración más frecuentes en los Evangelios, junto con {dit} y {fut}.') },
  ],
};
