import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Combined pronouns, ci and ne'),
  subtitle: T('me lo, te ne, glielo'),
  section: T('Pronouns and the passive'),
  bibleRef: ['LUK.15.16', 'MAT.7.11'],
  body: C(`When two pronouns meet, the person comes first and the thing second.

## me lo, te lo

{mi}, {ti}, {ci}, {vi} change {i} to {e}: {me lo dai} "you give it to me", {ve lo dico} "I tell you this", {ce la mostra} "he shows it to us".

## glielo

{gli} "to him" and {le} "to her" become one form, {glie-}, joined to the second: {glielo do} "I give it to him" or "to her". In current usage it also serves for "to them".

## ne

{ne} is "of it, of them, about it": {ne parlo} "I talk about it". With a quantity it is compulsory: {quanti figli hai? Ne ho due} "how many children do you have? I have two".

## ci

Besides "us", {ci} is "there, in it": {ci vado} "I am going there", {ci credo} "I believe in it".

## Reflexives

{mi alzo}, {ti alzi}, {si alza}, {ci alziamo}, {vi alzate}, {si alzano}: "I get up, you get up" and so on.`),
  vocab: [
    V('dare', 'dare', 'to give'),
    V('mostrare', 'mostrare', 'to show'),
    V('domandare', 'domandare', 'to ask'),
    V('due', 'due', 'two'),
    V('figlio', 'figlio', 'son'),
    V('quanto', 'quanto', 'how much'),
    V('nessuno', 'nessuno', 'no one'),
    V('ne', 'ne', 'of it, of them'),
    V('dono', 'dono', 'gift'),
  ],
  rules: [
    { n: '1', text: T('Person before thing: {me lo}, {te la}, {ce li}, {ve le}.') },
    { n: '2', text: T('{gli} or {le} + {lo} = {glielo}, one word.') },
    { n: '3', text: T('A number or quantity on its own requires {ne}.') },
  ],
  notes: [
    { label: T('With infinitive and command'), text: T('Both attach at the end: {dirmelo} "to tell me so", {dimmelo!} "tell me so!", {datecelo!} "give it to us!".') },
  ],
  examples: [
    { text: 'ma nessuno gliene dava', gloss: T('But no one gave him any.') },
    { text: 'darà cose buone a quelli che gliele domandano', gloss: T('He will give good things to those who ask him for them.') },
    { text: 'Quanti figli hai? Ne ho tre.', gloss: T('How many children do you have? I have three.') },
  ],
  tables: [
    { caption: T('Combinations'), head: [T('Person'), 'lo', 'la', 'li', 'le', 'ne'], rows: [['mi', 'me lo', 'me la', 'me li', 'me le', 'me ne'], ['ti', 'te lo', 'te la', 'te li', 'te le', 'te ne'], ['gli, le', 'glielo', 'gliela', 'glieli', 'gliele', 'gliene'], ['ci', 'ce lo', 'ce la', 'ce li', 'ce le', 'ce ne'], ['vi', 've lo', 've la', 've li', 've le', 've ne']] },
  ],
  exercise: { kind: 'choose', prompt: T('"I tell you this" is:'), options: [T('Te lo dico'), T('Ti lo dico'), T('Lo ti dico')], answer: 0, explanation: T('{ti} becomes {te} before another pronoun, and the person comes first.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Quanti libri hai? ___ ho cinque".'), answer: 'Ne', hint: T('"Of them".'), explanation: T('When the noun is not repeated after the number, {ne} comes in.') },
    { kind: 'choose', prompt: T('{gliele} in Matthew 7:11 joins:'), options: [T('to him + the things'), T('to her + the father'), T('to us + the things')], answer: 0, explanation: T('{gli} "to him", the Father, and {le} "them", {cose buone}.') },
    { kind: 'match', prompt: T('Match the Italian with its meaning.'), pairs: [{ a: 'ci vado', b: T('I am going there') }, { a: 'ne parlo', b: T('I talk about it') }, { a: 'ci credo', b: T('I believe in it') }, { a: 'glielo do', b: T('I give it to him') }], answer: [0, 1, 2, 3], explanation: T('{ci} answers "where, in what"; {ne}, "of what".') },
  ],
};
