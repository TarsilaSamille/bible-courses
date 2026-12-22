import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('To be and to have: essere and avere'),
  subtitle: T('sono, sei, è; ho, hai, ha'),
  section: T('Noun and verb'),
  bibleRef: ['JHN.8.12', 'JHN.14.6', 'PSA.23.4'],
  body: C(`These are the two most used verbs, and both are irregular.

## essere

{sono}, {sei}, {è}, {siamo}, {siete}, {sono}. It is "to be": {Dio è amore} "God is love", {tu sei con me} "you are with me". {sono} works for "I" and "they"; the context decides.

## avere

{ho}, {hai}, {ha}, {abbiamo}, {avete}, {hanno}. The {h} is silent. It only separates in writing {ha} "has" from {a} "to", and {hanno} from {anno} "year".

## Hunger, thirst, fear

Where English says "I am", Italian says "I have": {ho fame} "I am hungry", {ho sete} "I am thirsty", {ho paura} "I am afraid". Age too: {ho vent’anni} "I am twenty".

## C’è and ci sono

"There is" is {c’è} and "there are" is {ci sono}: {c’è luce} "there is light", {ci sono molte dimore} "there are many dwellings".`),
  vocab: [
    V('essere', 'essere', 'to be'),
    V('avere', 'avere', 'to have'),
    V('fame', 'fame', 'hunger'),
    V('sete', 'sete', 'thirst'),
    V('paura', 'paura', 'fear'),
    V('anno', 'anno', 'year'),
    V('mondo', 'mondo', 'world'),
    V('molto', 'molto', 'much, many'),
    V('dimora', 'dimora', 'dwelling'),
    V('verità', 'verità', 'truth'),
  ],
  rules: [
    { n: '1', text: T('{essere}: sono, sei, è, siamo, siete, sono.') },
    { n: '2', text: T('{avere}: ho, hai, ha, abbiamo, avete, hanno.') },
    { n: '3', text: T('"There is": {c’è} + singular; "there are": {ci sono} + plural.') },
  ],
  notes: [
    { label: T('è and e'), text: T('With an accent, {è} is the verb "is". Without it, {e} is "and". The accent changes the word.') },
  ],
  examples: [
    { text: 'Io sono la luce del mondo', gloss: T('I am the light of the world.') },
    { text: 'perché tu sei con me', gloss: T('For you are with me.') },
    { text: 'Nella casa del Padre mio ci sono molte dimore', gloss: T('In my Father\'s house there are many dwellings.') },
  ],
  tables: [
    { caption: T('essere and avere in the present'), head: [T('Person'), 'essere', 'avere'], rows: [['io', 'sono', 'ho'], ['tu', 'sei', 'hai'], ['lui, lei', 'è', 'ha'], ['noi', 'siamo', 'abbiamo'], ['voi', 'siete', 'avete'], ['loro', 'sono', 'hanno']] },
  ],
  exercise: { kind: 'choose', prompt: T('"They have" is:'), options: [T('hanno'), T('anno'), T('ha')], answer: 0, explanation: T('{hanno} has an h. {anno} without it is "year".') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Noi ___ figli di Dio" (essere, present).'), answer: 'siamo', hint: T('"We are".'), explanation: T('{siamo} is the "we" form of {essere}.') },
    { kind: 'choose', prompt: T('How do you say "I am thirsty"?'), options: [T('Ho sete'), T('Sono sete'), T('È sete')], answer: 0, explanation: T('Hunger, thirst, fear and age use {avere}.') },
    { kind: 'match', prompt: T('Match the Italian with its meaning.'), pairs: [{ a: 'c’è', b: T('there is') }, { a: 'ci sono', b: T('there are') }, { a: 'ho paura', b: T('I am afraid') }, { a: 'è vero', b: T('it is true') }], answer: [0, 1, 2, 3], explanation: T('{c’è} is {ci} + {è}: the verb agrees with what exists.') },
  ],
};
