import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('The definite article'),
  subtitle: T('el pan, la luz, los cielos, las aguas'),
  section: T('The article'),
  bibleRef: ['JHN.14.6', 'PHP.4.8', 'JHN.4.10'],
  body: C(`The definite article is "the". In Spanish it agrees with the noun in gender (masculine or feminine) and in number (singular or plural).

## The four forms

{el pan} "the bread", {la luz} "the light", {los cielos} "the heavens", {las aguas} "the waters". Spanish also uses it where English has no article, for things in general: {la vida} "life", {el amor} "love".

## Only two contractions

{a} + {el} gives {al}, and {de} + {el} gives {del}: {al cielo} "to heaven", {del cielo} "from heaven". The others stay apart: {de la casa}, {en el cielo}.

## Feminine with el

Before a feminine singular noun that begins with a stressed {a}, use {el}: {el agua} "the water", {el alma} "the soul". The noun is still feminine: {el agua viva} "the living water", {las aguas}.

## The neuter lo

{lo} goes with an adjective and makes an idea: {lo bueno} "what is good", {lo justo} "what is just". It does not go with a noun: "the book" is {el libro}.`),
  vocab: [
    V('pan', 'pan', 'bread'),
    V('luz', 'luz', 'light'),
    V('agua', 'agua', 'water'),
    V('alma', 'alma', 'soul'),
    V('casa', 'casa', 'house'),
    V('libro', 'libro', 'book'),
    V('templo', 'templo', 'temple'),
    V('bueno', 'bueno', 'good'),
    V('justo', 'justo', 'just, right'),
    V('vivo', 'vivo', 'living'),
  ],
  rules: [
    { n: '1', text: T('{el}, {la}, {los}, {las} agree with the noun.') },
    { n: '2', text: T('Only {a} + {el} and {de} + {el} merge: {al}, {del}.') },
    { n: '3', text: T('{lo} + adjective makes an idea; it does not go with a noun.') },
  ],
  notes: [
    { label: T('When la stays'), text: T('The change is only for a stressed {a}. {la amistad} "friendship" begins with an unstressed {a} and keeps {la}.') },
  ],
  examples: [
    { text: 'nadie viene al Padre, sino por mí', gloss: T('No one comes to the Father except through me.') },
    { text: 'todo lo honesto, todo lo justo, todo lo puro', gloss: T('all that is honorable, all that is just, all that is pure') },
    { text: 'El agua del río es clara.', gloss: T('The water of the river is clear.') },
  ],
  tables: [
    { caption: T('The definite article'), head: [T('Gender'), 'Singular', 'Plural'], rows: [[T('masculine'), 'el pan', 'los panes'], [T('feminine'), 'la luz', 'las luces'], [T('feminine, stressed a'), 'el agua', 'las aguas'], [T('neuter'), 'lo bueno', T('none')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Which article goes before {agua}?'), options: [T('el'), T('la'), T('lo')], answer: 0, explanation: T('{agua} is feminine but begins with a stressed {a}. In the plural it is {las aguas}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Voy ___ templo" ("I am going to the temple").'), answer: 'al', hint: T('One word, with the preposition and the article.'), explanation: T('{templo} is masculine singular, and {a} + {el} is written {al}.') },
    { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('Vengo del templo'), T('Vengo de el templo'), T('Vengo del casa')], answer: 0, explanation: T('{de} + {el} merge into {del}. {casa} is feminine and needs {de la}.') },
    { kind: 'match', prompt: T('Match the article with the noun.'), pairs: [{ a: 'el', b: 'pan' }, { a: 'la', b: 'luz' }, { a: 'los', b: 'cielos' }, { a: 'las', b: 'aguas' }], answer: [0, 1, 2, 3], explanation: T('The article shows the gender and number of the noun.') },
  ],
};
