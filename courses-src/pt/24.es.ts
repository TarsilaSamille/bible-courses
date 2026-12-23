import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('El futuro y la hipótesis'),
  subtitle: T('se ele vier, virei; se eu soubesse, diria'),
  section: T('Los modos del verbo'),
  bibleRef: ['JHN.11.21', 'PSA.23.4', 'MAT.12.7', 'REV.1.8'],
  body: C(`Ya vimos {se} con el futuro de subjuntivo. Falta la hipótesis irreal, la de lo que no es o no fue.

## El imperfecto de subjuntivo

Se quita {-ram} al «ellos» del perfecto y se pone {-sse}: {falaram}, {falasse} «hablase, hablara»; {souberam}, {soubesse}; {tiveram}, {tivesse}; {foram}, {fosse}. Con {nós} y {vós}: {falássemos}, {falásseis}.

## Tres tipos de hipótesis

Posible en el futuro: {Se ele vier, falarei com ele} «si viene, hablaré con él». Futuro de subjuntivo y futuro.

Irreal ahora: {Se eu soubesse, diria} «si supiera, lo diría». Verbo en {-sse} y condicional. No lo sé, y por eso no lo digo.

Irreal en el pasado: {se tu estivesses aqui, meu irmão não teria morrido} «si hubieras estado aquí, mi hermano no habría muerto». El segundo verbo es {teria} + participio: las cosas ya ocurrieron de otro modo.

## ainda que

«Aunque» también pide subjuntivo: {Ainda que eu andasse pelo vale} «aunque anduviera por el valle», {não temeria} «no temería». Se imagina el peor caso, y la respuesta es el condicional.

## haver de

{há de vir} es «ha de venir, vendrá», con tono de certeza. {hei de cantar} es «cantaré con certeza».

## como se

Compara con algo irreal: {falava como se fosse rei} «hablaba como si fuera rey».`),
  vocab: [
    V('soubesse', 'saber', 'supiera'),
    V('fosse', 'ser', 'fuera'),
    V('andar', 'andar', 'andar'),
    V('sombra', 'sombra', 'sombra'),
    V('ainda que', 'ainda que', 'aunque'),
    V('morrer', 'morrer', 'morir'),
    V('condenar', 'condenar', 'condenar'),
    V('inocente', 'inocente', 'inocente'),
    V('como se', 'como se', 'como si'),
    V('talvez', 'talvez', 'tal vez'),
  ],
  rules: [
    { n: '1', text: T('Futuro posible: {se} + futuro de subjuntivo + futuro.') },
    { n: '2', text: T('Irreal ahora: {se} + {-sse} + condicional.') },
    { n: '3', text: T('Irreal en el pasado: {teria} + participio en la respuesta.') },
  ],
  notes: [
    { label: T('Se tivesse estado'), text: T('Hoy la hipótesis irreal en el pasado prefiere {tivesse} + participio también tras {se}: {se tu tivesses estado aqui}. La Almeida dice {se tu estivesses aqui} con el mismo sentido en Juan 11.21.') },
  ],
  examples: [
    { text: 'se tu estivesses aqui, meu irmão não teria morrido', gloss: T('Si hubieras estado aquí, mi hermano no habría muerto.') },
    { text: 'Ainda que eu andasse pelo vale da sombra da morte, não temeria mal algum', gloss: T('Aunque anduviera por el valle de sombra de muerte, no temería mal alguno.') },
    { text: 'que é, e que era, e que há de vir', gloss: T('Que es, y que era, y que ha de venir.') },
  ],
  tables: [
    { caption: T('Las tres hipótesis'), head: [T('Tipo'), T('Después de se'), T('Respuesta')], rows: [[T('posible en el futuro'), 'se ele vier', 'falarei'], [T('irreal ahora'), 'se eu soubesse', 'diria'], [T('irreal en el pasado'), 'se eu tivesse sabido', 'teria dito']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Se eu fosse rei, daria pão a todos} dice que:'), options: [T('no soy rey'), T('fui rey'), T('seré rey mañana')], answer: 0, explanation: T('{-sse} con condicional habla de lo que no es real ahora.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Se ele ___ a verdade, falaria» (saber: «si supiera la verdad, hablaría»).'), answer: 'soubesse', hint: T('Parte del «ellos» del perfecto y pon {-sse}.'), explanation: T('{souberam} sin {-ram}, con {-sse}, da {soubesse}.') },
    { kind: 'choose', prompt: T('¿Qué frase habla de algo todavía posible?'), options: [T('Se ele vier, ficaremos.'), T('Se ele viesse, ficaríamos.'), T('Se ele tivesse vindo, teríamos ficado.')], answer: 0, explanation: T('El futuro de subjuntivo deja abierta la posibilidad; las otras formas imaginan lo que no se espera o no ocurrió.') },
    { kind: 'match', prompt: T('Une el comienzo con el final.'), pairs: [{ a: 'Se tu vieres amanhã,', b: 'eu te verei' }, { a: 'Se tu viesses hoje,', b: 'eu te veria' }, { a: 'Se tu tivesses vindo ontem,', b: 'eu te teria visto' }], answer: [0, 1, 2], explanation: T('Cada tipo de hipótesis tiene su par de tiempos.') },
  ],
};
