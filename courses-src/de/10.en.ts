import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('The nominative'),
  subtitle: T('Ich bin das Licht der Welt'),
  section: T('The cases'),
  bibleRef: ['JHN.8.12', 'MAT.5.13-14', 'JHN.1.1'],
  body: C(`The nominative is the dictionary form: {der}, {die}, {das}. It has two uses.

## The subject

It is the one who acts or is being talked about: {Der Hirte sucht das Schaf} "the shepherd is looking for the sheep". The verb agrees with it.

## The noun after sein

With {sein} "to be" both sides are the same person or thing, and both stay in the nominative: {Er ist der Vater} "he is the father", never {den}. The same happens with {werden} "to become" and {heißen} "to be called": {Er wird ein guter König} "he becomes a good king".

## The present of sein

{ich bin} "I am", {du bist} "you are" to one person, {er ist} "he is", {wir sind} "we are", {ihr seid} "you are" to several, {sie sind} "they are". German separates "you" for one person and "you" for several: {Du bist bei mir} "you are with me", {Ihr seid das Licht der Welt} "you are the light of the world".

## Finding the subject

It does not always come first. In {Den Sohn liebt der Vater}, {der Vater} is the subject: "the father loves the son".`),
  vocab: [
    V('sein', 'sein', 'to be'),
    V('werden', 'werden', 'to become'),
    V('heißen', 'heißen', 'to be called'),
    V('der König', 'König', 'king'),
    V('das Salz', 'Salz', 'salt'),
    V('die Erde', 'Erde', 'earth'),
    V('der Jünger', 'Jünger', 'disciple'),
    V('bei', 'bei', 'with, near'),
    V('gut', 'gut', 'good'),
  ],
  rules: [
    { n: '1', text: T('The subject is in the nominative, wherever it stands.') },
    { n: '2', text: T('After {sein}, {werden}, {heißen}: nominative again.') },
    { n: '3', text: T('{sein}: {bin}, {bist}, {ist}, {sind}, {seid}, {sind}.') },
  ],
  notes: [
    { label: T('John 1:1'), text: T('In {Gott war das Wort} both nouns are nominative because of {war} "was". The subject is {das Wort}, which the verse has been speaking about. The Schlachter Bible has the direct order: {das Wort war Gott}.') },
  ],
  examples: [
    { text: 'Ihr seid das Salz der Erde.', gloss: T('You are the salt of the earth.') },
    { text: 'Ihr seid das Licht der Welt.', gloss: T('You are the light of the world.') },
    { text: 'und Gott war das Wort', gloss: T('And the Word was God.') },
    { text: 'Den König sucht der Mann.', gloss: T('The man is looking for the king.') },
  ],
  tables: [
    { caption: T('The present of sein'), head: [T('Person'), T('Form'), T('Meaning')], rows: [['ich', 'bin', T('am')], ['du', 'bist', T('are (one person)')], ['er, sie, es', 'ist', T('is')], ['wir', 'sind', T('are')], ['ihr', 'seid', T('are (several)')], ['sie', 'sind', T('are')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Fill in: "Er ist ___ guter König" ("He is a good king").'), options: [T('einen'), T('ein'), T('einem')], answer: 1, explanation: T('After {sein} comes the nominative; {einen} would be a direct object.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {sein}: "Ihr ___ das Salz der Erde" ("You are the salt of the earth").'), answer: 'seid', hint: T('The {ihr} form differs from the {wir} form.'), explanation: T('{ihr seid} is "you are" to several people; {sind} goes with {wir} and {sie}.') },
    { kind: 'choose', prompt: T('What is the subject of "Den Vater liebt der Sohn"?'), options: [T('den Vater'), T('der Sohn'), T('both')], answer: 1, explanation: T('{der} is nominative and marks the one who loves; {den} marks the one who is loved.') },
    { kind: 'match', prompt: T('Match the pronoun with the form of {sein}.'), pairs: [{ a: 'ich', b: 'bin' }, { a: 'du', b: 'bist' }, { a: 'er', b: 'ist' }, { a: 'wir', b: 'sind' }], answer: [0, 1, 2, 3], explanation: T('No rule connects these forms; they are learned by heart.') },
  ],
};
