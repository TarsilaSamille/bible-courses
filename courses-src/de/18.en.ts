import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('The present tense'),
  subtitle: T('ich glaube, du glaubst, er glaubt'),
  section: T('Verbs'),
  bibleRef: ['JHN.1.5', '1CO.13.7', 'PSA.121.3'],
  body: C(`The infinitive, the dictionary form, almost always ends in {-en}: {glauben} "to believe". Take off {-en} and add the ending of the person.

## The endings

{ich glaube}, {du glaubst}, {er glaubt}, {wir glauben}, {ihr glaubt}, {sie glauben}. The polite form {Sie} "you" uses the "they" form: {Sie glauben}.

## Verbs that change their vowel

Only with {du} and {er}, many verbs change the vowel. From {e} to {i}: {geben}, {du gibst}, {er gibt}; {sprechen} "to speak", {er spricht}. From {e} to {ie}: {sehen}, {er sieht}; {lesen}, {er liest}. From {a} to {ä}: {schlafen} "to sleep", {er schläft}.

## A supporting e

A stem in {-t} or {-d} needs an {e} to be pronounceable: {arbeiten} "to work", {er arbeitet}; {finden} "to find", {er findet}.

## One present for everything

{Er liest} means both "he reads" and "he is reading". German has no special form for the action in progress, and the present can also speak of the near future.`),
  vocab: [
    V('glauben', 'glauben', 'to believe'),
    V('sprechen', 'sprechen', 'to speak'),
    V('schlafen', 'schlafen', 'to sleep'),
    V('arbeiten', 'arbeiten', 'to work'),
    V('finden', 'finden', 'to find'),
    V('scheinen', 'scheinen', 'to shine; to seem'),
    V('hoffen', 'hoffen', 'to hope'),
    V('leben', 'leben', 'to live'),
    V('beten', 'beten', 'to pray'),
    V('alles', 'alles', 'everything'),
  ],
  rules: [
    { n: '1', text: T('Endings: {-e}, {-st}, {-t}, {-en}, {-t}, {-en}.') },
    { n: '2', text: T('The vowel change happens only with {du} and {er}, {sie}, {es}.') },
    { n: '3', text: T('Stem in {-t} or {-d}: {er arbeitet}, {er findet}.') },
  ],
  notes: [
    { label: T('The old -et'), text: T('The 1912 Bible sometimes keeps an {e} that has since dropped out: {sie glaubet} is today\'s {sie glaubt}, {er führet} is {er führt} "he leads". The meaning is the same.') },
  ],
  examples: [
    { text: 'Und das Licht scheint in der Finsternis', gloss: T('And the light shines in the darkness.') },
    { text: 'sie glaubet alles, sie hoffet alles', gloss: T('It believes everything, it hopes everything (love).') },
    { text: 'der dich behütet schläft nicht', gloss: T('He who keeps you does not sleep.') },
    { text: 'Er liest und betet jeden Tag.', gloss: T('He reads and prays every day.') },
  ],
  tables: [
    { caption: T('The present'), head: [T('Person'), 'glauben', 'geben', 'schlafen', 'arbeiten'], rows: [['ich', 'glaube', 'gebe', 'schlafe', 'arbeite'], ['du', 'glaubst', 'gibst', 'schläfst', 'arbeitest'], ['er, sie, es', 'glaubt', 'gibt', 'schläft', 'arbeitet'], ['wir', 'glauben', 'geben', 'schlafen', 'arbeiten'], ['ihr', 'glaubt', 'gebt', 'schlaft', 'arbeitet'], ['sie, Sie', 'glauben', 'geben', 'schlafen', 'arbeiten']] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the present of {geben} with {er}?'), options: [T('er gibt'), T('er gebt'), T('er gibst')], answer: 0, explanation: T('The {e} becomes {i}, and the ending for {er} is {-t}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {scheinen}: "Das Licht ___ in der Finsternis" ("The light shines in the darkness").'), answer: 'scheint', hint: T('Present, third person singular.'), explanation: T('{das Licht} counts as {es}: stem {schein-} plus {-t}.') },
    { kind: 'choose', prompt: T('How do you say "he is reading"?'), options: [T('Er liest.'), T('Er ist liest.'), T('Er lest.')], answer: 0, explanation: T('The simple present covers the action in progress, and {lesen} changes {e} to {ie}.') },
    { kind: 'match', prompt: T('Match the pronoun with the form of {sprechen}.'), pairs: [{ a: 'ich', b: 'spreche' }, { a: 'du', b: 'sprichst' }, { a: 'er', b: 'spricht' }, { a: 'ihr', b: 'sprecht' }], answer: [0, 1, 2, 3], explanation: T('The vowel changes with {du} and {er}, but not with {ihr}.') },
  ],
};
