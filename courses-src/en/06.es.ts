import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Modales y voz pasiva'),
  subtitle: T('must, may, can; it was made'),
  section: T('El verbo'),
  bibleRef: ['JHN.3.30', 'JHN.3.7', 'EXO.20.13'],
  body: C(`Los modales son verbos auxiliares cortos que dicen si algo es posible, permitido o necesario.

## Los más usados

{can} «poder, saber hacer», {may} «poder» de permiso o posibilidad, {must} «tener que», {should} «debería», {will} para el futuro.

## Cómo funcionan

No ganan {-s}, y el verbo siguiente queda en la forma base, sin {to}: {he must increase} «es necesario que él crezca». Niegan con {not}, sin {do}: {we cannot see} «no podemos ver». En la pregunta van antes del sujeto: {Can you hear?} «¿Puedes oír?».

{must not} prohíbe: {you must not go} «no debes ir». En cambio {do not have to} dice que no hace falta: {you do not have to go} «no tienes que ir».

## La voz pasiva

En la pasiva el sujeto recibe la acción. Se forma con {be} + participio, la forma del verbo que equivale a «hecho, escrito». En los regulares es igual al pasado: {called}. En los irregulares se aprende: {make}, {made}; {write}, {written}; {give}, {given}.

{God made the world} «Dios hizo el mundo» pasa a {the world was made by God} «el mundo fue hecho por Dios».

## Juntos

Modal + {be} + participio: {it must be done} «hay que hacerlo».`),
  vocab: [
    V('can', 'can', 'poder, saber hacer'),
    V('may', 'may', 'poder (permiso, posibilidad)'),
    V('must', 'must', 'tener que, deber'),
    V('should', 'should', 'debería'),
    V('written', 'write', 'escrito'),
    V('given', 'give', 'dado'),
    V('born', 'born', 'nacido'),
    V('kill', 'kill', 'matar'),
    V('increase', 'increase', 'crecer, aumentar'),
    V('decrease', 'decrease', 'disminuir'),
  ],
  rules: [
    { n: '1', text: T('Modal + forma base, sin {to} y sin {-s}.') },
    { n: '2', text: T('Pasiva: {be} + participio; {by} muestra quién actúa.') },
    { n: '3', text: T('{must not} prohíbe; {do not have to} quita la obligación.') },
  ],
  notes: [
    { label: T('shall y shalt'), text: T('En la KJV, {shall} es muy común: {thou shalt not kill} «no matarás» es una orden. En el inglés de hoy sería {do not kill} o {you must not kill}. {shall} vive en invitaciones: {Shall we pray?} «¿Oramos?».') },
  ],
  examples: [
    { text: 'He must increase, but I must decrease', gloss: T('Es necesario que él crezca y que yo disminuya.') },
    { text: 'Ye must be born again', gloss: T('Es necesario que nazcáis de nuevo.') },
    { text: 'Thou shalt not kill', gloss: T('No matarás.') },
    { text: 'The letter was written by Paul.', gloss: T('La carta fue escrita por Pablo.') },
  ],
  tables: [
    { caption: T('De la activa a la pasiva'), head: [T('Tiempo'), T('Activa'), T('Pasiva')], rows: [[T('presente'), 'they call him', 'he is called'], [T('pasado'), 'they called him', 'he was called'], [T('con modal'), 'they must call him', 'he must be called']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('She can hear.'), T('She cans hear.'), T('She can to hear.')], answer: 0, explanation: T('El modal no gana {-s}, y el verbo siguiente va sin {to}.') },
  exercises: [
    { kind: 'fill', prompt: T('Pasa a la pasiva: «God gave the law»: «The law was ___ by God».'), answer: 'given', hint: T('Usa el participio del mismo verbo.'), explanation: T('La pasiva es {be} + participio, y el participio de {give} es {given} (y no {gave}).') },
    { kind: 'choose', prompt: T('{You do not have to go} quiere decir:'), options: [T('no hace falta que vayas'), T('tienes prohibido ir'), T('no fuiste')], answer: 0, explanation: T('{do not have to} quita la obligación; quien prohíbe es {must not}.') },
    { kind: 'match', prompt: T('Une el modal con la idea.'), pairs: [{ a: 'can', b: T('capacidad') }, { a: 'must', b: T('obligación') }, { a: 'should', b: T('consejo') }, { a: 'will', b: T('futuro') }], answer: [0, 1, 2, 3], explanation: T('Cada modal añade una idea al verbo que sigue.') },
  ],
};
