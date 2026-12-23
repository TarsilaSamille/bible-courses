import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('Where the pronoun goes'),
  subtitle: T('não me deixes, guia-me, levantar-me-ei'),
  section: T('Government, crasis and pronouns'),
  bibleRef: ['MAT.6.11-13', 'LUK.15.18'],
  body: C(`The pronouns {me}, {te}, {se}, {o}, {lhe}, {nos} and {vos} have no stress of their own and lean on the verb. They can stand in three places.

## Proclisis: before the verb

Certain words draw the pronoun forward. They are negatives, {não me deixes} "do not leave me"; many adverbs, {hoje te vi} "today I saw you"; relatives, {o Deus que me guia} "the God who guides me"; conjunctions such as {quando} "when" and {porque} "because"; and pronouns such as {ninguém} "nobody" and {quem} "who": {ninguém o viu} "nobody saw him".

## Enclisis: after the verb

In formal writing a sentence does not begin with this pronoun. Hence {guia-me} "he guides me", {dá-nos} "give us". In Brazil, speech freely begins with it: {me dá um pão} "give me some bread".

## Mesoclisis: inside the verb

It occurs only in the future and the conditional, when nothing draws the pronoun forward: {levantar-me-ei} "I will get up", {dar-lhe-ia} "I would give him". It is rare today but common in the Almeida Bible. Enclisis is not used in these tenses.`),
  vocab: [
    V('próclise', 'próclise', 'proclisis'),
    V('ênclise', 'ênclise', 'enclisis'),
    V('mesóclise', 'mesóclise', 'mesoclisis'),
    V('deixes', 'deixar', 'leave'),
    V('induzas', 'induzir', 'lead'),
    V('levantar', 'levantar', 'to raise'),
    V('pão', 'pão', 'bread'),
    V('livra', 'livrar', 'deliver'),
  ],
  rules: [
    { n: '1', text: T('Negatives, relatives, subordinating conjunctions and indefinites draw the pronoun before the verb.') },
    { n: '2', text: T('In formal writing, do not begin a sentence with {me}, {te}, {se}, {o}, {lhe}.') },
    { n: '3', text: T('Mesoclisis exists only in the future and the conditional.') },
  ],
  notes: [
    { label: T('Not mesoclisis'), text: T('{falar-me} "to speak to me" has the pronoun after the infinitive: it is enclisis. {ele me deu} "he gave me" has it before: it is proclisis. In mesoclisis there is always a piece of the verb on each side: {falar-me-á} "he will speak to me".') },
  ],
  examples: [
    { text: 'O pão nosso de cada dia dá-nos hoje', gloss: T('Give us today our daily bread. Enclisis: "nos" comes after "dá".') },
    { text: 'não nos induzas à tentação', gloss: T('Do not lead us into temptation. Proclisis: the negative "não" draws "nos" forward.') },
    { text: 'Levantar-me-ei, e irei ter com meu pai', gloss: T('I will get up and go to my father. Mesoclisis: "me" stands between "levantar" and "ei".') },
  ],
  tables: [
    { caption: T('The three positions'), head: [T('Position'), T('Place'), T('Example')], rows: [[T('proclisis'), T('before'), 'Ninguém o viu.'], [T('mesoclisis'), T('inside'), 'Dar-lhe-ei a coroa.'], [T('enclisis'), T('after'), 'Guia-me.']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence follows written usage?'), options: [T('Não deixes-me.'), T('Não me deixes.'), T('Me não deixes.')], answer: 1, explanation: T('{não} draws the pronoun before the verb.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete with the pronoun that corresponds to {nós} "we": "Livra-___ do mal" ("Deliver us from evil").'), answer: 'nos', hint: T('It is written without an accent.'), explanation: T('{nós} is the subject form. The object is {nos}, without an accent.') },
    { kind: 'choose', prompt: T('At the start of a sentence, with the future, formal writing requires:'), options: [T('Te direi a verdade.'), T('Dir-te-ei a verdade.'), T('Direi-te a verdade.')], answer: 1, explanation: T('The pronoun neither opens the sentence nor follows a future form: it goes inside.') },
    { kind: 'match', prompt: T('Match the example with the position of the pronoun.'), pairs: [{ a: 'Guia-me.', b: T('enclisis') }, { a: 'Ninguém me viu.', b: T('proclisis') }, { a: 'Levantar-me-ei.', b: T('mesoclisis') }], answer: [0, 1, 2], explanation: T('See whether the pronoun is after, before or inside the verb.') },
  ],
};
