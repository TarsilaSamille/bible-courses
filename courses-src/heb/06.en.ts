import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Reading: Genesis 1:1-3'),
  subtitle: T('בְּרֵאשִׁית בָּרָא אֱלֹהִים'),
  section: T('First texts'),
  bibleRef: ['GEN.1.1-3'],
  body: C(`Three verses with much of what you have already seen.

## Verse 1

{בְּרֵאשִׁית} (bereshit) "in the beginning" is {בְּ} (be) "in" attached to {רֵאשִׁית} (reshit) "beginning". The verb comes before the subject: {בָּרָא אֱלֹהִים} (bara elohim) "God created", qatal, "he". {אֱלֹהִים} has no article because here it works as a proper name. {אֵת} (et) is not translated: it announces a definite direct object, in this case {הַשָּׁמַיִם} (hashshamayim) "the heavens" and {הָאָרֶץ} (haarets) "the earth".

## Verse 2

{הָיְתָה} (hayeta) "was" is the "she" form of the qatal, because {אֶרֶץ} is feminine. {תֹהוּ וָבֹהוּ} (tohu vavohu) means "formless and empty". {עַל־פְּנֵי} (ʿal pene) is "over the face of". {מְרַחֶפֶת} (meraḥefet) "was hovering" is feminine singular because it agrees with {רוּחַ} (ruaḥ) "spirit, wind".

## Verse 3

{וַיֹּאמֶר} (vayyomer) "and he said" is the form used for telling a story. {יְהִי} (yehi) "let there be" is a command, and {וַיְהִי} (vayehi) "and there was" reports that it was fulfilled. Both come from {הָיָה} (haya) "to be".`),
  vocab: [
    V('רֵאשִׁית', 'רֵאשִׁית', 'beginning'),
    V('אֱלֹהִים', 'אֱלֹהִים', 'God, gods'),
    V('הָיָה', 'הָיָה', 'to be, happen'),
    V('תֹהוּ', 'תֹּהוּ', 'formlessness'),
    V('בֹהוּ', 'בֹּהוּ', 'emptiness'),
    V('תְהוֹם', 'תְּהוֹם', 'deep, abyss'),
    V('עַל', 'עַל', 'on, over'),
    V('פָּנִים', 'פָּנִים', 'face'),
    V('מַיִם', 'מַיִם', 'water, waters'),
    V('אֵת', 'אֵת', 'marker of the definite direct object'),
  ],
  rules: [
    { n: '1', text: T('{אֵת}, or {אֶת־}, stands before a definite direct object and is not translated.') },
    { n: '2', text: T('With the verb first, the common order is verb, subject, object: {בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם}.') },
    { n: '3', text: T('The verb agrees with the subject in gender: {הָאָרֶץ הָיְתָה} "the earth was", feminine.') },
  ],
  notes: [
    { label: T('The attached "and"'), text: T('"And" is {וְ} (ve), attached to the next word: {וְהָאָרֶץ} (vehaarets) "and the earth". Its vowel changes with what follows: {וָבֹהוּ}, {וּבֵין} (uven) "and between".') },
  ],
  examples: [
    { text: 'בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ', translit: 'bereshit bara elohim et hashshamayim veet haarets', gloss: T('In the beginning God created the heavens and the earth.') },
    { text: 'וְהָאָרֶץ הָיְתָה תֹהוּ וָבֹהוּ וְחֹשֶׁךְ עַל־פְּנֵי תְהוֹם', translit: 'vehaarets hayeta tohu vavohu veḥoshekh ʿal pene tehom', gloss: T('And the earth was formless and empty, and darkness was over the face of the deep.') },
    { text: 'וְרוּחַ אֱלֹהִים מְרַחֶפֶת עַל־פְּנֵי הַמָּיִם', translit: 'veruaḥ elohim meraḥefet ʿal pene hammayim', gloss: T('And the spirit of God was hovering over the face of the waters.') },
    { text: 'וַיֹּאמֶר אֱלֹהִים יְהִי אוֹר וַיְהִי־אוֹר', translit: 'vayyomer elohim yehi or vayehi or', gloss: T('And God said: Let there be light. And there was light.') },
  ],
  tables: [
    { caption: T('What agrees with what'), head: [T('Word'), T('Form'), T('Agrees with')], rows: [['בָּרָא', T('he'), 'אֱלֹהִים'], ['הָיְתָה', T('she'), 'הָאָרֶץ'], ['מְרַחֶפֶת', 'fem. sing.', 'רוּחַ'], ['וַיֹּאמֶר', T('he'), 'אֱלֹהִים']] },
  ],
  exercise: { kind: 'choose', prompt: T('Why is {הָיְתָה} in the "she" form?'), options: [T('because {הָאָרֶץ} is feminine'), T('because {אֱלֹהִים} is plural'), T('because {חֹשֶׁךְ} is the subject')], answer: 0, explanation: T('The subject is "the earth", and the verb follows its gender.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete Genesis 1:1 with the verb "created": {בְּרֵאשִׁית} ___ {אֱלֹהִים}'), answer: 'בָּרָא', hint: T('It has three letters and ends in alef.'), explanation: T('It is the "he" form of the qatal, singular, although {אֱלֹהִים} has a plural ending.') },
    { kind: 'choose', prompt: T('What is {אֵת} for in Genesis 1:1?'), options: [T('it marks the definite direct object'), T('it means "and"'), T('it marks the subject')], answer: 0, explanation: T('It comes before {הַשָּׁמַיִם} and {הָאָרֶץ}, the things created.') },
    { kind: 'match', prompt: T('Match the Hebrew with its meaning.'), pairs: [{ a: 'יְהִי אוֹר', b: T('let there be light') }, { a: 'וַיְהִי־אוֹר', b: T('and there was light') }, { a: 'וַיֹּאמֶר אֱלֹהִים', b: T('and God said') }, { a: 'עַל־פְּנֵי הַמָּיִם', b: T('over the face of the waters') }], answer: [0, 1, 2, 3], explanation: T('{יְהִי} commands; {וַיְהִי}, with the {וַ} of narrative, tells what happened.') },
  ],
};
