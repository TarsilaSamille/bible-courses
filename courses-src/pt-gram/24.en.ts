import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('Figures of speech'),
  subtitle: T('Eu sou a videira, vós, as varas'),
  section: T('Meaning and subordinate clauses'),
  bibleRef: ['PSA.42.1', 'JHN.15.5', 'MRK.4.41'],
  body: C(`A figure of speech uses a word or sentence in a less common way to give force to what is said. The Bible has many, above all in its poetry.

## Comparing

A simile has a word that links the two sides, such as {como} "like": {ele é forte como um leão} "he is strong like a lion". A metaphor says one thing is another, without that word: {Eu sou a videira} "I am the vine".

## Swapping or giving life

Metonymy uses one name for another related to it: {ler Isaías} "to read Isaiah" is to read his book. Personification gives human action to things: {o vento obedece} "the wind obeys".

## Opposing and exaggerating

Antithesis brings opposites together: {a luz e as trevas} "the light and the darkness". Hyperbole exaggerates: {chorei rios de lágrimas} "I wept rivers of tears".

## Repeating and leaving out

Anaphora repeats the beginning: {tudo crê, tudo espera} "it believes all things, it hopes all things". Ellipsis leaves out what is understood. In {eu sou a videira, vós, as varas} "I am the vine, you the branches", {sois} "are" is missing; when the verb has appeared before, this is also called zeugma.`),
  vocab: [
    V('comparação', 'comparação', 'simile'),
    V('metáfora', 'metáfora', 'metaphor'),
    V('antítese', 'antítese', 'antithesis'),
    V('hipérbole', 'hipérbole', 'hyperbole'),
    V('videira', 'videira', 'vine'),
    V('varas', 'vara', 'branches'),
    V('cervo', 'cervo', 'deer'),
    V('suspira', 'suspirar', 'sighs, longs'),
    V('lágrima', 'lágrima', 'tear'),
  ],
  rules: [
    { n: '1', text: T('With {como}: simile. Without it: metaphor.') },
    { n: '2', text: T('Anaphora repeats the beginning; ellipsis leaves out what is understood.') },
    { n: '3', text: T('First say which figure it is; then what it highlights.') },
  ],
  notes: [
    { label: T('The two sides of a comparison'), text: T('In {como o cervo brama} "as the deer cries", the psalm compares the longing of the soul with the animal\'s thirst. Ask each time what the two sides share: here, the lack that is felt.') },
  ],
  examples: [
    { text: 'Como o cervo brama pelas correntes das águas', gloss: T('As the deer cries for the streams of water. Simile: the word "como" links the two sides.') },
    { text: 'Eu sou a videira, vós, as varas', gloss: T('I am the vine, you the branches. Metaphor; in the second part "sois" is left out.') },
    { text: 'até o vento e o mar lhe obedecem', gloss: T('Even the wind and the sea obey him. Personification: wind and sea act like someone who hears an order.') },
  ],
  tables: [
    { caption: T('Some figures'), head: [T('Figure'), T('What it does'), T('Example')], rows: [[T('simile'), T('links with "como"'), 'forte como um leão'], [T('metaphor'), T('says one is the other'), 'Eu sou a porta.'], [T('metonymy'), T('uses one name for another'), 'ler Isaías'], [T('antithesis'), T('brings opposites together'), 'luz e trevas'], [T('anaphora'), T('repeats the beginning'), 'tudo crê, tudo espera']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Eu sou a porta} "I am the door" is:'), options: [T('a metaphor'), T('a simile'), T('a hyperbole')], answer: 0, explanation: T('It says one is the other, without {como}.') },
  exercises: [
    { kind: 'fill', prompt: T('In {vós, as varas}, the omitted form of the verb {ser} is ___.'), answer: 'sois', hint: T('Present tense, with the subject {vós}.'), explanation: T('With {eu} the verb was {sou}; with {vós} the form changes.') },
    { kind: 'choose', prompt: T('What figure is there in {ele é forte como um leão}?'), options: [T('simile'), T('metaphor'), T('antithesis')], answer: 0, explanation: T('The word {como} is there and links {ele} to {leão}.') },
    { kind: 'match', prompt: T('Match the example with the figure.'), pairs: [{ a: 'Tudo crê, tudo espera.', b: T('anaphora') }, { a: 'Chorei rios de lágrimas.', b: T('hyperbole') }, { a: 'O mar ouviu a ordem.', b: T('personification') }, { a: 'Passou da morte para a vida.', b: T('antithesis') }], answer: [0, 1, 2, 3], explanation: T('Repetition, exaggeration, human action given to a thing, and opposites brought together.') },
  ],
};
