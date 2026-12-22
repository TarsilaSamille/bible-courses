import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('El sistema del artículo'),
  subtitle: T('il, uno, dei, del pane'),
  section: T('El artículo y los pronombres'),
  bibleRef: ['JHN.1.6', 'LUK.15.11', 'MAT.7.9'],
  body: C(`Además del artículo definido están el indefinido y el partitivo.

## El indefinido

{un} para el masculino común, {uno} ante s + consonante y ante z, {una} para el femenino, {un’} para el femenino ante vocal: {un libro}, {uno spirito}, {una casa}, {un’amica}. En masculino, {un} ante vocal no lleva apóstrofo: {un uomo}.

## El partitivo

{di} + artículo da «algo de, unos»: {del pane} «pan, un poco de pan», {dei libri} «unos libros». Es el plural del indefinido. En la negativa desaparece: {non ho pane}.

## Cuándo aparece el artículo

El italiano usa artículo con ideas, {l’amore è paziente}, y con el posesivo, {il mio libro}. No lo usa con la familia cercana en singular: {mio padre}, {tua madre}. Pero {i miei fratelli} e {il loro padre} lo llevan.

## Cuándo no aparece

Con {Dio}, con nombres de ciudad y en muchas expresiones: {a casa}, {in terra}.`),
  vocab: [
    V('uno', 'uno', 'uno, un'),
    V('madre', 'madre', 'madre'),
    V('fratello', 'fratello', 'hermano'),
    V('paziente', 'paziente', 'paciente'),
    V('terra', 'terra', 'tierra'),
    V('pietra', 'pietra', 'piedra'),
    V('pesce', 'pesce', 'pez, pescado'),
    V('serpente', 'serpente', 'serpiente'),
    V('mio', 'mio', 'mi'),
  ],
  rules: [
    { n: '1', text: T('Indefinido: {un}, {uno}, {una}, {un’}.') },
    { n: '2', text: T('El apóstrofo en {un’} es solo para el femenino.') },
    { n: '3', text: T('Familia cercana en singular: posesivo sin artículo.') },
  ],
  notes: [
    { label: T('Un po’'), text: T('«Un poco de» es {un po’ di}, con apóstrofo en lugar de la sílaba cortada de {poco}.') },
  ],
  examples: [
    { text: 'Un uomo aveva due figli', gloss: T('Un hombre tenía dos hijos.') },
    { text: 'se il figlio gli chiede un pane, gli dia una pietra', gloss: T('si el hijo le pide un pan, le dé una piedra') },
    { text: 'Compro del pane e dei pesci.', gloss: T('Compro pan y unos pescados.') },
  ],
  tables: [
    { caption: T('El artículo indefinido'), head: [T('Forma'), T('Cuándo'), T('Ejemplo')], rows: [['un', T('masculino'), 'un libro, un uomo'], ['uno', T('masculino, s + consonante o z'), 'uno specchio'], ['una', T('femenino'), 'una casa'], ['un’', T('femenino, vocal'), 'un’amica']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál está bien escrito?'), options: [T('un’uomo'), T('un uomo'), T('uno uomo')], answer: 1, explanation: T('Con masculino, {un} no lleva apóstrofo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con el partitivo: «Vuoi ___ pane?» (di + il).'), answer: 'del', hint: T('Es la fusión de la lección 16.'), explanation: T('El partitivo tiene la misma forma que {di} + artículo.') },
    { kind: 'choose', prompt: T('«Mi padre» es:'), options: [T('il mio padre'), T('mio padre'), T('padre il mio')], answer: 1, explanation: T('El pariente cercano en singular prescinde del artículo.') },
    { kind: 'match', prompt: T('Une el nombre con su artículo indefinido.'), pairs: [{ a: 'libro', b: 'un' }, { a: 'specchio', b: 'uno' }, { a: 'casa', b: 'una' }, { a: 'anima', b: 'un’' }], answer: [0, 1, 2, 3], explanation: T('El artículo depende del género y del primer sonido.') },
  ],
};
