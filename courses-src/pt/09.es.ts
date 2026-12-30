import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('El futuro, el condicional y la mesóclisis'),
  subtitle: T('falarei, falaria, dir-lhe-ei'),
  section: T('Los pronombres'),
  bibleRef: ['PSA.23.1', 'PSA.23.4', 'LUK.15.18', 'MAT.7.7', 'MAT.16.25'],
  body: C(`Estos dos tiempos nacen del infinitivo entero más un final.

## El futuro

{falar} + {-ei}, {-ás}, {-á}, {-emos}, {-eis}, {-ão}: {falarei} «hablaré», {falarás}, {falará}. Sirve a las tres familias. Solo tres verbos comunes se acortan: {farei} de {fazer}, {direi} de {dizer}, {trarei} de {trazer} «traer». En la conversación de Brasil se dice más {vou falar} «voy a hablar», sin la «a».

## El condicional

{falar} + {-ia}, {-ias}, {-ia}, {-íamos}, {-íeis}, {-iam}: {falaria} «hablaría». La gramática brasileña lo llama futuro del pretérito. Dice lo que ocurriría: {não temeria mal algum} «no temería mal alguno».

## La mesóclisis

En estos dos tiempos, la lengua formal no une el pronombre al final del verbo. Va antes con una palabra que lo atrae y, en Brasil, también con el sujeto, {eu lhe direi}; o entra en medio, entre el infinitivo y el final: {dir-lhe-ei} «le diré». Eso se llama mesóclisis. Para leer, saca el pronombre del medio: {dar-vos-ei} es {darei} + {vos}, «os daré».

## Dónde aparece

Es común en la Biblia Almeida, sobre todo al comienzo de la frase. Si antes hay una palabra como {não}, el pronombre va antes del verbo: {não lhe direi} «no le diré». Hoy la mesóclisis vive en textos muy formales.`),
  vocab: [
    V('faltará', 'faltar', 'faltará'),
    V('trazer', 'trazer', 'traer'),
    V('levantar-me', 'levantar', 'levantarme'),
    V('pai', 'pai', 'padre'),
    V('porta', 'porta', 'puerta'),
    V('abrir', 'abrir', 'abrir'),
    V('algum', 'algum', 'alguno'),
    V('lhe', 'lhe', 'le'),
    V('vos', 'vos', 'os'),
    V('amanhã', 'amanhã', 'mañana'),
  ],
  rules: [
    { n: '1', text: T('Futuro y condicional: infinitivo + {-ei} … o {-ia} …') },
    { n: '2', text: T('Raíces cortas: {far-}, {dir-}, {trar-}.') },
    { n: '3', text: T('Mesóclisis: infinitivo + pronombre + final, solo en el futuro y el condicional.') },
  ],
  notes: [
    { label: T('Cuando cae la r'), text: T('Con {o}, {a}, {os}, {as}, la {r} del infinitivo cae y el pronombre gana {l}: {perdê-la-á} «la perderá» en Mateo 16.25.') },
  ],
  examples: [
    { text: 'nada me faltará', gloss: T('Nada me faltará.') },
    { text: 'Levantar-me-ei, e irei ter com meu pai, e dir-lhe-ei', gloss: T('Me levantaré, e iré a mi padre, y le diré.') },
    { text: 'Pedi, e dar-se-vos-á', gloss: T('Pedid, y se os dará.') },
    { text: 'não temeria mal algum', gloss: T('No temería mal alguno.') },
  ],
  tables: [
    { caption: T('Desmontar la mesóclisis'), head: [T('Forma'), T('Partes'), T('Hoy')], rows: [['dir-lhe-ei', 'direi + lhe', 'vou dizer a ele'], ['dar-vos-ei', 'darei + vos', 'vou dar a vocês'], ['levantar-me-ei', 'levantarei + me', 'vou me levantar'], ['abrir-se-á', 'abrirá + se', 'vai se abrir']] },
  ],
  exercise: { kind: 'choose', prompt: T('{dar-te-ei} dice lo mismo que:'), options: [T('eu te darei'), T('ele te dará'), T('eu te dava')], answer: 0, explanation: T('El final {-ei} es de «yo» en el futuro, y {te} está en medio.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con el futuro: «Eu ___ a verdade» (dizer, una palabra: «diré la verdad»).'), answer: 'direi', hint: T('La raíz es corta.'), explanation: T('{dizer} se acorta en el futuro: {dir-} + {-ei}.') },
    { kind: 'choose', prompt: T('¿En qué tiempo está {temeria}?'), options: [T('condicional'), T('imperfecto'), T('futuro')], answer: 0, explanation: T('Es el infinitivo {temer} + {-ia}. El imperfecto sería {temia}.') },
    { kind: 'match', prompt: T('Une la mesóclisis con la forma que lleva el pronombre antes.'), pairs: [{ a: 'dir-lhe-ei', b: 'lhe direi' }, { a: 'dar-me-ás', b: 'me darás' }, { a: 'dar-nos-ia', b: 'nos daria' }, { a: 'levantar-se-ão', b: 'se levantarão' }], answer: [0, 1, 2, 3], explanation: T('El sentido es el mismo; cambia el lugar del pronombre.') },
  ],
};
