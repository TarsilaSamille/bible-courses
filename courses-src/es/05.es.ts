import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('El género de los nombres'),
  subtitle: T('la verdad, el problema, la mano'),
  section: T('El nombre'),
  bibleRef: ['MAT.6.13', 'EPH.2.8'],
  body: C(`Todo nombre español es masculino o femenino, también el de las cosas. El artículo y el adjetivo lo muestran.

## El final ayuda

En general, {-o} es masculino y {-a} es femenino: {el libro}, {la casa}. Son femeninos los nombres en {-ción}, {-dad} y {-tud}: {la oración}, {la verdad}, {la multitud}. Son masculinos los nombres en {-aje}: {el viaje}.

## Fuera de la regla

{la mano} es femenino. {el día} es masculino, y también varios nombres en {-ma} que vienen del griego: {el problema}, {el tema}, {el idioma}.

## Personas

{-o} pasa a {-a}: {el hijo}, {la hija}. Otros tienen palabra propia: {el hombre}, {la mujer}; {el rey}, {la reina}. Algunos solo cambian el artículo: {el testigo} si es varón y {la testigo} si es mujer.

## Un nombre, dos sentidos

{el orden} es la buena disposición de las cosas, {la orden} es el mandato. {el capital} es el dinero, {la capital} es la ciudad.`),
  vocab: [
    V('mano', 'mano', 'parte del cuerpo con cinco dedos'),
    V('oración', 'oración', 'palabras dirigidas a Dios; frase'),
    V('viaje', 'viaje', 'recorrido de un lugar a otro'),
    V('problema', 'problema', 'dificultad'),
    V('hija', 'hija', 'mujer respecto de sus padres'),
    V('reina', 'reina', 'mujer que gobierna un reino'),
    V('testigo', 'testigo', 'quien vio algo y lo cuenta'),
    V('poder', 'poder', 'fuerza, autoridad'),
    V('gracia', 'gracia', 'favor que no se merece'),
    V('multitud', 'multitud', 'gran número de personas'),
  ],
  rules: [
    { n: '1', text: T('{-ción}, {-dad}, {-tud}: femeninos. {-aje}: masculino.') },
    { n: '2', text: T('{la mano} es femenino; {el día} y {el problema} son masculinos.') },
    { n: '3', text: T('El artículo puede cambiar el sentido: {el orden}, {la orden}.') },
  ],
  notes: [
    { label: T('Atención a estos'), text: T('El final no dice el género de estos, y varios tienen el género contrario en otras lenguas cercanas: {la leche}, {la sangre}, {la sal}, {la nariz}, {el árbol}, {el dolor}, {el color}, {el puente}.') },
  ],
  examples: [
    { text: 'porque tuyo es el reino, y el poder, y la gloria', gloss: T('Pues a ti te pertenecen el reinado, la fuerza y la honra.') },
    { text: 'Porque por gracia sois salvos por medio de la fe', gloss: T('Dios los salva como regalo, cuando creen.') },
    { text: 'La mano del rey es fuerte.', gloss: T('El rey tiene la mano firme.') },
  ],
  tables: [
    { caption: T('El final y el género'), head: [T('Final'), T('Género'), T('Ejemplo')], rows: [['-ción', T('femenino'), 'la oración'], ['-dad', T('femenino'), 'la verdad'], ['-tud', T('femenino'), 'la multitud'], ['-aje', T('masculino'), 'el viaje'], [T('-ma (del griego)'), T('masculino'), 'el problema']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál de estos nombres es masculino?'), options: [T('oración'), T('mano'), T('idioma')], answer: 2, explanation: T('{idioma} viene del griego y es masculino, a pesar de la {-a}. {mano} es femenino, a pesar de la {-o}.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon el artículo definido: «___ verdad».'), answer: 'la', hint: T('Mira el final en -dad.'), explanation: T('Los nombres en {-dad} son femeninos: {la verdad}.') },
    { kind: 'choose', prompt: T('{la orden del rey} es:'), options: [T('la buena disposición del palacio'), T('el dinero del rey'), T('lo que el rey manda')], answer: 2, explanation: T('Con {la}, {orden} es un mandato. Con {el}, es la disposición de las cosas.') },
    { kind: 'match', prompt: T('Une el masculino con el femenino.'), pairs: [{ a: 'el hijo', b: 'la hija' }, { a: 'el hombre', b: 'la mujer' }, { a: 'el rey', b: 'la reina' }, { a: 'el testigo', b: 'la testigo' }], answer: [0, 1, 2, 3], explanation: T('Unos cambian el final, otros tienen palabra propia, y {testigo} solo cambia el artículo.') },
  ],
};
