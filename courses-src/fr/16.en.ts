import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('The imperfect'),
  subtitle: T('il était, je parlais, nous avions'),
  section: T('Verbs'),
  bibleRef: ['LUK.15.25', '1CO.13.11', 'MRK.4.38'],
  body: C(`The imperfect describes the past from inside: what things were like, what people used to do, what was going on.

## How to form it

Take the {nous} form of the present, remove {-ons} and add the ending: {nous parlons}, {je parlais} "I was speaking"; {nous finissons}, {je finissais}; {nous avons}, {j’avais} "I had".

The endings are {-ais}, {-ais}, {-ait}, {-ions}, {-iez}, {-aient}. Only {être} is different: {j’étais} "I was".

{parlais}, {parlait} and {parlaient} sound the same.

## When to use it

Description: {la mer était calme} "the sea was calm". Habit: {il priait chaque jour} "he used to pray every day". Action in progress: {il dormait} "he was sleeping".

## Next to the passé composé

The imperfect gives the setting and the {passé composé} gives the event that happens in it: {je dormais quand il est arrivé} "I was sleeping when he arrived". English often shows this with "was …ing" or "used to".`),
  vocab: [
    V('champ', 'champ', 'field'),
    V('aîné', 'aîné', 'elder, eldest'),
    V('lorsque', 'lorsque', 'when'),
    V('quand', 'quand', 'when'),
    V('comme', 'comme', 'like, as'),
    V('penser', 'penser', 'to think'),
    V('barque', 'barque', 'boat'),
    V('calme', 'calme', 'calm'),
    V('prier', 'prier', 'to pray'),
    V('chaque', 'chaque', 'each, every'),
  ],
  rules: [
    { n: '1', text: T('{nous} form without {-ons} + {-ais}, {-ais}, {-ait}, {-ions}, {-iez}, {-aient}.') },
    { n: '2', text: T('{être} has a root of its own: {ét-}.') },
    { n: '3', text: T('Setting in the imperfect, event in the {passé composé}.') },
  ],
  notes: [
    { label: T('The -e- of mangeait'), text: T('You write {il mangeait} "he was eating" and {il commençait} "he was beginning" to keep the sound. Before {-ions} and {-iez} it is not needed: {nous mangions}, {nous commencions}.') },
  ],
  examples: [
    { text: 'le fils aîné était dans les champs', gloss: T('The elder son was in the fields.') },
    { text: 'Lorsque j’étais enfant, je parlais comme un enfant', gloss: T('When I was a child, I spoke like a child.') },
    { text: 'il dormait à la poupe sur le coussin', gloss: T('He was sleeping in the stern, on the cushion.') },
  ],
  tables: [
    { caption: T('Imperfect'), head: [T('Person'), 'parler', 'être', 'avoir'], rows: [['je, j’', 'parlais', 'étais', 'avais'], ['tu', 'parlais', 'étais', 'avais'], ['il, elle', 'parlait', 'était', 'avait'], ['nous', 'parlions', 'étions', 'avions'], ['vous', 'parliez', 'étiez', 'aviez'], ['ils, elles', 'parlaient', 'étaient', 'avaient']] },
  ],
  exercise: { kind: 'choose', prompt: T('"We were speaking" is:'), options: [T('nous parlons'), T('nous parlions'), T('nous parlaient')], answer: 1, explanation: T('The "we" ending in the imperfect is {-ions}. {parlons} is present.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Jésus ___ dans la barque" (dormir, imperfect).'), answer: 'dormait', hint: T('Start from {nous dormons}.'), explanation: T('Remove {-ons} from {dormons} and add {-ait}.') },
    { kind: 'choose', prompt: T('In {je lisais quand il est arrivé}, which action was already going on?'), options: [T('arriving'), T('reading'), T('neither')], answer: 1, explanation: T('{je lisais} is in the imperfect and gives the setting; {il est arrivé} is the new event.') },
    { kind: 'match', prompt: T('Match the form with the infinitive.'), pairs: [{ a: 'étais', b: 'être' }, { a: 'avais', b: 'avoir' }, { a: 'faisais', b: 'faire' }, { a: 'allais', b: 'aller' }], answer: [0, 1, 2, 3], explanation: T('All are "I" or "you" forms of the imperfect, and the last three come from the {nous} form: {avons}, {faisons}, {allons}.') },
  ],
};
