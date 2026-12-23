import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('Verbs that change their vowel'),
  subtitle: T('quiero, puedo, pido'),
  section: T('Verbs'),
  bibleRef: ['PHP.4.13', 'MRK.9.23', 'MAT.7.8'],
  body: C(`In many verbs the vowel before the ending changes when the stress falls on it. The endings stay regular.

## e becomes ie

{querer} "to want": {quiero}, {quieres}, {quiere}, {quieren}. So do {entender} "to understand", {pensar} "to think", {perder} "to lose" and {sentir} "to feel".

## o becomes ue

{poder} "can": {puedo}, {puedes}, {puede}, {pueden}. So do {volver} "to return", {morir} "to die", {dormir} "to sleep" and {encontrar} "to find". In {jugar} "to play", it is {u} that becomes {ue}: {juego}.

## e becomes i

Only in verbs in {-ir}: {pedir} "to ask for": {pido}, {pides}, {pide}, {piden}. So do {servir} "to serve", {seguir} "to follow" and {repetir} "to repeat".

## We and plural you do not change

In {queremos}, {podemos}, {pedimos}, {queréis}, {podéis}, {pedís}, the stress falls on the ending and the vowel stays as in the infinitive.

## It also happens in nouns

The same {ie} and {ue} appear in nouns where related English words keep a plain "e" or "o": {tierra} "land", as in "terrain", and {puerta} "door", as in "portal". In verbs, {pierde} is "he loses" and {muere} is "he dies".`),
  vocab: [
    V('querer', 'querer', 'to want'),
    V('poder', 'poder', 'can, to be able'),
    V('entender', 'entender', 'to understand'),
    V('pensar', 'pensar', 'to think'),
    V('volver', 'volver', 'to return'),
    V('morir', 'morir', 'to die'),
    V('pedir', 'pedir', 'to ask for'),
    V('seguir', 'seguir', 'to follow'),
    V('servir', 'servir', 'to serve'),
    V('buscar', 'buscar', 'to look for'),
  ],
  rules: [
    { n: '1', text: T('{e} → {ie}: {quiero}. {o} → {ue}: {puedo}.') },
    { n: '2', text: T('{e} → {i} only in verbs in {-ir}: {pido}.') },
    { n: '3', text: T('In the present, "we" and plural "you" keep the vowel: {podemos}, {podéis}.') },
  ],
  notes: [
    { label: T('How to know'), text: T('The infinitive gives no warning: {pedir} changes to {i}, {sentir} changes to {ie} and {vivir} does not change. Learn the verb together with its "I" form.') },
  ],
  examples: [
    { text: 'Todo lo puedo en Cristo que me fortalece.', gloss: T('I can do all things in Christ who strengthens me.') },
    { text: 'Si puedes creer, al que cree todo le es posible.', gloss: T('If you can believe, everything is possible for the one who believes.') },
    { text: 'todo aquel que pide, recibe', gloss: T('Everyone who asks receives.') },
  ],
  tables: [
    { caption: T('The three changes'), head: [T('Person'), 'querer (ie)', 'poder (ue)', 'pedir (i)'], rows: [['yo', 'quiero', 'puedo', 'pido'], ['tú', 'quieres', 'puedes', 'pides'], ['él, ella, usted', 'quiere', 'puede', 'pide'], ['nosotros', 'queremos', 'podemos', 'pedimos'], ['vosotros', 'queréis', 'podéis', 'pedís'], ['ellos, ustedes', 'quieren', 'pueden', 'piden']] },
  ],
  exercise: { kind: 'choose', prompt: T('"We return" ({volver}, present) is:'), options: [T('vuelvemos'), T('volvemos'), T('vuelven')], answer: 1, explanation: T('In "we" the stress falls on the ending, and the {o} does not change.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "El hijo ___ pan" ({pedir}, present).'), answer: 'pide', hint: T('The {e} changes, because the stress falls on it.'), explanation: T('{pedir} changes {e} to {i} in every person of the present except "we" and plural "you".') },
    { kind: 'choose', prompt: T('Which form is right?'), options: [T('yo entendo'), T('yo entiendo'), T('yo entindo')], answer: 1, explanation: T('{entender} belongs to the {e} → {ie} group. Only verbs in {-ir} make {e} → {i}.') },
    { kind: 'match', prompt: T('Match the form with the infinitive.'), pairs: [{ a: 'muero', b: 'morir' }, { a: 'sirvo', b: 'servir' }, { a: 'pierdo', b: 'perder' }, { a: 'juego', b: 'jugar' }], answer: [0, 1, 2, 3], explanation: T('Undo the vowel change and the dictionary verb appears.') },
  ],
};
