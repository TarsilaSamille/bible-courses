import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Personal pronouns'),
  subtitle: T('je le vois, je lui parle, avec moi'),
  section: T('Pronouns'),
  bibleRef: ['JHN.10.27-28', 'JHN.15.4', 'JHN.10.14'],
  body: C(`The pronoun changes with its role in the sentence: who acts, who receives, to whom.

## Direct object

{me}, {te}, {le}, {la}, {nous}, {vous}, {les}. It comes before the verb, unlike English: {je le vois} "I see him", {je la connais} "I know her", {je les aime} "I love them". Before a vowel: {m’}, {t’}, {l’}.

## Indirect object

With verbs that take {à} + person, use {lui} "to him, to her" and {leur} "to them": {je parle à Marie}, {je lui parle}. {me}, {te}, {nous} and {vous} do not change.

## Strong forms

After a preposition, and for emphasis: {moi}, {toi}, {lui}, {elle}, {nous}, {vous}, {eux}, {elles}. {avec moi} "with me", {pour eux} "for them", {moi, je crois} "as for me, I believe".

## The place

The pronoun stands before the auxiliary: {je l’ai vu} "I saw him". With an infinitive, it stands before the infinitive: {je veux le voir} "I want to see him". The negative surrounds it all: {je ne le vois pas}.`),
  vocab: [
    V('le', 'le', 'him, it'),
    V('lui', 'lui', 'to him, to her; him'),
    V('leur', 'leur', 'to them; their'),
    V('moi', 'moi', 'me'),
    V('toi', 'toi', 'you'),
    V('eux', 'eux', 'them'),
    V('suivre', 'suivre', 'to follow'),
    V('demeurer', 'demeurer', 'to remain'),
    V('connaître', 'connaître', 'to know'),
    V('même', 'même', 'same, even'),
  ],
  rules: [
    { n: '1', text: T('Direct: {le}, {la}, {les}. Indirect: {lui}, {leur}.') },
    { n: '2', text: T('Before the verb; with an infinitive, before the infinitive.') },
    { n: '3', text: T('After a preposition: {moi}, {toi}, {lui}, {elle}, {nous}, {vous}, {eux}, {elles}.') },
  ],
  notes: [
    { label: T('lui, two uses'), text: T('Before the verb, {lui} is "to him" or "to her". After a preposition, {lui} is only "him"; "her" is {elle}: {je lui parle}, but {avec elle}.') },
  ],
  examples: [
    { text: 'je les connais, et elles me suivent', gloss: T('I know them, and they follow me.') },
    { text: 'Je leur donne la vie éternelle', gloss: T('I give them eternal life.') },
    { text: 'Demeurez en moi, et je demeurerai en vous', gloss: T('Remain in me, and I will remain in you.') },
  ],
  tables: [
    { caption: T('The pronouns'), head: [T('Subject'), T('Direct'), T('Indirect'), T('Strong')], rows: [['je', 'me', 'me', 'moi'], ['tu', 'te', 'te', 'toi'], ['il', 'le', 'lui', 'lui'], ['elle', 'la', 'lui', 'elle'], ['nous', 'nous', 'nous', 'nous'], ['vous', 'vous', 'vous', 'vous'], ['ils', 'les', 'leur', 'eux'], ['elles', 'les', 'leur', 'elles']] },
  ],
  exercise: { kind: 'choose', prompt: T('"I speak to him" is:'), options: [T('Je le parle'), T('Je lui parle'), T('Je parle il')], answer: 1, explanation: T('You say {parler à quelqu’un}, so the pronoun is the indirect one.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Voici mes brebis. Je ___ connais." ("Here are my sheep. I know them.")'), answer: 'les', hint: T('Direct object, plural.'), explanation: T('{connaître} takes a direct object, and the plural is the same for both genders.') },
    { kind: 'choose', prompt: T('"With them" is:'), options: [T('avec ils'), T('avec eux'), T('avec leur')], answer: 1, explanation: T('After a preposition use the strong form.') },
    { kind: 'match', prompt: T('Match the subject with the strong form.'), pairs: [{ a: 'je', b: 'moi' }, { a: 'tu', b: 'toi' }, { a: 'il', b: 'lui' }, { a: 'ils', b: 'eux' }], answer: [0, 1, 2, 3], explanation: T('In {elle}, {nous}, {vous} and {elles}, the strong form is the same as the subject.') },
  ],
};
