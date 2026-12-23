import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('The future and the conditional'),
  subtitle: T('faltará, vendré, daría'),
  section: T('Verbs'),
  bibleRef: ['PSA.23.1', 'MAT.22.39', 'JHN.4.10'],
  body: C(`Both tenses use the whole infinitive as their base, for all three families.

## The future

Infinitive + {-é}, {-ás}, {-á}, {-emos}, {-éis}, {-án}: {hablaré} "I will speak", {creerás} "you will believe", {vivirán} "they will live". Only "we" has no accent: {hablaremos}.

## The conditional

Infinitive + {-ía}, {-ías}, {-ía}, {-íamos}, {-íais}, {-ían}: {hablaría} "I would speak".

## Bases that change

They are the same in both tenses: {tendré} "I will have", {vendré} "I will come", {pondré} "I will put", {saldré} "I will go out", {podré} "I will be able", {sabré} "I will know", {haré} "I will do", {diré} "I will say", {querré} "I will want", {habrá} "there will be".

## What they are for

The future announces, promises and, in biblical law, commands: {amarás} "you shall love". It also makes a guess: {¿quién será?} "who can it be?". The conditional says what would happen: {te daría agua} "he would give you water". It also makes a request polite.

## One word, not two

English needs "will" and "would"; Spanish puts everything in the ending. A pronoun goes before the verb: {te daré} "I will give you".`),
  vocab: [
    V('faltar', 'faltar', 'to be lacking'),
    V('prójimo', 'prójimo', 'neighbor'),
    V('mismo', 'mismo', 'same; self'),
    V('preparar', 'preparar', 'to prepare'),
    V('resucitar', 'resucitar', 'to rise from the dead'),
    V('mañana', 'mañana', 'tomorrow'),
    V('quién', 'quién', 'who'),
    V('responder', 'responder', 'to answer'),
    V('ley', 'ley', 'law'),
    V('reino', 'reino', 'kingdom'),
  ],
  rules: [
    { n: '1', text: T('Infinitive + {-é}, {-ás}, {-á}, {-emos}, {-éis}, {-án}.') },
    { n: '2', text: T('Infinitive + {-ía}, {-ías}, {-ía}, {-íamos}, {-íais}, {-ían}.') },
    { n: '3', text: T('Same base in both: {tendré}, {tendría}; {haré}, {haría}.') },
  ],
  notes: [
    { label: T('The commanding future'), text: T('In the commandments the future is an order: {No matarás} "you shall not kill". The form is future, the force is law.') },
  ],
  examples: [
    { text: 'nada me faltará', gloss: T('I will lack nothing.') },
    { text: 'Amarás a tu prójimo como a ti mismo.', gloss: T('You shall love your neighbor as yourself.') },
    { text: 'tú le pedirías, y él te daría agua viva', gloss: T('You would ask him, and he would give you living water.') },
  ],
  tables: [
    { caption: T('Future and conditional'), head: [T('Person'), 'amar', 'tener', T('amar (conditional)')], rows: [['yo', 'amaré', 'tendré', 'amaría'], ['tú', 'amarás', 'tendrás', 'amarías'], ['él, ella, usted', 'amará', 'tendrá', 'amaría'], ['nosotros', 'amaremos', 'tendremos', 'amaríamos'], ['vosotros', 'amaréis', 'tendréis', 'amaríais'], ['ellos, ustedes', 'amarán', 'tendrán', 'amarían']] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the "I" future of {venir}?'), options: [T('veniré'), T('vendría'), T('vendré')], answer: 2, explanation: T('The base of {venir} is {vendr-}. {vendría} is the conditional.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Ellos ___ en paz" ({vivir}, future).'), answer: 'vivirán', hint: T('Whole infinitive and the "they" ending.'), explanation: T('The "they" future is {-án}, with an accent.') },
    { kind: 'choose', prompt: T('{Te daría agua} means:'), options: [T('he will certainly give it'), T('he gave it yesterday'), T('he would give it, given a condition')], answer: 2, explanation: T('{-ía} on the infinitive is the conditional: it depends on a condition.') },
    { kind: 'match', prompt: T('Match the infinitive with its future form.'), pairs: [{ a: 'poder', b: 'podré' }, { a: 'hacer', b: 'haré' }, { a: 'decir', b: 'diré' }, { a: 'salir', b: 'saldré' }], answer: [0, 1, 2, 3], explanation: T('The endings are regular; only the base shortens or gains {d}.') },
  ],
};
