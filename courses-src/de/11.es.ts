import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('El acusativo'),
  subtitle: T('den Weg, mich, durch, für, ohne'),
  section: T('Los casos'),
  bibleRef: ['JHN.14.6', 'JHN.10.27', 'ROM.8.31'],
  body: C(`El acusativo marca quién o qué recibe la acción. En el artículo solo cambia el masculino: {Ich kenne den Weg} «conozco el camino».

## Los pronombres

{mich} «me», {dich} «te», {ihn} «lo», {sie} «la», {es} para el neutro, {uns} «nos», {euch} «os», {sie} «los, las». En la frase simple suelen ir después del verbo: {Ich kenne sie} «yo las conozco».

## Cinco preposiciones

{durch} «a través de, por», {für} «para, por», {gegen} «contra», {ohne} «sin» y {um} «alrededor de» piden acusativo: {durch den Fluss} «a través del río», {für mich} «para mí», {ohne ihn} «sin él».

## Tiempo y medida

La duración y la frecuencia también van en acusativo: {den ganzen Tag} «el día entero», {jeden Morgen} «cada mañana».

## es gibt

«Hay» se dice {es gibt}, siempre en singular, con acusativo: {Es gibt einen Weg} «hay un camino».

## Hacia dónde

Con {in} y {auf}, el acusativo muestra destino: {Er geht in den Garten} «él entra en el jardín». Ese contraste vuelve en la lección de las preposiciones.`),
  vocab: [
    V('kennen', 'kennen', 'conocer'),
    V('durch', 'durch', 'a través de, por'),
    V('für', 'für', 'para, por'),
    V('gegen', 'gegen', 'contra'),
    V('ohne', 'ohne', 'sin'),
    V('um', 'um', 'alrededor de'),
    V('niemand', 'niemand', 'nadie'),
    V('jeder', 'jeder', 'cada'),
    V('der Morgen', 'Morgen', 'mañana'),
    V('der Garten', 'Garten', 'jardín'),
    V('es gibt', 'geben', 'hay'),
  ],
  rules: [
    { n: '1', text: T('{durch}, {für}, {gegen}, {ohne}, {um} piden acusativo.') },
    { n: '2', text: T('Pronombres: {mich}, {dich}, {ihn}, {sie}, {es}, {uns}, {euch}, {sie}.') },
    { n: '3', text: T('{es gibt} + acusativo sirve para una o varias cosas.') },
  ],
  notes: [
    { label: T('denn durch mich'), text: T('En Juan 14:6, {denn} quiere decir «sino, excepto». Hoy se diría {außer durch mich}. El {denn} más común significa «pues». En Romanos 8:31, {wider} es el actual {gegen}, y {mag} quiere decir «puede».') },
  ],
  examples: [
    { text: 'niemand kommt zum Vater denn durch mich', gloss: T('Nadie viene al Padre sino por mí.') },
    { text: 'und ich kenne sie', gloss: T('Y yo las conozco.') },
    { text: 'Ist Gott für uns, wer mag wider uns sein?', gloss: T('Si Dios es por nosotros, ¿quién puede estar contra nosotros?') },
    { text: 'Es gibt einen Garten hinter dem Haus.', gloss: T('Hay un jardín detrás de la casa.') },
  ],
  tables: [
    { caption: T('Pronombres en acusativo'), head: [T('Sujeto'), T('Acusativo'), T('Con für')], rows: [['ich', 'mich', 'für mich'], ['du', 'dich', 'für dich'], ['er', 'ihn', 'für ihn'], [T('sie (ella)'), 'sie', 'für sie'], ['es', 'es', 'für es'], ['wir', 'uns', 'für uns'], ['ihr', 'euch', 'für euch'], [T('sie (ellos)'), 'sie', 'für sie']] },
  ],
  exercise: { kind: 'choose', prompt: T('Completa: «Er geht durch ___ Garten» («Él pasa por el jardín»).'), options: [T('der'), T('dem'), T('den')], answer: 2, explanation: T('{durch} pide acusativo, y {Garten} es masculino.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con el pronombre: «Gott ist für ___» («Dios es por nosotros»).'), answer: 'uns', hint: T('Acusativo de {wir}.'), explanation: T('{für} pide acusativo, y el acusativo de {wir} es {uns}.') },
    { kind: 'choose', prompt: T('«Hay un camino» es:'), options: [T('Es gibt ein Weg.'), T('Es gibt einem Weg.'), T('Es gibt einen Weg.')], answer: 2, explanation: T('Tras {es gibt} va acusativo; {Weg} es masculino.') },
    { kind: 'match', prompt: T('Une el sujeto con su pronombre en acusativo.'), pairs: [{ a: 'ich', b: 'mich' }, { a: 'du', b: 'dich' }, { a: 'er', b: 'ihn' }, { a: 'wir', b: 'uns' }], answer: [0, 1, 2, 3], explanation: T('{ihn} tiene la {n} del artículo {den}.') },
  ],
};
