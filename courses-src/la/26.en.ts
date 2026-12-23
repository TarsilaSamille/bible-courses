import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('The adverb'),
  subtitle: T('bene, vere, fortiter, hodie'),
  section: T('Adverbs and particles'),
  bibleRef: ['JHN.4.17', 'MAT.27.54', 'PHP.4.4', 'REV.22.20'],
  body: C(`The adverb says how, when or where something happens. It has no gender, number or case, so it agrees with nothing.

## From adjective to adverb

Adjectives in {-us}, {-a}, {-um} usually change the ending to {-e}: {verus}, {vere} "truly"; {sanctus}, {sancte}. Third-declension adjectives use {-iter}, or {-er} after {-nt-}: {fortis}, {fortiter} "strongly"; {sapiens}, {sapienter} "wisely".

## The irregular ones

{bonus} gives {bene} "well", {malus} gives {male} "badly", {facilis} gives {facile} "easily", {multus} gives {multum} "much".

## More and most

The comparative of the adverb is the neuter of the adjective: {fortius} "more strongly", {melius} "better". The superlative ends in {-e}: {fortissime}.

## Time

{hodie} "today", {heri} "yesterday", {cras} "tomorrow", {nunc} "now", {semper} "always", {cito} "soon, quickly".

## Place

Latin separates three questions: {ubi} "where", {quo} "where to", {unde} "where from". The answers match: {hic} "here", {huc} "to here", {hinc} "from here".`),
  vocab: [
    V('bene', 'bene', 'well'),
    V('male', 'male', 'badly'),
    V('vere', 'vere', 'truly'),
    V('semper', 'semper', 'always'),
    V('cito', 'cito', 'soon, quickly'),
    V('heri', 'heri', 'yesterday'),
    V('cras', 'cras', 'tomorrow'),
    V('ubi', 'ubi', 'where'),
    V('unde', 'unde', 'from where'),
    V('huc', 'huc', 'to here'),
    V('valde', 'valde', 'very, greatly'),
    V('sapiens', 'sapiens', 'wise (gen. sapientis)'),
  ],
  rules: [
    { n: '1', text: T('1st and 2nd declension adjective: adverb in {-e}. 3rd: in {-iter} or {-nter}.') },
    { n: '2', text: T('Comparative of the adverb: {-ius}. Superlative: {-issime}.') },
    { n: '3', text: T('{ubi} where, {quo} where to, {unde} where from.') },
  ],
  notes: [
    { label: T('Adverb or adjective'), text: T('{melius} can be "better" as a neuter adjective ({verbum melius} "a better word") or as an adverb ({melius facit} "he does it better"). See whether it goes with a noun or a verb.') },
  ],
  examples: [
    { text: 'Bene dixisti, quia non habeo virum', gloss: T('You have said well: I have no husband.') },
    { text: 'Vere Filius Dei erat iste.', gloss: T('Truly this was the Son of God.') },
    { text: 'Gaudete in Domino semper', gloss: T('Rejoice in the Lord always.') },
    { text: 'Etiam venio cito', gloss: T('Yes, I am coming soon.') },
  ],
  tables: [
    { caption: T('From adjective to adverb'), head: [T('Adjective'), T('Adverb'), T('Comparative'), T('Superlative')], rows: [['verus', 'vere', 'verius', 'verissime'], ['fortis', 'fortiter', 'fortius', 'fortissime'], ['sapiens', 'sapienter', 'sapientius', 'sapientissime'], ['bonus', 'bene', 'melius', 'optime'], ['malus', 'male', 'pejus', 'pessime'], ['multus', 'multum', 'plus', 'plurimum']] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the adverb from {fortis}?'), options: [T('fortis'), T('fortem'), T('fortiter')], answer: 2, explanation: T('Third-declension adjectives form the adverb with {-iter}. {fortem} is accusative.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Servus ___ fecit" ("the servant did it badly"; from {malus}).'), answer: 'male', hint: T('It is an adverb and does not change with the subject.'), explanation: T('The adverb of {malus} is {male}, just as that of {bonus} is {bene}.') },
    { kind: 'choose', prompt: T('"Where are you going?" is:'), options: [T('Ubi vadis?'), T('Unde vadis?'), T('Quo vadis?')], answer: 2, explanation: T('Movement to a place calls for {quo}. {ubi} is "where", at rest, and {unde} is "where from".') },
    { kind: 'match', prompt: T('Match the adverb with its meaning.'), pairs: [{ a: 'heri', b: T('yesterday') }, { a: 'hodie', b: T('today') }, { a: 'cras', b: T('tomorrow') }, { a: 'semper', b: T('always') }], answer: [0, 1, 2, 3], explanation: T('They are adverbs of time and have a single form.') },
  ],
};
