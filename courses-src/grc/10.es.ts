import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('El imperativo'),
  subtitle: T('πίστευε, πίστευσον'),
  section: T('El verbo'),
  bibleRef: ['MRK.1.15', 'MRK.5.36', 'LUK.8.50', 'JHN.2.19', 'MRK.4.9'],
  body: C(`El imperativo da órdenes, consejos y hace peticiones, también a Dios.

## Para «tú» y para «vosotros»

En presente: {λῦε} (lye) «suelta», {λύετε} (lyete) «soltad». En aoristo: {λῦσον} (lyson), {λύσατε} (lysate). No hay aumento.

## Presente y aoristo

El presente pide la acción como proceso o hábito; el aoristo la pide como un todo. La elección puede ser solo de punto de vista. Las mismas palabras de Jesús a Jairo aparecen como {πίστευε} (pisteue) en Marcos 5:36 y {πίστευσον} (pisteuson) en Lucas 8:50.

## La tercera persona

El griego también da órdenes en tercera persona: {ἀκουέτω} (akouetō) «que oiga», {λυσάτω} (lysatō) «que suelte».

## Prohibir

Hay dos modos: {μή} + imperativo presente, {μὴ φοβοῦ} (mē phobou) «no temas»; y {μή} + subjuntivo aoristo, {μὴ νομίσητε} (mē nomisēte) «no penséis».

## «Vosotros» parece indicativo

{πιστεύετε} puede ser «creéis» o «¡creed!». El contexto decide.`),
  vocab: [
    V('μετανοέω', 'μετανοέω', 'arrepentirse'),
    V('φοβέομαι', 'φοβέομαι', 'temer'),
    V('νομίζω', 'νομίζω', 'pensar, suponer'),
    V('αἰτέω', 'αἰτέω', 'pedir'),
    V('ἀκολουθέω', 'ἀκολουθέω', 'seguir'),
    V('ἑτοιμάζω', 'ἑτοιμάζω', 'preparar'),
    V('μόνον', 'μόνον', 'solamente'),
    V('ναός', 'ναός', 'templo, santuario'),
    V('οὖς', 'οὖς', 'oído, oreja'),
  ],
  rules: [
    { n: '1', text: T('Aoristo: {-σον} para uno, {-σατε} para varios.') },
    { n: '2', text: T('Prohibición: {μή} + imperativo presente o {μή} + subjuntivo aoristo.') },
    { n: '3', text: T('El final {-τω} es orden en tercera persona: «que él…».') },
  ],
  notes: [
    { label: T('No siempre «deja de»'), text: T('{μή} con imperativo presente a veces pide dejar algo ya empezado, a veces prohíbe en general. La forma sola no decide; lo muestra la escena.') },
  ],
  examples: [
    { text: 'μετανοεῖτε καὶ πιστεύετε ἐν τῷ εὐαγγελίῳ', translit: 'metanoeite kai pisteuete en tō euangeliō', gloss: T('Arrepentíos y creed en el evangelio.') },
    { text: 'μὴ φοβοῦ, μόνον πίστευε', translit: 'mē phobou, monon pisteue', gloss: T('No temas, solamente cree.') },
    { text: 'λύσατε τὸν ναὸν τοῦτον', translit: 'lysate ton naon touton', gloss: T('Destruid este templo.') },
    { text: 'ὃς ἔχει ὦτα ἀκούειν, ἀκουέτω', translit: 'hos echei ōta akouein, akouetō', gloss: T('El que tiene oídos para oír, oiga.') },
  ],
  tables: [
    { caption: T('El imperativo de λύω'), head: [T('Persona'), T('Presente'), T('Aoristo')], rows: [[T('tú'), 'λῦε', 'λῦσον'], [T('él, ella'), 'λυέτω', 'λυσάτω'], [T('vosotros'), 'λύετε', 'λύσατε'], [T('ellos, ellas'), 'λυέτωσαν', 'λυσάτωσαν']] },
  ],
  exercise: { kind: 'choose', prompt: T('{ἀκουέτω} quiere decir:'), options: [T('¡oíd! (vosotros)'), T('que él oiga'), T('él oía')], answer: 1, explanation: T('{-τω} es el final de imperativo de tercera persona.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {πιστεύω} en imperativo aoristo, para una persona: ___'), answer: 'πίστευσον', hint: T('Compara con {λῦσον}.'), explanation: T('Raíz + {-σον}, sin aumento: «¡cree!».') },
    { kind: 'choose', prompt: T('¿Qué frase es una prohibición?'), options: [T('οὐκ ἀκούετε'), T('μὴ νομίσητε'), T('λύσατε')], answer: 1, explanation: T('{μή} con subjuntivo aoristo prohíbe. {οὐκ ἀκούετε} solo niega un hecho: «no oís».') },
    { kind: 'match', prompt: T('Une el imperativo presente con el aoristo.'), pairs: [{ a: 'λῦε', b: 'λῦσον' }, { a: 'λυέτω', b: 'λυσάτω' }, { a: 'λύετε', b: 'λύσατε' }, { a: 'πίστευε', b: 'πίστευσον' }], answer: [0, 1, 2, 3], explanation: T('El aoristo añade {σ}; la persona sigue siendo la misma en cada par.') },
  ],
};
