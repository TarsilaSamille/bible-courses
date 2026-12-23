import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('ein, eine and kein'),
  subtitle: T('ein Mensch, eine Tür, kein Brot'),
  section: T('The articles'),
  bibleRef: ['LUK.15.11', 'LUK.1.37', 'MRK.4.40'],
  body: C(`"A" and "an" are {ein} and {eine}. Masculine and neuter use {ein}: {ein Mann} "a man", {ein Kind} "a child". Feminine uses {eine}: {eine Frau} "a woman".

## In the direct object

Again only the masculine changes: {Ich sehe einen Mann} "I see a man". But {Ich sehe eine Frau}, {Ich sehe ein Kind}.

## No plural

{ein} has no plural. "I have children" is {Ich habe Kinder}, with no article, as in English.

## kein, negating the noun

To negate a noun that has {ein} or no article, use {kein} "no, not any": {Das ist kein Brot} "that is not bread", {Ich habe keinen Bruder} "I have no brother". {kein} takes the same endings as {ein} and also has a plural: {keine Kinder}.

## nicht, for the rest

{nicht} "not" negates the verb, the adjective or a noun with the definite article: {Er kommt nicht} "he is not coming", {Das ist nicht der Vater} "that is not the father".`),
  vocab: [
    V('ein', 'ein', 'a, one'),
    V('kein', 'kein', 'no, not any'),
    V('nicht', 'nicht', 'not'),
    V('der Mann', 'Mann', 'man'),
    V('die Frau', 'Frau', 'woman'),
    V('der Mensch', 'Mensch', 'human being'),
    V('der Bruder', 'Bruder', 'brother'),
    V('das Brot', 'Brot', 'bread'),
    V('das Ding', 'Ding', 'thing'),
    V('haben', 'haben', 'to have'),
  ],
  rules: [
    { n: '1', text: T('{ein} for masculine and neuter, {eine} for feminine.') },
    { n: '2', text: T('Masculine direct object: {einen}, {keinen}.') },
    { n: '3', text: T('{kein} negates a noun with {ein} or without article; {nicht} negates the rest.') },
  ],
  notes: [
    { label: T('One or none'), text: T('{kein} is {ein} with a {k} in front. If you know the ending of one, you know the other: {einen Weg}, {keinen Weg}.') },
  ],
  examples: [
    { text: 'Ein Mensch hatte zwei Söhne.', gloss: T('A man had two sons.') },
    { text: 'Denn bei Gott ist kein Ding unmöglich.', gloss: T('For with God nothing is impossible.') },
    { text: 'Ich habe eine Mutter und einen Bruder.', gloss: T('I have a mother and a brother.') },
    { text: 'Er hat kein Brot.', gloss: T('He has no bread.') },
  ],
  tables: [
    { caption: T('ein and kein'), head: [T('Role'), 'Masc.', 'Fem.', T('Neuter'), 'Plural'], rows: [[T('subject'), 'ein, kein', 'eine, keine', 'ein, kein', 'keine'], [T('direct object'), 'einen, keinen', 'eine, keine', 'ein, kein', 'keine'], [T('to whom (dative)'), 'einem, keinem', 'einer, keiner', 'einem, keinem', 'keinen'], [T('whose (genitive)'), 'eines, keines', 'einer, keiner', 'eines, keines', 'keiner']] },
  ],
  exercise: { kind: 'choose', prompt: T('"That is not bread" is:'), options: [T('Das ist keine Brot.'), T('Das ist kein Brot.'), T('Das ist keinen Brot.')], answer: 1, explanation: T('{Brot} is neuter, and the neuter uses {kein} with no ending.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in "a": "Ich habe ___ Bruder" ("I have a brother").'), answer: 'einen', hint: T('{Bruder} is masculine and the direct object.'), explanation: T('In the masculine direct object {ein} gains {-en}.') },
    { kind: 'choose', prompt: T('How do you say "he is not coming"?'), options: [T('Er kommt kein.'), T('Er kommt nicht.'), T('Er kein kommt.')], answer: 1, explanation: T('Here the verb is negated, and that is the job of {nicht}.') },
    { kind: 'match', prompt: T('Match the German with its meaning.'), pairs: [{ a: 'ein Kind', b: T('a child') }, { a: 'kein Kind', b: T('no child') }, { a: 'das Kind', b: T('the child') }, { a: 'Kinder', b: T('children') }], answer: [0, 1, 2, 3], explanation: T('The definite article points to someone known, {ein} introduces someone new, {kein} negates.') },
  ],
};
