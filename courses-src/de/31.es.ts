import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Las preposiciones y sus casos'),
  subtitle: T('in der Krippe, in die Krippe'),
  section: T('Las preposiciones'),
  bibleRef: ['LUK.2.7', 'LUK.2.12', 'JHN.1.14'],
  body: C(`Cada preposición pide un caso. Ya viste las que piden acusativo ({durch}, {für}, {gegen}, {ohne}, {um}) y las que piden dativo ({aus}, {bei}, {mit}, {nach}, {seit}, {von}, {zu}).

## Las nueve de dos casos

{an} «junto a, en», {auf} «sobre», {hinter} «detrás de», {in} «en», {neben} «al lado de», {über} «encima de», {unter} «debajo de, entre varios», {vor} «delante de», {zwischen} «entre dos».

## Dónde o adónde

{wo?} «¿dónde?» pide dativo: {Das Kind liegt in der Krippe} «el niño está en el pesebre». {wohin?} «¿adónde?» pide acusativo: {Sie legt das Kind in die Krippe} «ella pone al niño en el pesebre». Lo que decide es el destino, y no el simple movimiento: {Er geht im Garten spazieren} «él pasea por el jardín» tiene dativo, porque no sale de allí.

## Verbos en pareja

{liegen} «estar tendido» y {legen} «tender, acostar»; {stehen} «estar de pie» y {stellen} «poner de pie»; {sitzen} «estar sentado» y {setzen} «sentar». El primero de cada pareja responde a {wo?}, el segundo a {wohin?}.

## Ir a

Ciudades y países sin artículo: {nach Berlin}. Personas: {zu meinem Vater}. Hacia dentro de un lugar: {in die Stadt} «a la ciudad».`),
  vocab: [
    V('an', 'an', 'junto a, en'),
    V('auf', 'auf', 'sobre'),
    V('hinter', 'hinter', 'detrás de'),
    V('neben', 'neben', 'al lado de'),
    V('über', 'über', 'encima de, sobre'),
    V('unter', 'unter', 'debajo de; entre'),
    V('vor', 'vor', 'delante de; antes de'),
    V('zwischen', 'zwischen', 'entre (dos)'),
    V('liegen', 'liegen', 'estar tendido, quedar'),
    V('legen', 'legen', 'acostar, poner'),
    V('die Krippe', 'Krippe', 'pesebre'),
    V('die Stadt', 'Stadt', 'ciudad'),
  ],
  rules: [
    { n: '1', text: T('{wo?} dativo; {wohin?} acusativo, con las nueve preposiciones de dos casos.') },
    { n: '2', text: T('{liegen}, {stehen}, {sitzen}: dónde. {legen}, {stellen}, {setzen}: adónde.') },
    { n: '3', text: T('{nach} para ciudades, {zu} para personas, {in} para dentro de un lugar.') },
  ],
  notes: [
    { label: T('El mismo pesebre, dos casos'), text: T('En Lucas 2:7, María pone a su hijo {in eine Krippe}, acusativo: es el destino. En 2:12, los pastores lo hallarán {in einer Krippe}, dativo: es el lugar donde está.') },
  ],
  examples: [
    { text: 'und legte ihn in eine Krippe', gloss: T('Y lo acostó en un pesebre.') },
    { text: 'und in einer Krippe liegen', gloss: T('Y acostado en un pesebre.') },
    { text: 'und wohnte unter uns', gloss: T('Y habitó entre nosotros.') },
    { text: 'Das Buch liegt auf dem Tisch.', gloss: T('El libro está sobre la mesa.') },
  ],
  tables: [
    { caption: T('Dónde y adónde'), head: [T('Preposición'), 'wo?', 'wohin?'], rows: [['in', 'in der Stadt', 'in die Stadt'], ['auf', 'auf dem Tisch', 'auf den Tisch'], ['an', 'an der Tür', 'an die Tür'], ['vor', 'vor dem Haus', 'vor das Haus'], ['unter', 'unter dem Baum', 'unter den Baum']] },
  ],
  exercise: { kind: 'choose', prompt: T('«El niño está en el pesebre» es:'), options: [T('Das Kind liegt in die Krippe.'), T('Das Kind liegt in der Krippe.'), T('Das Kind liegt in den Krippe.')], answer: 1, explanation: T('{liegen} dice dónde, y el dativo femenino es {der}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con el artículo definido: «Sie legt das Buch auf ___ Tisch» («Ella pone el libro en la mesa»).'), answer: 'den', hint: T('Pregunta {wohin?}; {Tisch} es masculino.'), explanation: T('{legen} indica destino, y el acusativo masculino es {den}.') },
    { kind: 'choose', prompt: T('¿Qué preposición pide dativo en cualquier situación?'), options: [T('auf'), T('mit'), T('in')], answer: 1, explanation: T('{auf} e {in} varían según {wo?} y {wohin?}; {mit} no varía.') },
    { kind: 'match', prompt: T('Une la preposición con su sentido.'), pairs: [{ a: 'auf', b: T('sobre') }, { a: 'hinter', b: T('detrás de') }, { a: 'neben', b: T('al lado de') }, { a: 'vor', b: T('delante de') }], answer: [0, 1, 2, 3], explanation: T('Las cuatro cambian de caso según lugar o destino.') },
  ],
};
