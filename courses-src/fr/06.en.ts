import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Gender by the ending'),
  subtitle: T('la vérité, le commandement'),
  section: T('The noun'),
  bibleRef: ['JHN.13.34', '1CO.13.13', 'JHN.10.16'],
  body: C(`When a noun is about things, its gender has no visible logic. But the end of the word gives good clues.

## Feminine endings

{-tion} and {-sion}: {la nation} "the nation". {-té}: {la vérité}. {-ance} and {-ence}: {l’espérance} "hope". {-esse}: {la sagesse} "wisdom". {-ure}: {la nourriture} "food".

## Masculine endings

{-ment}: {le commandement} "the commandment". {-age}: {le village} "the village". {-eau}: {le troupeau} "the flock". {-ier}: {le sentier}.

## The exceptions

These are clues, not laws. {le silence} is masculine. {l’eau}, {l’image} and {la page} are feminine.

## A final -e does not decide

There are many masculine nouns in {-e}: {le livre} "the book", {le temple} "the temple". And feminine ones: {la table} "the table".

## Do not look for a reason

English gives no help here, because its nouns for things have no gender. {la mer} "the sea" and {la dent} "the tooth" are feminine; {l’arbre} "the tree" is masculine. Learn each noun with {un} or {une}, which show the gender even before a vowel: {un arbre}, {une image}.`),
  vocab: [
    V('nation', 'nation', 'nation'),
    V('espérance', 'espérance', 'hope'),
    V('sagesse', 'sagesse', 'wisdom'),
    V('commandement', 'commandement', 'commandment'),
    V('village', 'village', 'village'),
    V('troupeau', 'troupeau', 'flock'),
    V('livre', 'livre', 'book'),
    V('table', 'table', 'table'),
    V('arbre', 'arbre', 'tree'),
    V('dent', 'dent', 'tooth'),
    V('charité', 'charité', 'charity, love'),
  ],
  rules: [
    { n: '1', text: T('Usually feminine: {-tion}, {-sion}, {-té}, {-ance}, {-ence}, {-esse}, {-ure}.') },
    { n: '2', text: T('Usually masculine: {-ment}, {-age}, {-eau}, {-ier}.') },
    { n: '3', text: T('Before a vowel, {l’} hides the gender: learn with {un} or {une}.') },
  ],
  notes: [
    { label: T('Nouns in -eur'), text: T('Those about feelings or qualities are mostly feminine: {la douleur} "pain", {la peur} "fear". But {le bonheur} "happiness" and {l’honneur} "honor" are masculine.') },
  ],
  examples: [
    { text: 'la foi, l’espérance, la charité', gloss: T('Faith, hope, love.') },
    { text: 'Je vous donne un commandement nouveau', gloss: T('I give you a new commandment.') },
    { text: 'il y aura un seul troupeau, un seul berger', gloss: T('There will be one flock, one shepherd.') },
  ],
  tables: [
    { caption: T('Clues to gender'), head: [T('Ending'), T('Gender'), T('Example')], rows: [['-tion', T('feminine'), 'la nation'], ['-té', T('feminine'), 'la vérité'], ['-ance, -ence', T('feminine'), 'l’espérance'], ['-ment', T('masculine'), 'le commandement'], ['-age', T('masculine'), 'le village'], ['-eau', T('masculine'), 'le troupeau']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which of these nouns is feminine?'), options: [T('nation'), T('village'), T('commandement')], answer: 0, explanation: T('{-tion} is a feminine ending; {-age} and {-ment} are usually masculine.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with the word for "a": "___ troupeau".'), answer: 'un', hint: T('Look at the ending {-eau}.'), explanation: T('{troupeau} is masculine, like most nouns in {-eau}.') },
    { kind: 'choose', prompt: T('Which of these nouns goes against the clue and is masculine?'), options: [T('silence'), T('espérance'), T('patience')], answer: 0, explanation: T('{-ance} and {-ence} are usually feminine endings, but it is {le silence}.') },
    { kind: 'match', prompt: T('Match the noun with its meaning.'), pairs: [{ a: 'l’espérance', b: T('hope') }, { a: 'la dent', b: T('the tooth') }, { a: 'le troupeau', b: T('the flock') }, { a: 'la sagesse', b: T('wisdom') }], answer: [0, 1, 2, 3], explanation: T('The gender belongs to the French word, not to its translation: {la dent} is feminine.') },
  ],
};
