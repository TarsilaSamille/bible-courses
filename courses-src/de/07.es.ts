import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('Descubrir el género'),
  subtitle: T('die Freiheit, der Frühling, das Zeugnis'),
  section: T('Los sustantivos'),
  bibleRef: ['JHN.11.25', 'GEN.1.5'],
  body: C(`El género se aprende con cada nombre, pero el final de la palabra y el sentido ayudan bastante.

## Femeninos

Son femeninos los nombres en {-ung}, {-heit}, {-keit} y {-schaft}: {die Auferstehung} «la resurrección», {die Freiheit} «la libertad», {die Barmherzigkeit} «la misericordia», {die Freundschaft} «la amistad». Muchos nombres en {-e} también: {die Liebe}, {die Stimme} «la voz».

## Masculinos

Son masculinos los días, los meses y las estaciones: {der Sonntag}, {der Mai}, {der Frühling} «la primavera». También quien hace algo, en {-er}: {der Hörer} «el oyente».

## Neutros

Son neutros los nombres en {-chen} y {-lein} y los verbos usados como nombre: {leben} «vivir» da {das Leben} «la vida». Muchos nombres con {Ge-} al comienzo también: {das Gebet} «la oración».

## Excepciones comunes

{der Name} «el nombre» y {der Glaube} «la fe» son masculinos; {das Auge} «el ojo» y {das Ende} «el fin» son neutros, a pesar de la {-e}. Los nombres en {-nis} se dividen: {die Finsternis} «las tinieblas», {das Zeugnis} «el testimonio».`),
  vocab: [
    V('die Auferstehung', 'Auferstehung', 'resurrección'),
    V('die Freiheit', 'Freiheit', 'libertad'),
    V('die Barmherzigkeit', 'Barmherzigkeit', 'misericordia'),
    V('die Stimme', 'Stimme', 'voz'),
    V('der Frühling', 'Frühling', 'primavera'),
    V('das Gebet', 'Gebet', 'oración'),
    V('das Zeugnis', 'Zeugnis', 'testimonio'),
    V('das Auge', 'Auge', 'ojo'),
    V('das Ende', 'Ende', 'fin'),
    V('der See', 'See', 'lago'),
    V('die See', 'See', 'mar'),
  ],
  rules: [
    { n: '1', text: T('{-ung}, {-heit}, {-keit}, {-schaft}: femenino.') },
    { n: '2', text: T('Días, meses y estaciones: masculino.') },
    { n: '3', text: T('Verbo usado como nombre: neutro, con mayúscula: {das Leben}.') },
  ],
  notes: [
    { label: T('El artículo cambia el sentido'), text: T('Hay pares en que solo el género separa dos sentidos: {der See} «el lago», {die See} «el mar»; {der Leiter} «el líder», {die Leiter} «la escalera de mano».') },
  ],
  examples: [
    { text: 'Ich bin die Auferstehung und das Leben.', gloss: T('Yo soy la resurrección y la vida.') },
    { text: 'und nannte das Licht Tag und die Finsternis Nacht', gloss: T('Y llamó a la luz «día» y a las tinieblas «noche».') },
    { text: 'Der Frühling ist schön.', gloss: T('La primavera es bonita.') },
  ],
  tables: [
    { caption: T('Pistas de género'), head: [T('Pista'), T('Género'), T('Ejemplo')], rows: [['-ung', T('femenino'), 'die Auferstehung'], ['-heit, -keit', T('femenino'), 'die Freiheit'], ['-schaft', T('femenino'), 'die Freundschaft'], [T('días, meses, estaciones'), T('masculino'), 'der Frühling'], ['-chen, -lein', T('neutro'), 'das Mädchen'], [T('verbo como nombre'), T('neutro'), 'das Leben']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué artículo lleva {Hoffnung}?'), options: [T('der'), T('die'), T('das')], answer: 1, explanation: T('Termina en {-ung}, y esos nombres son femeninos.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon el artículo definido: «Gott gibt uns ___ Freiheit» («Dios nos da la libertad»).'), answer: 'die', hint: T('Mira el final {-heit}.'), explanation: T('{-heit} es femenino, y el objeto directo femenino usa la misma forma que el sujeto.') },
    { kind: 'choose', prompt: T('¿Cuál de estos nombres en {-e} es masculino?'), options: [T('Stimme'), T('Glaube'), T('Liebe')], answer: 1, explanation: T('{der Glaube} es una excepción; {die Stimme} y {die Liebe} siguen la tendencia.') },
    { kind: 'match', prompt: T('Une el nombre con su sentido.'), pairs: [{ a: 'der See', b: T('lago') }, { a: 'die See', b: T('mar') }, { a: 'der Leiter', b: T('líder') }, { a: 'die Leiter', b: T('escalera de mano') }], answer: [0, 1, 2, 3], explanation: T('La escritura es igual; solo el artículo separa los sentidos.') },
  ],
};
