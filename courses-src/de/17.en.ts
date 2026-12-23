import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('When: adverbs of time'),
  subtitle: T('gestern, heute, morgen, immer, nie'),
  section: T('Adjectives and adverbs'),
  bibleRef: ['LUK.2.11', 'MAT.6.11', '1CO.13.12'],
  body: C(`These words place the action in time. Like other adverbs, they do not change.

## The three days

{gestern} "yesterday", {heute} "today", {morgen} "tomorrow". For the part of the day add the noun: {heute Abend} "this evening", {gestern Morgen} "yesterday morning".

## morgen, der Morgen, morgens

{morgen} with a small letter is "tomorrow". {der Morgen} is "the morning". {morgens}, with {-s}, is "in the mornings". Likewise {abends} "in the evenings" and {sonntags} "on Sundays".

## How often

{immer} "always", {oft} "often", {manchmal} "sometimes", {nie} "never". {nie} negates by itself and needs no {nicht}.

## Now, soon, still, already

{jetzt} "now", {dann} "then", {bald} "soon", {noch} "still", {schon} "already".

## Time before place

Time usually comes before place, the reverse of the English habit: {Er kommt heute nach Berlin} "he is coming to Berlin today". At the start of the sentence the verb follows at once: {Heute kommt er} "today he is coming".

## seit with the present

{Ich wohne seit einem Jahr hier}: "I have lived here for a year". German uses the present, because the action continues.`),
  vocab: [
    V('gestern', 'gestern', 'yesterday'),
    V('heute', 'heute', 'today'),
    V('morgen', 'morgen', 'tomorrow'),
    V('jetzt', 'jetzt', 'now'),
    V('dann', 'dann', 'then'),
    V('bald', 'bald', 'soon'),
    V('immer', 'immer', 'always'),
    V('oft', 'oft', 'often'),
    V('manchmal', 'manchmal', 'sometimes'),
    V('nie', 'nie', 'never'),
    V('schon', 'schon', 'already'),
    V('noch', 'noch', 'still'),
  ],
  rules: [
    { n: '1', text: T('{morgen} is "tomorrow"; {der Morgen}, "the morning"; {morgens}, "in the mornings".') },
    { n: '2', text: T('Time usually comes before place.') },
    { n: '3', text: T('{seit} + dative with a present verb: an action still going on.') },
  ],
  notes: [
    { label: T('How long ago'), text: T('For something finished use {vor} with the dative: {vor einem Jahr} "a year ago". {seit einem Jahr} is "for a year now", still going on.') },
  ],
  examples: [
    { text: 'denn euch ist heute der Heiland geboren', gloss: T('For today the Savior is born to you.') },
    { text: 'Unser täglich Brot gib uns heute.', gloss: T('Give us today our daily bread.') },
    { text: 'Wir sehen jetzt durch einen Spiegel', gloss: T('Now we see through a mirror.') },
    { text: 'Morgens lese ich oft die Bibel.', gloss: T('In the mornings I often read the Bible.') },
  ],
  tables: [
    { caption: T('From never to always'), head: [T('German'), T('Meaning'), T('Example')], rows: [['nie', T('never'), 'Er singt nie.'], ['manchmal', T('sometimes'), 'Er singt manchmal.'], ['oft', T('often'), 'Er singt oft.'], ['immer', T('always'), 'Er singt immer.']] },
  ],
  exercise: { kind: 'choose', prompt: T('"Tomorrow he is coming" is:'), options: [T('Morgen er kommt.'), T('Er morgen kommt.'), T('Morgen kommt er.')], answer: 2, explanation: T('The verb takes second place, and the subject follows it.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Unser täglich Brot gib uns ___" ("Give us today our daily bread").'), answer: 'heute', hint: T('The day between {gestern} and {morgen}.'), explanation: T('{heute} is "today" and does not change its form. {täglich} without an ending is old; today people say {unser tägliches Brot}.') },
    { kind: 'choose', prompt: T('What does {morgens} mean?'), options: [T('tomorrow'), T('the morning of one particular day'), T('in the mornings')], answer: 2, explanation: T('The final {-s} shows habit, as in {abends} and {sonntags}.') },
    { kind: 'match', prompt: T('Match the adverb with its meaning.'), pairs: [{ a: 'gestern', b: T('yesterday') }, { a: 'jetzt', b: T('now') }, { a: 'bald', b: T('soon') }, { a: 'noch', b: T('still') }], answer: [0, 1, 2, 3], explanation: T('{noch} says that something continues; {schon} that it has happened or begun.') },
  ],
};
