import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Unir frases iguales: e, mas, ou, pois'),
  subtitle: T('e, nem, mas, porém, ou, pois, portanto'),
  section: T('Las palabras de enlace'),
  bibleRef: ['ROM.6.23', 'MRK.10.27', 'ROM.5.1', 'PSA.22.8'],
  body: C(`Las conjunciones coordinantes unen dos frases que valen por sí mismas.

## Sumar

{e} «y» suma. No cambia ante «i». La Biblia empieza muchas frases con {E}, para llevar adelante la historia: {E disse Deus} «y dijo Dios». {nem} «ni» suma negativas.

## Oponer

{mas} abre la segunda frase: {morreu, mas vive} «murió, pero vive». Sirve también para «sino». {porém}, {contudo} y {todavia} dicen lo mismo en tono formal y tienen lugar libre: {Jesus, porém, olhando para eles, disse} «pero Jesús, mirándolos, dijo». {todavia} no es «todavía». No confundas {mas} «pero» con {mais} «más».

## Elegir

{ou} «o» da una opción. Repetido, muestra los dos lados: {ou vivamos ou morramos} «ya vivamos, ya muramos».

## Explicar y concluir

{porque} y {porquanto} dan la razón. {portanto} y {logo} «por tanto, luego» dan la conclusión: {Penso, logo existo} «pienso, luego existo».

## Los dos pois

Antes del verbo, al comienzo de la frase, {pois} explica, como {porque}: {livre-o, pois nele tem prazer} «líbrelo, pues en él se complace». Después del verbo, entre comas, {pois} concluye, como {portanto}: {Sendo, pois, justificados pela fé, temos paz com Deus} «justificados, pues, por la fe, tenemos paz con Dios». {pois} no es «pero».`),
  vocab: [
    V('mas', 'mas', 'pero, sino'),
    V('porém', 'porém', 'pero, sin embargo'),
    V('todavia', 'todavia', 'sin embargo'),
    V('ou', 'ou', 'o'),
    V('pois', 'pois', 'pues'),
    V('porque', 'porque', 'porque'),
    V('portanto', 'portanto', 'por tanto'),
    V('justificados', 'justificar', 'justificados'),
    V('salário', 'salário', 'salario'),
    V('prazer', 'prazer', 'placer'),
  ],
  rules: [
    { n: '1', text: T('{mas} abre la frase; {porém} puede ir tras la primera palabra.') },
    { n: '2', text: T('{pois} al comienzo de la frase: «porque».') },
    { n: '3', text: T('{pois} tras el verbo, entre comas: «por tanto».') },
  ],
  notes: [
    { label: T('Logo'), text: T('{logo} tiene dos usos. Como adverbio de tiempo es «pronto»: {ele virá logo} «vendrá pronto». Entre dos frases es «luego, por tanto»: {creio, logo falo} «creo, luego hablo».') },
  ],
  examples: [
    { text: 'mas o dom gratuito de Deus é a vida eterna', gloss: T('Pero el don gratuito de Dios es la vida eterna.') },
    { text: 'Jesus, porém, olhando para eles, disse', gloss: T('Pero Jesús, mirándolos, dijo.') },
    { text: 'livre-o, pois nele tem prazer', gloss: T('Líbrelo, pues en él se complace.') },
    { text: 'Sendo, pois, justificados pela fé, temos paz com Deus', gloss: T('Justificados, pues, por la fe, tenemos paz con Dios.') },
  ],
  tables: [
    { caption: T('Lo que hace cada una'), head: [T('Función'), T('Conjunciones')], rows: [[T('sumar'), 'e, nem'], [T('oponer'), 'mas, porém, contudo, todavia'], [T('elegir'), 'ou'], [T('explicar'), 'porque, porquanto, pois'], [T('concluir'), T('portanto, logo; pois + comas')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En {Orai, pois o dia está perto}, {pois} quiere decir:'), options: [T('pero'), T('o'), T('porque')], answer: 2, explanation: T('Está al comienzo de la segunda frase y da la razón de la orden.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon la palabra de oposición de tres letras: «Ele caiu, ___ não morreu» («cayó, pero no murió»).'), answer: 'mas', hint: T('No la confundas con la palabra de cantidad.'), explanation: T('{mas} opone dos frases; {mais} habla de cantidad.') },
    { kind: 'choose', prompt: T('En {Vinde, pois, e vede}, {pois} equivale a:'), options: [T('todavia'), T('porquanto'), T('portanto')], answer: 2, explanation: T('Tras el verbo y entre comas, {pois} concluye.') },
    { kind: 'match', prompt: T('Une la conjunción con su función.'), pairs: [{ a: 'ou', b: T('elegir') }, { a: 'porém', b: T('oponer') }, { a: 'porquanto', b: T('explicar') }, { a: 'portanto', b: T('concluir') }], answer: [0, 1, 2, 3], explanation: T('Cada conjunción muestra la relación entre las dos frases.') },
  ],
};
