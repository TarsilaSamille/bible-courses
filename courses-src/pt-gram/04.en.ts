import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('Pronoun, numeral and verb'),
  subtitle: T('ele, dois filhos, disse'),
  section: T('Words and word classes'),
  bibleRef: ['LUK.15.11', 'JHN.14.6', 'JHN.1.5'],
  body: C(`A pronoun stands in place of a noun or goes with it, a numeral counts and a verb says what happens.

## The pronoun

The personal pronoun shows who speaks, who is spoken to and who is spoken about: {eu} "I", {tu} "you", {ele} "he". Those are the subject forms. The others complete the verb: {me} "me", {te} "you", {o} "him", {lhe} "to him". There are also the possessive, {meu} "my", {teu} "your"; the demonstrative, {este} "this", {aquele} "that"; the indefinite, {ninguém} "nobody", {tudo} "everything"; the interrogative, {quem?} "who?"; and the relative, {que} "who, which", which refers back to a noun: {o homem que crê} "the man who believes".

## The numeral

A cardinal counts: {dois filhos} "two sons". An ordinal gives the order: {o primeiro dia} "the first day". A multiplicative multiplies, {o dobro} "double", and a fractional divides, {a metade} "half".

## The verb

It shows an action, {correr} "to run", a state, {ser} "to be", or weather, {chover} "to rain". It is the class that varies most: {digo} "I say", {disseste} "you said" and {dirão} "they will say" are forms of {dizer}, with different persons and tenses.`),
  vocab: [
    V('pronome', 'pronome', 'pronoun'),
    V('numeral', 'numeral', 'numeral'),
    V('verbo', 'verbo', 'verb'),
    V('ninguém', 'ninguém', 'nobody'),
    V('filhos', 'filho', 'sons, children'),
    V('resplandece', 'resplandecer', 'shines'),
    V('trevas', 'trevas', 'darkness'),
    V('dizer', 'dizer', 'to say'),
    V('primeiro', 'primeiro', 'first'),
  ],
  rules: [
    { n: '1', text: T('A pronoun goes with the noun ({meu pai} "my father") or replaces it ({ele}).') },
    { n: '2', text: T('A cardinal counts; an ordinal puts in order.') },
    { n: '3', text: T('The verb varies in person, number, tense and mood.') },
  ],
  notes: [
    { label: T('{a}: article or pronoun?'), text: T('When it goes with a noun and agrees with it, it is an article: {a luz} "the light". Next to a verb, in place of a noun, it is a pronoun: {as trevas não a compreenderam} "the darkness did not understand it". The same is true of {o}.') },
  ],
  examples: [
    { text: 'Um certo homem tinha dois filhos', gloss: T('A certain man had two sons. "Dois" is a cardinal numeral; "tinha" is the verb.') },
    { text: 'Ninguém vem ao Pai senão por mim', gloss: T('No one comes to the Father except through me. "Ninguém" is an indefinite pronoun; "mim" is a personal pronoun.') },
    { text: 'a luz resplandece nas trevas, e as trevas não a compreenderam', gloss: T('The light shines in the darkness, and the darkness did not understand it. The last "a" is a pronoun and refers back to "a luz".') },
  ],
  tables: [
    { caption: T('Personal pronouns'), head: [T('Person'), T('Subject'), T('Object')], rows: [[T('1st singular'), 'eu', 'me, mim'], [T('2nd singular'), 'tu', 'te, ti'], [T('3rd singular'), 'ele, ela', 'o, a, lhe'], [T('1st plural'), 'nós', 'nos'], [T('2nd plural'), 'vós', 'vos'], [T('3rd plural'), 'eles, elas', 'os, as, lhes']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {as trevas não a compreenderam}, {a} is:'), options: [T('an article'), T('a pronoun'), T('a numeral')], answer: 1, explanation: T('It stands next to the verb and in place of {a luz}.') },
  exercises: [
    { kind: 'fill', prompt: T('Replace {o filho} with a pronoun: {o pai beijou o filho} "the father kissed the son", "o pai ___ beijou".'), answer: 'o', hint: T('Masculine singular; it completes the verb without a preposition.'), explanation: T('The pronoun {o} refers back to {o filho} and completes {beijou}.') },
    { kind: 'choose', prompt: T('In {o primeiro dia}, {primeiro} is a numeral of this kind:'), options: [T('cardinal'), T('ordinal'), T('fractional')], answer: 1, explanation: T('It shows a place in an order. The cardinal would be {um}.') },
    { kind: 'match', prompt: T('Match the pronoun with its type.'), pairs: [{ a: 'ele', b: T('personal') }, { a: 'teu', b: T('possessive') }, { a: 'este', b: T('demonstrative') }, { a: 'ninguém', b: T('indefinite') }], answer: [0, 1, 2, 3], explanation: T('The possessive shows possession, the demonstrative points and the indefinite leaves the person vague.') },
  ],
};
