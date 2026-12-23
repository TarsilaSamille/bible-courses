import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('Cuando no hay artículo'),
  subtitle: T('go to church, by night, at home'),
  section: T('El nombre y el artículo'),
  bibleRef: ['JHN.13.30', 'MAT.4.4', '1CO.13.13'],
  body: C(`Algunas expresiones de cada día van sin artículo, aunque se sepa cuál es el lugar.

## Lugares por su función

{go to school} «ir a la escuela» para estudiar, {go to church} «ir a la iglesia» para el culto, {in prison} «en la cárcel» como preso, {in bed} «en la cama» para dormir. Cuenta la función, no el edificio. Si alguien solo visita el edificio, vuelve el artículo: {he went to the prison to see his brother}.

{home} «casa, hogar» va sin artículo y, con verbo de movimiento, también sin {to}: {go home} «ir a casa».

## Transporte, comidas y horas

{by boat} «en barco», {by car} «en coche». {have dinner} «cenar». {at night} «de noche», {by day} «de día». Pero {in the morning} «por la mañana» lleva {the}.

## Nombres propios y lenguas

{John}, {Rome}, {Egypt} y {Greek} «griego» van sin artículo. Los países con nombre plural o con una palabra como {states} llevan {the}: {the United States}.

## La profesión lleva a

Aquí el español omite y el inglés exige: {he is a teacher} «él es maestro», {she was a prophet} «ella era profetisa».`),
  vocab: [
    V('school', 'school', 'escuela'),
    V('prison', 'prison', 'cárcel'),
    V('bed', 'bed', 'cama'),
    V('home', 'home', 'casa, hogar'),
    V('boat', 'boat', 'barco'),
    V('dinner', 'dinner', 'cena'),
    V('morning', 'morning', 'mañana'),
    V('teacher', 'teacher', 'maestro, profesor'),
    V('alone', 'alone', 'solo'),
    V('hope', 'hope', 'esperanza'),
  ],
  rules: [
    { n: '1', text: T('Lugar por su función, sin artículo: {go to church}, {in prison}.') },
    { n: '2', text: T('{home} sin {the}; tras {go}, también sin {to}.') },
    { n: '3', text: T('Profesión con {a} o {an}: {he is a teacher}.') },
  ],
  notes: [
    { label: T('Días de la semana y meses'), text: T('Van sin artículo y con mayúscula: {on Sunday} «el domingo», {in May} «en mayo».') },
  ],
  examples: [
    { text: 'went immediately out: and it was night', gloss: T('Salió en seguida; y era de noche.') },
    { text: 'Man shall not live by bread alone', gloss: T('No solo de pan vivirá el hombre.') },
    { text: 'And now abideth faith, hope, charity, these three', gloss: T('Y ahora permanecen la fe, la esperanza y el amor, estos tres.') },
    { text: 'My brother is a teacher, and he goes home by boat.', gloss: T('Mi hermano es maestro y va a casa en barco.') },
  ],
  tables: [
    { caption: T('Con o sin artículo'), head: [T('Sin artículo'), T('Con artículo')], rows: [['at night', 'in the morning'], [T('in prison (preso)'), T('in the prison (visita)')], ['in Egypt', 'in the United States'], ['go home', 'go to the house']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('She is teacher.'), T('She is the teacher of profession.'), T('She is a teacher.')], answer: 2, explanation: T('La profesión pide {a} o {an} en inglés.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con una palabra: «He works at ___ and sleeps by day» («Él trabaja de noche y duerme de día»).'), answer: 'night', hint: T('Lo contrario de {day}, sin artículo.'), explanation: T('{at night} va sin {the}, a diferencia de {in the morning}.') },
    { kind: 'choose', prompt: T('«Ir a casa» es:'), options: [T('go to home'), T('go the home'), T('go home')], answer: 2, explanation: T('{home} tras {go} va sin {to} y sin {the}.') },
    { kind: 'match', prompt: T('Une el comienzo con el final.'), pairs: [{ a: 'at', b: 'night' }, { a: 'in the', b: 'morning' }, { a: 'in', b: 'May' }, { a: 'on', b: 'Sunday' }], answer: [0, 1, 2, 3], explanation: T('Son expresiones fijas: {at night}, {in the morning}, {in May}, {on Sunday}.') },
  ],
};
