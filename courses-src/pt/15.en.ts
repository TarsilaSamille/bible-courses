import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Counting and measuring'),
  subtitle: T('muito pão, muitos pães, um copo de água'),
  section: T('Article and number'),
  bibleRef: ['LUK.15.17', 'MRK.6.43', 'JHN.14.2', 'JHN.1.14'],
  body: C(`Some things are counted, like {peixe} "fish", and some are measured, like {água} "water" and {graça} "grace".

## One word, two uses

{pão} can be the substance or the piece. In {abundância de pão} "plenty of bread" it is food in general. In {cinco pães} "five loaves" they are units. Portuguese puts no article in the first case: {comer pão} "to eat bread", {beber água} "to drink water".

## Measure + de

To measure, use a noun of quantity with {de}: {um copo de água} "a glass of water", {um pedaço de pão} "a piece of bread", {doze cestos cheios de pedaços} "twelve baskets full of pieces". The same {de} follows {cheio}: {cheio de graça} "full of grace".

## muito, pouco, quanto

Before a noun they agree: {muita água} "much water", {muitos peixes} "many fish", {pouca fé} "little faith", {Quantos pães tendes?} "how many loaves do you have?". {um pouco de} does not change: {um pouco de água} "a little water".

## todo

In Brazil, {todo homem} is "every man", and {toda a terra}, with the article, is "the whole earth". {todos os dias} is "every day".

## há

To say that something exists, use {haver} in the singular, even with a plural: {há muitas moradas} "there are many dwellings", {havia dois barcos} "there were two boats". In Brazilian speech {ter} plays this part: {tem muita gente aqui} "there are many people here".`),
  vocab: [
    V('muito', 'muito', 'much, many'),
    V('pouco', 'pouco', 'little, few'),
    V('quanto', 'quanto', 'how much, how many'),
    V('cheio', 'cheio', 'full'),
    V('copo', 'copo', 'glass, cup'),
    V('pedaço', 'pedaço', 'piece'),
    V('cesto', 'cesto', 'basket'),
    V('abundância', 'abundância', 'plenty'),
    V('morada', 'morada', 'dwelling'),
    V('haver', 'haver', 'there to be'),
    V('graça', 'graça', 'grace'),
  ],
  rules: [
    { n: '1', text: T('{muito}, {pouco} and {quanto} agree with the noun that follows.') },
    { n: '2', text: T('Quantity + {de} + noun with no article: {um copo de água}.') },
    { n: '3', text: T('{haver} "there is, there are" stays singular: {há}, {havia}, {houve}.') },
  ],
  notes: [
    { label: T('Todo homem in the Almeida'), text: T('John 1:9 says that the light {alumia a todo homem} "gives light to every man": each person, not "the whole man". But the Almeida also uses the article with the meaning "every", as Portugal does: {toda a palavra} in Matthew 4:4 is "every word".') },
  ],
  examples: [
    { text: 'Quantos trabalhadores de meu pai têm abundância de pão', gloss: T('How many of my father\'s workers have plenty of bread.') },
    { text: 'doze cestos cheios de pedaços de pão', gloss: T('Twelve baskets full of pieces of bread.') },
    { text: 'Na casa de meu Pai há muitas moradas', gloss: T('In my Father\'s house there are many dwellings.') },
    { text: 'cheio de graça e de verdade', gloss: T('Full of grace and truth.') },
  ],
  tables: [
    { caption: T('Counting or measuring'), head: [T('Measuring'), T('Counting')], rows: [['muito pão', 'muitos pães'], ['pouca água', 'poucas ovelhas'], ['quanta graça!', 'quantos cestos?'], ['um pouco de sal', 'um grão de sal'], ['um copo de água', 'dois copos']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('Havia muitas ovelhas no campo.'), T('Haviam muitas ovelhas no campo.'), T('Havia muito ovelhas no campo.')], answer: 0, explanation: T('{haver} "there to be" stays singular, and {muitas} agrees with {ovelhas}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Ele tinha ___ fé" (pouco: "he had little faith").'), answer: 'pouca', hint: T('{fé} is feminine.'), explanation: T('Before a noun, {pouco} agrees: {pouca fé}.') },
    { kind: 'choose', prompt: T('In Brazil, {toda a cidade} means:'), options: [T('the whole city'), T('every city'), T('many cities')], answer: 0, explanation: T('With the article, singular {todo} is "whole". Without it, {toda cidade} is "every city".') },
    { kind: 'match', prompt: T('Match the measure with what is measured.'), pairs: [{ a: 'um copo', b: T('of water') }, { a: 'um pedaço', b: T('of bread') }, { a: 'um rebanho', b: T('of sheep') }, { a: 'uma hora', b: T('of waiting') }], answer: [0, 1, 2, 3], explanation: T('After the measure comes {de} and the noun without an article.') },
  ],
};
