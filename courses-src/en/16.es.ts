import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Cuándo usar the'),
  subtitle: T('the light, the first day, the poor'),
  section: T('El nombre y el artículo'),
  bibleRef: ['JHN.4.24', 'GEN.1.5', 'PSA.19.1', '1JN.4.8'],
  body: C(`{the} avisa que quien oye sabe de qué se habla. La pregunta útil es: «¿cuál?». Si hay respuesta, usa {the}.

## Ya se sabe cuál

Porque ya se dijo: {I saw a man. The man was old.} «Vi a un hombre. El hombre era viejo.» Porque la frase lo explica: {the light of the world}. Porque hay uno solo en ese lugar: {the sun} «el sol», {the door} «la puerta».

También se usa con {first}, {last} y con el superlativo: {the first day} «el primer día», {the best} «el mejor».

## the con plural

El plural lleva {the} cuando es definido: {the books on the table} «los libros que están sobre la mesa».

## En general, sin the

Para hablar de una clase entera o de una idea, plural e incontable van sin artículo: {books are useful} «los libros son útiles», {love is patient} «el amor es paciente». El español pone «el»; el inglés, no.

## Un grupo de personas

{the} + adjetivo habla del grupo: {the poor} «los pobres». El verbo va en plural: {the poor are here}.

## God

{God} es nombre propio y va sin artículo: {God is love}. {a god} o {the gods} hablan de un dios o de dioses.`),
  vocab: [
    V('sun', 'sun', 'sol'),
    V('door', 'door', 'puerta'),
    V('table', 'table', 'mesa'),
    V('first', 'first', 'primero'),
    V('last', 'last', 'último'),
    V('poor', 'poor', 'pobre'),
    V('spirit', 'spirit', 'espíritu'),
    V('worship', 'worship', 'adorar'),
    V('heaven', 'heaven', 'cielo'),
    V('night', 'night', 'noche'),
  ],
  rules: [
    { n: '1', text: T('Si la pregunta «¿cuál?» tiene respuesta, usa {the}.') },
    { n: '2', text: T('Clase en general: plural o incontable sin artículo.') },
    { n: '3', text: T('El plural definido lleva {the}: {the books on the table}.') },
  ],
  notes: [
    { label: T('El sonido de the'), text: T('Ante consonante, la vocal es débil: {the door}. Ante sonido de vocal suena como «i»: {the hour}. La escritura no cambia.') },
  ],
  examples: [
    { text: 'God is a Spirit: and they that worship him must worship him in spirit and in truth', gloss: T('Dios es espíritu, y los que lo adoran deben adorarlo en espíritu y en verdad.') },
    { text: 'And God called the light Day, and the darkness he called Night', gloss: T('Y Dios llamó a la luz Día, y a las tinieblas llamó Noche.') },
    { text: 'The heavens declare the glory of God', gloss: T('Los cielos cuentan la gloria de Dios.') },
    { text: 'Children need love.', gloss: T('Los niños necesitan amor.') },
  ],
  tables: [
    { caption: T('Definido o general'), head: [T('Con the'), T('Sin the')], rows: [['the books on the table', 'books are useful'], ['the bread she made', 'bread is good'], ['the love of God', 'love is patient'], ['the children in the house', 'children need love']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Los niños necesitan amor», en general, es:'), options: [T('The children need the love.'), T('Children need love.'), T('The children needs love.')], answer: 1, explanation: T('Al hablar de toda la clase, plural e incontable van sin {the}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Close ___ door, please» («Cierra la puerta, por favor»).'), answer: 'the', hint: T('Quien oye sabe cuál es.'), explanation: T('Hay una puerta conocida, y la pregunta «¿cuál?» tiene respuesta.') },
    { kind: 'choose', prompt: T('{the poor} quiere decir:'), options: [T('un hombre pobre'), T('las personas pobres'), T('la pobreza')], answer: 1, explanation: T('{the} + adjetivo nombra al grupo, con verbo en plural.') },
    { kind: 'match', prompt: T('Une el ejemplo con el motivo.'), pairs: [{ a: 'the first day', b: T('número de orden') }, { a: 'the sun', b: T('es único') }, { a: 'the light of the world', b: T('la frase explica cuál') }, { a: 'God', b: T('nombre propio, sin artículo') }], answer: [0, 1, 2, 3], explanation: T('En cada {the} la pregunta «¿cuál?» tiene respuesta; {God} ya es un nombre.') },
  ],
};
