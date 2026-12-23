import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Reflexive verbs'),
  subtitle: T('se lever, se souvenir, aimez-vous'),
  section: T('Pronouns'),
  bibleRef: ['PHP.4.4', 'JHN.13.34', 'LUK.15.20', 'JHN.9.11'],
  body: C(`In a reflexive verb, the pronoun repeats the subject: {je me lave} "I wash myself".

## The pronouns

{je me}, {tu te}, {il se}, {nous nous}, {vous vous}, {ils se}. Before a vowel: {m’}, {t’}, {s’}. {se lever} "to get up": {je me lève}, {tu te lèves}, {il se lève}, {nous nous levons}, {vous vous levez}, {ils se lèvent}.

## Three meanings

To oneself: {il se lave}. To each other: {ils s’aiment} "they love each other". And verbs where the pronoun is simply part of the word: {se souvenir} "to remember", {s’en aller} "to go away".

Many have no "self" in English: {se promener} is "to go for a walk".

## In the past

The auxiliary is {être}: {il s’est levé}, {elle s’est levée}. If a direct object follows, there is no agreement: {elle s’est lavé les mains} "she washed her hands".

## In commands

{lève-toi!}, {levez-vous!}. When forbidding: {ne te lève pas!}.`),
  vocab: [
    V('se laver', 'laver', 'to wash oneself'),
    V('se lever', 'lever', 'to get up'),
    V('s’asseoir', 'asseoir', 'to sit down'),
    V('s’appeler', 'appeler', 'to be called'),
    V('se réjouir', 'réjouir', 'to rejoice'),
    V('s’inquiéter', 'inquiéter', 'to worry'),
    V('se promener', 'promener', 'to go for a walk'),
    V('s’en aller', 'aller', 'to go away'),
    V('se taire', 'taire', 'to be silent'),
    V('tôt', 'tôt', 'early'),
  ],
  rules: [
    { n: '1', text: T('The pronoun repeats the person of the subject: {je me}, {tu te}, {il se}.') },
    { n: '2', text: T('In the {passé composé}, reflexive verbs use {être}.') },
    { n: '3', text: T('Command: {lève-toi!}. Forbidding: {ne te lève pas!}.') },
  ],
  notes: [
    { label: T('One another'), text: T('To make it clear that the action is mutual, add {les uns les autres}: {aimez-vous les uns les autres}. Without it, {aimez-vous} could be "love yourselves".') },
  ],
  examples: [
    { text: 'Réjouissez-vous toujours dans le Seigneur', gloss: T('Rejoice always in the Lord.') },
    { text: 'Aimez-vous les uns les autres', gloss: T('Love one another.') },
    { text: 'Et il se leva, et alla vers son père', gloss: T('And he got up and went to his father.') },
    { text: 'je me suis lavé, et j’ai recouvré la vue', gloss: T('I washed, and I recovered my sight.') },
  ],
  tables: [
    { caption: T('se lever'), head: [T('Person'), T('Present'), 'Passé composé'], rows: [['je', 'me lève', 'me suis levé'], ['tu', 'te lèves', 't’es levé'], ['il', 'se lève', 's’est levé'], ['elle', 'se lève', 's’est levée'], ['nous', 'nous levons', 'nous sommes levés'], ['vous', 'vous levez', 'vous êtes levés'], ['ils', 'se lèvent', 'se sont levés']] },
  ],
  exercise: { kind: 'choose', prompt: T('"She got up" is:'), options: [T('Elle s’a levé'), T('Elle se lève'), T('Elle s’est levée')], answer: 2, explanation: T('The reflexive uses {être}, and the participle agrees with {elle}. {elle se lève} is present.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Tu ___ lèves tôt" ("you get up early").'), answer: 'te', hint: T('The pronoun repeats the person of {tu}.'), explanation: T('Each subject has its own pronoun: {je me}, {tu te}, {il se}.') },
    { kind: 'choose', prompt: T('The negative of {lève-toi!} is:'), options: [T('Ne lève-toi pas!'), T('Ne toi lève pas!'), T('Ne te lève pas!')], answer: 2, explanation: T('When forbidding, the pronoun goes back before the verb, as {te}.') },
    { kind: 'match', prompt: T('Match the verb with its meaning.'), pairs: [{ a: 's’asseoir', b: T('to sit down') }, { a: 'se taire', b: T('to be silent') }, { a: 's’appeler', b: T('to be called') }, { a: 's’inquiéter', b: T('to worry') }], answer: [0, 1, 2, 3], explanation: T('The dictionary infinitive shows {se}; in a sentence it changes with the person.') },
  ],
};
