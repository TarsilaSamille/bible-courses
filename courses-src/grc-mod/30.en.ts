import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Prepositions'),
  subtitle: T('στο σπίτι, με τον Πέτρο, για εσένα'),
  section: T('The sentence'),
  bibleRef: ['MAT.28.20'],
  body: C(`The common prepositions take the accusative. They are few and do a lot of work.

## The five main ones

{σε} "in, at, to": {στο σπίτι}. {από} "from, by": {από την πόλη}. {με} "with": {με τον Πέτρο}. {για} "for, about": {για τον κόσμο}. {χωρίς} "without": {χωρίς φόβο}.

## Others

{προς} "towards", {μέχρι} "until, as far as", {μετά} "after", {πριν} "before". The last two often come with {από}: {μετά από τρεις μέρες} "after three days".

## Combinations of place

An adverb plus {σε} or {από} gives the exact place: {μέσα σε} "inside", {πάνω σε} "on", {κοντά σε} "near", {μπροστά σε} "in front of"; {κάτω από} "under", {πίσω από} "behind". {Το βιβλίο είναι πάνω στο κρεβάτι} "the book is on the bed".

## Together

"With" a person is reinforced by {μαζί}: {μαζί με τον Παύλο} "together with Paul". With a pronoun, use the short one: {μαζί μου} "with me", {μαζί σας} "with you", {κοντά μας} "near us".`),
  vocab: [
    V('προς', 'προς', 'towards'),
    V('μέχρι', 'μέχρι', 'until, as far as'),
    V('μετά', 'μετά', 'after'),
    V('πριν', 'πριν', 'before'),
    V('πάνω', 'πάνω', 'on, above'),
    V('κάτω', 'κάτω', 'under, below'),
    V('πίσω', 'πίσω', 'behind'),
    V('μπροστά', 'μπροστά', 'in front'),
    V('βουνό', 'βουνό', 'mountain'),
    V('θάλασσα', 'θάλασσα', 'sea'),
  ],
  rules: [
    { n: '1', text: T('Common preposition + accusative: {με τον φίλο μου}.') },
    { n: '2', text: T('Adverb + {σε} or {από}: {πάνω στο βουνό}, {κάτω από τη γη}.') },
    { n: '3', text: T('Adverb + short pronoun: {μαζί μου}, {κοντά σου}.') },
  ],
  notes: [
    { label: T('Fewer cases than before'), text: T('In the New Testament a preposition could take the genitive, dative or accusative, sometimes with different meanings: {μετά} with the genitive was "with". Today "with" is {με}, and {μετά} has kept the meaning "after".') },
  ],
  examples: [
    { text: 'ἐγὼ μεθ’ ὑμῶν εἰμι πάσας τὰς ἡμέρας', translit: 'eghó meth imón imi pásas tas iméras', gloss: T('Ancient Greek: I am with you all the days.') },
    { text: 'Εγώ είμαι μαζί σας κάθε μέρα.', translit: 'eghó íme mazí sas káthe méra', gloss: T('Today\'s Greek: I am with you every day.') },
    { text: 'Ο Ιησούς ανέβηκε στο βουνό με τους μαθητές του.', translit: 'o iisús anévike sto vunó me tus mathités tu', gloss: T('Jesus went up the mountain with his disciples.') },
  ],
  tables: [
    { caption: T('Prepositions'), head: [T('Preposition'), T('Meaning'), T('Example')], rows: [['σε', T('in, at, to'), 'στην πόλη'], ['από', T('from, by'), 'από τον ουρανό'], ['με', T('with'), 'με τα παιδιά'], ['για', T('for, about'), 'για την ειρήνη'], ['χωρίς', T('without'), 'χωρίς νερό'], ['μέχρι', T('until'), 'μέχρι το πρωί']] },
  ],
  exercise: { kind: 'choose', prompt: T('"With my brother" is:'), options: [T('με τον αδελφό μου'), T('με ο αδελφός μου'), T('με του αδελφού μου')], answer: 0, explanation: T('{με} takes the accusative: {τον αδελφό}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in "without": "___ αγάπη δεν μπορούμε να ζήσουμε" ("without love we cannot live").'), answer: ['χωρίς', 'δίχως'], hint: T('The opposite of "with".'), explanation: T('{χωρίς} is the common word for "without".') },
    { kind: 'choose', prompt: T('"The book is on the table" begins with {Το βιβλίο είναι}. How does it go on?'), options: [T('πάνω στο τραπέζι'), T('κάτω από το τραπέζι'), T('μακριά από το τραπέζι')], answer: 0, explanation: T('{πάνω σε} is "on"; {κάτω από} is "under", and {μακριά από} is "far from".') },
    { kind: 'match', prompt: T('Match the opposites.'), pairs: [{ a: 'με', b: 'χωρίς' }, { a: 'πριν', b: 'μετά' }, { a: 'πάνω σε', b: 'κάτω από' }, { a: 'μπροστά σε', b: 'πίσω από' }], answer: [0, 1, 2, 3], explanation: T('Notice that "on" and "in front" go with {σε}, "under" and "behind" with {από}.') },
  ],
};
