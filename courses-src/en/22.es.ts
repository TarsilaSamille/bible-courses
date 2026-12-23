import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Preposiciones de tiempo y lugar'),
  subtitle: T('in the morning, on the first day, at night'),
  section: T('Las preposiciones'),
  bibleRef: ['JHN.1.1', 'LUK.24.1', 'MAT.2.1', 'MRK.1.33'],
  body: C(`{in}, {on} y {at} se reparten lo que el español dice sobre todo con «en».

## Tiempo

{in} va con períodos: {in May} «en mayo», {in the morning} «por la mañana», {in the days of Herod} «en los días de Herodes». {on} va con días: {on Sunday}, {on the first day}. {at} va con un punto exacto: {at six} «a las seis», {at noon} «al mediodía». Fíjate en {at night}.

## Lugar

{in} es «dentro de»: {in the house}, {in Jerusalem}. {on} es «sobre una superficie»: {on the table}. {at} es un punto: {at the door} «a la puerta».

## Movimiento

{to} indica destino: {he went to Rome}. {into} muestra la entrada: {he went into the house}. {from} indica origen. {to} no va con quien está quieto: {he is in Rome}.

{arrive} no usa {to}: {arrive in Rome} «llegar a Roma», {arrive at the door}.

## Duración y límite

{for three days} «durante tres días», {since Monday} «desde el lunes», {until Friday} «hasta el viernes» y {by Friday} «para el viernes, a más tardar». {until} dice que la acción dura hasta entonces; {by} da el plazo.`),
  vocab: [
    V('in', 'in', 'en, dentro de'),
    V('on', 'on', 'en, sobre'),
    V('at', 'at', 'en, a (punto)'),
    V('into', 'into', 'hacia dentro de'),
    V('from', 'from', 'de, desde'),
    V('until', 'until', 'hasta'),
    V('arrive', 'arrive', 'llegar'),
    V('noon', 'noon', 'mediodía'),
    V('week', 'week', 'semana'),
    V('wise', 'wise', 'sabio'),
  ],
  rules: [
    { n: '1', text: T('Tiempo: {in} + período, {on} + día, {at} + hora.') },
    { n: '2', text: T('Lugar: {in} dentro, {on} sobre, {at} en un punto.') },
    { n: '3', text: T('Destino: {to}; entrada: {into}; {arrive} con {in} o {at}.') },
  ],
  notes: [
    { label: T('in the beginning'), text: T('En Juan 1:1, {in the beginning} es «en el principio», como período de tiempo, y lleva {the}. {at the beginning of the letter} es el punto donde empieza la carta.') },
  ],
  examples: [
    { text: 'Now upon the first day of the week, very early in the morning', gloss: T('El primer día de la semana, muy de mañana.') },
    { text: 'Now when Jesus was born in Bethlehem of Judaea in the days of Herod the king', gloss: T('Cuando Jesús nació en Belén de Judea, en los días del rey Herodes.') },
    { text: 'And all the city was gathered together at the door', gloss: T('Y toda la ciudad estaba reunida a la puerta.') },
    { text: 'She arrived in Rome on Monday at noon.', gloss: T('Ella llegó a Roma el lunes al mediodía.') },
  ],
  tables: [
    { caption: T('in, on, at'), head: [T('Idea'), T('Tiempo'), T('Lugar')], rows: [['in', 'in May, in the morning', 'in the house, in Rome'], ['on', 'on Sunday, on the first day', 'on the table'], ['at', 'at six, at noon, at night', 'at the door']] },
  ],
  exercise: { kind: 'choose', prompt: T('«El domingo a las seis» es:'), options: [T('in Sunday at six'), T('on Sunday at six'), T('at Sunday on six')], answer: 1, explanation: T('El día pide {on}; la hora pide {at}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «The book is ___ the table» (dos letras: «El libro está sobre la mesa»).'), answer: 'on', hint: T('Contacto con una superficie.'), explanation: T('{on} indica apoyo sobre una superficie.') },
    { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('They arrived to Rome.'), T('They arrived in Rome.'), T('They arrived into the Rome.')], answer: 1, explanation: T('{arrive} va con {in} para ciudades y países, no con {to}.') },
    { kind: 'match', prompt: T('Une la expresión con la idea.'), pairs: [{ a: 'for two days', b: T('duración') }, { a: 'since Monday', b: T('punto de partida') }, { a: 'into the house', b: T('entrada') }, { a: 'from Rome', b: T('origen') }], answer: [0, 1, 2, 3], explanation: T('Cada preposición responde a una pregunta: cuánto tiempo, desde cuándo, hacia dentro de dónde, de dónde.') },
  ],
};
