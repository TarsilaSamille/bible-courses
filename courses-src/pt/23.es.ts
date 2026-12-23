import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('El pasado antes del pasado y la acción en curso'),
  subtitle: T('dissera, tinha dito, estava dormindo'),
  section: T('El verbo: forma y tiempo'),
  bibleRef: ['MAT.26.75', 'MRK.5.33', 'MAT.8.24', 'MAT.28.20'],
  body: C(`Además de {falou} y {falava}, hay formas que sitúan una acción respecto de otra.

## El pluscuamperfecto

Es el pasado anterior a otro pasado: {tinha acontecido} «había sucedido». Se forma con {tinha} o {havia} + participio, que aquí no cambia: {ela tinha falado} «ella había hablado».

## La forma de una palabra

La Almeida usa también {dissera} «había dicho», {fizera} «había hecho», {mandara} «había mandado». Se quita la {-m} al «ellos» del perfecto: {disseram}, {dissera}. Cuidado: se parece a «dijera», pero no es subjuntivo. Hoy vive en la escritura; en el habla se dice {tinha dito}.

## estar + -ndo

El gerundio, en {-ando}, {-endo}, {-indo}, muestra la acción en curso: {estava dormindo} «estaba durmiendo». Solo, enlaza dos acciones: {E ele, despertando, repreendeu o vento} «y él, despertando, reprendió al viento».

## tenho falado

{tenho} + participio se parece a «he hablado», pero en el portugués de hoy dice lo que se repite hasta ahora: {tenho orado} «vengo orando estos días». Un hecho único pide {falei}. En la Almeida el uso es más amplio: {eu vos tenho mandado} es «os he mandado».`),
  vocab: [
    V('dissera', 'dizer', 'había dicho'),
    V('fizera', 'fazer', 'había hecho'),
    V('acontecer', 'acontecer', 'suceder'),
    V('dormir', 'dormir', 'dormir'),
    V('despertar', 'despertar', 'despertar'),
    V('guardar', 'guardar', 'guardar'),
    V('mandar', 'mandar', 'mandar'),
    V('lembrar', 'lembrar', 'recordar'),
    V('chorar', 'chorar', 'llorar'),
    V('galo', 'galo', 'gallo'),
  ],
  rules: [
    { n: '1', text: T('Pasado antes de otro pasado: {tinha} + participio, o {-ra}.') },
    { n: '2', text: T('Tras {ter}, el participio no cambia.') },
    { n: '3', text: T('{estar} + {-ndo}: acción en curso.') },
  ],
  notes: [
    { label: T('Disseram: ¿cuál de ellos?'), text: T('En «ellos», el perfecto y la forma de una palabra son iguales: {disseram} puede ser «dijeron» o «habían dicho». El contexto decide.') },
  ],
  examples: [
    { text: 'E lembrou-se Pedro das palavras de Jesus, que lhe dissera', gloss: T('Y Pedro se acordó de las palabras de Jesús, que le había dicho.') },
    { text: 'a mulher, que sabia o que lhe tinha acontecido', gloss: T('La mujer, que sabía lo que le había sucedido.') },
    { text: 'ele, porém, estava dormindo', gloss: T('Pero él estaba durmiendo.') },
  ],
  tables: [
    { caption: T('Cuatro miradas sobre el pasado'), head: [T('Forma'), T('Qué muestra')], rows: [['ele falou', T('hecho completo')], ['ele falava', T('costumbre o escenario')], ['ele tinha falado, falara', T('antes de otro pasado')], ['ele estava falando', T('en curso en ese momento')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En {Ele viu que a mãe saíra}, ¿qué ocurrió primero?'), options: [T('él vio'), T('las dos cosas a la vez'), T('la madre salió')], answer: 2, explanation: T('{saíra} es «había salido», anterior a {viu}.') },
  exercises: [
    { kind: 'fill', prompt: T('Cambia {dissera} por dos palabras: «ele tinha ___».'), answer: 'dito', hint: T('Es el participio irregular del verbo.'), explanation: T('{dissera} y {tinha dito} dicen lo mismo; {dizer} hace {dito}.') },
    { kind: 'choose', prompt: T('En el portugués de hoy, {tenho lido o livro} dice:'), options: [T('lo leí una vez, ayer'), T('lo leeré mañana'), T('vengo leyéndolo, varias veces hasta ahora')], answer: 2, explanation: T('{tenho} + participio marca repetición hasta el presente.') },
    { kind: 'match', prompt: T('Une la forma de una palabra con la de dos.'), pairs: [{ a: 'fizera', b: 'tinha feito' }, { a: 'vira', b: 'tinha visto' }, { a: 'viera', b: 'tinha vindo' }, { a: 'mandara', b: 'tinha mandado' }], answer: [0, 1, 2, 3], explanation: T('Las dos dicen «antes de otro pasado».') },
  ],
};
