import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Possessives'),
  subtitle: T('mi Padre, Padre nuestro, lo tuyo'),
  section: T('Pronouns'),
  bibleRef: ['MAT.6.9', 'JHN.20.28', 'JHN.20.17', 'MAT.6.13'],
  body: C(`A possessive tells who something belongs to. Spanish has a short set, before the noun, and a long one, after it or alone.

## Before the noun

{mi} "my", {tu} "your", {su} "his, her, their, your", {nuestro} "our", {vuestro} "your", {su}: {mi casa} "my house". {mi}, {tu}, {su} change only in the plural: {mis hijos}. {nuestro} and {vuestro} change for gender too: {nuestra fe}.

## It agrees with the thing

In {sus hijos} "his children", the {-s} is there because the children are several, not the father. No article goes before the short form: {mi casa}.

## After the noun

{mío}, {tuyo}, {suyo}, {nuestro}, {vuestro}: {hijo mío} "my son", {Padre nuestro} "our Father". This order sounds solemn or affectionate. After {ser} the long form is used too: {tuyo es el reino} "yours is the kingdom".

## Alone

With an article it stands for the noun: {el mío} "mine", {la tuya} "yours", {los suyos} "his own".

## Whose is su?

{su casa} can be his, her, their or your ({usted}) house. {suyo} has the same doubt. To be clear, say {la casa de él} "his house", {la casa de ella} "her house".`),
  vocab: [
    V('mi', 'mi', 'my'),
    V('tu', 'tu', 'your'),
    V('su', 'su', 'his, her, their, your'),
    V('nuestro', 'nuestro', 'our'),
    V('vuestro', 'vuestro', 'your (plural)'),
    V('mío', 'mío', 'mine'),
    V('tuyo', 'tuyo', 'yours'),
    V('suyo', 'suyo', 'his, hers, theirs, yours'),
    V('gloria', 'gloria', 'glory'),
    V('dueño', 'dueño', 'owner'),
  ],
  rules: [
    { n: '1', text: T('Before the noun, short form and no article: {mi casa}.') },
    { n: '2', text: T('After the noun, long form: {hijo mío}.') },
    { n: '3', text: T('The possessive agrees with the thing possessed: {sus hijos}.') },
  ],
  notes: [
    { label: T('Parts of the body'), text: T('With body and clothes the article is preferred when the owner is clear: {me lavo las manos} "I wash my hands".') },
  ],
  examples: [
    { text: '¡Señor mío, y Dios mío!', gloss: T('My Lord and my God!') },
    { text: 'Subo a mi Padre y a vuestro Padre', gloss: T('I am going up to my Father and your Father.') },
    { text: 'porque tuyo es el reino', gloss: T('For yours is the kingdom.') },
  ],
  tables: [
    { caption: T('The possessives'), head: [T('Owner'), T('Short'), T('Long')], rows: [['yo', 'mi, mis', 'mío, mía, míos, mías'], ['tú', 'tu, tus', 'tuyo, tuya, tuyos, tuyas'], ['él, ella, usted', 'su, sus', 'suyo, suya, suyos, suyas'], ['nosotros', 'nuestro, nuestra, nuestros, nuestras', 'nuestro, nuestra, nuestros, nuestras'], ['vosotros', 'vuestro, vuestra, vuestros, vuestras', 'vuestro, vuestra, vuestros, vuestras'], ['ellos, ustedes', 'su, sus', 'suyo, suya, suyos, suyas']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "my house"?'), options: [T('la mi casa'), T('mi casa'), T('mía casa')], answer: 1, explanation: T('The short form goes before the noun, without an article. {mía} would go after: {casa mía}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with the possessive of {nosotros}: "___ madre".'), answer: 'nuestra', hint: T('Look at the gender of {madre}.'), explanation: T('This possessive changes for gender, and {madre} is feminine.') },
    { kind: 'choose', prompt: T('Which phrase says for certain that the house is a woman\'s?'), options: [T('su casa'), T('la casa de ella'), T('la casa suya')], answer: 1, explanation: T('{su} and {suya} fit several owners. {casa} is feminine, but that says nothing about the owner.') },
    { kind: 'match', prompt: T('Match the short form with the long one.'), pairs: [{ a: 'mi hijo', b: 'hijo mío' }, { a: 'tu hijo', b: 'hijo tuyo' }, { a: 'su hijo', b: 'hijo suyo' }, { a: 'nuestro hijo', b: 'hijo nuestro' }], answer: [0, 1, 2, 3], explanation: T('The place changes and, in the first three, so does the form.') },
  ],
};
