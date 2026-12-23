import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('Las oraciones relativas'),
  subtitle: T('the man who came, the book that I read'),
  section: T('La oración'),
  bibleRef: ['JHN.11.25', 'JHN.4.29', 'JHN.1.38'],
  body: C(`La oración relativa describe un nombre sin empezar otra frase: {the man who came} «el hombre que vino».

## who, which, that

{who} habla de personas: {the woman who believed} «la mujer que creyó». {which} habla de cosas: {the letter which came} «la carta que vino». {that} sirve para los dos. El español tiene «que» para todo.

## Cuándo se puede omitir

Si {that} es el objeto del verbo, puede salir: {the book that I read} o {the book I read} «el libro que leí». Si es el sujeto, se queda: {the man that came}.

## whose, where, what

{whose} es «cuyo»: {a man whose name was John}. {where} es «donde»: {the house where he lived} «la casa donde él vivía». {what} ya contiene «aquello que»: {I know what he said} «sé lo que dijo». Por eso no se usa {what} después de un nombre.

## Las comas

Sin comas, la oración dice de quién se habla: {the men who prayed were glad}, es decir, solo los que oraron. Con comas, añade un dato: {John, who was a prophet, spoke}. Con comas no se usa {that}.

## La preposición

En el uso común va al final: {the man that I spoke to} «el hombre con quien hablé». En la escritura muy formal puede ir antes, con {whom}.`),
  vocab: [
    V('who', 'who', 'que, quien'),
    V('which', 'which', 'que, el cual'),
    V('that', 'that', 'que'),
    V('whose', 'whose', 'cuyo'),
    V('where', 'where', 'donde'),
    V('what', 'what', 'lo que'),
    V('woman', 'woman', 'mujer'),
    V('letter', 'letter', 'carta'),
    V('prophet', 'prophet', 'profeta'),
    V('dwell', 'dwell', 'morar, habitar'),
  ],
  rules: [
    { n: '1', text: T('Persona: {who} o {that}. Cosa: {which} o {that}.') },
    { n: '2', text: T('El relativo puede salir cuando es objeto, no cuando es sujeto.') },
    { n: '3', text: T('Entre comas, {who} o {which}, no {that}.') },
  ],
  notes: [
    { label: T('which para personas'), text: T('En la KJV, {which} también habla de personas: {a man, which told me all things} (Juan 4:29). Hoy se dice {a man who told me everything}.') },
  ],
  examples: [
    { text: 'he that believeth in me, though he were dead, yet shall he live', gloss: T('El que cree en mí, aunque esté muerto, vivirá.') },
    { text: 'Come, see a man, which told me all things that ever I did', gloss: T('Venid a ver a un hombre que me dijo todo lo que he hecho.') },
    { text: 'where dwellest thou?', gloss: T('¿Dónde moras?') },
    { text: 'The bread she made was good.', gloss: T('El pan que ella hizo estaba bueno.') },
  ],
  tables: [
    { caption: T('Los relativos'), head: [T('Palabra'), T('Para'), T('Ejemplo')], rows: [['who', T('personas'), 'the man who came'], ['which', T('cosas'), 'the letter which came'], ['that', T('personas y cosas'), 'the book that I read'], ['whose', T('posesión'), 'a man whose son was ill'], ['where', T('lugares'), 'the house where he lived']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿En qué frase se puede quitar {that}?'), options: [T('This is the man that came.'), T('This is the light that shines.'), T('This is the book that I read.')], answer: 2, explanation: T('Ahí {that} es objeto de {read}, y el sujeto es {I}. En las otras, {that} es el sujeto.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «a man ___ name was John» («un hombre cuyo nombre era Juan»).'), answer: 'whose', hint: T('Muestra posesión.'), explanation: T('{whose} une al dueño, {a man}, con lo suyo, {name}.') },
    { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('John, that was a prophet, spoke.'), T('John, what was a prophet, spoke.'), T('John, who was a prophet, spoke.')], answer: 2, explanation: T('Entre comas, para una persona, se usa {who}.') },
    { kind: 'match', prompt: T('Une el comienzo con el final.'), pairs: [{ a: 'the letter', b: 'which Paul wrote' }, { a: 'the town', b: 'where he was born' }, { a: 'the boy', b: 'whose father was ill' }], answer: [0, 1, 2], explanation: T('{which} habla de la cosa, {where} indica lugar, y {whose} indica de quién es el padre.') },
  ],
};
