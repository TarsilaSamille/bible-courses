import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('A, some and the portion'),
  subtitle: T('un, une, des; du pain, de l’eau'),
  section: T('Articles'),
  bibleRef: ['MAT.7.9', 'JHN.4.7', 'LUK.15.11', 'PSA.23.2'],
  body: C(`Besides "the", French has one article for "a" and another for an amount that is not counted.

## The indefinite

{un} is "a" for masculine nouns, {une} for feminine ones: {un homme}, {une femme} "a woman". The plural of both is {des}: {des enfants} "children, some children". English can say "I have friends" with no article; French says {j’ai des amis}.

## The portion

For a part of something you do not count, use the partitive: {du} for masculine, {de la} for feminine, {de l’} before a vowel. {du pain} "some bread", {de la patience} "patience", {de l’eau} "some water".

## After not

In a negative sentence, {un}, {une}, {des}, {du}, {de la} and {de l’} become {de}, or {d’} before a vowel: {j’ai du pain}, but {je n’ai pas de pain} "I have no bread".

With the verb "to be" nothing changes: {ce n’est pas du pain} "this is not bread".

## After an amount

Here too only {de} is used: {beaucoup de fruit} "much fruit", {un verre d’eau} "a glass of water".`),
  vocab: [
    V('femme', 'femme', 'woman, wife'),
    V('pain', 'pain', 'bread'),
    V('ami', 'ami', 'friend'),
    V('patience', 'patience', 'patience'),
    V('fruit', 'fruit', 'fruit'),
    V('verre', 'verre', 'glass'),
    V('beaucoup', 'beaucoup', 'much, many, a lot'),
    V('sœur', 'sœur', 'sister'),
    V('frère', 'frère', 'brother'),
    V('puiser', 'puiser', 'to draw water'),
  ],
  rules: [
    { n: '1', text: T('{un}, {une} in the singular; {des} in the plural. The plural is not usually dropped.') },
    { n: '2', text: T('Portion: {du}, {de la}, {de l’}.') },
    { n: '3', text: T('After a negation and after an amount: {de} or {d’}.') },
  ],
  notes: [
    { label: T('Adjective before a plural noun'), text: T('In careful writing, {des} becomes {de} when a plural adjective comes before the noun. That is why Psalm 23 says {dans de verts pâturages} "in green pastures".') },
  ],
  examples: [
    { text: 's’il lui demande du pain', gloss: T('If he asks him for bread.') },
    { text: 'Une femme de Samarie vint puiser de l’eau', gloss: T('A woman of Samaria came to draw water.') },
    { text: 'Un homme avait deux fils', gloss: T('A man had two sons.') },
  ],
  tables: [
    { caption: T('Indefinite and partitive'), head: [T('Type'), T('Statement'), T('Negative')], rows: [[T('masculine'), 'un ami', 'pas d’ami'], [T('feminine'), 'une sœur', 'pas de sœur'], [T('plural'), 'des amis', 'pas d’amis'], [T('portion, masculine'), 'du pain', 'pas de pain'], [T('portion, feminine'), 'de la patience', 'pas de patience'], [T('portion, vowel'), 'de l’eau', 'pas d’eau']] },
  ],
  exercise: { kind: 'choose', prompt: T('"I have some bread" is:'), options: [T('J’ai pain'), T('J’ai du pain'), T('J’ai de pain')], answer: 1, explanation: T('{pain} is masculine and here it is a portion: {du}. French does not leave the noun without an article here.') },
  exercises: [
    { kind: 'fill', prompt: T('Make "J’ai une sœur" negative: "Je n’ai pas ___ sœur".'), answer: 'de', hint: T('The article {une} does not stay after the negation.'), explanation: T('After {pas}, the indefinite article becomes {de}.') },
    { kind: 'choose', prompt: T('The plural of {un enfant} is:'), options: [T('les enfants'), T('des enfants'), T('uns enfants')], answer: 1, explanation: T('{des} is the plural of {un} and {une}. {les} is the plural of {l’enfant}.') },
    { kind: 'match', prompt: T('Match the French with its meaning.'), pairs: [{ a: 'du pain', b: T('some bread') }, { a: 'le pain', b: T('the bread') }, { a: 'beaucoup de pain', b: T('a lot of bread') }, { a: 'pas de pain', b: T('no bread') }], answer: [0, 1, 2, 3], explanation: T('The article or word before {pain} says what amount is meant.') },
  ],
};
