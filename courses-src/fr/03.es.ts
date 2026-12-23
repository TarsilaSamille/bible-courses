import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('El artículo definido'),
  subtitle: T('le, la, l’, les; au, du'),
  section: T('Los artículos'),
  bibleRef: ['JHN.1.1', 'JHN.1.4', 'PSA.23.3'],
  body: C(`Todo nombre francés es masculino o femenino, y el artículo ayuda a saber cuál.

## Las formas

{le} es «el»: {le monde} «el mundo». {la} es «la»: {la terre} «la tierra». Ante vocal o {h} muda, los dos pasan a {l’}: {l’homme} «el hombre», {l’eau} «el agua». En plural hay una sola forma, {les}: {les hommes}, {les terres}.

## Las uniones

{à} «a, en» y {de} «de» se unen con {le} y {les}:

{à} + {le} da {au}; {à} + {les} da {aux}; {de} + {le} da {du}; {de} + {les} da {des}.

Con {la} y {l’} nada cambia: {à la terre}, {de la vie}, {de l’homme}.

## La h

La {h} no se pronuncia. Pero algunas palabras tienen una {h} llamada «aspirada», que impide el apóstrofo: {le héros} «el héroe». El diccionario avisa cuáles son.

## Cuándo se usa

El artículo se usa también con ideas generales: {la foi} «la fe», {la justice} «la justicia». Los nombres de persona no llevan artículo: {Marie}, {Pierre}.`),
  vocab: [
    V('commencement', 'commencement', 'comienzo, principio'),
    V('parole', 'parole', 'palabra'),
    V('lumière', 'lumière', 'luz'),
    V('monde', 'monde', 'mundo'),
    V('terre', 'terre', 'tierra'),
    V('vie', 'vie', 'vida'),
    V('foi', 'foi', 'fe'),
    V('justice', 'justice', 'justicia'),
    V('sentier', 'sentier', 'sendero'),
    V('héros', 'héros', 'héroe'),
  ],
  rules: [
    { n: '1', text: T('{le} masculino, {la} femenino, {l’} ante vocal o {h} muda, {les} plural.') },
    { n: '2', text: T('{au}, {aux}, {du}, {des} son obligatorios: no se dice {à le} ni {de les}.') },
    { n: '3', text: T('{à la}, {à l’}, {de la}, {de l’} quedan separados.') },
  ],
  notes: [
    { label: T('El plural se oye en el artículo'), text: T('Al hablar, {la terre} y {les terres} solo se distinguen por el artículo. La {-s} del nombre es muda.') },
  ],
  examples: [
    { text: 'Au commencement était la Parole', gloss: T('En el principio era la Palabra.') },
    { text: 'la vie était la lumière des hommes', gloss: T('La vida era la luz de los hombres.') },
    { text: 'Il me conduit dans les sentiers de la justice', gloss: T('Él me conduce por los senderos de la justicia.') },
  ],
  tables: [
    { caption: T('Artículo y preposición'), head: [T('Artículo'), T('con à'), T('con de')], rows: [['le', 'au', 'du'], ['la', 'à la', 'de la'], ['l’', 'à l’', 'de l’'], ['les', 'aux', 'des']] },
  ],
  exercise: { kind: 'choose', prompt: T('{de} + {le monde} da:'), options: [T('du monde'), T('de le monde'), T('des monde')], answer: 0, explanation: T('{de} y {le} se unen en {du}. {des} es para el plural.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «la lumière ___ hommes» («la luz de los hombres»).'), answer: 'des', hint: T('{de} + {les}'), explanation: T('{hommes} está en plural, y {de} + {les} pasa a ser una sola palabra.') },
    { kind: 'choose', prompt: T('«El hombre» es:'), options: [T('l’homme'), T('le homme'), T('la homme')], answer: 0, explanation: T('La {h} de {homme} es muda, así que el artículo pierde la vocal.') },
    { kind: 'match', prompt: T('Une la forma con la suma.'), pairs: [{ a: 'au', b: 'à + le' }, { a: 'aux', b: 'à + les' }, { a: 'du', b: 'de + le' }, { a: 'des', b: 'de + les' }], answer: [0, 1, 2, 3], explanation: T('Las formas que terminan en {x} y {s} son de plural.') },
  ],
};
