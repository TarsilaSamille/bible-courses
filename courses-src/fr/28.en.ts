import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Demonstratives'),
  subtitle: T('ce, cet, cette, ces; celui qui; c’est'),
  section: T('Pronouns'),
  bibleRef: ['JHN.11.25', 'MAT.5.6', 'JHN.4.15', 'JHN.9.9'],
  body: C(`These words point at something: "this", "that", "these".

## Before the noun

{ce livre} "this book", {cette maison} "this house", {ces livres}. Before a vowel or silent {h}, the masculine is {cet}: {cet homme}, {cet arbre}.

The same word serves for "this" and "that". To tell them apart, add {-ci} "here" or {-là} "there" after the noun: {ce livre-ci}, {ce livre-là}.

## Without the noun

{celui} "the one", {celle}, {ceux}, {celles}. They do not stand alone: they come with {qui} or another relative, with {de}, {-ci} or {-là}. {celui qui croit} "the one who believes", {celui de Pierre} "Peter's".

## This and that as things

{ceci} "this", {cela} "that", and {ça} in conversation.

## c’est or il est

With an article and a noun, use {c’est}: {c’est un berger} "he is a shepherd". With an adjective about a known person or thing, or a profession without an article, use {il est}: {il est bon}, {il est berger}. Of a fact or situation you say {c’est}: {c’est vrai}. In the plural, the careful form is {ce sont}: {ce sont mes frères}.`),
  vocab: [
    V('ce', 'ce', 'this, that'),
    V('cet', 'ce', 'this (before a vowel)'),
    V('cette', 'ce', 'this (feminine)'),
    V('ces', 'ce', 'these, those'),
    V('celui', 'celui', 'the one'),
    V('ceux', 'celui', 'the ones, those'),
    V('cela', 'cela', 'that'),
    V('résurrection', 'résurrection', 'resurrection'),
    V('soif', 'soif', 'thirst'),
    V('ange', 'ange', 'angel'),
  ],
  rules: [
    { n: '1', text: T('{ce} + consonant, {cet} + vowel, {cette} feminine, {ces} plural.') },
    { n: '2', text: T('{celui}, {celle}, {ceux}, {celles} + {qui}, {que}, {dont}, {de}, {-ci} or {-là}.') },
    { n: '3', text: T('{c’est} + article + noun; {il est} + adjective, for a known person or thing.') },
  ],
  notes: [
    { label: T('ces and ses'), text: T('{ces} "these" and {ses} "his, her" sound the same. The letter tells them apart: {c} points, {s} belongs with {son}.') },
  ],
  examples: [
    { text: 'Celui qui croit en moi vivra', gloss: T('The one who believes in me will live.') },
    { text: 'Heureux ceux qui ont faim et soif de la justice', gloss: T('Blessed are those who hunger and thirst for righteousness.') },
    { text: 'donne-moi cette eau', gloss: T('Give me this water.') },
    { text: 'Les uns disaient: C’est lui.', gloss: T('Some said: It is he.') },
  ],
  tables: [
    { caption: T('Demonstratives'), head: [T('Gender and number'), T('Before the noun'), T('Without the noun')], rows: [[T('masculine'), 'ce, cet', 'celui'], [T('feminine'), 'cette', 'celle'], [T('masculine plural'), 'ces', 'ceux'], [T('feminine plural'), 'ces', 'celles']] },
  ],
  exercise: { kind: 'choose', prompt: T('"This man" is:'), options: [T('ce homme'), T('cet homme'), T('cette homme')], answer: 1, explanation: T('{homme} is masculine and begins with a silent {h}, hence {cet}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Dieu aime ___ qui le cherchent" ("God loves those who seek him").'), answer: 'ceux', hint: T('Masculine plural of {celui}.'), explanation: T('The verb {cherchent} is plural, and "those who" is {ceux qui}.') },
    { kind: 'choose', prompt: T('Fill in: "___ un berger" ("he is a shepherd").'), options: [T('Cet'), T('C’est'), T('Celui')], answer: 1, explanation: T('Before an article + noun use {c’est}. {cet} and {celui} contain no verb.') },
    { kind: 'match', prompt: T('Match the demonstrative with the noun.'), pairs: [{ a: 'ce', b: 'berger' }, { a: 'cet', b: 'ange' }, { a: 'cette', b: 'eau' }, { a: 'ces', b: 'hommes' }], answer: [0, 1, 2, 3], explanation: T('{berger} is masculine with a consonant, {ange} masculine with a vowel, {eau} feminine and {hommes} plural.') },
  ],
};
