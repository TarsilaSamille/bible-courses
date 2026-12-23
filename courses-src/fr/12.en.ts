import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('To be and to have: être and avoir'),
  subtitle: T('je suis, tu es; j’ai, tu as'),
  section: T('Verbs'),
  bibleRef: ['MAT.5.14', 'PSA.23.4', 'JHN.14.2', 'ROM.12.20'],
  body: C(`These are the two most used verbs, and both are irregular. They also help to form the past and the passive.

## The pronoun is required

{je} "I", {tu} "you" to one person, {il} "he, it", {elle} "she, it", {nous} "we", {vous} "you" to several people, {ils} "they", {elles} "they" when all are feminine. As in English, the pronoun is not left out.

## être

{je suis}, {tu es}, {il est}, {nous sommes}, {vous êtes}, {ils sont}. It is "to be": {Dieu est amour} "God is love", {tu es avec moi} "you are with me".

## avoir

{j’ai}, {tu as}, {il a}, {nous avons}, {vous avez}, {ils ont}.

Where English says "I am", French uses {avoir} for hunger, thirst, fear and age: {j’ai faim}, {j’ai soif}, {j’ai peur}, {j’ai vingt ans} "I am twenty".

## There is and it is

{il y a} is both "there is" and "there are": {il y a un puits} "there is a well", {il y a plusieurs demeures} "there are several dwellings". {c’est} is "it is, this is": {c’est vrai} "it is true".`),
  vocab: [
    V('être', 'être', 'to be'),
    V('avoir', 'avoir', 'to have'),
    V('faim', 'faim', 'hunger'),
    V('soif', 'soif', 'thirst'),
    V('peur', 'peur', 'fear'),
    V('amour', 'amour', 'love'),
    V('demeure', 'demeure', 'dwelling'),
    V('plusieurs', 'plusieurs', 'several'),
    V('puits', 'puits', 'well'),
    V('ici', 'ici', 'here'),
  ],
  rules: [
    { n: '1', text: T('{être}: suis, es, est, sommes, êtes, sont.') },
    { n: '2', text: T('{avoir}: ai, as, a, avons, avez, ont.') },
    { n: '3', text: T('{il y a} does not change in the plural.') },
  ],
  notes: [
    { label: T('One sound decides'), text: T('{ils sont} "they are" has an "s" sound. {ils ont} "they have" has a "z" sound, because of the linking.') },
  ],
  examples: [
    { text: 'Vous êtes la lumière du monde', gloss: T('You are the light of the world.') },
    { text: 'car tu es avec moi', gloss: T('For you are with me.') },
    { text: 'Il y a plusieurs demeures dans la maison de mon Père', gloss: T('There are several dwellings in my Father\'s house.') },
    { text: 's’il a soif, donne-lui à boire', gloss: T('If he is thirsty, give him something to drink.') },
  ],
  tables: [
    { caption: T('être and avoir in the present'), head: [T('Person'), 'être', 'avoir'], rows: [['je, j’', 'suis', 'ai'], ['tu', 'es', 'as'], ['il, elle', 'est', 'a'], ['nous', 'sommes', 'avons'], ['vous', 'êtes', 'avez'], ['ils, elles', 'sont', 'ont']] },
  ],
  exercise: { kind: 'choose', prompt: T('"They have" is:'), options: [T('ils ont'), T('ils sont'), T('ils a')], answer: 0, explanation: T('{ont} is from {avoir}; {sont} is from {être}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Nous ___ enfants de Dieu" (être, present).'), answer: 'sommes', hint: T('"We are".'), explanation: T('{sommes} is the "we" form of {être}.') },
    { kind: 'choose', prompt: T('How do you say "I am hungry"?'), options: [T('J’ai faim'), T('Je suis faim'), T('Il y a faim')], answer: 0, explanation: T('Hunger, thirst, fear and age use {avoir}.') },
    { kind: 'match', prompt: T('Match the person with the verb.'), pairs: [{ a: 'je', b: 'suis' }, { a: 'tu', b: 'as' }, { a: 'nous', b: 'avons' }, { a: 'vous', b: 'êtes' }], answer: [0, 1, 2, 3], explanation: T('{suis} and {êtes} are from {être}; {as} and {avons} are from {avoir}.') },
  ],
};
