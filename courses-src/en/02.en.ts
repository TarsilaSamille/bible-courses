import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('The essential verbs: be, have, do'),
  subtitle: T('I am, he has, she does'),
  section: T('The verb'),
  bibleRef: ['JHN.14.6', 'JHN.3.36', '1JN.4.8'],
  body: C(`Three verbs hold English up: {be}, {have} and {do}. They have a meaning of their own and also help the other verbs.

## be

{I am}, {you are}, {he is}, {we are}, {they are}. {be} tells what someone is or where someone is: {God is love}, {he is here}. To deny it, just add {not}: {he is not here}.

Hunger, thirst, fear and age use {be}: {I am hungry} "I need food", {I am twenty} "my age is 20".

## have

{I have}, {you have}, {he has}, {we have}, {they have}. It speaks of what someone owns or is related to: {she has a son}.

## do

{I do}, {you do}, {he does}, {we do}, {they do}. It means to act: {do good} "act well towards others". To create something, use {make}: {make bread} "bake bread".

## The subject is stated

Many languages can say "is good" with no subject. In an English statement it is needed: {it is good}. {you} serves for one person and for several.

## The short forms

In speech and informal writing: {I'm}, {he's}, {they're}, {isn't}, {aren't}.`),
  vocab: [
    V('be', 'be', 'to exist; to be something or somewhere'),
    V('have', 'have', 'to own, to possess'),
    V('do', 'do', 'to act, to carry out'),
    V('make', 'make', 'to create, to produce'),
    V('go', 'go', 'to move away from here'),
    V('come', 'come', 'to move towards here'),
    V('say', 'say', 'to speak words'),
    V('give', 'give', 'to hand over freely'),
    V('life', 'life', 'being alive'),
    V('truth', 'truth', 'what is true'),
  ],
  rules: [
    { n: '1', text: T('{be}: {am} with {I}, {is} with {he, she, it}, {are} with the others.') },
    { n: '2', text: T('{have} becomes {has}, and {do} becomes {does}, with {he, she, it}.') },
    { n: '3', text: T('A statement needs its subject: {it is good}.') },
  ],
  notes: [
    { label: T('The older forms'), text: T('In the KJV, {thou} is "you" for one person and has its own verb forms: {thou art} is {you are}, {thou hast} is {you have}. {he hath} is the older form of {he has}.') },
  ],
  examples: [
    { text: 'I am the way, the truth, and the life', gloss: T('I am the road, what is true, and life itself.') },
    { text: 'for God is love', gloss: T('because God is love') },
    { text: 'He that believeth on the Son hath everlasting life', gloss: T('The one who believes in the Son has eternal life.') },
    { text: 'She is hungry, but she has bread.', gloss: T('She needs food, but there is bread in her hands.') },
  ],
  tables: [
    { caption: T('be, have and do in the present'), head: [T('Subject'), 'be', 'have', 'do'], rows: [['I', 'am', 'have', 'do'], ['you', 'are', 'have', 'do'], ['he, she, it', 'is', 'has', 'does'], ['we', 'are', 'have', 'do'], ['they', 'are', 'have', 'do']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say that you need food?'), options: [T('I have hungry.'), T('I do hungry.'), T('I am hungry.')], answer: 2, explanation: T('Hunger, thirst and fear use {be} with an adjective.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {have}: "He ___ two sons" (present).'), answer: 'has', hint: T('The subject is one man.'), explanation: T('With {he}, {she} and {it}, {have} becomes {has}.') },
    { kind: 'choose', prompt: T('Which sentence is complete?'), options: [T('Is good.'), T('It good.'), T('It is good.')], answer: 2, explanation: T('A statement needs the subject {it} and the verb {is}.') },
    { kind: 'match', prompt: T('Match the older form with today\'s form.'), pairs: [{ a: 'thou art', b: 'you are' }, { a: 'thou hast', b: 'you have' }, { a: 'he hath', b: 'he has' }], answer: [0, 1, 2], explanation: T('{art} comes from {be}; {hast} and {hath} come from {have}.') },
  ],
};
