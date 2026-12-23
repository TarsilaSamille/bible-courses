import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('The dative'),
  subtitle: T('mir, dem Kind, mit, von, zu'),
  section: T('The cases'),
  bibleRef: ['PSA.23.4', 'JHN.10.27-28', 'MAT.6.24'],
  body: C(`The dative marks the person to whom something is directed: {Ich gebe dem Kind das Brot} "I give the child the bread". The articles are {dem} for masculine and neuter, {der} for feminine, {den} for plural, and the plural noun gains {-n}: {den Kindern}.

## The pronouns

{mir} "to me", {dir} "to you", {ihm} "to him", {ihr} "to her", {uns} "to us", {euch} "to you" for several people, {ihnen} "to them".

## Dative prepositions

{aus} "out of", {bei} "with, near", {mit} "with", {nach} "after", {seit} "since", {von} "from, of", {zu} "to". Examples: {mit dem Vater} "with the father", {bei mir} "with me".

## Verbs that take the dative

{helfen} "to help", {danken} "to thank", {folgen} "to follow", {dienen} "to serve", {gehören} "to belong". With most of these English has a plain object; German uses the dative: {Ich helfe ihm} "I help him", {Sie folgen mir} "they follow me".

## The order

With two nouns, the person usually comes before the thing: {dem Kind das Brot}. If the thing is a pronoun, it moves ahead: {Ich gebe es dem Kind} "I give it to the child".`),
  vocab: [
    V('helfen', 'helfen', 'to help'),
    V('danken', 'danken', 'to thank'),
    V('folgen', 'folgen', 'to follow'),
    V('dienen', 'dienen', 'to serve'),
    V('gehören', 'gehören', 'to belong'),
    V('aus', 'aus', 'out of, from'),
    V('nach', 'nach', 'after; to (city, country)'),
    V('seit', 'seit', 'since, for'),
    V('von', 'von', 'from, of'),
    V('zu', 'zu', 'to'),
    V('ewig', 'ewig', 'eternal'),
  ],
  rules: [
    { n: '1', text: T('{aus}, {bei}, {mit}, {nach}, {seit}, {von}, {zu} take the dative.') },
    { n: '2', text: T('{helfen}, {danken}, {folgen}, {dienen}, {gehören}: the person is in the dative.') },
    { n: '3', text: T('In the plural: {den} + noun with {-n}.') },
  ],
  notes: [
    { label: T('uns and euch'), text: T('{uns} and {euch} serve both accusative and dative. The other persons have two forms: {mich} and {mir}, {dich} and {dir}, {ihn} and {ihm}.') },
  ],
  examples: [
    { text: 'denn du bist bei mir', gloss: T('For you are with me.') },
    { text: 'und ich gebe ihnen das ewige Leben', gloss: T('And I give them eternal life.') },
    { text: 'Niemand kann zwei Herren dienen', gloss: T('No one can serve two masters.') },
    { text: 'Ich danke dir und helfe den Kindern.', gloss: T('I thank you and help the children.') },
  ],
  tables: [
    { caption: T('Accusative and dative of the pronouns'), head: [T('Subject'), T('Accusative'), T('Dative')], rows: [['ich', 'mich', 'mir'], ['du', 'dich', 'dir'], ['er', 'ihn', 'ihm'], [T('sie (she)'), 'sie', 'ihr'], ['es', 'es', 'ihm'], ['wir', 'uns', 'uns'], ['ihr', 'euch', 'euch'], [T('sie (they)'), 'sie', 'ihnen']] },
  ],
  exercise: { kind: 'choose', prompt: T('"I help him" is:'), options: [T('Ich helfe ihm.'), T('Ich helfe ihn.'), T('Ich helfe er.')], answer: 0, explanation: T('{helfen} takes the dative: {ihm}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in the article: "Sie kommt mit ___ Vater" ("She comes with the father").'), answer: 'dem', hint: T('{mit} takes the dative; {Vater} is masculine.'), explanation: T('The masculine dative article is {dem}.') },
    { kind: 'choose', prompt: T('Which preposition takes the dative?'), options: [T('von'), T('für'), T('ohne')], answer: 0, explanation: T('{für} and {ohne} take the accusative.') },
    { kind: 'match', prompt: T('Match the subject with its dative pronoun.'), pairs: [{ a: 'ich', b: 'mir' }, { a: 'du', b: 'dir' }, { a: 'er', b: 'ihm' }, { a: 'wir', b: 'uns' }], answer: [0, 1, 2, 3], explanation: T('{ihm} has the {m} of the article {dem}.') },
  ],
};
