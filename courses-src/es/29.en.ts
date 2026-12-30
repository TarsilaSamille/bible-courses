import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Someone, no one, nothing'),
  subtitle: T('nada me faltará, no hay nadie'),
  section: T('Pronouns'),
  bibleRef: ['PSA.23.1', 'PSA.23.4', 'REV.3.20', 'LUK.15.16'],
  body: C(`Indefinites speak of people and things without saying which.

## Pairs

{alguien} "someone" and {nadie} "no one" are for people. {algo} "something" and {nada} "nothing", for things. {alguno} "some, any" and {ninguno} "none" choose within a group.

## The short forms

Before a masculine singular noun: {algún día} "some day", {ningún hombre} "no man".

## Double negation

If the negative word comes after the verb, {no} is needed before it: {no veo a nadie} "I do not see anyone". Two negatives do not cancel out as in standard English. If it comes before the verb, there is no {no}: {nadie viene} "no one comes". The same goes for {nada}, {nunca}, {ninguno} and {tampoco} "neither".

## todo and cada

{todo} agrees and takes the article: {todo el pueblo} "all the people", {todos los días} "every day". Alone, {todo} is "everything". {cada} "each" does not change: {cada día}.

## alguno after the noun

In a negative sentence, {alguno} after the noun means "none", with more force: {No temeré mal alguno} "I will fear no evil at all".`),
  vocab: [
    V('alguien', 'alguien', 'someone'),
    V('nadie', 'nadie', 'no one'),
    V('algo', 'algo', 'something'),
    V('nada', 'nada', 'nothing'),
    V('alguno', 'alguno', 'some, any'),
    V('ninguno', 'ninguno', 'none, no'),
    V('todo', 'todo', 'all, everything'),
    V('cada', 'cada', 'each'),
    V('tampoco', 'tampoco', 'neither'),
    V('mal', 'mal', 'evil'),
  ],
  rules: [
    { n: '1', text: T('Negative after the verb: with {no}. Before the verb: without {no}.') },
    { n: '2', text: T('{algún}, {ningún} before a masculine singular.') },
    { n: '3', text: T('{todo} + article + noun: {todos los días}.') },
  ],
  notes: [
    { label: T('nadie with a'), text: T('{alguien} and {nadie} are people, so they take the {a} when they receive the action: {no veo a nadie}, {llama a alguien} "call someone".') },
  ],
  examples: [
    { text: 'si alguno oye mi voz y abre la puerta, entraré a él', gloss: T('If anyone hears my voice and opens the door, I will come in to him.') },
    { text: 'No temeré mal alguno', gloss: T('I will fear no evil at all.') },
    { text: 'pero nadie le daba', gloss: T('But no one gave him anything.') },
  ],
  tables: [
    { caption: T('Affirming and denying'), head: [T('About'), T('Affirmative'), T('Negative')], rows: [[T('people'), 'alguien', 'nadie'], [T('things'), 'algo', 'nada'], [T('one of a group'), 'alguno', 'ninguno'], [T('time'), 'siempre', 'nunca'], [T('also'), 'también', 'tampoco']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('Veo a nadie'), T('Nadie no veo'), T('No veo a nadie')], answer: 2, explanation: T('{nadie} comes after the verb, so {no} is needed before it.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with the short form of {ninguno}: "___ hombre".'), answer: 'ningún', hint: T('The last vowel drops.'), explanation: T('Before a masculine singular noun, {ninguno} becomes {ningún}, with an accent.') },
    { kind: 'choose', prompt: T('{No temeré mal alguno} means:'), options: [T('I will fear some evil'), T('I will not fear one evil, but I will others'), T('I will fear no evil')], answer: 2, explanation: T('After the noun, in a negative sentence, {alguno} means {ninguno}.') },
    { kind: 'match', prompt: T('Match the opposites.'), pairs: [{ a: 'alguien', b: 'nadie' }, { a: 'todo', b: 'nada' }, { a: 'alguno', b: 'ninguno' }, { a: 'también', b: 'tampoco' }], answer: [0, 1, 2, 3], explanation: T('{nadie} negates people, {nada} negates things, {ninguno} negates within a group.') },
  ],
};
