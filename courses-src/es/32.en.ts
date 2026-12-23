import { C, T, V } from '../shared.mts';

export default {
  id: 32,
  title: T('The main sentence'),
  subtitle: T('Dijo Dios; no vino, sino que; me gusta'),
  section: T('Numbers and the sentence'),
  bibleRef: ['JHN.3.3', 'MRK.10.45', '1JN.4.8'],
  body: C(`A simple sentence has a conjugated verb and, often, a subject, the one it is about.

## The order

The most common is subject, verb, object: {Dios ama al mundo}. But the subject can come after the verb, especially with {venir}, {llegar} and in the speech lines of a story: {Vino una mujer} "a woman came", {Dijo Dios} "God said". The verb agrees with it in the same way.

## No subject in sight

The verb ending is enough: {creo} "I believe". {hay} and weather verbs have no subject, where English needs "there" or "it": {hay luz}, {llueve} "it is raining".

## Asking

The words can be the same: {¿Viene Pedro?}, {¿Pedro viene?}. The mark {¿} announces the question.

## pero and sino

Both are "but". {pero} adds a contrast: {es pobre, pero alegre} "he is poor but cheerful". {sino} corrects what was denied: {no es pobre, sino rico} "he is not poor but rich". Before a conjugated verb, {sino que}: {no duerme, sino que ora}.

## Liking

In {me gusta el pan} "I like bread", the subject is {el pan}: "bread pleases me". So the verb agrees with the thing: {me gustan los libros}.`),
  vocab: [
    V('pero', 'pero', 'but'),
    V('sino', 'sino', 'but rather'),
    V('gustar', 'gustar', 'to please, to like'),
    V('rico', 'rico', 'rich'),
    V('solo', 'solo', 'alone; only'),
    V('también', 'también', 'also'),
    V('llover', 'llover', 'to rain'),
    V('nacer', 'nacer', 'to be born'),
    V('rescate', 'rescate', 'ransom'),
    V('o', 'o', 'or'),
  ],
  rules: [
    { n: '1', text: T('The verb agrees with the subject, before or after it.') },
    { n: '2', text: T('{no} … {sino}: corrects. {pero}: contrasts.') },
    { n: '3', text: T('{me gusta} + singular; {me gustan} + plural.') },
  ],
  notes: [
    { label: T('y and o change'), text: T('Before the sound "ee", {y} becomes {e}: {padre e hijo} "father and son". Before the sound "o", {o} becomes {u}: {siete u ocho} "seven or eight".') },
  ],
  examples: [
    { text: 'Respondió Jesús y le dijo', gloss: T('Jesus answered and said to him.') },
    { text: 'no vino para ser servido, sino para servir', gloss: T('He did not come to be served, but to serve.') },
    { text: 'porque Dios es amor', gloss: T('For God is love.') },
  ],
  tables: [
    { caption: T('pero or sino'), head: [T('Form'), T('What it does'), T('Example')], rows: [['pero', T('adds a contrast'), 'Es joven, pero fuerte'], ['sino', T('replaces one idea with another'), 'No es joven, sino viejo'], ['sino que', T('the same, with a verb'), 'No canta, sino que llora']] },
  ],
  exercise: { kind: 'choose', prompt: T('Fill in: {No es lunes, ___ martes}.'), options: [T('pero'), T('y'), T('sino')], answer: 2, explanation: T('One day is denied and the right one takes its place: that is the job of {sino}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {gustar}, present: "Me ___ los libros".'), answer: 'gustan', hint: T('The subject comes after.'), explanation: T('What pleases is the subject, and {los libros} is plural.') },
    { kind: 'choose', prompt: T('In {Vino una mujer de Samaria}, what is the subject?'), options: [T('there is no subject'), T('Samaria'), T('una mujer de Samaria')], answer: 2, explanation: T('The subject is the one who came, even though it appears after the verb.') },
    { kind: 'match', prompt: T('Match the verb with its subject.'), pairs: [{ a: 'Vino', b: 'una mujer' }, { a: 'Vinieron', b: 'dos mujeres' }, { a: 'Vine', b: 'yo' }, { a: 'Vinimos', b: 'nosotros' }], answer: [0, 1, 2, 3], explanation: T('The verb agrees with the subject even when it comes first.') },
  ],
};
