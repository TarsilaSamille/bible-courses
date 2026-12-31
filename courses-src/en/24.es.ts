import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('Las formas del verbo'),
  subtitle: T('speak, speaks, spoke, spoken, speaking'),
  section: T('El verbo'),
  bibleRef: ['JHN.10.11', 'PSA.23.5', 'JHN.7.46'],
  body: C(`Casi todo verbo inglés tiene hasta cinco formas. Con ellas y los auxiliares se arman todos los tiempos.

## Las cinco

Base: {speak}. Con {-s}: {speaks}. Pasado: {spoke}. Participio, que va con {have} y en la pasiva: {spoken}. Forma en {-ing}: {speaking}. En los regulares, pasado y participio son iguales: {called}, {called}. {be} es el que tiene más formas.

## Familias de irregulares

Tres vocales distintas: {sing}, {sang}, {sung} «cantar»; {begin}, {began}, {begun} «empezar».

Pasado y participio iguales: {bring}, {brought}, {brought} «traer»; {keep}, {kept}, {kept} «guardar»; {find}, {found}, {found} «encontrar».

Las tres iguales: {put}, {put}, {put} «poner»; {let}, {let}, {let} «dejar».

Participio igual a la base: {come}, {came}, {come}; {run}, {ran}, {run} «correr».

Participio en {-en} o {-n}: {give}, {gave}, {given}; {know}, {knew}, {known}.

## Escribir -ing

La {e} muda cae: {make}, {making}. {see} y {be} guardan la {e}: {seeing}, {being}. Si el verbo termina en una vocal + una consonante, con la fuerza al final, la consonante se dobla: {run}, {running}. {ie} pasa a {y}: {lie}, {lying}.`),
  vocab: [
    V('speak', 'speak', 'hablar'),
    V('sing', 'sing', 'cantar'),
    V('begin', 'begin', 'empezar'),
    V('bring', 'bring', 'traer'),
    V('keep', 'keep', 'guardar'),
    V('find', 'find', 'encontrar'),
    V('put', 'put', 'poner'),
    V('let', 'let', 'dejar'),
    V('run', 'run', 'correr'),
    V('lie', 'lie', 'acostarse, yacer'),
  ],
  rules: [
    { n: '1', text: T('El pasado va solo: {he spoke}. El participio pide auxiliar: {he has spoken}.') },
    { n: '2', text: T('Aprende el irregular en tres formas: {sing}, {sang}, {sung}.') },
    { n: '3', text: T('{-ing}: cae la {e} muda; se dobla la consonante en {running}.') },
  ],
  notes: [
    { label: T('Formas antiguas de verbos'), text: T('En la KJV, {-est} acompaña a {thou} y {-eth} a {he}, {she}, {it}, con cualquier verbo común: {thou preparest}, {he giveth}. {spake} es {spoke}, {bare} es {bore} «dio a luz, cargó», y {gat} es {got}.') },
  ],
  examples: [
    { text: 'the good shepherd giveth his life for the sheep', gloss: T('El buen pastor da su vida por las ovejas.') },
    { text: 'Thou preparest a table before me', gloss: T('Preparas una mesa delante de mí.') },
    { text: 'Never man spake like this man', gloss: T('Jamás hombre alguno habló como este hombre.') },
    { text: 'They have begun to sing.', gloss: T('Ellos han empezado a cantar.') },
  ],
  tables: [
    { caption: T('Irregulares por familia'), head: ['Base', T('Pasado'), T('Participio'), '-ing'], rows: [['sing', 'sang', 'sung', 'singing'], ['bring', 'brought', 'brought', 'bringing'], ['put', 'put', 'put', 'putting'], ['run', 'ran', 'run', 'running'], ['write', 'wrote', 'written', 'writing']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('She has sung.'), T('She has sang.'), T('She sung yesterday.')], answer: 0, explanation: T('Con {has} va el participio {sung}; solo, en pasado, va {sang}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe la forma en -ing de {make}: ___'), answer: 'making', hint: T('La última letra no se pronuncia.'), explanation: T('La {e} muda cae ante {-ing}.') },
    { kind: 'choose', prompt: T('¿Qué verbo tiene las tres formas iguales?'), options: [T('put'), T('run'), T('keep')], answer: 0, explanation: T('{put}, {put}, {put}. En cambio {run} hace {ran} en pasado, y {keep} hace {kept}.') },
    { kind: 'match', prompt: T('Une el pasado con el participio.'), pairs: [{ a: 'began', b: 'begun' }, { a: 'came', b: 'come' }, { a: 'brought', b: 'brought' }, { a: 'knew', b: 'known' }], answer: [0, 1, 2, 3], explanation: T('En {come} el participio vuelve a la base; en {bring} es igual al pasado.') },
  ],
};
