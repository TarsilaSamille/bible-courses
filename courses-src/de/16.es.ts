import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Los adverbios'),
  subtitle: T('sehr gut, hier, dort, gern'),
  section: T('Adjetivos y adverbios'),
  bibleRef: ['GEN.1.31', 'LUK.10.28', 'LUK.2.9'],
  body: C(`El adverbio dice cómo, dónde o cuánto. No tiene terminación.

## Del adjetivo al adverbio

El alemán usa el propio adjetivo, sin añadir nada: {Er ist gut} «él es bueno», {Er singt gut} «él canta bien». No hay un final como nuestro «-mente».

## Grado y foco

{sehr} «muy», {nur} «solo» y {auch} «también» van antes de la palabra que destacan: {sehr gut} «muy bueno», {nur ein Brot} «solo un pan», {auch du} «también tú». Cuando refuerza un verbo, {sehr} va después del verbo conjugado: {sie fürchteten sich sehr} «tuvieron mucho miedo». {genug} «bastante» va después del adjetivo: {gut genug} «lo bastante bueno».

## Lugar

{hier} «aquí», {dort} «allí», {da} «ahí, allí». {hin} indica alejarse de quien habla; {her}, acercarse: {Komm her!} «¡ven acá!».

## gern

Dice que algo se hace con gusto: {Ich lese gern} «me gusta leer».

## El verbo queda en segundo lugar

Si la frase empieza con el adverbio, el verbo viene justo después, y el sujeto pasa detrás de él: {Hier wohnt der König} «aquí vive el rey».`),
  vocab: [
    V('sehr', 'sehr', 'muy'),
    V('nur', 'nur', 'solo'),
    V('auch', 'auch', 'también'),
    V('genug', 'genug', 'bastante'),
    V('hier', 'hier', 'aquí'),
    V('dort', 'dort', 'allí'),
    V('gern', 'gern', 'con gusto'),
    V('singen', 'singen', 'cantar'),
    V('wohnen', 'wohnen', 'vivir, habitar'),
    V('lesen', 'lesen', 'leer'),
  ],
  rules: [
    { n: '1', text: T('El adjetivo sirve de adverbio sin terminación.') },
    { n: '2', text: T('{sehr}, {nur}, {auch} antes de la palabra que destacan; {genug} después del adjetivo.') },
    { n: '3', text: T('Adverbio al comienzo: verbo en segundo lugar, sujeto después.') },
  ],
  notes: [
    { label: T('Dónde va nicht'), text: T('{nicht} va antes de la palabra negada: {nicht hier} «no aquí». Cuando niega la frase entera, va cerca del final, después del objeto definido: {Ich kenne den Mann nicht} «no conozco al hombre».') },
  ],
  examples: [
    { text: 'es war sehr gut', gloss: T('Era muy bueno.') },
    { text: 'Du hast recht geantwortet', gloss: T('Has respondido bien.') },
    { text: 'und sie fürchteten sich sehr', gloss: T('Y tuvieron mucho miedo.') },
    { text: 'Dort singen die Kinder gern.', gloss: T('Allí a los niños les gusta cantar.') },
  ],
  tables: [
    { caption: T('Adverbios comunes'), head: [T('Tipo'), T('Alemán'), T('Sentido')], rows: [[T('lugar'), 'hier, da, dort', T('aquí, ahí, allí')], [T('grado'), 'sehr, genug', T('muy, bastante')], [T('foco'), 'nur, auch', T('solo, también')], [T('modo'), 'gut, gern', T('bien, con gusto')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Él canta bien» es:'), options: [T('Er singt guter.'), T('Er singt gut.'), T('Er singt gutes.')], answer: 1, explanation: T('Como adverbio, {gut} no recibe terminación.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Es war ___ gut» («Era muy bueno»).'), answer: 'sehr', hint: T('Adverbio de grado, antes del adjetivo.'), explanation: T('{sehr} refuerza adjetivos; {viel} indica cantidad.') },
    { kind: 'choose', prompt: T('¿Qué frase tiene el orden correcto?'), options: [T('Hier der König wohnt.'), T('Hier wohnt der König.'), T('Der König hier wohnt.')], answer: 1, explanation: T('Con {hier} al comienzo, el verbo ocupa el segundo lugar.') },
    { kind: 'match', prompt: T('Une el adverbio con su sentido.'), pairs: [{ a: 'hier', b: T('aquí') }, { a: 'dort', b: T('allí') }, { a: 'nur', b: T('solo') }, { a: 'auch', b: T('también') }], answer: [0, 1, 2, 3], explanation: T('{nur} limita y {auch} añade: {nur du}, {auch du}.') },
  ],
};
