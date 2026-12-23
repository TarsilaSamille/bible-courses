import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Verbs that split'),
  subtitle: T('turn off the light, turn it off'),
  section: T('The verb'),
  bibleRef: ['JHN.11.39', 'JHN.2.19', 'JHN.10.18'],
  body: C(`Some pairs of verb + particle let the object come in the middle. Others do not.

## The ones that split

If the object is a noun, there are two orders: {turn off the light} or {turn the light off}.

If the object is a pronoun, it goes in the middle: {turn it off}. The order {turn off it} is wrong.

So it is with {put on}, {take off}, {pick up}, {take away} "remove", {give back} "return", {throw away} "get rid of", {write down} "put on paper".

## The ones that do not split

In {look for}, {look after} and {get into}, the second word is a preposition, and the object comes after it, even a pronoun: {look after them} "take care of them", {look for it}.

## No object

{get up}, {go on} and {sit down} have no object: {he sat down} "he took a seat".

## Three words

{look forward to} "wait for with joy", {put up with} "bear", {get along with} "be on good terms with". The object goes at the end: {we put up with it}. After {look forward to}, the next verb takes {-ing}: {I look forward to seeing you}.`),
  vocab: [
    V('turn off', 'turn off', 'to stop a light or machine'),
    V('turn on', 'turn on', 'to start a light or machine'),
    V('take away', 'take away', 'to remove'),
    V('pick up', 'pick up', 'to lift from a surface'),
    V('give back', 'give back', 'to return something'),
    V('throw away', 'throw away', 'to get rid of'),
    V('write down', 'write down', 'to put on paper'),
    V('raise up', 'raise up', 'to lift, to make stand again'),
    V('look forward to', 'look forward to', 'to wait for with joy'),
    V('stone', 'stone', 'hard piece of rock'),
  ],
  rules: [
    { n: '1', text: T('Noun: before or after the particle. Pronoun: in the middle.') },
    { n: '2', text: T('{look for} and {look after} do not split: {look after them}.') },
    { n: '3', text: T('Three words: the object goes at the end.') },
  ],
  notes: [
    { label: T('In the KJV too'), text: T('In John 2:19 we read {I will raise it up}: the pronoun {it} stands in the middle, as today. In John 11:39, {Take ye away the stone}, the noun comes after the particle, and {ye} is the subject of the command.') },
  ],
  examples: [
    { text: 'Take ye away the stone', gloss: T('Remove the stone.') },
    { text: 'Destroy this temple, and in three days I will raise it up', gloss: T('Pull this temple down, and I will make it stand again in three days.') },
    { text: 'but I lay it down of myself', gloss: T('I give it up freely, by my own choice.') },
    { text: 'Your coat is on the floor; pick it up.', gloss: T('Lift your coat from the floor.') },
  ],
  tables: [
    { caption: T('Where the object goes'), head: [T('Type'), T('With a noun'), T('With a pronoun')], rows: [[T('splits'), 'turn off the light, turn the light off', 'turn it off'], [T('does not split'), 'look after the children', 'look after them'], [T('three words'), 'put up with the noise', 'put up with it']] },
  ],
  exercise: { kind: 'choose', prompt: T('The light is on. You tell someone to stop it:'), options: [T('Turn off it.'), T('Turn off the it.'), T('Turn it off.')], answer: 2, explanation: T('The pronoun stands between the verb and the particle.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Take your coat ___; it is warm here" (the opposite of {put on}).'), answer: 'off', hint: T('The particle that shows removal.'), explanation: T('{take off} splits, and the noun {coat} can go in the middle.') },
    { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('She looks them after.'), T('She looks after to them.'), T('She looks after them.')], answer: 2, explanation: T('In {look after} the object comes after the preposition.') },
    { kind: 'match', prompt: T('Match the verb with its meaning.'), pairs: [{ a: 'give back', b: T('return') }, { a: 'write down', b: T('put on paper') }, { a: 'throw away', b: T('get rid of') }, { a: 'put up with', b: T('bear') }], answer: [0, 1, 2, 3], explanation: T('The meaning comes from the whole, not from each word.') },
  ],
};
