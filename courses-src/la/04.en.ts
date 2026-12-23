import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('The adjective and the verb sum'),
  subtitle: T('bonus, bona, bonum; sum, es, est'),
  section: T('Declensions and the verb sum'),
  bibleRef: ['MAT.5.14', 'JHN.10.11', 'GEN.1.31'],
  body: C(`The adjective describes the noun and agrees with it in gender, number and case.

## Three forms

{bonus} is masculine, {bona} feminine, {bonum} neuter: "good". {bonus} and {bonum} follow the second declension, and {bona} follows the first: {servus bonus}, {via bona}, {verbum bonum}.

## Agreeing is not rhyming

{propheta} ends in {-a} but is masculine. So one says {propheta bonus}. What counts is the gender, not the sound of the ending.

## The verb sum

{sum} is "I am": {servus sum} "I am a servant", {in via sum} "I am on the road". The past is {eram} "I was", and the future is {ero} "I will be".

## The predicate

What is said of the subject with {sum} goes in the nominative: {Deus bonus est} "God is good". The verb may be missing when the meaning is clear.

## The adjective alone

It can become a noun: {bonum} "the good", {bona} "good things, goods", {boni} "good people".`),
  vocab: [
    V('sum', 'sum', 'to be (inf. esse)'),
    V('bonus', 'bonus', 'good'),
    V('malus', 'malus', 'bad, evil'),
    V('magnus', 'magnus', 'great, large'),
    V('multus', 'multus', 'much, many'),
    V('sanctus', 'sanctus', 'holy'),
    V('verus', 'verus', 'true'),
    V('beatus', 'beatus', 'happy, blessed'),
    V('meus', 'meus', 'my'),
    V('tuus', 'tuus', 'your (one person)'),
    V('non', 'non', 'not'),
  ],
  rules: [
    { n: '1', text: T('The adjective copies the gender, number and case of the noun.') },
    { n: '2', text: T('With {sum}, the predicate goes in the nominative.') },
    { n: '3', text: T('{sum}, {es}, {est}, {sumus}, {estis}, {sunt}.') },
  ],
  notes: [
    { label: T('My, your, our'), text: T('{meus}, {tuus}, {noster} "our" and {vester} "your (plural)" are adjectives: {via mea}, {verbum tuum}, {Pater noster}. They agree with the thing possessed.') },
  ],
  examples: [
    { text: 'Ego sum pastor bonus.', gloss: T('I am the good shepherd.') },
    { text: 'Vos estis lux mundi.', gloss: T('You are the light of the world.') },
    { text: 'et erant valde bona', gloss: T('And they were very good.') },
  ],
  tables: [
    { caption: T('The verb sum'), head: [T('Person'), T('Present'), T('Past'), T('Future')], rows: [[T('I'), 'sum', 'eram', 'ero'], [T('you (one)'), 'es', 'eras', 'eris'], [T('he, she, it'), 'est', 'erat', 'erit'], [T('we'), 'sumus', 'eramus', 'erimus'], [T('you (several)'), 'estis', 'eratis', 'eritis'], [T('they'), 'sunt', 'erant', 'erunt']] },
  ],
  exercise: { kind: 'choose', prompt: T('"Good prophet" is:'), options: [T('propheta bona'), T('propheta bonus'), T('propheta bonum')], answer: 1, explanation: T('{propheta} is masculine, although it ends in {-a}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Nos servi Domini ___" ("we are servants of the Lord").'), answer: 'sumus', hint: T('Present, first person plural.'), explanation: T('The present of {sum} for "we" is {sumus}.') },
    { kind: 'choose', prompt: T('{erit} is:'), options: [T('he was'), T('he will be'), T('he is')], answer: 1, explanation: T('The future has {i}: {eris}, {erit}. The past has {a}: {eras}, {erat}.') },
    { kind: 'match', prompt: T('Match the noun with the adjective that agrees.'), pairs: [{ a: 'servus', b: 'bonus' }, { a: 'via', b: 'bona' }, { a: 'verbum', b: 'bonum' }, { a: 'servos', b: 'bonos' }], answer: [0, 1, 2, 3], explanation: T('{servus} is masculine, {via} feminine, {verbum} neuter, and {servos} is masculine accusative plural.') },
  ],
};
