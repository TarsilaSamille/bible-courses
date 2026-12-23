import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('The verbs dar and poder'),
  subtitle: T('dou, dá, dê, dei; posso, pôde, puder'),
  section: T('The verb: form and tense'),
  bibleRef: ['JHN.10.11', 'JHN.15.5', 'MRK.6.37', 'PHP.4.13'],
  body: C(`Two short verbs, irregular and full of uses.

## dar

"To give". Present: {dou}, {dás}, {dá}, {damos}, {dais}, {dão}. Perfect: {dei}, {deste}, {deu}, {demos}, {destes}, {deram}. Subjunctive: {dê}, {deem}. Command to {vós}: {dai}.

## The accent tells them apart

{dá} "gives" is a verb, {da} "of the" is {de} + {a}. {dê} is a verb, {de} "of" is a preposition.

## What is given

The receiver comes with {a} or {lhe}: {deu pão aos pobres} "he gave bread to the poor", {deu-lhes pão} "he gave them bread". There are set phrases: {dar fruto} "bear fruit", {dar graças} "give thanks", {dar à luz} "give birth".

## poder

"Can, may". {posso}, {podes}, {pode}, {podemos}, {podeis}, {podem}. The infinitive follows with no preposition: {ninguém pode servir a dois senhores} "no one can serve two masters". It tells ability or permission.

## pode and pôde

{pode} is present, "can". {pôde}, with a closed sound, is past, "was able to". The accent is required.

## poder and puder

{poder} is the infinitive. {puder} is future subjunctive, taken from {puderam}: {quando eu puder} "when I can". As a noun, {o poder} is "power".`),
  vocab: [
    V('dar', 'dar', 'to give'),
    V('poder', 'poder', 'can, to be able'),
    V('pôde', 'poder', 'was able to'),
    V('puder', 'poder', 'can (future subjunctive)'),
    V('fruto', 'fruto', 'fruit'),
    V('comer', 'comer', 'to eat'),
    V('servir', 'servir', 'to serve'),
    V('senhor', 'senhor', 'master, lord'),
    V('pobre', 'pobre', 'poor'),
    V('ouvidos', 'ouvido', 'ears'),
  ],
  rules: [
    { n: '1', text: T('{dar} something {a} someone: {deu-lhe pão}.') },
    { n: '2', text: T('{poder} + infinitive, with no preposition.') },
    { n: '3', text: T('{pode} today, {pôde} yesterday.') },
  ],
  notes: [
    { label: T('Dar ouvidos'), text: T('{dar ouvidos a} is "to listen to, pay heed": {não deis ouvidos à mentira} "do not listen to lies". {deis} is {vós} in the subjunctive, used to forbid.') },
  ],
  examples: [
    { text: 'o bom Pastor dá a sua vida pelas ovelhas', gloss: T('The good shepherd gives his life for the sheep.') },
    { text: 'sem mim nada podereis fazer', gloss: T('Without me you will be able to do nothing.') },
    { text: 'Dai-lhes vós de comer.', gloss: T('You yourselves give them something to eat.') },
    { text: 'Posso todas as coisas naquele que me fortalece.', gloss: T('I can do all things in him who strengthens me.') },
  ],
  tables: [
    { caption: T('dar and poder with "he"'), head: [T('Tense'), 'dar', 'poder'], rows: [[T('present'), 'dá', 'pode'], [T('perfect'), 'deu', 'pôde'], [T('imperfect'), 'dava', 'podia'], [T('future'), 'dará', 'poderá'], [T('present subjunctive'), 'dê', 'possa'], [T('future subjunctive'), 'der', 'puder'], [T('imperfect subjunctive'), 'desse', 'pudesse']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence speaks of the past?'), options: [T('Ele pode ver o rei.'), T('Ele pôde ver o rei.'), T('Ele poderá ver o rei.')], answer: 1, explanation: T('{pôde}, with a circumflex, is the perfect.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Quando eu ___, irei" (poder: "when I can, I will go").'), answer: 'puder', hint: T('A future time after {quando}.'), explanation: T('It is the future subjunctive, taken from {puderam}.') },
    { kind: 'choose', prompt: T('In {Que Deus te dê paz}, {dê} is:'), options: [T('a preposition'), T('a verb in the subjunctive'), T('a verb in the past')], answer: 1, explanation: T('The accent and the wish with {que} show the verb {dar}.') },
    { kind: 'match', prompt: T('Match the expression with its meaning.'), pairs: [{ a: 'dar à luz', b: T('to give birth') }, { a: 'dar graças', b: T('to thank') }, { a: 'dar fruto', b: T('to be productive') }, { a: 'dar ouvidos', b: T('to pay heed') }], answer: [0, 1, 2, 3], explanation: T('With these nouns {dar} forms a new meaning, learned as a whole.') },
  ],
};
