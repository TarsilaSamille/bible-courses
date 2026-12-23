import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Las palabras de pregunta'),
  subtitle: T('¿quién?, ¿qué?, ¿cuál?, ¿dónde?'),
  section: T('Los pronombres'),
  bibleRef: ['JHN.20.13', 'LUK.10.29', 'EXO.3.13', 'JHN.20.15'],
  body: C(`Las palabras de pregunta llevan tilde, y la pregunta se abre con {¿} y se cierra con {?}.

## Personas y cosas

{¿quién?}, plural {¿quiénes?}, pregunta por personas. {¿qué?} pregunta por cosas o ideas: {¿qué dices?}.

## qué o cuál

{¿qué es?} pide una definición: {¿qué es la verdad?}. {¿cuál es?} pide escoger o identificar: {¿cuál es su nombre?}. Ante un nombre, lo general es {qué}: {¿qué libro lees?}. En algunos países americanos se oye también «¿cuál libro?».

## Circunstancias

{¿dónde?}, {¿adónde?}, {¿cuándo?}, {¿cómo?}, {¿por qué?} preguntan por el lugar, el destino, el tiempo, el modo y la causa. {¿cuánto?} concuerda: {¿cuántos años?}.

## La preposición va delante

{¿A quién buscas?}, {¿De dónde eres?}.

## Pregunta dentro de la frase

La tilde se mantiene: {no sé dónde está}. Las mismas palabras sirven para exclamar: {¡Qué día!}.`),
  vocab: [
    V('quién', 'quién', 'qué persona'),
    V('qué', 'qué', 'qué cosa'),
    V('cuál', 'cuál', 'qué elemento de un grupo'),
    V('cuándo', 'cuándo', 'en qué momento'),
    V('cómo', 'cómo', 'de qué manera'),
    V('cuánto', 'cuánto', 'qué cantidad'),
    V('por qué', 'por qué', 'por qué causa'),
    V('adónde', 'adónde', 'a qué lugar'),
    V('preguntar', 'preguntar', 'pedir una información'),
    V('pregunta', 'pregunta', 'frase con que se pide información'),
  ],
  rules: [
    { n: '1', text: T('En la pregunta, directa o indirecta, estas palabras llevan tilde.') },
    { n: '2', text: T('{¿qué es?} define; {¿cuál es?} identifica.') },
    { n: '3', text: T('La preposición abre la pregunta: {¿con quién?}, {¿de dónde?}.') },
  ],
  notes: [
    { label: T('Pregunta y respuesta'), text: T('{¿por qué?}, dos palabras con tilde, pregunta; {porque}, una palabra sin tilde, responde: {¿Por qué lloras? Porque estoy solo}.') },
  ],
  examples: [
    { text: 'Mujer, ¿por qué lloras?', gloss: T('¿Cuál es el motivo de tus lágrimas?') },
    { text: '¿Y quién es mi prójimo?', gloss: T('¿A qué persona debo tratar como próxima?') },
    { text: '¿Cuál es su nombre?', gloss: T('¿Cómo se llama?') },
  ],
  tables: [
    { caption: T('Preguntar'), head: [T('Palabra'), T('Pregunta por')], rows: [['¿quién?', T('persona')], ['¿qué?', T('cosa, definición')], ['¿cuál?', T('elección')], ['¿dónde?', T('lugar')], ['¿cuándo?', T('tiempo')], ['¿cómo?', T('modo')], ['¿cuánto?', T('cantidad')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Para saber el nombre de alguien se pregunta:'), options: [T('¿Cuál es su nombre?'), T('¿Qué es su nombre?'), T('¿Quién es su nombre?')], answer: 0, explanation: T('Se pide identificar un nombre entre muchos. {¿qué es?} pediría la definición de «nombre».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «¿___ años tienes?» (cantidad).'), answer: 'cuántos', hint: T('Concuerda con {años}.'), explanation: T('{años} es masculino plural, y la palabra de cantidad concuerda con él.') },
    { kind: 'choose', prompt: T('¿Qué frase está bien escrita?'), options: [T('No sé dónde está'), T('No sé donde está'), T('¿Donde está?')], answer: 0, explanation: T('También en la pregunta indirecta {dónde} lleva tilde.') },
    { kind: 'match', prompt: T('Une la pregunta con la respuesta.'), pairs: [{ a: '¿Quién viene?', b: 'Pedro' }, { a: '¿Cuándo viene?', b: 'mañana' }, { a: '¿Dónde vive?', b: 'en la ciudad' }, { a: '¿Cómo está?', b: 'muy bien' }], answer: [0, 1, 2, 3], explanation: T('Cada palabra de pregunta pide un tipo de respuesta: persona, tiempo, lugar, modo.') },
  ],
};
