import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('The pronoun before and after the verb'),
  subtitle: T('me viu, viu-me, para vê-lo'),
  section: T('Pronouns'),
  bibleRef: ['JHN.1.11', 'JHN.14.6', 'JHN.14.2', 'LUK.15.20', 'LUK.15.22'],
  body: C(`The small pronouns go with the verb: {me} "me", {te} "you", {se} "himself, itself", {o} "him, it", {a} "her, it", {lhe} "to him, to her", {nos} "us", {vos} "you" plural, {os}, {as} "them", {lhes} "to them".

## o or lhe

{o} and {a} receive the action directly: {viu-o} "saw him". {lhe} is "to him, to her": {disse-lhe} "said to him". {me}, {te}, {nos}, {vos} serve both uses.

## After the verb

In formal writing the pronoun does not open the sentence: {Disse-lhe Jesus} "Jesus said to him". The hyphen ties it to the verb.

## Before the verb

{não}, {nunca} "never", {que}, {quem}, {quando} and {se} pull the pronoun in front: {não o receberam} "did not receive him", {quem me segue} "whoever follows me". In Brazil the pronoun in front is the most natural even without those words, and speech even starts with it: {Me dá um pão} "give me a loaf".

## lo and no

After {-r}, {-s} and {-z}, that letter drops and {o} becomes {lo}: {amar} + {o} gives {amá-lo} "to love him". After a nasal sound it becomes {no}: {levaram-no} "they took him".

## Two pronouns together

The older Bible fuses two: {vo-lo} is {vos} + {o}, "it to you"; {lho} is {lhe} + {o}, "it to him".`),
  vocab: [
    V('o', 'o', 'him, it'),
    V('lhes', 'lhe', 'to them'),
    V('comigo', 'comigo', 'with me'),
    V('contigo', 'contigo', 'with you'),
    V('consigo', 'consigo', 'with himself, with them'),
    V('conosco', 'conosco', 'with us'),
    V('beijou', 'beijar', 'kissed'),
    V('ninguém', 'ninguém', 'no one'),
    V('nunca', 'nunca', 'never'),
    V('levar', 'levar', 'to take'),
  ],
  rules: [
    { n: '1', text: T('{o}, {a} for the direct object; {lhe} for "to him, to her".') },
    { n: '2', text: T('In formal writing, a sentence does not start with a small pronoun.') },
    { n: '3', text: T('Negative word, {que}, {quem}, {quando}, {se}: pronoun first.') },
  ],
  notes: [
    { label: T('Vesti-lho'), text: T('In Luke 15:22 the father says {vesti-lho}: {vesti} is a command to {vós}, and {lho} is "to him" + "it". In today\'s Portuguese: {vistam nele} "put it on him".') },
  ],
  examples: [
    { text: 'os seus não o receberam', gloss: T('His own did not receive him.') },
    { text: 'Disse-lhe Jesus: Eu sou o caminho', gloss: T('Jesus said to him: I am the way.') },
    { text: 'eu vo-lo teria dito', gloss: T('I would have told you so.') },
    { text: 'e, correndo, lançou-se-lhe ao pescoço, e o beijou', gloss: T('And, running, he threw himself on his neck and kissed him.') },
  ],
  tables: [
    { caption: T('The small pronouns'), head: [T('Person'), T('Direct object'), T('"To someone"'), T('With "with"')], rows: [['eu', 'me', 'me', 'comigo'], ['tu', 'te', 'te', 'contigo'], ['ele, ela', 'o, a', 'lhe', 'com ele, com ela'], ['nós', 'nos', 'nos', 'conosco'], ['vós', 'vos', 'vos', 'convosco'], ['eles, elas', 'os, as', 'lhes', 'com eles, com elas']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence follows formal writing?'), options: [T('Ele não viu-o.'), T('Ele não o viu.'), T('O viu ele não.')], answer: 1, explanation: T('{não} pulls the pronoun in front of the verb.') },
  exercises: [
    { kind: 'fill', prompt: T('Replace {a Pedro} with a pronoun: "Jesus disse a Pedro" becomes "Jesus ___ disse".'), answer: 'lhe', hint: T('It is "to him".'), explanation: T('{a Pedro} answers "to whom?", so it is {lhe}.') },
    { kind: 'choose', prompt: T('{amar} + {o} gives:'), options: [T('amar-o'), T('amá-lo'), T('amá-no')], answer: 1, explanation: T('The {-r} drops and {o} becomes {lo}. The accent keeps the stress on the vowel.') },
    { kind: 'match', prompt: T('Match the pronoun with its meaning.'), pairs: [{ a: 'conosco', b: T('with us') }, { a: 'lhes', b: T('to them') }, { a: 'vo-lo', b: T('it to you') }, { a: 'lho', b: T('it to him') }], answer: [0, 1, 2, 3], explanation: T('The last two join two pronouns in one word.') },
  ],
};
