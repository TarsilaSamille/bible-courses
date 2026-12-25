import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('Ser y tener: essere y avere'),
  subtitle: T('sono, sei, è; ho, hai, ha'),
  section: T('El nombre y el verbo'),
  bibleRef: ['JHN.8.12', 'JHN.14.2', 'PSA.23.4'],
  body: C(`Son los dos verbos más usados, y los dos son irregulares.

## essere

{sono}, {sei}, {è}, {siamo}, {siete}, {sono}. Cubre nuestro «ser» y casi todo el «estar»: {Dio è amore} «Dios es amor», {tu sei con me} «tú estás conmigo». {sono} vale para «yo» y «ellos»; el contexto resuelve.

## avere

{ho}, {hai}, {ha}, {abbiamo}, {avete}, {hanno}. La {h} no se pronuncia. Solo separa en la escritura {ha} «tiene» de {a} «a», y {hanno} de {anno} «año».

## Hambre, sed, miedo

Como en español, se usa «tener»: {ho fame} «tengo hambre», {ho sete} «tengo sed», {ho paura} «tengo miedo». La edad también: {ho vent’anni} «tengo veinte años».

## C’è y ci sono

«Hay» se dice {c’è} en singular y {ci sono} en plural: {c’è luce} «hay luz», {ci sono molte dimore} «hay muchas moradas».`),
  vocab: [
    V('essere', 'essere', 'ser, estar'),
    V('avere', 'avere', 'tener'),
    V('fame', 'fame', 'hambre'),
    V('sete', 'sete', 'sed'),
    V('paura', 'paura', 'miedo'),
    V('anno', 'anno', 'año'),
    V('mondo', 'mondo', 'mundo'),
    V('molto', 'molto', 'mucho'),
    V('dimora', 'dimora', 'morada'),
    V('verità', 'verità', 'verdad'),
  ],
  rules: [
    { n: '1', text: T('{essere}: sono, sei, è, siamo, siete, sono.') },
    { n: '2', text: T('{avere}: ho, hai, ha, abbiamo, avete, hanno.') },
    { n: '3', text: T('«Hay»: {c’è} + singular, {ci sono} + plural.') },
  ],
  notes: [
    { label: T('è y e'), text: T('Con acento, {è} es el verbo «es». Sin acento, {e} es «y». El acento cambia la palabra.') },
  ],
  examples: [
    { text: 'Io sono la luce del mondo', gloss: T('Yo soy la luz del mundo.') },
    { text: 'perché tu sei con me', gloss: T('Porque tú estás conmigo.') },
    { text: 'Nella casa del Padre mio ci sono molte dimore', gloss: T('En la casa de mi Padre hay muchas moradas.') },
  ],
  tables: [
    { caption: T('essere y avere en presente'), head: [T('Persona'), 'essere', 'avere'], rows: [['io', 'sono', 'ho'], ['tu', 'sei', 'hai'], ['lui, lei', 'è', 'ha'], ['noi', 'siamo', 'abbiamo'], ['voi', 'siete', 'avete'], ['loro', 'sono', 'hanno']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Ellos tienen» es:'), options: [T('hanno'), T('anno'), T('ha')], answer: 0, explanation: T('{hanno} lleva h. {anno} sin h es «año».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Noi ___ figli di Dio» (essere, presente).'), answer: 'siamo', hint: T('«Nosotros somos».'), explanation: T('{siamo} es la forma de «nosotros» de {essere}.') },
    { kind: 'choose', prompt: T('¿Cómo se dice «tengo sed»?'), options: [T('Ho sete'), T('Sono sete'), T('È sete')], answer: 0, explanation: T('Hambre, sed, miedo y edad usan {avere}.') },
    { kind: 'match', prompt: T('Une el italiano con su sentido.'), pairs: [{ a: 'c’è', b: T('hay (una cosa)') }, { a: 'ci sono', b: T('hay (varias)') }, { a: 'ho paura', b: T('tengo miedo') }, { a: 'è vero', b: T('es verdad') }], answer: [0, 1, 2, 3], explanation: T('{c’è} es {ci} + {è}: el verbo concuerda con lo que existe.') },
  ],
};
