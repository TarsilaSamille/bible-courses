import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Relative pronouns'),
  subtitle: T('qui, que, dont, où'),
  section: T('Pronouns'),
  bibleRef: ['JHN.4.14', 'JHN.1.15', 'LUK.15.13', 'JHN.15.3'],
  body: C(`The relative joins two sentences and avoids repeating the noun. The choice between {qui} and {que} depends on its role in the second sentence, not on whether it is a person or a thing.

## qui and que

{qui} is the subject, and the verb follows at once: {l’homme qui parle} "the man who speaks". {que} is the direct object, and another subject follows: {l’homme que je vois} "the man I see".

{que} becomes {qu’} before a vowel; {qui} never loses its {i}. English can leave the relative out; French cannot.

## dont

It replaces {de} + noun: {l’homme dont je parle} "the man I am speaking of", {la femme dont le fils est malade} "the woman whose son is ill".

## où

It serves for place and also for time: {le pays où il habite} "the country where he lives", {le jour où il est né} "the day he was born".

## With other prepositions

Person: preposition + {qui}: {l’ami avec qui je parle}. Thing: {lequel}, {laquelle}: {la maison dans laquelle il entre}.

## What

{ce qui} is a subject, {ce que} an object: {je crois ce que tu dis} "I believe what you say".`),
  vocab: [
    V('qui', 'qui', 'who, which (subject)'),
    V('que', 'que', 'that, whom (object)'),
    V('dont', 'dont', 'of which, of whom, whose'),
    V('lequel', 'lequel', 'which'),
    V('pays', 'pays', 'country'),
    V('éloigné', 'éloigné', 'distant'),
    V('annoncer', 'annoncer', 'to announce'),
    V('malade', 'malade', 'ill'),
    V('bien', 'bien', 'good; property'),
    V('comprendre', 'comprendre', 'to understand'),
  ],
  rules: [
    { n: '1', text: T('{qui} + verb; {que} + subject + verb.') },
    { n: '2', text: T('{dont} has a {de} hidden inside.') },
    { n: '3', text: T('{où} for place and time.') },
  ],
  notes: [
    { label: T('Agreement with que'), text: T('Since {que} is a direct object before the verb, the participle with {avoir} agrees: {la parole que je vous ai annoncée} (John 15.3) has {-e} because of {parole}.') },
  ],
  examples: [
    { text: 'celui qui boira de l’eau que je lui donnerai n’aura jamais soif', gloss: T('The one who drinks the water that I will give him will never be thirsty.') },
    { text: 'C’est celui dont j’ai dit', gloss: T('This is the one of whom I said.') },
    { text: 'un pays éloigné, où il dissipa son bien', gloss: T('A distant country, where he squandered his property.') },
  ],
  tables: [
    { caption: T('Choosing the relative'), head: [T('Role'), T('Form'), T('Example')], rows: [[T('subject'), 'qui', 'le berger qui parle'], [T('direct object'), 'que', 'le berger que je vois'], [T('with de'), 'dont', 'le berger dont je parle'], [T('place, time'), 'où', 'le pays où il va'], [T('preposition + person'), 'à qui, avec qui', 'le berger à qui je parle']] },
  ],
  exercise: { kind: 'choose', prompt: T('Fill in: "l’homme ___ parle" ("the man who speaks").'), options: [T('qui'), T('que'), T('dont')], answer: 0, explanation: T('The verb follows at once, with no other subject: the relative is the subject.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "le jour ___ il viendra" ("the day he will come").'), answer: 'où', hint: T('It is the same word that is used for a place.'), explanation: T('For time too you use {où}, with an accent. {ou} without one is "or".') },
    { kind: 'choose', prompt: T('"The man I am speaking of" is:'), options: [T('l’homme dont je parle'), T('l’homme que je parle'), T('l’homme où je parle')], answer: 0, explanation: T('You say {parler de quelqu’un}, and {dont} contains that {de}.') },
    { kind: 'match', prompt: T('Match the relative with its role.'), pairs: [{ a: 'qui', b: T('subject') }, { a: 'que', b: T('direct object') }, { a: 'dont', b: T('complement with {de}') }, { a: 'où', b: T('place or time') }], answer: [0, 1, 2, 3], explanation: T('Ask what the relative does in the second sentence, and the form appears.') },
  ],
};
