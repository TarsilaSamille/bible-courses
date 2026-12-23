import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Article, gender and number'),
  subtitle: T('o livro, a casa, os livros, as casas'),
  section: T('Article and number'),
  bibleRef: ['JHN.1.1', 'JHN.1.5', 'PSA.23.1'],
  body: C(`Every Portuguese noun, the word that names a thing, is masculine or feminine. The article shows which: {o livro} "the book" is masculine, {a casa} "the house" is feminine.

## The definite article

{o}, {a}, {os}, {as} are all "the": {o Verbo} "the Word", {a luz} "the light", {os céus} "the heavens", {as trevas} "the darkness". The article agrees with the noun in gender and number.

## The indefinite article

{um}, {uma} are "a, an" and {uns}, {umas} are "some": {um homem} "a man", {uma mesa} "a table".

## Gender and number

As a rule, a noun in {-o} is masculine and one in {-a} is feminine. With other endings, learn the noun together with its article: {a luz} "the light", {o pastor} "the shepherd", {a carne} "the flesh". After a vowel, the plural adds {-s}: {casa}, {casas}.

## The article that joins

The article merges with the prepositions {de} "of", {em} "in", {a} "to" and {por} "by": {de} + {o} gives {do}, {em} + {o} gives {no}, {a} + {o} gives {ao}, {por} + {o} gives {pelo}. The Bible opens this way: {No princípio} "in the beginning", that is, {em} + {o} {princípio}. They are not written apart.`),
  vocab: [
    V('livro', 'livro', 'book'),
    V('casa', 'casa', 'house'),
    V('princípio', 'princípio', 'beginning'),
    V('verbo', 'verbo', 'word; verb'),
    V('luz', 'luz', 'light'),
    V('trevas', 'trevas', 'darkness'),
    V('pastor', 'pastor', 'shepherd'),
    V('mesa', 'mesa', 'table'),
    V('céus', 'céu', 'heavens'),
    V('homem', 'homem', 'man'),
  ],
  rules: [
    { n: '1', text: T('The article agrees with the noun: {o livro}, {os livros}, {a casa}, {as casas}.') },
    { n: '2', text: T('After a vowel, the plural usually adds {-s}.') },
    { n: '3', text: T('{de}, {em}, {a} and {por} merge with the article: {do}, {no}, {ao}, {pelo}.') },
  ],
  notes: [
    { label: T('Masculine nouns in -a'), text: T('The ending helps but does not decide: {o dia} "the day" is masculine and ends in {-a}. The article is the safe guide.') },
  ],
  examples: [
    { text: 'No princípio, era o Verbo', gloss: T('In the beginning was the Word.') },
    { text: 'a luz resplandece nas trevas', gloss: T('The light shines in the darkness.') },
    { text: 'O SENHOR é o meu pastor', gloss: T('The LORD is my shepherd.') },
  ],
  tables: [
    { caption: T('Joining with the article'), head: [T('Preposition'), '+ o', '+ a', '+ os', '+ as'], rows: [['de', 'do', 'da', 'dos', 'das'], ['em', 'no', 'na', 'nos', 'nas'], ['a', 'ao', 'à', 'aos', 'às'], ['por', 'pelo', 'pela', 'pelos', 'pelas']] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the plural of {o livro}?'), options: [T('o livros'), T('os livros'), T('as livros')], answer: 1, explanation: T('Article and noun go to the plural together, and {livro} is masculine.') },
  exercises: [
    { kind: 'fill', prompt: T('Join {em} to the article: "a luz ___ trevas" ("the light in the darkness").'), answer: 'nas', hint: T('{trevas} is feminine plural.'), explanation: T('{em} + {as} gives {nas}.') },
    { kind: 'choose', prompt: T('How do you know that {luz} is feminine?'), options: [T('by the letter z'), T('by the article: a luz'), T('by the plural in -s')], answer: 1, explanation: T('The final consonant does not show the gender, but {a} does.') },
    { kind: 'match', prompt: T('Match the joined form with its two parts.'), pairs: [{ a: 'do', b: 'de + o' }, { a: 'na', b: 'em + a' }, { a: 'ao', b: 'a + o' }, { a: 'pela', b: 'por + a' }], answer: [0, 1, 2, 3], explanation: T('Preposition and article become a single word.') },
  ],
};
