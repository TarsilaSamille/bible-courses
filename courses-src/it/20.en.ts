import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Counting and measuring'),
  subtitle: T('il pane, un pezzo di pane, molta acqua'),
  section: T('Article and pronouns'),
  bibleRef: ['MAT.6.11', 'LUK.15.17'],
  body: C(`Some things are counted, like books, and some are measured, like water.

## Things you measure

{acqua}, {pane}, {vino} "wine", {oro} "gold", {pazienza} usually stay in the singular. To say "a", use a measure: {un pezzo di pane} "a piece of bread", {un bicchiere d’acqua} "a glass of water". {pane} is also counted when it means whole loaves: {due pani}.

## Much and little

{molto}, {poco}, {tanto}, {troppo} agree with the noun: {molta acqua}, {molti libri}, {poche parole}. Before an adjective or with a verb they do not change: {molto grande}.

## qualche and alcuni

"Some" is said in two ways. {qualche} takes the singular: {qualche giorno} "some days". {alcuni}, {alcune} take the plural: {alcuni giorni}. The meaning is the same.

## Only in the plural

{le forbici} "scissors", {i pantaloni} "trousers", {gli occhiali} "glasses".`),
  vocab: [
    V('vino', 'vino', 'wine'),
    V('oro', 'oro', 'gold'),
    V('pezzo', 'pezzo', 'piece'),
    V('bicchiere', 'bicchiere', 'glass'),
    V('poco', 'poco', 'little, few'),
    V('tanto', 'tanto', 'so much, so many'),
    V('troppo', 'troppo', 'too much'),
    V('qualche', 'qualche', 'some'),
    V('alcuno', 'alcuno', 'some'),
    V('abbondanza', 'abbondanza', 'abundance'),
  ],
  rules: [
    { n: '1', text: T('Measure + {di} + noun: {un pezzo di pane}.') },
    { n: '2', text: T('{molto} agrees with a noun; with an adjective or verb it is fixed.') },
    { n: '3', text: T('{qualche} + singular; {alcuni} + plural.') },
  ],
  notes: [
    { label: T('Lo zucchero, il sale'), text: T('{lo zucchero} "sugar" and {il sale} "salt" are masculine and are measured.') },
  ],
  examples: [
    { text: 'hanno pane in abbondanza', gloss: T('They have bread in plenty.') },
    { text: 'Ho bevuto molta acqua e poco vino.', gloss: T('I drank a lot of water and little wine.') },
    { text: 'Resto qui qualche giorno.', gloss: T('I am staying here a few days.') },
  ],
  tables: [
    { caption: T('molto in use'), head: [T('Before'), T('Form'), T('Example')], rows: [[T('masculine singular'), 'molto', 'molto pane'], [T('feminine singular'), 'molta', 'molta acqua'], [T('masculine plural'), 'molti', 'molti giorni'], [T('feminine plural'), 'molte', 'molte parole'], [T('adjective'), 'molto', 'molto buona']] },
  ],
  exercise: { kind: 'choose', prompt: T('"A very good house" is:'), options: [T('una casa molta buona'), T('una casa molti buona'), T('una casa molto buona')], answer: 2, explanation: T('Before an adjective, {molto} does not change.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "qualche ___" ("some days").'), answer: 'giorno', hint: T('{qualche} takes the singular.'), explanation: T('The meaning is plural, but the word stays singular.') },
    { kind: 'choose', prompt: T('"A lot of water" is:'), options: [T('molte acqua'), T('molto acqua'), T('molta acqua')], answer: 2, explanation: T('{acqua} is feminine singular, and {molto} agrees with the noun.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'poco', b: T('little') }, { a: 'troppo', b: T('too much') }, { a: 'tanto', b: T('so much') }, { a: 'alcuni', b: T('some') }], answer: [0, 1, 2, 3], explanation: T('The first three agree with the noun, like {molto}.') },
  ],
};
