import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('The article system'),
  subtitle: T('il, uno, dei, del pane'),
  section: T('Article and pronouns'),
  bibleRef: ['JHN.1.6', 'LUK.15.11', 'MAT.7.9'],
  body: C(`Besides the definite article there are the indefinite and the partitive.

## The indefinite

{un} for the ordinary masculine, {uno} before s + consonant and z, {una} for the feminine, {un’} for the feminine before a vowel: {un libro}, {uno spirito}, {una casa}, {un’amica}. In the masculine, {un} before a vowel takes no apostrophe: {un uomo}.

## The partitive

{di} + article gives "some": {del pane} "some bread", {dei libri} "some books". It is the plural of the indefinite. In the negative it disappears: {non ho pane}.

## When the article appears

Italian uses the article with ideas, {l’amore è paziente}, and with possessives, {il mio libro}. It does not with close family in the singular: {mio padre}, {tua madre}. But {i miei fratelli} and {il loro padre} have it.

## When it does not

With {Dio}, with names of cities and in many set phrases: {a casa}, {in terra}.`),
  vocab: [
    V('uno', 'uno', 'one, a'),
    V('madre', 'madre', 'mother'),
    V('fratello', 'fratello', 'brother'),
    V('paziente', 'paziente', 'patient'),
    V('terra', 'terra', 'earth, land'),
    V('pietra', 'pietra', 'stone'),
    V('pesce', 'pesce', 'fish'),
    V('serpente', 'serpente', 'snake'),
    V('mio', 'mio', 'my'),
  ],
  rules: [
    { n: '1', text: T('Indefinite: {un}, {uno}, {una}, {un’}.') },
    { n: '2', text: T('The apostrophe in {un’} is only for the feminine.') },
    { n: '3', text: T('Close family in the singular: possessive without article.') },
  ],
  notes: [
    { label: T('Un po’'), text: T('"A little" is {un po’ di}, with an apostrophe for the clipped syllable of {poco}.') },
  ],
  examples: [
    { text: 'Un uomo aveva due figli', gloss: T('A man had two sons.') },
    { text: 'se il figlio gli chiede un pane, gli dia una pietra', gloss: T('if his son asks him for a loaf, will give him a stone') },
    { text: 'Compro del pane e dei libri.', gloss: T('I buy some bread and some books.') },
  ],
  tables: [
    { caption: T('The indefinite article'), head: [T('Form'), T('When'), T('Example')], rows: [['un', T('masculine'), 'un libro, un uomo'], ['uno', T('masculine, s + consonant or z'), 'uno specchio'], ['una', T('feminine'), 'una casa'], ['un’', T('feminine, vowel'), 'un’amica']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which one is spelled correctly?'), options: [T('un’uomo'), T('un uomo'), T('uno uomo')], answer: 1, explanation: T('With the masculine, {un} takes no apostrophe.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with the partitive: "Vuoi ___ pane?" (di + il).'), answer: 'del', hint: T('It is the merged form from lesson 16.'), explanation: T('The partitive has the same form as {di} + article.') },
    { kind: 'choose', prompt: T('"My father" is:'), options: [T('il mio padre'), T('mio padre'), T('padre il mio')], answer: 1, explanation: T('A close relative in the singular does without the article.') },
    { kind: 'match', prompt: T('Match the noun with its indefinite article.'), pairs: [{ a: 'libro', b: 'un' }, { a: 'specchio', b: 'uno' }, { a: 'casa', b: 'una' }, { a: 'anima', b: 'un’' }], answer: [0, 1, 2, 3], explanation: T('The article depends on gender and on the first sound.') },
  ],
};
