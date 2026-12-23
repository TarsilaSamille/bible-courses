import { C, T, V } from '../shared.mts';

export default {
  id: 32,
  title: T('Personal pronouns'),
  subtitle: T('du, ihr, Sie; er, sie, es; sich'),
  section: T('Pronouns'),
  bibleRef: ['JHN.15.9', '1JN.4.19', 'JHN.21.16'],
  body: C(`Here the forms you have already seen come together, along with three details: forms of address, the gender of things, and {sich}.

## Three ways of saying "you"

{du} for a friend, a relative, a child and God. {ihr} for several of them. {Sie}, with a capital, for people addressed formally, one or many: {Kommen Sie?}

## er, sie, es for things

The pronoun follows the gender of the word, where English says "it": {der Tisch} "the table" is {er}, {die Tür} is {sie}, {das Buch} is {es}. {Wo ist der Tisch? Er ist hier.}

## Who is sie?

The verb settles it: {sie kommt} "she is coming", {sie kommen} "they are coming".

## sich

When the action returns to the subject, use {mich}, {dich}, {uns}, {euch}; and {sich} for "he, she, they" and {Sie}: {Ich freue mich} "I am glad", {Er freut sich} "he is glad". Many German verbs carry this pronoun where English has none.

## Things after a preposition

As a rule people do not say {mit es}. They join {da-}: {damit} "with it", {davon} "of it", {darauf} "on it", like English "thereof, thereon". An {r} comes in before a vowel.`),
  vocab: [
    V('du', 'du', 'you (one, familiar)'),
    V('ihr', 'ihr', 'you (several, familiar)'),
    V('Sie', 'Sie', 'you (polite)'),
    V('sich', 'sich', 'himself, herself, themselves'),
    V('der Tisch', 'Tisch', 'table'),
    V('waschen', 'waschen', 'to wash'),
    V('setzen', 'setzen', 'to set, seat'),
    V('zuerst', 'zuerst', 'first'),
    V('darauf', 'darauf', 'on it'),
  ],
  rules: [
    { n: '1', text: T('One friend: {du}. Several: {ihr}. Polite: {Sie}.') },
    { n: '2', text: T('The pronoun follows the gender of the word: {der Tisch} is {er}.') },
    { n: '3', text: T('{sich} serves {er}, {sie}, {es}, plural {sie} and {Sie}.') },
  ],
  notes: [
    { label: T('God is addressed as du'), text: T('German prayers say {du} to God: {denn du bist bei mir}. It is the form of closeness, like old English "thou", and not a lack of respect.') },
  ],
  examples: [
    { text: 'Gleichwie mich mein Vater liebt, also liebe ich euch auch.', gloss: T('As my Father loves me, so I also love you.') },
    { text: 'denn er hat uns zuerst geliebt', gloss: T('For he loved us first.') },
    { text: 'du weißt, daß ich dich liebhabe', gloss: T('You know that I love you.') },
    { text: 'Der Tisch ist alt, aber er ist schön.', gloss: T('The table is old, but it is beautiful.') },
  ],
  tables: [
    { caption: T('All the forms'), head: [T('Subject'), T('Accusative'), T('Dative'), T('Reflexive (acc.)')], rows: [['ich', 'mich', 'mir', 'mich'], ['du', 'dich', 'dir', 'dich'], ['er', 'ihn', 'ihm', 'sich'], [T('sie (she)'), 'sie', 'ihr', 'sich'], ['es', 'es', 'ihm', 'sich'], ['wir', 'uns', 'uns', 'uns'], ['ihr', 'euch', 'euch', 'euch'], [T('sie (they)'), 'sie', 'ihnen', 'sich'], ['Sie', 'Sie', 'Ihnen', 'sich']] },
  ],
  exercise: { kind: 'choose', prompt: T('"Wo ist der Tisch?" Which answer fits?'), options: [T('Es ist hier.'), T('Sie ist hier.'), T('Er ist hier.')], answer: 2, explanation: T('{der Tisch} is masculine, and the pronoun is {er}, even for a thing.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Das Kind freut ___" ("The child is glad").'), answer: 'sich', hint: T('The action returns to the subject, third person.'), explanation: T('In the third person the reflexive is {sich}, singular and plural.') },
    { kind: 'choose', prompt: T('How do you ask an adult stranger for help?'), options: [T('Kannst du mir helfen?'), T('Könnt ihr mir helfen?'), T('Können Sie mir helfen?')], answer: 2, explanation: T('With people you do not know use {Sie}; {du} and {ihr} are familiar.') },
    { kind: 'match', prompt: T('Match the sentence with its meaning.'), pairs: [{ a: 'sie kommt', b: T('she is coming') }, { a: 'sie kommen', b: T('they are coming') }, { a: 'ihr kommt', b: T('you are coming (several friends)') }, { a: 'er kommt', b: T('he is coming') }], answer: [0, 1, 2, 3], explanation: T('The verb ending separates {sie} "she" from {sie} "they".') },
  ],
};
