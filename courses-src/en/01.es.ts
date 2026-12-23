import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Artículos y plural'),
  subtitle: T('a word, an hour, the words'),
  section: T('El nombre y el artículo'),
  bibleRef: ['GEN.1.4', 'JHN.1.6', 'LUK.15.4'],
  body: C(`El nombre inglés no tiene género gramatical. {the} sirve para todo: {the book} «el libro», {the house} «la casa», {the books} «los libros».

## Un o una

«Un» y «una» son {a} o {an}. Se usa {a} ante sonido de consonante: {a word} «una palabra». Se usa {an} ante sonido de vocal: {an angel} «un ángel».

Lo que cuenta es el sonido, no la letra. La {h} de {hour} es muda, por eso {an hour} «una hora». {university} empieza con el sonido de {you}, por eso {a university} «una universidad».

## Conocido o nuevo

{a} y {an} presentan algo nuevo: {a man came} «vino un hombre». {the} habla de lo que ya se conoce: {the man spoke} «el hombre habló».

## El plural

En general se añade {-s}: {word}, {words}. Después de {s}, {x}, {z}, {ch} y {sh} se añade {-es}: {church}, {churches} «iglesias». Consonante + {y} pasa a {-ies}: {city}, {cities} «ciudades». Vocal + {y} solo gana {-s}: {day}, {days} «días».

{a} y {an} no van con plural. «Unos libros» es {some books}.`),
  vocab: [
    V('word', 'word', 'palabra'),
    V('book', 'book', 'libro'),
    V('house', 'house', 'casa'),
    V('man', 'man', 'hombre'),
    V('light', 'light', 'luz'),
    V('day', 'day', 'día'),
    V('hour', 'hour', 'hora'),
    V('city', 'city', 'ciudad'),
    V('church', 'church', 'iglesia'),
    V('angel', 'angel', 'ángel'),
  ],
  rules: [
    { n: '1', text: T('{the} no cambia: sirve para singular y plural.') },
    { n: '2', text: T('{a} ante sonido de consonante, {an} ante sonido de vocal, y solo en singular.') },
    { n: '3', text: T('Plural: {-s}; {-es} tras {s}, {x}, {z}, {ch}, {sh}; consonante + {y} pasa a {-ies}.') },
  ],
  notes: [
    { label: T('El inglés antiguo de la KJV'), text: T('En la Biblia King James (KJV), de 1611, encontrarás {an hundred} y {an house}. Hoy se dice {a hundred} «cien» y {a house} «una casa», porque esa {h} se pronuncia.') },
  ],
  examples: [
    { text: 'And God saw the light, that it was good', gloss: T('Y Dios vio la luz, que era buena.') },
    { text: 'There was a man sent from God, whose name was John', gloss: T('Hubo un hombre enviado por Dios, cuyo nombre era Juan.') },
    { text: 'having an hundred sheep', gloss: T('Teniendo cien ovejas.') },
    { text: 'The books are in the house.', gloss: T('Los libros están en la casa.') },
  ],
  tables: [
    { caption: T('El plural regular'), head: [T('Final'), 'Singular', 'Plural'], rows: [[T('general'), 'word', 'words'], ['s, x, z, ch, sh', 'church', 'churches'], [T('consonante + y'), 'city', 'cities'], [T('vocal + y'), 'day', 'days']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es correcto?'), options: [T('a hour'), T('an hour'), T('an university')], answer: 1, explanation: T('La {h} de {hour} es muda y la palabra empieza con sonido de vocal. {university} empieza con sonido de consonante y pide {a}.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {city} en plural: «two ___» («dos ciudades»).'), answer: 'cities', hint: T('Termina en consonante + y.'), explanation: T('Consonante + {y} pasa a {-ies}: {city}, {cities}.') },
    { kind: 'choose', prompt: T('¿Qué frase habla de un hombre que aún no se ha presentado?'), options: [T('The man came.'), T('A man came.'), T('The men came.')], answer: 1, explanation: T('{a} presenta algo nuevo; {the} señala lo que ya se conoce.') },
    { kind: 'match', prompt: T('Une el singular con el plural.'), pairs: [{ a: 'church', b: 'churches' }, { a: 'body', b: 'bodies' }, { a: 'day', b: 'days' }, { a: 'box', b: 'boxes' }], answer: [0, 1, 2, 3], explanation: T('{ch} y {x} piden {-es}, {body} cambia {y} por {-ies}, y {day} tiene vocal antes de la {y}.') },
  ],
};
