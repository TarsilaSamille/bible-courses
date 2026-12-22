import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('Reading: the Lord\'s Prayer and Psalm 23'),
  subtitle: T('Padre nostro che sei nei cieli'),
  section: T('Verb tenses'),
  bibleRef: ['MAT.6.9-13', 'PSA.23.1-4'],
  body: C(`Two texts many people know by heart. Read them aloud.

## Three petitions with the congiuntivo

{sia santificato}, {venga il tuo regno}, {sia fatta la tua volontà}: "be hallowed", "come", "be done". It is the {congiuntivo} standing alone to express a wish. {fatta} agrees with {volontà}, feminine.

## Three direct requests

{dacci} is {da’} "give" + {ci} "us": the sound doubles in writing. {rimettici} is {rimetti} + {ci} "forgive us". {liberaci} is {libera} + {ci} "deliver us". In an affirmative command the pronoun goes at the end and is attached.

## The Psalm

{nulla mi manca} "I lack nothing", literally "nothing is lacking to me": {manca} agrees with {nulla}, and {mi} is "to me". {mi guida} "he guides me", {mi conduce} "he leads me". After {con} the pronoun changes: {con me} "with me". After a preposition use {me}, {te}, {lui}, {lei}, {noi}, {voi}, {loro}.`),
  vocab: [
    V('padre', 'padre', 'father'),
    V('cielo', 'cielo', 'heaven, sky'),
    V('regno', 'regno', 'kingdom'),
    V('volontà', 'volontà', 'will'),
    V('nome', 'nome', 'name'),
    V('rimettere', 'rimettere', 'to forgive (debts)'),
    V('debito', 'debito', 'debt'),
    V('liberare', 'liberare', 'to deliver, to free'),
    V('pastore', 'pastore', 'shepherd'),
    V('mancare', 'mancare', 'to be lacking'),
  ],
  rules: [
    { n: '1', text: T('{Congiuntivo} on its own = a wish: {venga}, {sia}.') },
    { n: '2', text: T('In an affirmative "you" command the pronoun attaches at the end: {liberaci}.') },
    { n: '3', text: T('After a preposition: {me}, {te}, {lui}, {lei}.') },
  ],
  notes: [
    { label: T('Padre nostro'), text: T('The possessive usually comes first: {il nostro padre}. Here it comes after, with no article, because someone is being addressed.') },
  ],
  examples: [
    { text: 'venga il tuo regno', gloss: T('Your kingdom come.') },
    { text: 'Dacci oggi il nostro pane quotidiano', gloss: T('Give us today our daily bread.') },
    { text: 'Il Signore è il mio pastore: nulla mi manca.', gloss: T('The Lord is my shepherd: I lack nothing.') },
  ],
  tables: [
    { caption: T('Command plus pronoun'), head: [T('Joined'), T('Parts'), T('Meaning')], rows: [['dacci', 'da’ + ci', T('give us')], ['liberaci', 'libera + ci', T('deliver us')], ['rimettici', 'rimetti + ci', T('forgive us')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{venga il tuo regno} expresses:'), options: [T('a present fact'), T('a past event'), T('a wish')], answer: 2, explanation: T('{venga} is {congiuntivo}; a present fact would be {viene}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "tu sei con ___" ("you are with me").'), answer: 'me', hint: T('Pronoun after a preposition.'), explanation: T('Before the verb it is {mi}; after a preposition it is {me}.') },
    { kind: 'choose', prompt: T('What is {ci} in {liberaci}?'), options: [T('"me"'), T('"him"'), T('"us"')], answer: 2, explanation: T('It attaches at the end because the verb is a command.') },
    { kind: 'match', prompt: T('Match the Italian with its meaning.'), pairs: [{ a: 'regno', b: T('kingdom') }, { a: 'volontà', b: T('will') }, { a: 'cieli', b: T('heavens') }, { a: 'debiti', b: T('debts') }], answer: [0, 1, 2, 3], explanation: T('{volontà} does not change in the plural, like every noun with a final accent.') },
  ],
};
