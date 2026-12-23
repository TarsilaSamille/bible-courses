import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('El condicional'),
  subtitle: T('je voudrais, il viendrait, je l’aurais dit'),
  section: T('Los verbos'),
  bibleRef: ['JHN.14.2', 'JHN.14.7', 'JHN.4.10', 'JHN.11.32'],
  body: C(`El condicional corresponde a nuestro «hablaría»: un deseo, una petición amable o algo que depende de una condición.

## La forma

Raíz del futuro + finales del imperfecto: {je parlerais}, {tu parlerais}, {il parlerait}, {nous parlerions}, {vous parleriez}, {ils parleraient}. Los irregulares usan la misma raíz del futuro: {je serais}, {j’aurais}, {j’irais}.

## La petición amable

{je voudrais de l’eau} «quisiera agua». {je veux} suena brusco.

## Con si

{si} + imperfecto, y en la otra parte el condicional: {si j’avais le temps, je lirais} «si tuviera tiempo, leería». Después de este {si} no se pone condicional. Tampoco se pone subjuntivo, a diferencia del español.

## El condicional pasado

{avoir} o {être} en condicional + participio: {je l’aurais dit} «lo habría dicho», {il serait venu} «él habría venido». Habla de lo que no ocurrió.

## El futuro visto desde el pasado

{il a dit qu’il viendrait} «él dijo que vendría».`),
  vocab: [
    V('si', 'si', 'si'),
    V('temps', 'temps', 'tiempo'),
    V('don', 'don', 'don'),
    V('peut-être', 'peut-être', 'quizás'),
    V('aider', 'aider', 'ayudar'),
    V('chemin', 'chemin', 'camino'),
    V('mort', 'mort', 'muerto; muerte'),
    V('souhaiter', 'souhaiter', 'desear'),
    V('cela', 'cela', 'eso'),
    V('aussi', 'aussi', 'también'),
  ],
  rules: [
    { n: '1', text: T('Raíz del futuro + finales del imperfecto.') },
    { n: '2', text: T('{si} + imperfecto, … condicional.') },
    { n: '3', text: T('Condicional pasado: {aurais} o {serais} + participio.') },
  ],
  notes: [
    { label: T('Una forma antigua en Juan 11'), text: T('María dice {si tu eusses été ici} «si hubieras estado aquí». Es literario; hoy se dice {si tu avais été ici}. La otra parte está en condicional pasado: {mon frère ne serait pas mort}.') },
  ],
  examples: [
    { text: 'Si vous me connaissiez, vous connaîtriez aussi mon Père', gloss: T('Si me conocierais, conoceríais también a mi Padre.') },
    { text: 'Si cela n’était pas, je vous l’aurais dit', gloss: T('Si no fuera así, os lo habría dicho.') },
    { text: 'mon frère ne serait pas mort', gloss: T('Mi hermano no habría muerto.') },
  ],
  tables: [
    { caption: T('Tres finales, tres tiempos'), head: [T('Persona'), T('Imperfecto'), T('Futuro'), T('Condicional')], rows: [['je', 'parlais', 'parlerai', 'parlerais'], ['tu', 'parlais', 'parleras', 'parlerais'], ['il, elle', 'parlait', 'parlera', 'parlerait'], ['nous', 'parlions', 'parlerons', 'parlerions'], ['vous', 'parliez', 'parlerez', 'parleriez'], ['ils, elles', 'parlaient', 'parleront', 'parleraient']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Si tuviera tiempo, leería» es:'), options: [T('Si j’aurais le temps, je lirais'), T('Si j’avais le temps, je lirais'), T('Si j’ai le temps, je lirais')], answer: 1, explanation: T('{si} lleva imperfecto, y el condicional queda en la otra parte.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Je ___ de l’eau» (vouloir, condicional).'), answer: 'voudrais', hint: T('Petición amable. La raíz es la del futuro.'), explanation: T('Raíz {voudr-} más el final {-ais}.') },
    { kind: 'choose', prompt: T('{il serait venu} quiere decir:'), options: [T('él vendrá'), T('él habría venido'), T('él había venido')], answer: 1, explanation: T('{serait} es condicional de {être}, y con el participio forma el condicional pasado.') },
    { kind: 'match', prompt: T('Une la forma con su sentido.'), pairs: [{ a: 'tu parles', b: T('hablas') }, { a: 'tu parlais', b: T('hablabas') }, { a: 'tu parleras', b: T('hablarás') }, { a: 'tu parlerais', b: T('hablarías') }], answer: [0, 1, 2, 3], explanation: T('La {r} antes del final marca futuro y condicional; {-ais} marca imperfecto y condicional.') },
  ],
};
