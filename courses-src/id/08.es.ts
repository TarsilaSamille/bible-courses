import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('Posesión y -nya'),
  subtitle: T('buku Maria, hatiku, hatimu, hatinya'),
  section: T('El nombre'),
  bibleRef: ['PRO.3.5', 'JHN.14.1', 'PSA.23.1'],
  body: C(`Quien posee va después de lo poseído, sin «de»: {buku Maria} «el libro de María», {Anak Allah} «el Hijo de Dios».

## Tres formas unidas

{-ku} es «mi», {-mu} es «tu» y {-nya} es «su (de él, de ella)». Con {hati} «corazón»: {hatiku} «mi corazón», {hatimu} «tu corazón», {hatinya} «su corazón». Para «nuestro» y «de ellos» se usa el pronombre suelto: {hati kami}, {hati mereka}.

## El -nya que es «el»

{-nya} también señala algo conocido, sin dueño: {pintunya} puede ser «su puerta» o solo «la puerta». En {pada mulanya} «en el principio» es este segundo uso.

## Tener

«Tener» se dice con {punya} en la conversación y con {mempunyai} en el texto cuidado: {saya punya buku} «tengo un libro».`),
  vocab: [
    V('hati', 'hati', 'corazón'),
    V('hatiku', 'hati', 'mi corazón'),
    V('hatimu', 'hati', 'tu corazón'),
    V('hatinya', 'hati', 'su corazón'),
    V('pintu', 'pintu', 'puerta'),
    V('punya', 'punya', 'tener'),
    V('mempunyai', 'punya', 'tener, poseer'),
    V('gembala', 'gembala', 'pastor'),
    V('gelisah', 'gelisah', 'inquieto, turbado'),
  ],
  rules: [
    { n: '1', text: T('El dueño va después: cosa + dueño.') },
    { n: '2', text: T('{-ku} mi, {-mu} tu (en la Biblia también «vuestro»), {-nya} su, siempre unidos al nombre.') },
    { n: '3', text: T('{-nya} sin dueño a la vista equivale a «el, la».') },
  ],
  notes: [
    { label: T('Guion con mayúscula'), text: T('Cuando el dueño es Dios, la forma lleva mayúscula y guion: {nama-Nya} «su nombre», {murid-Ku} «mis discípulos».') },
  ],
  examples: [
    { text: 'Janganlah gelisah hatimu', gloss: T('No se turbe vuestro corazón.') },
    { text: 'Tuhan adalah gembalaku', gloss: T('El Señor es mi pastor.') },
    { text: 'Percayalah kepada Tuhan dengan segenap hatimu', gloss: T('Confía en el Señor con todo tu corazón.') },
  ],
  tables: [
    { caption: T('De quién es'), head: [T('Forma'), T('Con nama (nombre)'), T('Sentido')], rows: [['-ku', 'namaku', T('mi nombre')], ['-mu', 'namamu', T('tu nombre')], ['-nya', 'namanya', T('su nombre')], ['kami', 'nama kami', T('nuestro nombre')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué significa {hatimu}?'), options: [T('mi corazón'), T('el corazón de él'), T('tu corazón')], answer: 2, explanation: T('{-mu} es de segunda persona. «Mi corazón» es {hatiku}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «mi pastor», a partir de {gembala}: «Tuhan adalah ___» («el Señor es mi pastor»).'), answer: 'gembalaku', hint: T('Une al nombre la forma unida de aku.'), explanation: T('{-ku} se une al nombre: {gembalaku}.') },
    { kind: 'choose', prompt: T('¿Cómo se dice «el libro de María»?'), options: [T('Maria buku'), T('buku dari Maria'), T('buku Maria')], answer: 2, explanation: T('Basta poner a la dueña después de la cosa. {buku dari Maria} sería «un libro que viene de María».') },
    { kind: 'match', prompt: T('Une la forma con su sentido.'), pairs: [{ a: 'namaku', b: T('mi nombre') }, { a: 'namamu', b: T('tu nombre') }, { a: 'namanya', b: T('su nombre') }, { a: 'nama mereka', b: T('el nombre de ellos') }], answer: [0, 1, 2, 3], explanation: T('Solo {-ku}, {-mu} y {-nya} se unen; los demás van sueltos.') },
  ],
};
