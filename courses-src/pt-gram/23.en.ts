import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('The meaning of words'),
  subtitle: T('luz e trevas, cela e sela'),
  section: T('Meaning and subordinate clauses'),
  bibleRef: ['LUK.15.12', 'LUK.1.35', 'JHN.1.5'],
  body: C(`Semantics studies meaning. Words are related by what they mean and also by how they sound.

## By meaning

Synonyms have a similar meaning: {alegria} "joy", {júbilo} "jubilation". Antonyms have opposite meanings: {luz} "light", {trevas} "darkness". A general noun includes particular ones: {animal} "animal" includes {ovelha} "sheep".

## By sound and spelling

Homonyms sound the same and have different meanings. {são} can be a verb, "they are", or mean "saint" or "healthy". {cela} "cell" and {sela} "saddle" sound alike but are spelled differently. Paronyms are only similar: {comprimento} is "length", {cumprimento} is "greeting".

## One word, several meanings

This is polysemy. {casa} is a building, but in {casa de Davi} "house of David" it is a family.

## Ambiguity

A sentence is ambiguous when it allows two readings. In {Pedro viu o irmão no seu barco} "Peter saw his brother in his boat", whose boat is it? To solve this, say {no barco do irmão} "in his brother's boat".`),
  vocab: [
    V('sinônimo', 'sinônimo', 'synonym'),
    V('antônimo', 'antônimo', 'antonym'),
    V('júbilo', 'júbilo', 'jubilation'),
    V('alegria', 'alegria', 'joy'),
    V('fazenda', 'fazenda', 'goods; today, farm'),
    V('virtude', 'virtude', 'power; today, virtue'),
    V('varão', 'varão', 'man'),
    V('ovelha', 'ovelha', 'sheep'),
    V('cumprimento', 'cumprimento', 'greeting; fulfilment'),
  ],
  rules: [
    { n: '1', text: T('Synonyms are close, antonyms are opposed.') },
    { n: '2', text: T('A homonym sounds the same; a paronym sounds similar.') },
    { n: '3', text: T('In an old text, check whether the meaning of the word has changed.') },
  ],
  notes: [
    { label: T('Literal and figurative'), text: T('The literal meaning is the basic one: {a porta da casa} "the door of the house". The figurative one comes from the context: {a porta da salvação} "the door of salvation". Schools call the first denotation and the second connotation.') },
  ],
  examples: [
    { text: 'dá-me a parte da fazenda que me pertence', gloss: T('Give me the share of the property that belongs to me. Here "fazenda" is the family\'s goods, not a farm.') },
    { text: 'a virtude do Altíssimo te cobrirá com a sua sombra', gloss: T('The power of the Most High will cover you with its shadow. Here "virtude" has its old sense of power.') },
    { text: 'a luz resplandece nas trevas', gloss: T('The light shines in the darkness. "Luz" and "trevas" are antonyms.') },
  ],
  tables: [
    { caption: T('Relations between words'), head: [T('Relation'), T('Example')], rows: [[T('synonyms'), 'alegria, júbilo'], [T('antonyms'), 'luz, trevas'], [T('homonyms'), 'cela, sela'], [T('paronyms'), 'comprimento, cumprimento'], [T('general and particular'), 'animal, ovelha']] },
  ],
  exercise: { kind: 'choose', prompt: T('In Luke 15:12 the son asks for his share of the {fazenda}. What is it?'), options: [T('a piece of cloth'), T('the running of the house'), T('the family\'s goods')], answer: 2, explanation: T('It is the old sense, possessions. Today the word suggests a farm.') },
  exercises: [
    { kind: 'fill', prompt: T('In John 1:5, the antonym of {luz} is ___.'), answer: 'trevas', hint: T('It is usually used in the plural.'), explanation: T('The verse sets the two words against each other: {a luz resplandece nas trevas}.') },
    { kind: 'choose', prompt: T('Which sentence is ambiguous?'), options: [T('Ana falou com Rute sobre a filha de Rute.'), T('Ana falou com Rute sobre a colheita do trigo.'), T('Ana falou com Rute sobre a sua filha.')], answer: 2, explanation: T('{sua} "her" can point to Ana or to Rute, and the sentence does not say which.') },
    { kind: 'match', prompt: T('Match the pair with the relation.'), pairs: [{ a: 'noite e dia', b: T('antonyms') }, { a: 'alegria e júbilo', b: T('synonyms') }, { a: 'cela e sela', b: T('homonyms') }, { a: 'cumprimento e comprimento', b: T('paronyms') }], answer: [0, 1, 2, 3], explanation: T('The first two relations concern meaning; the last two, sound and spelling.') },
  ],
};
