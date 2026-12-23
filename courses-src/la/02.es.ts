import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('La primera declinación'),
  subtitle: T('terra, terræ, terram'),
  section: T('Declinaciones y el verbo sum'),
  bibleRef: ['GEN.1.1', 'LUK.1.28', 'JHN.14.6'],
  body: C(`En latín, el final del nombre muestra su papel en la frase. Esos finales son los casos, y el conjunto es la declinación. El latín no tiene artículo: {terra} es «tierra», «la tierra» o «una tierra».

## Los casos

El nominativo es el sujeto: {puella} «la niña». El acusativo es el objeto directo: {puellam}. El genitivo es «de»: {puellæ} «de la niña». El dativo es «a, para»: {puellæ} «a la niña». El ablativo dice con qué, de dónde o dónde, muchas veces con preposición: {in terra} «en la tierra». El vocativo llama a alguien: {Maria!}

## El orden es libre

{Puella aquam portat} y {aquam puella portat} dicen lo mismo: «la niña lleva agua». Quien lleva es {puella}, porque {aquam} está en acusativo.

## El género

Casi todos los nombres de esta declinación son femeninos. Algunos son masculinos porque hablan de hombres: {propheta} «profeta», {nauta} «marinero».

## Formas iguales

{terræ} puede ser «de la tierra», «a la tierra» o «las tierras». Las palabras de alrededor lo resuelven.`),
  vocab: [
    V('puella', 'puella', 'niña (f.)'),
    V('aqua', 'aqua', 'agua (f.)'),
    V('vita', 'vita', 'vida (f.)'),
    V('via', 'via', 'camino (f.)'),
    V('ecclesia', 'ecclesia', 'iglesia, asamblea (f.)'),
    V('gloria', 'gloria', 'gloria (f.)'),
    V('propheta', 'propheta', 'profeta (m.)'),
    V('portat', 'porto', 'lleva'),
    V('amat', 'amo', 'ama'),
    V('videt', 'video', 've'),
    V('in', 'in', 'en'),
  ],
  rules: [
    { n: '1', text: T('Sujeto en {-a}, objeto directo en {-am}.') },
    { n: '2', text: T('En plural: sujeto en {-æ}, objeto directo en {-as}.') },
    { n: '3', text: T('El diccionario da el nominativo y el genitivo: {terra, terræ}.') },
  ],
  notes: [
    { label: T('Nominativo y ablativo'), text: T('En singular los dos se escriben {terra}. Con preposición, como en {in terra}, no es sujeto. Algunos libros marcan el ablativo con una raya sobre la {a}; la Vulgata no lo hace.') },
  ],
  examples: [
    { text: 'In principio creavit Deus cælum et terram.', gloss: T('En el principio Dios creó el cielo y la tierra.') },
    { text: 'Ego sum via, et veritas, et vita.', gloss: T('Yo soy el camino, y la verdad, y la vida.') },
    { text: 'Puella aquam portat.', gloss: T('La niña lleva agua.') },
  ],
  tables: [
    { caption: T('La primera declinación: terra'), head: [T('Caso'), T('Papel'), T('Singular'), T('Plural')], rows: [[T('Nominativo'), T('sujeto'), 'terra', 'terræ'], [T('Genitivo'), T('de'), 'terræ', 'terrarum'], [T('Dativo'), T('a, para'), 'terræ', 'terris'], [T('Acusativo'), T('objeto directo'), 'terram', 'terras'], [T('Ablativo'), T('con, de, en'), 'terra', 'terris'], [T('Vocativo'), T('llamar'), 'terra', 'terræ']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {Aquam puella portat}, ¿cuál es el papel de {aquam}?'), options: [T('sujeto'), T('vocativo'), T('objeto directo')], answer: 2, explanation: T('El final {-am} es el acusativo singular. El lugar en la frase no lo cambia.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Maria ___ amat» («María ama la vida»; usa {vita}).'), answer: 'vitam', hint: T('Es el objeto directo, en singular.'), explanation: T('El objeto directo va en acusativo, que en la primera declinación singular termina en {-am}.') },
    { kind: 'choose', prompt: T('{terrarum} es:'), options: [T('de la tierra'), T('a las tierras'), T('de las tierras')], answer: 2, explanation: T('{-arum} es el genitivo plural de la primera declinación.') },
    { kind: 'match', prompt: T('Une la forma de {via} con su sentido.'), pairs: [{ a: 'viam', b: T('el camino (objeto directo)') }, { a: 'viarum', b: T('de los caminos') }, { a: 'vias', b: T('los caminos (objeto directo)') }, { a: 'viis', b: T('a los caminos') }], answer: [0, 1, 2, 3], explanation: T('{-am} y {-as} son acusativos, {-arum} es genitivo y {-is} sirve al dativo y al ablativo plural.') },
  ],
};
