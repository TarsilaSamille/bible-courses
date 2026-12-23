import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('The present and "not"'),
  subtitle: T('je parle, je finis, je rends; ne … pas'),
  section: T('Verbs'),
  bibleRef: ['MAT.7.8', '1CO.13.7', '1JN.4.8', 'PSA.23.2'],
  body: C(`The infinitive shows the family of the verb: {parler} "to speak", {finir} "to finish", {rendre} "to give back".

## Verbs in -er

They are the great majority: {je parle}, {tu parles}, {il parle}, {nous parlons}, {vous parlez}, {ils parlent}. {parle}, {parles} and {parlent} sound the same, since {-es} and {-ent} are silent.

## Verbs in -ir

Many insert {-iss-} in the plural: {je finis}, {tu finis}, {il finit}, {nous finissons}, {vous finissez}, {ils finissent}. Others do not: {dormir} "to sleep" makes {je dors}, {nous dormons}.

## Verbs in -re

{je rends}, {tu rends}, {il rend}, {nous rendons}, {vous rendez}, {ils rendent}.

## One present only

{je parle} is both "I speak" and "I am speaking".

## The negative

It takes two words around the verb: {je ne parle pas} "I do not speak", {il n’aime pas} "he does not love". The Segond Bible also uses {point} in place of {pas}, with the same meaning.`),
  vocab: [
    V('parler', 'parler', 'to speak'),
    V('finir', 'finir', 'to finish'),
    V('rendre', 'rendre', 'to give back'),
    V('aimer', 'aimer', 'to love, to like'),
    V('chercher', 'chercher', 'to look for, to seek'),
    V('trouver', 'trouver', 'to find'),
    V('demander', 'demander', 'to ask'),
    V('croire', 'croire', 'to believe'),
    V('espérer', 'espérer', 'to hope'),
    V('supporter', 'supporter', 'to bear'),
    V('dormir', 'dormir', 'to sleep'),
  ],
  rules: [
    { n: '1', text: T('{-er}: -e, -es, -e, -ons, -ez, -ent.') },
    { n: '2', text: T('{nous} ends in {-ons} and {vous} in {-ez} in nearly all verbs.') },
    { n: '3', text: T('{ne} + verb + {pas}; {n’} before a vowel.') },
  ],
  notes: [
    { label: T('Small spelling changes'), text: T('To keep the sound, you write {nous mangeons} "we eat" and {nous commençons} "we begin". In {espérer} the accent changes: {j’espère}, {nous espérons}.') },
  ],
  examples: [
    { text: 'celui qui cherche trouve', gloss: T('The one who seeks finds.') },
    { text: 'elle croit tout, elle espère tout, elle supporte tout', gloss: T('It believes all things, hopes all things, bears all things.') },
    { text: 'Celui qui n’aime pas n’a pas connu Dieu', gloss: T('Whoever does not love has not known God.') },
  ],
  tables: [
    { caption: T('Present of the three families'), head: [T('Person'), 'parler', 'finir', 'rendre'], rows: [['je', 'parle', 'finis', 'rends'], ['tu', 'parles', 'finis', 'rends'], ['il, elle', 'parle', 'finit', 'rend'], ['nous', 'parlons', 'finissons', 'rendons'], ['vous', 'parlez', 'finissez', 'rendez'], ['ils, elles', 'parlent', 'finissent', 'rendent']] },
  ],
  exercise: { kind: 'choose', prompt: T('"We finish" is:'), options: [T('nous finons'), T('nous finissons'), T('nous finissez')], answer: 1, explanation: T('{finir} inserts {-iss-} in the plural, and "we" ends in {-ons}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Ils ___ le Seigneur" (aimer, present).'), answer: 'aiment', hint: T('The ending is not heard, but it is written.'), explanation: T('In {-er} verbs, the {ils} form ends in {-ent}.') },
    { kind: 'choose', prompt: T('"I do not speak" is:'), options: [T('Je parle ne pas'), T('Je ne parle pas'), T('Je ne pas parle')], answer: 1, explanation: T('{ne} comes before the conjugated verb and {pas} after it.') },
    { kind: 'match', prompt: T('Match the form with the person.'), pairs: [{ a: 'finis', b: 'je' }, { a: 'parlons', b: 'nous' }, { a: 'finissez', b: 'vous' }, { a: 'rendent', b: 'ils' }], answer: [0, 1, 2, 3], explanation: T('{-ons}, {-ez} and {-ent} are the plural endings; {finis} serves {je} and {tu}.') },
  ],
};
