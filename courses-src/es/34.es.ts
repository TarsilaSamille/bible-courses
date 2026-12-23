import { C, T, V } from '../shared.mts';

export default {
  id: 34,
  title: T('Lectura: Juan 1:1-5'),
  subtitle: T('En el principio era el Verbo'),
  section: T('Lecturas'),
  bibleRef: ['JHN.1.1-5'],
  body: C(`Cinco versículos cortos, apoyados en tres formas verbales: {era}, {estaba} y {fue}.

## Versículos 1 y 2

{En el principio era el Verbo}: {era} es el imperfecto de {ser}. Describe lo que ya existía, sin decir cuándo empezó. El sujeto, {el Verbo}, va detrás del verbo; aquí significa «la Palabra». {era con Dios} usa {ser} para la presencia; hoy se diría {estaba con Dios}. {Este}, en el versículo 2, retoma {el Verbo}, masculino.

## Versículo 3

{Todas las cosas por él fueron hechas}: es pasiva. {fueron hechas} está en femenino plural por {las cosas}. Después, {sin él nada … fue hecho}: como {nada} va delante del verbo, no hay {no}. {lo que ha sido hecho} está en perfecto compuesto.

## Versículo 4

{En él estaba la vida}: {estar} dice dónde se encuentra la vida. {la vida era la luz}: {ser} dice qué es.

## Versículo 5

{resplandece} está en presente: la luz sigue brillando. {no prevalecieron} es pretérito, en tercera persona del plural, y su sujeto es {las tinieblas}. {contra ella} retoma {la luz}, femenino.`),
  vocab: [
    V('verbo', 'verbo', 'palabra; en Juan 1, Cristo'),
    V('principio', 'principio', 'comienzo'),
    V('con', 'con', 'en compañía de'),
    V('todo', 'todo', 'entero, sin que falte nada'),
    V('sin', 'sin', 'indica falta'),
    V('nada', 'nada', 'ninguna cosa'),
    V('resplandecer', 'resplandecer', 'brillar mucho'),
    V('tinieblas', 'tiniebla', 'falta de luz'),
    V('prevalecer', 'prevalecer', 'vencer, imponerse'),
    V('hombre', 'hombre', 'ser humano; varón'),
  ],
  rules: [
    { n: '1', text: T('{era} describe lo que ya existía.') },
    { n: '2', text: T('En la pasiva, el participio concuerda: {las cosas fueron hechas}.') },
    { n: '3', text: T('{él} retoma {el Verbo}; {ella} retoma {la luz}.') },
  ],
  notes: [
    { label: T('Por qué Verbo'), text: T('{Verbo} viene del latín «verbum», que quiere decir «palabra». En el español común, {verbo} es el término de la gramática.') },
  ],
  examples: [
    { text: 'En el principio era el Verbo', gloss: T('Antes de todo ya existía la Palabra.') },
    { text: 'En él estaba la vida, y la vida era la luz de los hombres.', gloss: T('Tenía en sí el vivir, y con ello alumbraba a la humanidad.') },
    { text: 'La luz en las tinieblas resplandece', gloss: T('La claridad brilla donde está oscuro.') },
  ],
  tables: [
    { caption: T('Qué retoma cada palabra'), head: [T('Palabra en el texto'), T('Retoma'), T('Versículo')], rows: [['Este', 'el Verbo', '2'], ['por él, sin él', 'el Verbo', '3'], ['en él', 'el Verbo', '4'], ['contra ella', 'la luz', '5']] },
  ],
  exercise: { kind: 'choose', prompt: T('{era} en Juan 1:1 muestra:'), options: [T('algo que ocurrió de una vez'), T('algo que ya existía'), T('algo que está por existir')], answer: 1, explanation: T('Es el imperfecto: describe sin marcar comienzo ni fin.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con el participio de {hacer}: «Todas las cosas fueron ___».'), answer: 'hechas', hint: T('Concuerda con {las cosas}.'), explanation: T('Con {ser}, el participio sigue al sujeto, aquí femenino plural.') },
    { kind: 'choose', prompt: T('En {no prevalecieron contra ella}, {ella} es:'), options: [T('la vida'), T('la luz'), T('el Verbo')], answer: 1, explanation: T('En el versículo 5 lo que brilla es {la luz}, y las tinieblas no prevalecieron contra ella.') },
    { kind: 'match', prompt: T('Une el verbo con su tiempo.'), pairs: [{ a: 'era', b: T('imperfecto') }, { a: 'resplandece', b: T('presente') }, { a: 'prevalecieron', b: T('pretérito') }, { a: 'ha sido', b: T('perfecto con {haber}') }], answer: [0, 1, 2, 3], explanation: T('El texto pasa de lo que ya existía a lo que se hizo y a lo que todavía brilla.') },
  ],
};
