import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('El perfecto'),
  subtitle: T('amavi, feci, dixi, scripsi'),
  section: T('Los tiempos del verbo y los modos'),
  bibleRef: ['GEN.1.1', 'JHN.19.22', 'JHN.1.14'],
  body: C(`El perfecto cuenta lo que sucedió y se completó. Cubre «amé» y también «he amado».

## Los finales

En conjunto marcan este tiempo y sirven a las cuatro conjugaciones: {-i}, {-isti}, {-it}, {-imus}, {-istis}, {-erunt}. Así: {amavi} «amé», {amavisti} «amaste», {amaverunt} «amaron».

## La base

La base del perfecto no siempre se adivina por el presente. La primera conjugación suele tener {-av-}: {amo}, {amavi}. La cuarta, {-iv-}: {audio}, {audivi}. Muchos de la segunda tienen {-u-}: {habeo}, {habui}. Los demás se aprenden uno a uno: {facio}, {feci}; {dico}, {dixi}; {mitto}, {misi}; {video}, {vidi}; {do}, {dedi}.

## Las partes del verbo

Por eso el diccionario da cuatro formas: {amo, amare, amavi, amatum}. La tercera es el perfecto.

## Dos tiempos vecinos

Con la misma base se forman el pluscuamperfecto, en {-eram}: {amaveram} «yo había amado», y el futuro perfecto, en {-ero}: {amavero} «habré amado».`),
  vocab: [
    V('creo', 'creo', 'crear (perf. creavi)'),
    V('do', 'do', 'dar (perf. dedi)'),
    V('video', 'video', 'ver (perf. vidi)'),
    V('scribo', 'scribo', 'escribir (perf. scripsi)'),
    V('habito', 'habito', 'habitar (perf. habitavi)'),
    V('diligo', 'diligo', 'amar (perf. dilexi)'),
    V('misi', 'mitto', 'envié'),
    V('fui', 'sum', 'fui, estuve'),
    V('feci', 'facio', 'hice'),
    V('dixi', 'dico', 'dije'),
  ],
  rules: [
    { n: '1', text: T('Finales del perfecto: {-i}, {-isti}, {-it}, {-imus}, {-istis}, {-erunt}.') },
    { n: '2', text: T('La tercera parte del verbo en el diccionario es el perfecto.') },
    { n: '3', text: T('Misma base: {-eram} «había», {-ero} «habré».') },
  ],
  notes: [
    { label: T('Perfecto e imperfecto lado a lado'), text: T('{vocavit} «llamó» cuenta un acto. {vocabat} «llamaba» muestra un hábito o un acto en curso. Fíjate en la {v} y la {b}.') },
  ],
  examples: [
    { text: 'In principio creavit Deus', gloss: T('En el principio Dios creó.') },
    { text: 'Quod scripsi, scripsi.', gloss: T('Lo que he escrito, he escrito.') },
    { text: 'et habitavit in nobis: et vidimus gloriam ejus', gloss: T('Y habitó entre nosotros, y vimos su gloria.') },
  ],
  tables: [
    { caption: T('El perfecto'), head: [T('Persona'), 'amo', 'facio', 'dico', 'sum'], rows: [[T('yo'), 'amavi', 'feci', 'dixi', 'fui'], [T('tú'), 'amavisti', 'fecisti', 'dixisti', 'fuisti'], [T('él, ella'), 'amavit', 'fecit', 'dixit', 'fuit'], [T('nosotros'), 'amavimus', 'fecimus', 'diximus', 'fuimus'], [T('vosotros'), 'amavistis', 'fecistis', 'dixistis', 'fuistis'], [T('ellos, ellas'), 'amaverunt', 'fecerunt', 'dixerunt', 'fuerunt']] },
  ],
  exercise: { kind: 'choose', prompt: T('{viderat} es:'), options: [T('vio'), T('había visto'), T('habrá visto')], answer: 1, explanation: T('La base del perfecto {vid-} con {-erat} forma el pluscuamperfecto.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Deus hominem ___» («Dios hizo al hombre»; usa {facio}).'), answer: 'fecit', hint: T('Perfecto, tercera persona del singular; la vocal de la base cambia.'), explanation: T('El perfecto de {facio} tiene la base {fec-}, y «él» termina en {-it}.') },
    { kind: 'choose', prompt: T('«Dijiste» es:'), options: [T('dixistis'), T('dixisti'), T('dixit')], answer: 1, explanation: T('{-isti} es «tú», y {-istis} es «vosotros».') },
    { kind: 'match', prompt: T('Une el presente con el perfecto.'), pairs: [{ a: 'mitto', b: 'misi' }, { a: 'do', b: 'dedi' }, { a: 'sum', b: 'fui' }, { a: 'scribo', b: 'scripsi' }], answer: [0, 1, 2, 3], explanation: T('Estos perfectos no siguen el modelo {amavi} y se aprenden uno a uno.') },
  ],
};
