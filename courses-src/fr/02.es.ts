import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('Acentos y enlaces'),
  subtitle: T('é, è, ê, ç, œ, l’'),
  section: T('Sonidos y escritura'),
  bibleRef: ['JHN.14.6', 'PSA.23.3'],
  body: C(`El acento francés no marca la sílaba fuerte. Muestra el sonido de la vocal o separa dos palabras parecidas.

## Sobre la e

{é} es cerrada, parecida a la «e» española: {vérité} «verdad». {è} y {ê} son más abiertas: {père} «padre», {tête} «cabeza».

## Para separar palabras

{à} es la preposición «a»; {a} es «tiene». {où} es «dónde»; {ou} es «o». Suenan igual, solo la escritura las distingue.

## Otros signos

{ç} suena «s» ante {a}, {o}, {u}: {leçon} «lección». La diéresis separa las vocales: {Noël} «Navidad». {œ} es {o} y {e} unidas: {cœur} «corazón», {œuvre} «obra».

## El apóstrofo

{le}, {la}, {je}, {ne}, {de}, {que} y otras palabras cortas pierden la vocal ante otra vocal o ante {h} muda: {l’homme} «el hombre», {j’ai} «tengo». Es obligatorio.

## El enlace

Una consonante muda puede volver a sonar ante vocal: en {les enfants} «los niños», la {s} de {les} suena como una «s» con vibración, la «z» del francés. Esto se llama {liaison}.`),
  vocab: [
    V('vérité', 'vérité', 'verdad'),
    V('père', 'père', 'padre'),
    V('tête', 'tête', 'cabeza'),
    V('leçon', 'leçon', 'lección'),
    V('Noël', 'Noël', 'Navidad'),
    V('cœur', 'cœur', 'corazón'),
    V('œuvre', 'œuvre', 'obra'),
    V('homme', 'homme', 'hombre'),
    V('où', 'où', 'dónde'),
    V('ou', 'ou', 'o'),
    V('âme', 'âme', 'alma'),
  ],
  rules: [
    { n: '1', text: T('{é} cerrada; {è} y {ê} abiertas. Ninguna indica la sílaba fuerte.') },
    { n: '2', text: T('{ç} aparece ante {a}, {o}, {u} y suena «s».') },
    { n: '3', text: T('{le}, {la}, {je}, {ne}, {de}, {que} pasan a {l’}, {j’}, {n’}, {d’}, {qu’} ante vocal.') },
  ],
  notes: [
    { label: T('Mayúsculas sin acento'), text: T('El texto de la Segond escribe {A cause de}, sin acento en la mayúscula. Hoy se recomienda {À cause de}. Las dos se leen igual.') },
  ],
  examples: [
    { text: 'Je suis le chemin, la vérité, et la vie', gloss: T('Yo soy el camino, la verdad y la vida.') },
    { text: 'A cause de son nom', gloss: T('A causa de su nombre.') },
    { text: 'Où est l’homme?', gloss: T('¿Dónde está el hombre?') },
  ],
  tables: [
    { caption: T('Los signos'), head: [T('Signo'), T('Efecto'), T('Ejemplo')], rows: [['é', T('e cerrada'), 'vérité'], ['è, ê', T('e abierta'), 'père, tête'], ['à, ù', T('separa palabras'), 'à, où'], ['ç', T('sonido de «s»'), 'leçon'], ['ë, ï', T('vocales separadas'), 'Noël']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Dónde» se escribe:'), options: [T('ou'), T('à'), T('où')], answer: 2, explanation: T('El acento grave separa {où} «dónde» de {ou} «o».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Je suis le chemin, la ___, et la vie» («la verdad»).'), answer: 'vérité', hint: T('Las dos e son cerradas.'), explanation: T('La {e} cerrada lleva acento agudo: {é}.') },
    { kind: 'choose', prompt: T('¿Qué hace la cedilla en {leçon}?'), options: [T('da a la c el sonido de «k»'), T('marca la sílaba fuerte'), T('da a la c el sonido de «s»')], answer: 2, explanation: T('Sin la cedilla, {c} ante {o} sonaría «k».') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'à', b: T('a, en') }, { a: 'a', b: T('tiene') }, { a: 'où', b: T('dónde') }, { a: 'ou', b: T('o') }], answer: [0, 1, 2, 3], explanation: T('El acento no cambia el sonido de {à} ni de {où}: solo distingue las palabras en la escritura.') },
  ],
};
