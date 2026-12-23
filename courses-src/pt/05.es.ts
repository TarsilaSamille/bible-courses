import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Lectura: Juan 1.1-5'),
  subtitle: T('No princípio, era o Verbo'),
  section: T('Lectura'),
  bibleRef: ['JHN.1.1-5'],
  body: C(`Lee los cinco versículos despacio. Ya conoces casi todos los verbos.

## Versículos 1 y 2

{No princípio, era o Verbo} «en el principio era el Verbo»: {era} es el imperfecto de {ser}. Solo, sin decir qué, vale «existía». El sujeto, {o Verbo}, viene después. En {estava com Deus} «estaba con Dios», el imperfecto de {estar} habla de compañía. En {o Verbo era Deus} «el Verbo era Dios», {era} vuelve a decir lo que alguien es.

## Versículo 3

{Todas as coisas foram feitas por ele} «todas las cosas fueron hechas por él»: {foram} es el perfecto de {ser}, y {feitas} es el participio de {fazer}, la forma que dice el resultado de la acción. {feitas} es femenino plural como {coisas}. Quien hace viene después de {por}. Al final, {se fez} quiere decir «fue hecho».

## Versículo 4

{Nele} es {em} + {ele}, «en él». El verbo {estava} va antes del sujeto {a vida}.

## Versículo 5

{resplandece} es presente: la luz brilla todavía. {compreenderam} «comprendieron» es perfecto, con sujeto {as trevas}. La pequeña {a}, antes del verbo, no es artículo: es el pronombre «la», que retoma {a luz}.`),
  vocab: [
    V('coisas', 'coisa', 'cosas'),
    V('feitas', 'feito', 'hechas'),
    V('resplandece', 'resplandecer', 'resplandece'),
    V('compreenderam', 'compreender', 'comprendieron'),
    V('nada', 'nada', 'nada'),
    V('sem', 'sem', 'sin'),
    V('com', 'com', 'con'),
    V('nele', 'nele', 'en él'),
    V('todas', 'todo', 'todas'),
  ],
  rules: [
    { n: '1', text: T('{era} sin complemento, al comienzo de Juan, vale «existía».') },
    { n: '2', text: T('El participio tras {ser} concuerda con el sujeto: {coisas} … {feitas}.') },
    { n: '3', text: T('El sujeto puede ir después del verbo: {estava a vida}.') },
  ],
  notes: [
    { label: T('Verbo y palavra'), text: T('Aquí {Verbo} no es término de gramática. Viene del latín {verbum} «palabra», y varias traducciones modernas dicen {a Palavra}.') },
  ],
  examples: [
    { text: 'o Verbo estava com Deus, e o Verbo era Deus', gloss: T('El Verbo estaba con Dios, y el Verbo era Dios.') },
    { text: 'Todas as coisas foram feitas por ele', gloss: T('Todas las cosas fueron hechas por él.') },
    { text: 'Nele, estava a vida', gloss: T('En él estaba la vida.') },
    { text: 'as trevas não a compreenderam', gloss: T('Las tinieblas no la comprendieron.') },
  ],
  tables: [
    { caption: T('Los verbos del pasaje'), head: [T('Versículo'), T('Forma'), T('Infinitivo'), T('Tiempo')], rows: [['1', 'era', 'ser', T('imperfecto')], ['1', 'estava', 'estar', T('imperfecto')], ['3', 'foram', 'ser', T('perfecto')], ['3', 'se fez', 'fazer', T('perfecto')], ['5', 'resplandece', 'resplandecer', T('presente')], ['5', 'compreenderam', 'compreender', T('perfecto')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En {as trevas não a compreenderam}, {a} retoma:'), options: [T('as trevas'), T('o princípio'), T('a luz')], answer: 2, explanation: T('Es un pronombre femenino singular, y el versículo acaba de hablar de {a luz}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Os céus foram ___ por Deus» (fazer, participio).'), answer: 'feitos', hint: T('Haz que concuerde con {os céus}.'), explanation: T('{céus} es masculino plural, y el participio lo acompaña.') },
    { kind: 'choose', prompt: T('¿Cuál es el sujeto de {Nele, estava a vida}?'), options: [T('nele'), T('Deus'), T('a vida')], answer: 2, explanation: T('{a vida} es lo que estaba. {nele} dice dónde.') },
    { kind: 'match', prompt: T('Une la forma con lo que hace en el texto.'), pairs: [{ a: 'era Deus', b: T('dice lo que el Verbo es') }, { a: 'estava com Deus', b: T('dice la compañía') }, { a: 'por ele', b: T('dice quién hizo') }, { a: 'resplandece', b: T('habla del presente') }], answer: [0, 1, 2, 3], explanation: T('Cada pieza corta del texto tiene una función ya vista.') },
  ],
};
