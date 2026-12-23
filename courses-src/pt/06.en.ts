import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Reading: the Lord\'s Prayer and Psalm 22'),
  subtitle: T('Pai nosso, que estás nos céus'),
  section: T('Reading'),
  bibleRef: ['MAT.6.9-13', 'PSA.22.1-2'],
  body: C(`Both prayers speak to God with {tu}, the "thou" of older English. That is why we find {estás}, {teu}, {tua}.

## The opening

{Pai nosso} "our Father": the possessive follows the noun, with a solemn tone. The usual order is {nosso Pai}. {que estás nos céus} "who are in heaven" agrees with {tu}.

## Three requests as wishes

{santificado seja o teu nome} "hallowed be your name", {Venha o teu Reino} "your kingdom come", {Seja feita a tua vontade} "your will be done". {seja} and {venha} are {ser} and {vir} in the subjunctive, the mood of wishes. The subject comes at the end of each clause. {feita} is feminine because of {vontade}, and {santificado} is masculine because of {nome}.

## Three direct requests

{dá-nos} "give us", {Perdoa-nos} "forgive us", {livra-nos} "deliver us": a command or request to {tu}, with {nos} "us" attached to the verb. In a negative request the form changes: {não nos induzas} "do not lead us". And {nós perdoamos} "we forgive" is an ordinary present.

## Psalm 22

{por que me desamparaste?} "why have you forsaken me?": {-aste} is the {tu} of the perfect. In a question, {por que} "why" is two words in Brazil and in this Almeida; Portugal writes {porque}. In the answer, {porque} "because" is one. Then comes the present of suffering: {eu clamo} "I cry out", {tu não me ouves} "you do not hear me".`),
  vocab: [
    V('nome', 'nome', 'name'),
    V('reino', 'reino', 'kingdom'),
    V('vontade', 'vontade', 'will'),
    V('pão', 'pão', 'bread'),
    V('hoje', 'hoje', 'today'),
    V('perdoar', 'perdoar', 'to forgive'),
    V('dívidas', 'dívida', 'debts'),
    V('livrar', 'livrar', 'to deliver'),
    V('mal', 'mal', 'evil'),
    V('desamparaste', 'desamparar', 'you forsook'),
  ],
  rules: [
    { n: '1', text: T('{seja}, {venha} at the start of a sentence express a wish.') },
    { n: '2', text: T('The participle agrees with the noun: {santificado} … {nome}, {feita} … {vontade}.') },
    { n: '3', text: T('Question: {por que}. Answer: {porque}.') },
  ],
  notes: [
    { label: T('The end of the prayer'), text: T('In {teu é o Reino}, {teu} comes first for emphasis: "yours is the kingdom".') },
  ],
  examples: [
    { text: 'Venha o teu Reino. Seja feita a tua vontade', gloss: T('May your kingdom come; may your will be done.') },
    { text: 'O pão nosso de cada dia dá-nos hoje.', gloss: T('Give us today our daily bread.') },
    { text: 'assim como nós perdoamos aos nossos devedores', gloss: T('As we also forgive our debtors.') },
    { text: 'Deus meu, Deus meu, por que me desamparaste?', gloss: T('My God, my God, why have you forsaken me?') },
  ],
  tables: [
    { caption: T('The forms of the Lord\'s Prayer'), head: [T('Form'), T('Infinitive'), T('Role')], rows: [['seja', 'ser', T('wish')], ['venha', 'vir', T('wish')], ['dá', 'dar', T('request to {tu}')], ['perdoa', 'perdoar', T('request to {tu}')], ['não induzas', 'induzir', T('negative request')], ['perdoamos', 'perdoar', T('present, "we"')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Why is {feita} feminine in {Seja feita a tua vontade}?'), options: [T('because vontade is feminine'), T('because the one praying is a woman'), T('because seja is feminine')], answer: 0, explanation: T('The participle agrees with the subject, {a tua vontade}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with a wish: "Que ___ o teu Reino!" (vir).'), answer: 'venha', hint: T('It is the subjunctive of the verb, as in the prayer.'), explanation: T('A wish takes the subjunctive: {vir} makes {venha}.') },
    { kind: 'choose', prompt: T('Which phrase is an ordinary present, with no request?'), options: [T('nós perdoamos'), T('perdoa-nos'), T('livra-nos do mal')], answer: 0, explanation: T('{nós perdoamos} tells what we do. The other two ask God for something.') },
    { kind: 'match', prompt: T('Match the beginning with the end of each request.'), pairs: [{ a: 'Santificado seja', b: 'o teu nome' }, { a: 'Seja feita', b: 'a tua vontade' }, { a: 'livra-nos', b: 'do mal' }, { a: 'dá-nos hoje', b: 'o pão' }], answer: [0, 1, 2, 3], explanation: T('{santificado} is masculine like {nome}; {feita} is feminine like {vontade}.') },
  ],
};
