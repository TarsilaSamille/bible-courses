import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('The whole sentence'),
  subtitle: T('è arrivata Maria; bisogna pregare; lo vedo, Pietro'),
  section: T('Readings and review'),
  bibleRef: ['LUK.15.20', 'LUK.2.11'],
  body: C(`Now the pieces together, with what Italian does in its own way.

## The subject can come after

With news, the verb opens: {è arrivata Maria} "Maria has arrived", {è nato per voi un Salvatore}. The verb still agrees with the subject.

## The object first

When the object is moved to the front, a pronoun repeats it: {il pane lo compro io} "the bread, I will buy it".

## Needing and liking

{bisogna} + infinitive is "it is necessary": {bisogna pregare}. {piacere} works like "to be pleasing": {mi piace il libro} "I like the book", {mi piacciono i libri} "I like the books". The one who likes is {mi}.

## Making someone do

{fare} + infinitive: {ti faccio leggere} "I make you read", {mi fa riposare} "he makes me rest".

## Highlighting

{È … che}: {è Dio che salva} "it is God who saves".`),
  vocab: [
    V('bisogna', 'bisogna', 'it is necessary'),
    V('piacere', 'piacere', 'to be pleasing, to like'),
    V('comprare', 'comprare', 'to buy'),
    V('riposare', 'riposare', 'to rest'),
    V('salvatore', 'salvatore', 'savior'),
    V('compassione', 'compassione', 'compassion'),
    V('correre', 'correre', 'to run'),
    V('baciare', 'baciare', 'to kiss'),
  ],
  rules: [
    { n: '1', text: T('A new subject can come after the verb.') },
    { n: '2', text: T('An object in front needs a pronoun: {il pane lo compro}.') },
    { n: '3', text: T('{piacere} agrees with what pleases.') },
  ],
  notes: [
    { label: T('The passato remoto in reading'), text: T('In narrative you will see {disse}, {vide} "saw", {ebbe} "had", {corse} "ran", {andò} "went". Recognizing them is enough; when speaking, use the {passato prossimo}.') },
  ],
  examples: [
    { text: 'suo padre lo vide e ne ebbe compassione', gloss: T('His father saw him and had compassion on him.') },
    { text: 'è nato per voi un Salvatore', gloss: T('A Savior has been born to you.') },
    { text: 'Mi piacciono i Salmi.', gloss: T('I like the Psalms.') },
  ],
  tables: [
    { caption: T('Passato remoto to recognize'), head: [T('Form'), T('Infinitive'), T('Meaning')], rows: [['vide', 'vedere', T('saw')], ['ebbe', 'avere', T('had')], ['corse', 'correre', T('ran')], ['venne', 'venire', T('came')], ['fu', 'essere', T('was')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"I like the books" is:'), options: [T('Mi piacciono i libri'), T('Mi piace i libri'), T('Io piaccio i libri')], answer: 0, explanation: T('The subject is {i libri}, so the verb is plural.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Il pane ___ compro io".'), answer: 'lo', hint: T('It repeats {il pane}.'), explanation: T('An object in front is picked up by a pronoun of the same gender.') },
    { kind: 'choose', prompt: T('In {ne ebbe compassione}, {ne} is:'), options: [T('on him'), T('not'), T('nor')], answer: 0, explanation: T('{avere compassione di} takes {di}, and {ne} replaces {di lui}.') },
    { kind: 'match', prompt: T('Match the passato remoto with the passato prossimo.'), pairs: [{ a: 'disse', b: 'ha detto' }, { a: 'vide', b: 'ha visto' }, { a: 'venne', b: 'è venuto' }, { a: 'corse', b: 'è corso' }], answer: [0, 1, 2, 3], explanation: T('The event is the same; the tone moves from narrative to conversation.') },
  ],
};
