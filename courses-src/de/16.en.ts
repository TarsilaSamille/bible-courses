import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Adverbs'),
  subtitle: T('sehr gut, hier, dort, gern'),
  section: T('Adjectives and adverbs'),
  bibleRef: ['GEN.1.31', 'LUK.10.28', 'LUK.2.9'],
  body: C(`The adverb says how, where or how much. It has no endings.

## From adjective to adverb

German uses the adjective itself, adding nothing: {Er ist gut} "he is good", {Er singt gut} "he sings well". There is no ending like English "-ly".

## Degree and focus

{sehr} "very", {nur} "only" and {auch} "also" come before the word they highlight: {sehr gut} "very good", {nur ein Brot} "only one loaf", {auch du} "you too". When it strengthens a verb, {sehr} comes after the conjugated verb: {sie fürchteten sich sehr} "they were greatly afraid". {genug} "enough" comes after the adjective, as in English: {gut genug} "good enough".

## Place

{hier} "here", {dort} "over there", {da} "there". {hin} points away from the speaker; {her} points towards the speaker: {Komm her!} "come here!".

## gern

It says that something is done gladly: {Ich lese gern} "I like reading".

## The verb stays second

If the sentence begins with the adverb, the verb follows at once and the subject moves behind it: {Hier wohnt der König} "the king lives here", word for word "here lives the king".`),
  vocab: [
    V('sehr', 'sehr', 'very'),
    V('nur', 'nur', 'only'),
    V('auch', 'auch', 'also, too'),
    V('genug', 'genug', 'enough'),
    V('hier', 'hier', 'here'),
    V('dort', 'dort', 'there, over there'),
    V('gern', 'gern', 'gladly'),
    V('singen', 'singen', 'to sing'),
    V('wohnen', 'wohnen', 'to live, dwell'),
    V('lesen', 'lesen', 'to read'),
  ],
  rules: [
    { n: '1', text: T('The adjective serves as adverb with no ending.') },
    { n: '2', text: T('{sehr}, {nur}, {auch} before the word they highlight; {genug} after the adjective.') },
    { n: '3', text: T('Adverb first: verb second, then the subject.') },
  ],
  notes: [
    { label: T('Where nicht goes'), text: T('{nicht} comes before the word it negates: {nicht hier} "not here". When it negates the whole sentence it goes near the end, after a definite object: {Ich kenne den Mann nicht} "I do not know the man".') },
  ],
  examples: [
    { text: 'es war sehr gut', gloss: T('It was very good.') },
    { text: 'Du hast recht geantwortet', gloss: T('You have answered rightly.') },
    { text: 'und sie fürchteten sich sehr', gloss: T('And they were greatly afraid.') },
    { text: 'Dort singen die Kinder gern.', gloss: T('The children like singing there.') },
  ],
  tables: [
    { caption: T('Common adverbs'), head: [T('Type'), T('German'), T('Meaning')], rows: [[T('place'), 'hier, da, dort', T('here, there, over there')], [T('degree'), 'sehr, genug', T('very, enough')], [T('focus'), 'nur, auch', T('only, also')], [T('manner'), 'gut, gern', T('well, gladly')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"He sings well" is:'), options: [T('Er singt guter.'), T('Er singt gut.'), T('Er singt gutes.')], answer: 1, explanation: T('As an adverb {gut} takes no ending.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Es war ___ gut" ("It was very good").'), answer: 'sehr', hint: T('Adverb of degree, before the adjective.'), explanation: T('{sehr} strengthens adjectives; {viel} expresses quantity.') },
    { kind: 'choose', prompt: T('Which sentence has the right order?'), options: [T('Hier der König wohnt.'), T('Hier wohnt der König.'), T('Der König hier wohnt.')], answer: 1, explanation: T('With {hier} first, the verb takes second place.') },
    { kind: 'match', prompt: T('Match the adverb with its meaning.'), pairs: [{ a: 'hier', b: T('here') }, { a: 'dort', b: T('over there') }, { a: 'nur', b: T('only') }, { a: 'auch', b: T('also') }], answer: [0, 1, 2, 3], explanation: T('{nur} limits and {auch} adds: {nur du}, {auch du}.') },
  ],
};
