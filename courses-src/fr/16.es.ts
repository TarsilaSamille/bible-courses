import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('El imperfecto'),
  subtitle: T('il était, je parlais, nous avions'),
  section: T('Los verbos'),
  bibleRef: ['LUK.15.25', '1CO.13.11', 'MRK.4.38'],
  body: C(`El imperfecto describe el pasado por dentro: cómo era, qué se hacía, qué estaba pasando.

## Cómo se forma

Se toma la forma de {nous} en presente, se quita {-ons} y se pone el final: {nous parlons}, {je parlais} «yo hablaba»; {nous finissons}, {je finissais}; {nous avons}, {j’avais} «yo tenía».

Los finales son {-ais}, {-ais}, {-ait}, {-ions}, {-iez}, {-aient}. Solo {être} se aparta: {j’étais} «yo era, estaba».

{parlais}, {parlait} y {parlaient} suenan igual.

## Cuándo se usa

Descripción: {la mer était calme} «el mar estaba en calma». Hábito: {il priait chaque jour} «él oraba cada día». Acción en curso: {il dormait} «él dormía, estaba durmiendo».

## Junto al passé composé

El imperfecto da el escenario y el {passé composé} da el hecho que ocurre en él: {je dormais quand il est arrivé} «yo dormía cuando él llegó». La elección es casi siempre la misma que en español.`),
  vocab: [
    V('champ', 'champ', 'campo'),
    V('aîné', 'aîné', 'mayor'),
    V('lorsque', 'lorsque', 'cuando'),
    V('quand', 'quand', 'cuando'),
    V('comme', 'comme', 'como'),
    V('penser', 'penser', 'pensar'),
    V('barque', 'barque', 'barca'),
    V('calme', 'calme', 'calmo'),
    V('prier', 'prier', 'orar'),
    V('chaque', 'chaque', 'cada'),
  ],
  rules: [
    { n: '1', text: T('Forma de {nous} sin {-ons} + {-ais}, {-ais}, {-ait}, {-ions}, {-iez}, {-aient}.') },
    { n: '2', text: T('{être} tiene raíz propia: {ét-}.') },
    { n: '3', text: T('Escenario en imperfecto, hecho en {passé composé}.') },
  ],
  notes: [
    { label: T('La -e- de mangeait'), text: T('Se escribe {il mangeait} «él comía» y {il commençait} «él empezaba» para mantener el sonido. Ante {-ions} y {-iez} no hace falta: {nous mangions}, {nous commencions}.') },
  ],
  examples: [
    { text: 'le fils aîné était dans les champs', gloss: T('El hijo mayor estaba en los campos.') },
    { text: 'Lorsque j’étais enfant, je parlais comme un enfant', gloss: T('Cuando yo era niño, hablaba como niño.') },
    { text: 'il dormait à la poupe sur le coussin', gloss: T('Él dormía en la popa, sobre el cojín.') },
  ],
  tables: [
    { caption: T('Imperfecto'), head: [T('Persona'), 'parler', 'être', 'avoir'], rows: [['je, j’', 'parlais', 'étais', 'avais'], ['tu', 'parlais', 'étais', 'avais'], ['il, elle', 'parlait', 'était', 'avait'], ['nous', 'parlions', 'étions', 'avions'], ['vous', 'parliez', 'étiez', 'aviez'], ['ils, elles', 'parlaient', 'étaient', 'avaient']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Nosotros hablábamos» es:'), options: [T('nous parlons'), T('nous parlions'), T('nous parlaient')], answer: 1, explanation: T('El final de «nosotros» en imperfecto es {-ions}. {parlons} es presente.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Jésus ___ dans la barque» (dormir, imperfecto).'), answer: 'dormait', hint: T('Parte de {nous dormons}.'), explanation: T('Se quita {-ons} de {dormons} y se pone {-ait}.') },
    { kind: 'choose', prompt: T('En {je lisais quand il est arrivé}, ¿qué acción ya estaba en curso?'), options: [T('llegar'), T('leer'), T('ninguna')], answer: 1, explanation: T('{je lisais} está en imperfecto y da el escenario; {il est arrivé} es el hecho nuevo.') },
    { kind: 'match', prompt: T('Une la forma con el infinitivo.'), pairs: [{ a: 'étais', b: 'être' }, { a: 'avais', b: 'avoir' }, { a: 'faisais', b: 'faire' }, { a: 'allais', b: 'aller' }], answer: [0, 1, 2, 3], explanation: T('Todas son formas de «yo» o «tú» en imperfecto, y las tres últimas vienen de la forma de {nous}: {avons}, {faisons}, {allons}.') },
  ],
};
