import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Contar lo dicho, y preguntar'),
  subtitle: T('λέγει ὅτι…; τίς; ποῦ; πῶς;'),
  section: T('La frase'),
  bibleRef: ['JHN.4.19', 'MRK.8.29', 'MRK.4.38', '1CO.12.29', 'JHN.4.1'],
  body: C(`Hay dos modos de contar lo que alguien dijo o pensó.

## Con {ὅτι}

{θεωρῶ ὅτι προφήτης εἶ σύ} «veo que eres profeta». El griego conserva el tiempo de las palabras originales. Juan 4:1 dice que los fariseos {ἤκουσαν… ὅτι Ἰησοῦς… βαπτίζει}: el verbo es presente, pero decimos «oyeron que Jesús bautizaba».

{ὅτι} también puede abrir una cita directa. En ese caso equivale a dos puntos y comillas, y no se traduce.

## Con infinitivo

{τίνα με λέγετε εἶναι;} «¿quién decís que soy yo?». El sujeto del infinitivo es {με}, acusativo, y {τίνα} sigue su caso.

## Palabras de pregunta

{τίς} «¿quién?», {τί} «¿qué? ¿por qué?», {ποῦ} «¿dónde?», {πῶς} «¿cómo?», {πότε} «¿cuándo?», {πόθεν} «¿de dónde?».

## ¿Qué respuesta se espera?

Con {οὐ}, la pregunta espera «sí»: {οὐ μέλει σοι;} «¿no te importa?». Con {μή}, espera «no»: {μὴ πάντες ἀπόστολοι;} «¿acaso son todos apóstoles?».`),
  vocab: [
    V('τίς', 'τίς', '¿quién? ¿cuál?'),
    V('ποῦ', 'ποῦ', '¿dónde?'),
    V('πῶς', 'πῶς', '¿cómo?'),
    V('πότε', 'πότε', '¿cuándo?'),
    V('πόθεν', 'πόθεν', '¿de dónde?'),
    V('θεωρέω', 'θεωρέω', 'ver, percibir'),
    V('μέλει', 'μέλει', 'importa'),
    V('ἀπόστολος', 'ἀπόστολος', 'apóstol, enviado'),
    V('διδάσκαλος', 'διδάσκαλος', 'maestro'),
    V('ἀπόλλυμι', 'ἀπόλλυμι', 'destruir; perecer'),
  ],
  rules: [
    { n: '1', text: T('Tras {ὅτι}, el griego guarda el tiempo de las palabras originales.') },
    { n: '2', text: T('Pregunta con {οὐ}: espera «sí». Con {μή}: espera «no».') },
    { n: '3', text: T('{τίς} con acento agudo pregunta; {τις} sin acento es «alguien, algún».') },
  ],
  notes: [
    { label: T('{Μήτι}, la pregunta vacilante'), text: T('{μήτι} espera por lo general «no», pero puede mostrar duda. La samaritana dice en Juan 4:29: {μήτι οὗτός ἐστιν ὁ Χριστός;} «¿será este el Cristo?». El tono es de quien empieza a considerar la idea.') },
  ],
  examples: [
    { text: 'κύριε, θεωρῶ ὅτι προφήτης εἶ σύ', translit: 'kyrie, theōrō hoti prophētēs ei sy', gloss: T('Señor, veo que eres profeta.') },
    { text: 'ὑμεῖς δὲ τίνα με λέγετε εἶναι;', translit: 'hymeis de tina me legete einai?', gloss: T('Y vosotros, ¿quién decís que soy yo?') },
    { text: 'διδάσκαλε, οὐ μέλει σοι ὅτι ἀπολλύμεθα;', translit: 'didaskale, ou melei soi hoti apollymetha?', gloss: T('Maestro, ¿no te importa que estemos pereciendo?') },
    { text: 'μὴ πάντες ἀπόστολοι;', translit: 'mē pantes apostoloi?', gloss: T('¿Acaso son todos apóstoles?') },
  ],
  tables: [
    { caption: T('τίς, τί: ¿quién? ¿qué?'), head: [T('Caso'), T('Masculino y femenino'), T('Neutro')], rows: [[T('nominativo singular'), 'τίς', 'τί'], [T('genitivo singular'), 'τίνος', 'τίνος'], [T('dativo singular'), 'τίνι', 'τίνι'], [T('acusativo singular'), 'τίνα', 'τί'], [T('nominativo plural'), 'τίνες', 'τίνα'], [T('genitivo plural'), 'τίνων', 'τίνων'], [T('dativo plural'), 'τίσι(ν)', 'τίσι(ν)'], [T('acusativo plural'), 'τίνας', 'τίνα']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué respuesta espera {μὴ πάντες προφῆται;}?'), options: [T('sí'), T('el nombre de alguien'), T('no')], answer: 2, explanation: T('Una pregunta con {μή} espera «no»: no todos son profetas.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «¿dónde?»: «___ ἐστιν ὁ βασιλεύς;» («¿dónde está el rey?»).'), answer: 'ποῦ', hint: T('Empieza por {π} y tiene circunflejo.'), explanation: T('{ποῦ} pregunta por el lugar; {πῶς} pregunta por el modo.') },
    { kind: 'choose', prompt: T('En {τίνα με λέγετε εἶναι;}, ¿por qué {με} es acusativo?'), options: [T('Es el sujeto de {λέγετε}.'), T('Indica posesión.'), T('Es el sujeto del infinitivo {εἶναι}.')], answer: 2, explanation: T('El sujeto del infinitivo va en acusativo: «que yo soy». El sujeto de {λέγετε} es «vosotros».') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'τίς', b: T('¿quién?') }, { a: 'πῶς', b: T('¿cómo?') }, { a: 'πόθεν', b: T('¿de dónde?') }, { a: 'πότε', b: T('¿cuándo?') }], answer: [0, 1, 2, 3], explanation: T('Tres de ellas empiezan por {π}; el final ayuda a separarlas: {-θεν} indica origen.') },
  ],
};
