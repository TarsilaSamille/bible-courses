import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('The adverb'),
  subtitle: T('vraiment, vite, très, beaucoup'),
  section: T('Adjectives and adverbs'),
  bibleRef: ['JHN.8.31', 'LUK.15.22', 'JHN.8.36', 'LUK.2.14'],
  body: C(`The adverb says how, how much or where. It does not change for gender or number.

## Making them with -ment

Usually start from the feminine: {doux}, {douce}, {doucement} "gently"; {heureux}, {heureuse}, {heureusement} "happily, fortunately". It is like English "-ly".

If the masculine ends in a vowel, start from it: {vrai} "true", {vraiment} "truly".

Adjectives in {-ant} and {-ent} usually give {-amment} and {-emment}: {constant}, {constamment}; {patient}, {patiemment}. The two endings sound the same.

## Forms of their own

{bien} "well", {mal} "badly", {vite} "quickly", {ensemble} "together".

## How much

{très} "very" comes before an adjective or adverb: {très grand}, {très bien}. {beaucoup} "a lot" goes with a verb: {il travaille beaucoup} "he works a lot". The two are never used together.

{trop} "too much", {assez} "enough", {peu} "little". With a noun, add {de}: {trop de vent} "too much wind".

## The place

Usually right after the conjugated verb: {elle parle bien} "she speaks well".`),
  vocab: [
    V('vrai', 'vrai', 'true'),
    V('vraiment', 'vraiment', 'truly'),
    V('doucement', 'doucement', 'gently, slowly'),
    V('bien', 'bien', 'well'),
    V('vite', 'vite', 'quickly'),
    V('ensemble', 'ensemble', 'together'),
    V('très', 'très', 'very'),
    V('trop', 'trop', 'too, too much'),
    V('assez', 'assez', 'enough, rather'),
    V('peu', 'peu', 'little'),
    V('libre', 'libre', 'free'),
  ],
  rules: [
    { n: '1', text: T('Feminine + {-ment}; if the masculine ends in a vowel, masculine + {-ment}.') },
    { n: '2', text: T('{très} + adjective or adverb; verb + {beaucoup}.') },
    { n: '3', text: T('{beaucoup}, {trop}, {assez}, {peu} + {de} + noun.') },
  ],
  notes: [
    { label: T('vite is not an adjective'), text: T('{vite} goes with the verb: {il court vite} "he runs fast". For a noun, use {rapide}: {un cheval rapide} "a fast horse".') },
  ],
  examples: [
    { text: 'vous êtes vraiment mes disciples', gloss: T('You are truly my disciples.') },
    { text: 'Apportez vite la plus belle robe', gloss: T('Quickly bring the finest robe.') },
    { text: 'vous serez réellement libres', gloss: T('You will be really free.') },
    { text: 'Gloire à Dieu dans les lieux très hauts', gloss: T('Glory to God in the very highest places.') },
  ],
  tables: [
    { caption: T('From adjective to adverb'), head: [T('Masculine'), T('Feminine'), T('Adverb')], rows: [['doux', 'douce', 'doucement'], ['heureux', 'heureuse', 'heureusement'], ['vrai', 'vraie', 'vraiment'], ['constant', 'constante', 'constamment'], ['patient', 'patiente', 'patiemment']] },
  ],
  exercise: { kind: 'choose', prompt: T('The adverb of {doux} is:'), options: [T('douxment'), T('doucement'), T('douement')], answer: 1, explanation: T('Start from the feminine {douce} and add {-ment}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Elle parle ___ bien" ("she speaks very well").'), answer: 'très', hint: T('{bien} is an adverb.'), explanation: T('Before an adverb use {très}; {beaucoup} goes with verbs.') },
    { kind: 'choose', prompt: T('"He works a lot" is:'), options: [T('Il travaille très'), T('Il travaille beaucoup'), T('Il travaille beaucoup de')], answer: 1, explanation: T('With a verb, "a lot" is {beaucoup}. {très} needs an adjective or adverb.') },
    { kind: 'match', prompt: T('Match the adverb with its meaning.'), pairs: [{ a: 'vite', b: T('quickly') }, { a: 'trop', b: T('too much') }, { a: 'peu', b: T('little') }, { a: 'ensemble', b: T('together') }], answer: [0, 1, 2, 3], explanation: T('These are forms of their own, without {-ment}, and they do not change.') },
  ],
};
