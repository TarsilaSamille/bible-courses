import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('The Präteritum, the past of narrative'),
  subtitle: T('er kam, er sagte, es ward Licht'),
  section: T('Verbs'),
  bibleRef: ['LUK.15.20', 'JHN.1.14', 'GEN.1.3'],
  body: C(`In written stories the usual past is the {Präteritum}, a single word. It is the tense of most Bible narrative.

## The endings

Weak verbs add {-te}: {ich sagte}, {du sagtest}, {er sagte}, {wir sagten}, {ihr sagtet}, {sie sagten}. Strong verbs use the second base form: {ich kam}, {du kamst}, {er kam}, {wir kamen}, {ihr kamt}, {sie kamen}. In both groups {ich} and {er} are the same.

## In speech too

Some verbs prefer this past even in conversation: {ich war} "I was", {ich hatte} "I had", {ich konnte} "I could", {ich musste} "I had to".

## One past for two English ones

{Er kam} can be "he came" or "he was coming". The context decides.

## ward

The 1912 Bible uses {ward} in the singular where people now say {wurde}, the past of {werden}: {es ward Licht} "there was light, it became light".

## als and wenn

For a single moment or period in the past, "when" is {als}: {Als er kam, schlief ich} "when he came, I was asleep". For something repeated, {wenn}.`),
  vocab: [
    V('war', 'sein', 'was'),
    V('hatte', 'haben', 'had'),
    V('wurde', 'werden', 'became'),
    V('ward', 'werden', 'became (old form)'),
    V('konnte', 'können', 'could'),
    V('als', 'als', 'when (once, in the past)'),
    V('wenn', 'wenn', 'when; if'),
    V('das Fleisch', 'Fleisch', 'flesh, meat'),
    V('küssen', 'küssen', 'to kiss'),
    V('sich aufmachen', 'aufmachen', 'to set out'),
  ],
  rules: [
    { n: '1', text: T('Weak: stem + {-te}: {er sagte}. Strong: new vowel, no ending: {er kam}.') },
    { n: '2', text: T('{ich} and {er} have the same form in the past.') },
    { n: '3', text: T('{als} for one time in the past; {wenn} for what is repeated.') },
  ],
  notes: [
    { label: T('da instead of als'), text: T('In the 1912 Bible "when" often appears as {da}: {da Jesus kam} "when Jesus came" (John 20:24). At the start of a main clause {da} is "then".') },
  ],
  examples: [
    { text: 'Und er machte sich auf und kam zu seinem Vater.', gloss: T('And he set out and came to his father.') },
    { text: 'Und das Wort ward Fleisch und wohnte unter uns', gloss: T('And the Word became flesh and dwelt among us.') },
    { text: 'Und Gott sprach: Es werde Licht! und es ward Licht.', gloss: T('And God said: Let there be light! And there was light.') },
    { text: 'Als ich jung war, wohnte ich hier.', gloss: T('When I was young, I lived here.') },
  ],
  tables: [
    { caption: T('The Präteritum'), head: [T('Person'), 'sagen', 'kommen', 'sein', 'haben', 'werden'], rows: [['ich', 'sagte', 'kam', 'war', 'hatte', 'wurde'], ['du', 'sagtest', 'kamst', 'warst', 'hattest', 'wurdest'], ['er, sie, es', 'sagte', 'kam', 'war', 'hatte', 'wurde'], ['wir', 'sagten', 'kamen', 'waren', 'hatten', 'wurden'], ['ihr', 'sagtet', 'kamt', 'wart', 'hattet', 'wurdet'], ['sie, Sie', 'sagten', 'kamen', 'waren', 'hatten', 'wurden']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which is the right past of {kommen}?'), options: [T('er kamt'), T('er kam'), T('er kommte')], answer: 1, explanation: T('A strong verb: with {er} there is no ending in the past.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {sagen} in the Präteritum: "Er ___ nichts" ("He said nothing").'), answer: 'sagte', hint: T('Weak verb.'), explanation: T('Weak verbs add {-te} and keep the vowel.') },
    { kind: 'choose', prompt: T('Which present-day form corresponds to {ward} in {es ward Licht}?'), options: [T('war'), T('wurde'), T('wird')], answer: 1, explanation: T('{ward} is the past of {werden}. {war} looks similar but comes from {sein}.') },
    { kind: 'match', prompt: T('Match the present with the past.'), pairs: [{ a: 'er ist', b: 'er war' }, { a: 'er hat', b: 'er hatte' }, { a: 'er wird', b: 'er wurde' }, { a: 'er kann', b: 'er konnte' }], answer: [0, 1, 2, 3], explanation: T('These are four very frequent verbs, used in this past in conversation as well.') },
  ],
};
