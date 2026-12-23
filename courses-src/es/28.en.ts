import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Relative pronouns'),
  subtitle: T('el que cree, lo que dice, donde están'),
  section: T('Pronouns'),
  bibleRef: ['JHN.8.12', 'GEN.22.2', 'MAT.18.20', 'JHN.1.6'],
  body: C(`A relative joins two sentences and picks up a noun already named: {el hombre que habla} "the man who speaks".

## que

The most common one, for people and things: {la luz que alumbra} "the light that shines". English can drop it, as in "the book I read"; Spanish cannot: {el libro que leo}.

## el que, lo que

{el que}, {la que}, {los que}, {las que} are "the one who", "those who": {el que cree} "whoever believes". {lo que} is "what", an idea: {lo que dices} "what you say".

## quien

Only for people: {quien}, {quienes}. It appears after a preposition or a comma: {Isaac, a quien amas} "Isaac, whom you love". Alone, it means "whoever": {quien busca, halla} "whoever seeks finds". Right after the noun, use {que}: {el hombre que vino} "the man who came".

## With a preposition

The article goes in between, and the preposition cannot be left at the end: {la casa en la que vivo} "the house I live in", {el camino por el que vino} "the road he came by". {el cual}, {la cual} is more formal, and agrees with the noun.

## donde and cuyo

{donde} is "where". {cuyo} is "whose" and agrees with the thing possessed: {el rey cuya casa cayó} "the king whose house fell".`),
  vocab: [
    V('que', 'que', 'who, which, that'),
    V('quien', 'quien', 'who, whom'),
    V('lo que', 'lo que', 'what'),
    V('donde', 'donde', 'where'),
    V('cuyo', 'cuyo', 'whose'),
    V('el cual', 'cual', 'who, which'),
    V('tres', 'tres', 'three'),
    V('caer', 'caer', 'to fall'),
    V('enviar', 'enviar', 'to send'),
    V('medio', 'medio', 'middle; half'),
  ],
  rules: [
    { n: '1', text: T('{que} serves for people and things.') },
    { n: '2', text: T('Preposition + {el que}, {la que} or, with people, {quien}.') },
    { n: '3', text: T('{cuyo} agrees with what follows: {cuya casa}.') },
  ],
  notes: [
    { label: T('The accent separates'), text: T('Without an accent, {que}, {quien}, {donde} join sentences. With one, {qué}, {quién}, {dónde} ask questions.') },
  ],
  examples: [
    { text: 'el que me sigue, no andará en tinieblas', gloss: T('Whoever follows me will not walk in darkness.') },
    { text: 'Isaac, a quien amas', gloss: T('Isaac, whom you love') },
    { text: 'Porque donde están dos o tres congregados en mi nombre', gloss: T('For where two or three are gathered in my name') },
  ],
  tables: [
    { caption: T('The relatives'), head: [T('Relative'), T('For'), T('Example')], rows: [['que', T('people and things'), 'el libro que leo'], ['quien', T('people'), 'el amigo con quien hablo'], ['lo que', T('ideas'), 'lo que dices'], ['donde', T('place'), 'la casa donde vivo'], ['cuyo', T('possession'), 'el hombre cuyo hijo vino']] },
  ],
  exercise: { kind: 'choose', prompt: T('Fill in: {La mujer ___ canta es mi hermana}.'), options: [T('quien'), T('que'), T('cuya')], answer: 1, explanation: T('With no preposition or comma, use {que}, for people too.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "el rey ___ hija canta" ("the king whose daughter sings").'), answer: 'cuya', hint: T('It agrees with {hija}.'), explanation: T('The possessive relative agrees with what is possessed: {hija} is feminine singular.') },
    { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('la casa la que vivo en'), T('la casa en la que vivo'), T('la casa en quien vivo')], answer: 1, explanation: T('The preposition goes before the relative, and {quien} is only for people.') },
    { kind: 'match', prompt: T('Match the noun with its continuation.'), pairs: [{ a: 'el amigo', b: 'con quien hablo' }, { a: 'la ciudad', b: 'donde vivo' }, { a: 'los libros', b: 'que leo' }], answer: [0, 1, 2], explanation: T('{quien} needs a person, {donde} a place, and books are read.') },
  ],
};
