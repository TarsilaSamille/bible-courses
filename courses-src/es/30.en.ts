import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Question words'),
  subtitle: T('¿quién?, ¿qué?, ¿cuál?, ¿dónde?'),
  section: T('Pronouns'),
  bibleRef: ['JHN.20.13', 'LUK.10.29', 'EXO.3.13', 'JHN.20.15'],
  body: C(`Question words take an accent, and the question opens with {¿} and closes with {?}.

## People and things

{¿quién?} "who", plural {¿quiénes?}. {¿qué?} "what": {¿qué dices?} "what are you saying?". There is no helping verb like "do".

## qué or cuál

{¿qué es?} asks for a definition: {¿qué es la verdad?} "what is truth?". {¿cuál es?} asks to choose or identify, where English often has "what": {¿cuál es su nombre?} "what is his name?". Before a noun, {qué} is the general choice: {¿qué libro lees?} "what book are you reading?".

## Circumstances

{¿dónde?} "where", {¿adónde?} "where to", {¿cuándo?} "when", {¿cómo?} "how", {¿por qué?} "why". {¿cuánto?} "how much" agrees: {¿cuántos años?} "how many years?".

## The preposition goes first

{¿A quién buscas?} "whom are you looking for?", {¿De dónde eres?} "where are you from?".

## A question inside a sentence

The accent stays: {no sé dónde está} "I do not know where he is". The same words are used to exclaim: {¡Qué día!} "what a day!".`),
  vocab: [
    V('quién', 'quién', 'who'),
    V('qué', 'qué', 'what'),
    V('cuál', 'cuál', 'which, what'),
    V('cuándo', 'cuándo', 'when'),
    V('cómo', 'cómo', 'how'),
    V('cuánto', 'cuánto', 'how much'),
    V('por qué', 'por qué', 'why'),
    V('adónde', 'adónde', 'where to'),
    V('preguntar', 'preguntar', 'to ask'),
    V('pregunta', 'pregunta', 'question'),
  ],
  rules: [
    { n: '1', text: T('In a question, direct or indirect, these words take an accent.') },
    { n: '2', text: T('{¿qué es?} defines; {¿cuál es?} identifies.') },
    { n: '3', text: T('The preposition opens the question: {¿con quién?}, {¿de dónde?}.') },
  ],
  notes: [
    { label: T('Question and answer'), text: T('{¿por qué?}, two words with an accent, asks; {porque}, one word without it, answers: {¿Por qué lloras? Porque estoy solo} "Why are you crying? Because I am alone".') },
  ],
  examples: [
    { text: 'Mujer, ¿por qué lloras?', gloss: T('Woman, why are you weeping?') },
    { text: '¿Y quién es mi prójimo?', gloss: T('And who is my neighbor?') },
    { text: '¿Cuál es su nombre?', gloss: T('What is his name?') },
  ],
  tables: [
    { caption: T('Asking'), head: [T('Word'), T('Asks for')], rows: [['¿quién?', T('person')], ['¿qué?', T('thing, definition')], ['¿cuál?', T('choice')], ['¿dónde?', T('place')], ['¿cuándo?', T('time')], ['¿cómo?', T('manner')], ['¿cuánto?', T('amount')]] },
  ],
  exercise: { kind: 'choose', prompt: T('To learn someone\'s name, you ask:'), options: [T('¿Cuál es su nombre?'), T('¿Qué es su nombre?'), T('¿Quién es su nombre?')], answer: 0, explanation: T('You are asking to identify one name among many. {¿qué es?} would ask for a definition of "name".') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "¿___ años tienes?" (amount).'), answer: 'cuántos', hint: T('It agrees with {años}.'), explanation: T('{años} is masculine plural, and the word for amount agrees with it.') },
    { kind: 'choose', prompt: T('Which sentence is written correctly?'), options: [T('No sé dónde está'), T('No sé donde está'), T('¿Donde está?')], answer: 0, explanation: T('{dónde} takes an accent in an indirect question too.') },
    { kind: 'match', prompt: T('Match the question with the answer.'), pairs: [{ a: '¿Quién viene?', b: 'Pedro' }, { a: '¿Cuándo viene?', b: 'mañana' }, { a: '¿Dónde vive?', b: 'en la ciudad' }, { a: '¿Cómo está?', b: 'muy bien' }], answer: [0, 1, 2, 3], explanation: T('Each question word asks for a kind of answer: person, time, place, manner.') },
  ],
};
