import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('The indefinite article'),
  subtitle: T('un pastor, una mujer, unos pescadores'),
  section: T('The article'),
  bibleRef: ['JHN.4.7', 'JHN.3.1', 'MRK.4.36'],
  body: C(`The indefinite article, "a" or "an", presents something for the first time. The forms are {un}, {una}, {unos}, {unas}.

## un and uno

Before a masculine noun write {un}: {un hombre} "a man". {uno}, with {-o}, stands alone or is used for counting: {uno de los doce} "one of the twelve".

## The feminine

{una mujer} "a woman", {una casa} "a house". Before a stressed {a}, the usual form is {un}: {un alma} "a soul".

## The plural

{unos} and {unas} mean "some": {unos pastores} "some shepherds". Before a number they mean "about": {unos veinte hombres} "about twenty men".

## When it disappears

Before {otro} "another", {medio} "half a", {cien} "a hundred" and {mil} "a thousand" there is no {un}: {otro día} "another day", {medio pan} "half a loaf". A plain profession has none either: {Pedro es pescador} "Peter is a fisherman". With an adjective it returns: {es un buen pastor} "he is a good shepherd".`),
  vocab: [
    V('pastor', 'pastor', 'shepherd'),
    V('mujer', 'mujer', 'woman'),
    V('pescador', 'pescador', 'fisherman'),
    V('barca', 'barca', 'boat'),
    V('otro', 'otro', 'another, other'),
    V('medio', 'medio', 'half'),
    V('uno', 'uno', 'one'),
    V('doce', 'doce', 'twelve'),
    V('veinte', 'veinte', 'twenty'),
    V('cien', 'cien', 'a hundred'),
  ],
  rules: [
    { n: '1', text: T('{un} before the noun; {uno} alone.') },
    { n: '2', text: T('No {un} before {otro}, {medio}, {cien}, {mil}.') },
    { n: '3', text: T('{unos} + number means "about".') },
  ],
  notes: [
    { label: T('Another'), text: T('English "another" is "an" + "other", but Spanish just says {otro hombre}, with no article before it.') },
  ],
  examples: [
    { text: 'Vino una mujer de Samaria a sacar agua', gloss: T('A woman of Samaria came to draw water.') },
    { text: 'Había un hombre de los fariseos', gloss: T('There was a man of the Pharisees.') },
    { text: 'y había también con él otras barcas', gloss: T('And there were also other boats with him.') },
  ],
  tables: [
    { caption: T('The indefinite article'), head: [T('Gender'), 'Singular', 'Plural'], rows: [[T('masculine'), 'un pastor', 'unos pastores'], [T('feminine'), 'una mujer', 'unas mujeres']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "another day"?'), options: [T('un otro día'), T('otro día'), T('uno otro día')], answer: 1, explanation: T('{otro} does not take {un} before it.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with the indefinite article: "Vino ___ mujer" ("A woman came").'), answer: 'una', hint: T('Feminine singular.'), explanation: T('{mujer} is feminine singular, hence {una}.') },
    { kind: 'choose', prompt: T('{unos veinte hombres} means:'), options: [T('exactly twenty men'), T('about twenty men'), T('twenty times one man')], answer: 1, explanation: T('Before a number, {unos} shows an approximate amount.') },
    { kind: 'match', prompt: T('Match the article with the noun.'), pairs: [{ a: 'un', b: 'pastor' }, { a: 'una', b: 'barca' }, { a: 'unos', b: 'pescadores' }, { a: 'unas', b: 'mujeres' }], answer: [0, 1, 2, 3], explanation: T('The article follows the gender and number of the noun.') },
  ],
};
