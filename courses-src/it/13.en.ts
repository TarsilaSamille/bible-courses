import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('Relative pronouns'),
  subtitle: T('che, cui, il quale, chi'),
  section: T('Pronouns and the passive'),
  bibleRef: ['JHN.1.9', 'JHN.1.6', 'MAT.7.8'],
  body: C(`The relative joins two clauses through a word they share.

## che

It is the most used and never changes: {la luce che splende} "the light that shines". It can be the subject, as there, or the object: in {l’uomo che vedo} "the man I see", I am the one seeing, and {che} is what is seen.

## cui

After a preposition, {che} gives way to {cui}: {la casa in cui abito} "the house I live in", {l’amico con cui parlo} "the friend I talk with". With an article and no preposition it is "whose": {un uomo il cui nome era Giovanni}. The article agrees with the thing possessed.

## il quale

{il quale}, {la quale}, {i quali}, {le quali} is more formal and shows gender and number. It is common in the Bible.

## chi and quello che

{chi} is "whoever, the one who", with a singular verb: {chi cerca trova} "whoever seeks finds". For things, {quello che} or {ciò che}: "what". {dove} is "where".`),
  vocab: [
    V('che', 'che', 'that, which, who'),
    V('cui', 'cui', 'which, whom (with preposition)'),
    V('quale', 'quale', 'which'),
    V('chi', 'chi', 'who, whoever'),
    V('ciò', 'ciò', 'that'),
    V('dove', 'dove', 'where'),
    V('illuminare', 'illuminare', 'to give light to'),
    V('mandare', 'mandare', 'to send'),
    V('amico', 'amico', 'friend'),
  ],
  rules: [
    { n: '1', text: T('No preposition: {che}. With a preposition: {cui}.') },
    { n: '2', text: T('"Whose": article + {cui} + noun.') },
    { n: '3', text: T('{chi} = "the one who", always with a singular verb.') },
  ],
  notes: [
    { label: T('It cannot be left out'), text: T('English can say "the man I see". Italian must keep it: {l’uomo che vedo}.') },
  ],
  examples: [
    { text: 'La vera luce che illumina ogni uomo', gloss: T('The true light that gives light to every man') },
    { text: 'Vi fu un uomo mandato da Dio, il cui nome era Giovanni.', gloss: T('There was a man sent from God, whose name was John.') },
    { text: 'chi cerca trova', gloss: T('The one who seeks finds.') },
  ],
  tables: [
    { caption: T('Choosing the relative'), head: [T('Role'), T('Relative'), T('Example')], rows: [[T('subject'), 'che', 'la luce che splende'], [T('object'), 'che', 'l’uomo che vedo'], [T('with preposition'), 'cui', 'la casa in cui abito'], [T('possession'), 'il cui, la cui', 'un uomo il cui nome…']] },
  ],
  exercise: { kind: 'choose', prompt: T('"The book I am talking about" is:'), options: [T('il libro di che parlo'), T('il libro di cui parlo'), T('il libro che parlo')], answer: 1, explanation: T('{parlare di} needs its preposition, and after it comes {cui}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Dio, ___ ama il mondo, è buono".'), answer: 'che', hint: T('Subject, no preposition; three letters.'), explanation: T('God is the one who loves, and there is no preposition.') },
    { kind: 'choose', prompt: T('In {l’uomo che vedo}, {che} is:'), options: [T('the subject of {vedo}'), T('the object of {vedo}'), T('an adjective of {uomo}')], answer: 1, explanation: T('The subject is "I", hidden in {vedo}.') },
    { kind: 'match', prompt: T('Match the relative with its meaning.'), pairs: [{ a: 'chi', b: T('the one who') }, { a: 'ciò che', b: T('what') }, { a: 'il cui', b: T('whose') }, { a: 'in cui', b: T('in which') }], answer: [0, 1, 2, 3], explanation: T('The last two use {cui}: one for possession, the other with a preposition.') },
  ],
};
