import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Unir una frase dentro de otra'),
  subtitle: T('que, porque, quando, embora, para que, antes que'),
  section: T('Las palabras de enlace'),
  bibleRef: ['JHN.20.31', 'JHN.11.25', 'MAT.26.34', 'ACT.13.28'],
  body: C(`Las conjunciones subordinantes ponen una frase al servicio de otra. Muchas de ellas deciden el modo del verbo.

## que

Después de {saber}, {dizer}, {ver} y {crer}, {que} presenta un hecho, en indicativo: {sei que ele vive} «sé que él vive». Después de {querer} y {pedir}, presenta un deseo, en subjuntivo: {quero que ele viva} «quiero que él viva».

## Causa

{porque} pide indicativo. {como} al comienzo de la frase también es causa: {Como era tarde, ficaram} «como era tarde, se quedaron».

## Finalidad

{para que} y {a fim de que} piden subjuntivo: {para que creiais} «para que creáis».

## Concesión

{embora} y {ainda que} «aunque» presentan un obstáculo que no impide lo demás. Piden subjuntivo: {ainda que esteja morto, viverá} «aunque esté muerto, vivirá».

## Tiempo

{quando} y {logo que} «en cuanto» piden indicativo en el pasado y futuro de subjuntivo en el futuro: {quando veio} «cuando vino», {quando vier} «cuando venga». {antes que} pide subjuntivo: {antes que o galo cante} «antes que cante el gallo».

## Consecuencia

{tão} … {que} «tan … que» y {de tal maneira que} llevan indicativo cuando cuentan el resultado: {de tal maneira que deu} «de tal manera que dio».`),
  vocab: [
    V('embora', 'embora', 'aunque'),
    V('antes que', 'antes que', 'antes que'),
    V('logo que', 'logo que', 'en cuanto'),
    V('enquanto', 'enquanto', 'mientras'),
    V('como', 'como', 'como'),
    V('tão', 'tão', 'tan'),
    V('morto', 'morto', 'muerto'),
    V('viver', 'viver', 'vivir'),
    V('cantar', 'cantar', 'cantar'),
    V('fim', 'fim', 'fin'),
  ],
  rules: [
    { n: '1', text: T('{para que}, {embora}, {ainda que}, {antes que}: subjuntivo.') },
    { n: '2', text: T('{porque}: indicativo.') },
    { n: '3', text: T('{quando}: indicativo en el pasado, futuro de subjuntivo en el futuro.') },
  ],
  notes: [
    { label: T('Embora solo'), text: T('Después de {ir} o {mandar}, {embora} es adverbio y expresa partida: {ele foi embora} «se fue». Sin otra frase, no es conjunción.') },
  ],
  examples: [
    { text: 'para que creiais que Jesus é o Cristo', gloss: T('Para que creáis que Jesús es el Cristo.') },
    { text: 'quem crê em mim, ainda que esteja morto, viverá', gloss: T('El que cree en mí, aunque esté muerto, vivirá.') },
    { text: 'antes que o galo cante, três vezes me negarás', gloss: T('Antes que cante el gallo, me negarás tres veces.') },
    { text: 'embora não achassem alguma causa de morte', gloss: T('Aunque no hallaron causa alguna de muerte.') },
  ],
  tables: [
    { caption: T('La conjunción y el modo'), head: [T('Relación'), T('Conjunción'), T('Modo')], rows: [[T('causa'), 'porque, como', T('indicativo')], [T('finalidad'), 'para que', T('subjuntivo')], [T('concesión'), 'embora, ainda que', T('subjuntivo')], [T('tiempo anterior'), 'antes que', T('subjuntivo')], [T('resultado'), 'tão … que', T('indicativo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase sigue la norma?'), options: [T('Embora seja tarde, fico.'), T('Embora é tarde, fico.'), T('Embora será tarde, fico.')], answer: 0, explanation: T('{embora} pide subjuntivo: {seja}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Ele fala para que todos ___» (ouvir: «para que todos oigan»).'), answer: ['ouçam', 'oiçam'], hint: T('Parte de {ouço}.'), explanation: T('{para que} pide subjuntivo, y {ouço} da {ouça}, {ouçam}.') },
    { kind: 'choose', prompt: T('En {Como chovia, ficamos em casa}, {como} muestra:'), options: [T('causa'), T('comparación'), T('finalidad')], answer: 0, explanation: T('Al comienzo de la frase, {como} puede valer «porque»: la lluvia es la razón de quedarse.') },
    { kind: 'match', prompt: T('Une la conjunción con la relación.'), pairs: [{ a: 'porque', b: T('causa') }, { a: 'a fim de que', b: T('finalidad') }, { a: 'embora', b: T('obstáculo que no impide') }, { a: 'logo que', b: T('tiempo') }], answer: [0, 1, 2, 3], explanation: T('Conocer la relación ayuda a elegir el modo del verbo.') },
  ],
};
