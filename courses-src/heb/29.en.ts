import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('The small linking words'),
  subtitle: T('כִּי, אִם, הִנֵּה, גַּם'),
  section: T('Particles'),
  bibleRef: ['GEN.1.10', 'PSA.23.4', 'ISA.1.18', 'ISA.6.8'],
  body: C(`Particles are words that generally do not change form. They show how one sentence is linked to another.

## כִּי

{כִּי} (ki) has several uses. It can be "because, for": {כִּי־טוֹב יְהוָה} (ki tov Adonai) "for the Lord is good". After "see" or "know" it is "that": {וַיַּרְא כִּי־טוֹב} (vayyar ki tov) "and he saw that it was good". It can also be "when".

## אִם

{אִם} (im) is "if": {אִם־שָׁמוֹעַ תִּשְׁמְעוּ} (im shamoaʿ tishmeʿu) "if you will indeed listen". Together, {כִּי אִם} (ki im) mean "but rather", "except".

## הִנֵּה

{הִנֵּה} (hinne) "behold" draws the eye to something that is there. With a suffix: {הִנְנִי} (hineni) "here I am", the answer of Isaiah.

## Adding and limiting

{גַּם} (gam) "also", {אַף} (af) "and even", {אַךְ} (akh) and {רַק} (raq) "only", {אוֹ} (o) "or".

## נָא

{נָא} (na) softens a request or an invitation: {לְכוּ־נָא} (lekhu na) "come now".`),
  vocab: [
    V('כִּי', 'כִּי', 'because, that, when'),
    V('אִם', 'אִם', 'if'),
    V('הִנֵּה', 'הִנֵּה', 'behold, look'),
    V('גַּם', 'גַּם', 'also'),
    V('אַף', 'אַף', 'and even'),
    V('אַךְ', 'אַךְ', 'only, but'),
    V('רַק', 'רַק', 'only'),
    V('אוֹ', 'אוֹ', 'or'),
    V('נָא', 'נָא', 'now, please'),
  ],
  rules: [
    { n: '1', text: T('{כִּי}: "because", "that" or "when"; look at the verb before it and the context.') },
    { n: '2', text: T('{אִם} opens a condition: "if".') },
    { n: '3', text: T('{הִנֵּה} presents something and can take a suffix: {הִנְנִי}.') },
  ],
  notes: [
    { label: T('An "and" that means "but"'), text: T('{וְ} (ve) links sentences without saying how. Depending on the context, it is translated "and", "but", "then" or "while".') },
  ],
  examples: [
    { text: 'וַיַּרְא אֱלֹהִים כִּי־טוֹב', translit: 'vayyar elohim ki tov', gloss: T('And God saw that it was good.') },
    { text: 'גַּם כִּי־אֵלֵךְ בְּגֵיא צַלְמָוֶת לֹא־אִירָא רָע', translit: 'gam ki elekh bege tsalmavet lo ira raʿ', gloss: T('Even when I walk through the valley of the shadow of death, I will fear no evil.') },
    { text: 'אִם־יִהְיוּ חֲטָאֵיכֶם כַּשָּׁנִים כַּשֶּׁלֶג יַלְבִּינוּ', translit: 'im yihyu ḥataekhem kashshanim kashsheleg yalbinu', gloss: T('If your sins are like scarlet, they will become white like snow.') },
    { text: 'וָאֹמַר הִנְנִי שְׁלָחֵנִי', translit: 'vaomar hineni shelaḥeni', gloss: T('And I said: Here I am, send me.') },
  ],
  tables: [
    { caption: T('Particles and their work'), head: [T('Particle'), T('It does'), T('Meaning')], rows: [['כִּי', T('explains or completes'), T('because, that')], ['אִם', T('sets a condition'), T('if')], ['הִנֵּה', T('presents'), T('behold')], ['גַּם', T('adds'), T('also')], ['רַק', T('limits'), T('only')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In {וַיַּרְא אֱלֹהִים כִּי־טוֹב}, how is {כִּי} translated?'), options: [T('if'), T('or'), T('that')], answer: 2, explanation: T('After "saw", {כִּי} introduces what was seen: "that it was good".') },
  exercises: [
    { kind: 'fill', prompt: T('Write the particle that means "if", for a condition: ___'), answer: 'אִם', hint: T('It is the word that opens the example from Isaiah 1:18.'), explanation: T('{אִם} with "i" is "if"; with a long "e", {אֵם} is "mother".') },
    { kind: 'choose', prompt: T('What does Isaiah say with {הִנְנִי}?'), options: [T('send me'), T('who will go?'), T('here I am')], answer: 2, explanation: T('It is {הִנֵּה} with the "I" suffix; it is {שְׁלָחֵנִי} (shelaḥeni) that means "send me".') },
    { kind: 'match', prompt: T('Match the particle with its meaning.'), pairs: [{ a: 'גַּם', b: T('also') }, { a: 'אוֹ', b: T('or') }, { a: 'רַק', b: T('only') }, { a: 'הִנֵּה', b: T('behold') }], answer: [0, 1, 2, 3], explanation: T('Of these four, {הִנֵּה} is the one that takes suffixes.') },
  ],
};
